import { OrderRepository } from "../repositories/OrderRepository.js";

const detailsElement = document.querySelector("#order-result-details");
const currencyFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
});

function addDetail(label, value) {
    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = value;

    detailsElement.append(term, description);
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
    addDetail(
        "Thông báo",
        "Không tìm thấy thông tin đơn hàng. Vui lòng kiểm tra lại mã đơn hàng."
    );
} else {
    addDetail("Mã đơn hàng", String(order.id));
    addDetail("Khách hàng", String(order.customerName));
    addDetail("Tổng tiền", currencyFormatter.format(order.total));
}
