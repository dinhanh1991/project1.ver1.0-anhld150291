import { OrderRepository } from "../repositories/OrderRepository.js";

const detailsElement = document.querySelector("#order-result-details");
const titleElement = document.querySelector("#order-result-title");
const summaryElement = document.querySelector("#order-result-summary");
const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

function addDetail(label, value) {
    const row = document.createElement("div");
    row.className = "order-result-detail-row";

    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = value;

    row.append(term, description);
    detailsElement.append(row);
}

function getOrderFromSession(orderId) {
    try {
        const rawOrder = sessionStorage.getItem("1pizza365_last_order");

        if (!rawOrder) {
            return null;
        }

        const order = JSON.parse(rawOrder);

        return order && order.id === orderId ? order : null;
    } catch {
        return null;
    }
}

function getOrderFromRepository(orderId) {
    if (!orderId) {
        return null;
    }

    const orderRepository = new OrderRepository();

    return orderRepository.getOrders().find(order => order.id === orderId) ?? null;
}

const orderId = new URLSearchParams(window.location.search).get("orderId");
const order = getOrderFromSession(orderId) ?? getOrderFromRepository(orderId);

if (!order) {
    titleElement.textContent = "Không tìm thấy đơn hàng";
    summaryElement.textContent =
        "Không thể xác nhận đơn hàng này đã được lưu.";
    addDetail(
        "Thông báo",
        "Không tìm thấy thông tin đơn hàng. Vui lòng kiểm tra lại mã đơn hàng."
    );
} else {
    titleElement.textContent = "Đơn hàng đã được lưu";
    summaryElement.textContent =
        "Đơn hàng đã được lưu trên trình duyệt trong bản mô phỏng này.";

    let cartCleared;
    try {
        const rawCartStatus = sessionStorage.getItem(
            "1pizza365_last_order_cart_cleared"
        );
        if (!rawCartStatus) {
            cartCleared = null;
        } else {
            const cartStatus = JSON.parse(rawCartStatus);
            cartCleared = cartStatus.orderId === order.id
                ? cartStatus.cartCleared
                : null;
        }
    } catch {
        cartCleared = null;
    }

    if (cartCleared === false) {
        summaryElement.textContent =
            "Đơn hàng đã được lưu thành công, nhưng giỏ hàng chưa thể xóa. Không cần đặt lại đơn hàng.";
    }

    addDetail("Mã đơn hàng", String(order.id));
    addDetail("Khách hàng", String(order.customerName));
    addDetail("Tổng tiền", currencyFormatter.format(order.total));
}