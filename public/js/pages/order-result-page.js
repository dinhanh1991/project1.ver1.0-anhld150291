const detailsElement = document.querySelector("#order-result-details");

function addDetail(label, value) {
    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = value;

    detailsElement.append(term, description);
}

try {
    const rawOrder = sessionStorage.getItem("1pizza365_last_order");
    if (!rawOrder) {
        addDetail("Thông báo", "Không tìm thấy thông tin đơn hàng.");
    } else {
        const order = JSON.parse(rawOrder);
        addDetail("Mã đơn hàng", String(order.id ?? ""));
        addDetail("Khách hàng", String(order.customerName ?? ""));
        addDetail("Tổng tiền", new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND"
        }).format(order.total ?? 0));
    }
} catch {
    addDetail("Thông báo", "Không thể đọc thông tin đơn hàng.");
}
