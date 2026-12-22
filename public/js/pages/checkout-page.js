import { products } from "../data/products.js";
import { CartRepository } from "../repositories/CartRepository.js";
import { OrderRepository } from "../repositories/OrderRepository.js";
import { CartService } from "../services/CartService.js";
import { OrderService } from "../services/OrderService.js";
import {
    hasMinLength,
    isRequired,
    isValidVietnamesePhone
} from "../utils/validation.js";

// Khởi tạo service.
const cartService = new CartService(new CartRepository());
const orderService = new OrderService(
    new OrderRepository(),
    cartService,
    products
);

// Lấy các phần tử HTML.
const checkoutItemsElement = document.querySelector("#checkout-items");
const checkoutSubtotalElement = document.querySelector("#checkout-subtotal");
const checkoutTotalElement = document.querySelector("#checkout-total");
const checkoutForm = document.querySelector("#checkout-form");

const customerNameInput = document.querySelector("#customer-name");
const customerPhoneInput = document.querySelector("#customer-phone");
const deliveryAddressInput = document.querySelector("#delivery-address");
const deliveryNoteInput = document.querySelector("#delivery-note");

const customerNameError = document.querySelector("#customer-name-error");
const customerPhoneError = document.querySelector("#customer-phone-error");
const deliveryAddressError = document.querySelector("#delivery-address-error");
const checkoutFeedback = document.querySelector("#checkout-feedback");

// Định dạng tiền tệ Việt Nam.
const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

/**
 * Kết hợp dữ liệu giỏ hàng với danh sách sản phẩm.
 * Bỏ qua sản phẩm không còn tồn tại trong danh mục.
 */
function getCheckoutProducts() {
    const cartItems = cartService.getItems();

    return cartItems
        .map(item => {
            const product = products.find(
                currentProduct => currentProduct.id === item.productId
            );

            if (!product) {
                return null;
            }

            return {
                product,
                quantity: item.quantity
            };
        })
        .filter(item => item !== null);
}

/**
 * Tính tổng tiền các sản phẩm trong giỏ hàng.
 * @param {{ product: { price: number }, quantity: number }[]} cartProducts
 * @returns {number}
 */
function calculateSubtotal(cartProducts) {
    return cartProducts.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}

/**
 * Hiển thị danh sách sản phẩm trong đơn hàng.
 * @param {{ product: object, quantity: number }[]} cartProducts
 */
function renderCheckoutItems(cartProducts) {
    checkoutItemsElement.replaceChildren();

    if (cartProducts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "checkout-empty-message";
        emptyMessage.textContent = "Giỏ hàng của bạn đang trống.";

        checkoutItemsElement.append(emptyMessage);
        return;
    }

    for (const { product, quantity } of cartProducts) {
        const itemElement = document.createElement("article");
        itemElement.className = "checkout-item";

        const nameElement = document.createElement("h3");
        nameElement.textContent = product.name;

        const quantityElement = document.createElement("p");
        quantityElement.textContent = `Số lượng: ${quantity}`;

        const priceElement = document.createElement("p");
        priceElement.textContent =
            `Đơn giá: ${formatCurrency(product.price)}`;

        const totalElement = document.createElement("p");
        totalElement.textContent =
            `Thành tiền: ${formatCurrency(product.price * quantity)}`;

        itemElement.append(
            nameElement,
            quantityElement,
            priceElement,
            totalElement
        );

        checkoutItemsElement.append(itemElement);
    }
}

/**
 * Cập nhật tạm tính và tổng cộng.
 * Hiện tại dự án chưa áp dụng phí giao hàng.
 */
function renderCheckoutTotal() {
    const cartProducts = getCheckoutProducts();

    renderCheckoutItems(cartProducts);

    const subtotal = calculateSubtotal(cartProducts);

    checkoutSubtotalElement.textContent = formatCurrency(subtotal);
    checkoutTotalElement.textContent = formatCurrency(subtotal);
}

function setFieldError(input, errorElement, message) {
    input.setAttribute("aria-invalid", String(Boolean(message)));
    errorElement.textContent = message;
}

function validateCheckoutForm() {
    let isValid = true;

    const name = customerNameInput.value;
    const phone = customerPhoneInput.value;
    const address = deliveryAddressInput.value;

    const nameError = !isRequired(name)
        ? "Vui lòng nhập họ và tên."
        : !hasMinLength(name, 2)
            ? "Họ và tên phải có ít nhất 2 ký tự."
            : "";

    const phoneError = !isRequired(phone)
        ? "Vui lòng nhập số điện thoại."
        : !isValidVietnamesePhone(phone)
            ? "Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0."
            : "";

    const addressError = !isRequired(address)
        ? "Vui lòng nhập địa chỉ giao hàng."
        : !hasMinLength(address, 5)
            ? "Địa chỉ giao hàng phải có ít nhất 5 ký tự."
            : "";

    setFieldError(customerNameInput, customerNameError, nameError);
    setFieldError(customerPhoneInput, customerPhoneError, phoneError);
    setFieldError(deliveryAddressInput, deliveryAddressError, addressError);

    isValid = !nameError && !phoneError && !addressError;

    if (!isValid) {
        checkoutForm.querySelector('[aria-invalid="true"]')?.focus();
    }

    return isValid;
}

checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (getCheckoutProducts().length === 0) {
        checkoutFeedback.textContent =
            "Giỏ hàng đang trống. Vui lòng quay lại thực đơn để chọn sản phẩm.";
        checkoutFeedback.style.color = "var(--color-error)";
        return;
    }

    if (!validateCheckoutForm()) {
        checkoutFeedback.textContent =
            "Vui lòng kiểm tra lại các thông tin được đánh dấu.";
        checkoutFeedback.style.color = "var(--color-error)";
        return;
    }

    const result = orderService.createOrder({
        customerName: customerNameInput.value,
        customerPhone: customerPhoneInput.value,
        deliveryAddress: deliveryAddressInput.value,
        deliveryNote: deliveryNoteInput.value
    });

    if (!result.success) {
        checkoutFeedback.textContent = result.message;
        checkoutFeedback.style.color = "var(--color-error)";
        return;
    }

    // Đơn đã được lưu ở OrderRepository. Nếu sessionStorage lỗi,
    // trang kết quả vẫn có thể tìm đơn bằng mã trên URL.
    try {
        sessionStorage.setItem(
            "1pizza365_last_order",
            JSON.stringify(result.order)
        );
        sessionStorage.setItem(
            "1pizza365_last_order_cart_cleared",
            JSON.stringify({
                orderId: result.order.id,
                cartCleared: result.cartCleared
            })
        );
    } catch {
        // Không chặn điều hướng vì đơn hàng đã được lưu thành công.
    }

    window.location.href =
        `./order-result.html?orderId=${encodeURIComponent(result.order.id)}`;
});

checkoutForm.addEventListener("input", () => {
    checkoutFeedback.textContent = "";
});

// Khởi tạo phần tổng tiền khi trang Checkout được tải.
renderCheckoutTotal();
