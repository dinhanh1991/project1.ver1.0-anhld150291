import {products} from '../data/products.js';
import {CartRepository} from '../repositories/CartRepository.js';
import {CartService} from '../services/CartService.js';
const cartService = new CartService(new CartRepository());
const cartItemsElement = document.querySelector("#cart-items");
const cartContentElement = document.querySelector("#cart-content");
const cartEmptyElement = document.querySelector("#cart-empty");
const cartSubtotalElement = document.querySelector("#cart-subtotal");
const cartTotalElement = document.querySelector("#cart-total");
const cartFeedbackElement = document.querySelector("#cart-feedback");
function getCartProducts() {
    const cartItems = cartService.getItems();

    return cartItems
        .map(item => {
            // 1. Tìm product trong products theo item.productId
            const product = products.find(p => p.id === item.productId);

            // 2. Nếu không tìm thấy product thì xử lý thế nào?
            if (!product) {
                return null ;
            }

            // 3. Trả về product kết hợp với quantity
            return {
                product,
                quantity: item.quantity
            };
        })
        .filter(item => item !== null);

}
function renderCart() {
    const cartProducts = getCartProducts();

    // 1. Kiểm tra giỏ hàng trống
    if (cartProducts.length === 0) {
        cartContentElement.hidden = true;
        cartEmptyElement.hidden = false;
        cartSubtotalElement.textContent = formatCurrency(0);
        cartTotalElement.textContent = formatCurrency(0);
        return;
    }

    cartContentElement.hidden = false;
    cartEmptyElement.hidden = true;

    // 2. Xóa nội dung hiển thị cũ
    cartItemsElement.replaceChildren();

    // 3. Duyệt qua cartProducts
    let subtotal = 0;

    for (const { product, quantity } of cartProducts) {
        // 4. Tạo giao diện từng sản phẩm
        const itemElement = document.createElement("article");
        itemElement.className = "cart-item";

        const visualElement = document.createElement("div");
        visualElement.className = "cart-item-visual";
        const imageElement = document.createElement("img");
        imageElement.src = product.image;
        imageElement.alt = product.imageAlt;
        imageElement.loading = "lazy";
        imageElement.decoding = "async";
        visualElement.append(imageElement);

        const detailsElement = document.createElement("div");
        detailsElement.className = "cart-item-details";

        const nameElement = document.createElement("h3");
        nameElement.textContent = product.name;

        const descriptionElement = document.createElement("p");
        descriptionElement.textContent = product.description;

        const priceElement = document.createElement("p");
        priceElement.textContent = `Đơn giá: ${formatCurrency(product.price)}`;

        const quantityElement = document.createElement("div");
        quantityElement.className = "cart-item-quantity";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.innerHTML = '<i class="bi bi-dash-lg" aria-hidden="true"></i>';
        decreaseButton.dataset.cartAction = "decrease";
        decreaseButton.dataset.productId = product.id;
        decreaseButton.dataset.quantity = String(quantity);
        decreaseButton.disabled = quantity <= 1;
        decreaseButton.setAttribute("aria-label", `Giảm số lượng ${product.name}`);

        const quantityValue = document.createElement("span");
        quantityValue.textContent = String(quantity);
        quantityValue.setAttribute("aria-label", `Số lượng ${quantity}`);

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.innerHTML = '<i class="bi bi-plus-lg" aria-hidden="true"></i>';
        increaseButton.dataset.cartAction = "increase";
        increaseButton.dataset.productId = product.id;
        increaseButton.dataset.quantity = String(quantity);
        increaseButton.disabled = quantity >= 99;
        increaseButton.setAttribute("aria-label", `Tăng số lượng ${product.name}`);

        quantityElement.append(decreaseButton, quantityValue, increaseButton);

        const lineTotalElement = document.createElement("p");
        lineTotalElement.textContent = `Thành tiền: ${formatCurrency(product.price * quantity)}`;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.innerHTML =
            '<i class="bi bi-trash3" aria-hidden="true"></i> Xóa sản phẩm';
        removeButton.dataset.cartAction = "remove";
        removeButton.dataset.productId = product.id;
        removeButton.setAttribute("aria-label", `Xóa ${product.name}`);

        detailsElement.append(
            nameElement,
            descriptionElement,
            priceElement,
            quantityElement,
            lineTotalElement,
            removeButton
        );
        itemElement.append(visualElement, detailsElement);
        cartItemsElement.append(itemElement);

        // 5. Tính và hiển thị tổng tiền
        subtotal += product.price * quantity;
    }

    const formattedSubtotal = formatCurrency(subtotal);
    cartSubtotalElement.textContent = formattedSubtotal;
    cartTotalElement.textContent = formattedSubtotal;
}

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

function formatCurrency(value) {
    return currencyFormatter.format(value);
}

cartItemsElement.addEventListener("click", event => {
    const button = event.target.closest("button[data-cart-action]");
    if (!button) return;

    const action = button.dataset.cartAction;
    const productId = button.dataset.productId;
    let result;
    let successMessage;

    if (action === "remove") {
        result = cartService.removeProduct(productId);
        successMessage = "Đã xóa sản phẩm khỏi giỏ hàng.";
    } else {
        const currentQuantity = Number(button.dataset.quantity);
        const quantity = action === "increase"
            ? currentQuantity + 1
            : currentQuantity - 1;

        result = cartService.updateQuantity(productId, quantity);
        successMessage = action === "increase"
            ? "Đã tăng số lượng sản phẩm."
            : "Đã giảm số lượng sản phẩm.";
    }

    if (!result.success) {
        cartFeedbackElement.textContent = result.message;
        return;
    }

    cartFeedbackElement.textContent = successMessage;
    window.dispatchEvent(new CustomEvent("cart-updated", {
        detail: { itemCount: result.itemCount }
    }));
    renderCart();
});

renderCart();