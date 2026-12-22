export class Order {
    constructor({
        id,
        customerName,
        customerPhone,
        deliveryAddress,
        deliveryNote = "",
        items,
        subtotal,
        total,
        status = "pending",
        createdAt = new Date().toISOString()
    }) {
        this.id = id;
        this.customerName = customerName;
        this.customerPhone = customerPhone;
        this.deliveryAddress = deliveryAddress;
        this.deliveryNote = deliveryNote;
        this.items = items;
        this.subtotal = subtotal;
        this.total = total;
        this.status = status;
        this.createdAt = createdAt;
    }
}