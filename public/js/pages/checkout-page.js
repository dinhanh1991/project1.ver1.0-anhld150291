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
 * Cập nhật tạm tính và tổng cộng trên giao diện Checkout.
 * Hiện tại dự án chưa áp dụng phí giao hàng.
 */
function renderCheckoutTotal() {
    const cartProducts = getCheckoutProducts();
    const subtotal = calculateSubtotal(cartProducts);

    checkoutSubtotalElement.textContent = formatCurrency(subtotal);
    checkoutTotalElement.textContent = formatCurrency(subtotal);
}

// Khởi tạo phần tổng tiền khi trang Checkout được tải.
renderCheckoutTotal();
