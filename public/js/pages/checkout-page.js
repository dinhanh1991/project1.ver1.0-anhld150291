import { products } from "../data/products.js";
import { CartRepository } from "../repositories/CartRepository.js";
import { CartService } from "../services/CartService.js";
// khới tạo service
const cartService = new CartService(new CartRepository);
// lấy các phản tử HTML
const checkoutItemsElement = document.querySelector("#checkout-items");
const checkoutSubtotalElement = document.querySelector("#checkout-subtotal");
const checkoutTotalElement = document.querySelector("#checkout-total");
const checkoutForm = document.querySelector("#checkout-form");
const customerNameInput = document.querySelector("#customer-name");
const customerPhoneInput = document.querySelector("#customer-phone");
const deliveryAddressInput = document.querySelector("#delivery-address");

const customerNameError = document.querySelector("#customer-name-error");
const customerPhoneError = document.querySelector("#customer-phone-error");
const deliveryAddressError = document.querySelector("#delivery-address-error");

const checkoutFeedback = document.querySelector("#checkout-feedback");
// định dạng tiền tệ việt nam
const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});
function formatCurrency(value) {
    return currencyFormatter.format(value);
}
// 4. Kết hợp dữ liệu giỏ hàng với danh sách sản phẩm
function getCheckoutProducts() {
    const cartItems = cartService.getItems();

    return cartItems
        .map(item => {
            const product = products.find(
                p => p.id === item.productId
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

    // Kiểm tra giỏ hàng trống
    if (cartProducts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "checkout-empty-message";
        emptyMessage.textContent = "Giỏ hàng của bạn đang trống.";

        checkoutItemsElement.append(emptyMessage);
        return;
    }

    // Duyệt từng sản phẩm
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
 * Cập nhật tạm tính và tổng cộng trên giao diện Checkout.
 * Hiện tại dự án chưa áp dụng phí giao hàng.
 */
function renderCheckoutTotal() {
    const cartProducts = getCheckoutProducts();

    renderCheckoutItems(cartProducts);

    const subtotal = calculateSubtotal(cartProducts);

    checkoutSubtotalElement.textContent = formatCurrency(subtotal);
    checkoutTotalElement.textContent = formatCurrency(subtotal);
}

// Khởi tạo phần tổng tiền khi trang Checkout được tải.
renderCheckoutTotal();
