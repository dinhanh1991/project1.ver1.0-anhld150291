const STORAGE_KEY = "1pizza365_orders";

function getBrowserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidOrder(order) {
  if (!order || typeof order !== "object" || Array.isArray(order)) return false;

  const requiredStringFields = [
    "id",
    "customerName",
    "customerPhone",
    "deliveryAddress"
  ];

  if (!requiredStringFields.every(field =>
    typeof order[field] === "string" && order[field].trim() !== ""
  )) {
    return false;
  }

  if (!Array.isArray(order.items) || order.items.length === 0) return false;

  const itemsAreValid = order.items.every(item => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;

    if (
      typeof item.productId !== "string"
      || !item.productId.trim()
      || typeof item.name !== "string"
      || !item.name.trim()
    ) {
      return false;
    }

    if (
      typeof item.unitPrice !== "number"
      || !Number.isFinite(item.unitPrice)
      || item.unitPrice < 0
      || typeof item.lineTotal !== "number"
      || !Number.isFinite(item.lineTotal)
      || item.lineTotal < 0
      || !Number.isInteger(item.quantity)
      || item.quantity < 1
      || item.quantity > 99
    ) {
      return false;
    }

    return item.lineTotal === item.unitPrice * item.quantity;
  });

  if (!itemsAreValid) return false;

  if (
    typeof order.subtotal !== "number"
    || !Number.isFinite(order.subtotal)
    || order.subtotal < 0
    || typeof order.total !== "number"
    || !Number.isFinite(order.total)
    || order.total < 0
  ) {
    return false;
  }

  const calculatedSubtotal = order.items.reduce(
    (sum, item) => sum + item.lineTotal,
    0
  );

  if (
    !Number.isFinite(calculatedSubtotal)
    || order.subtotal !== calculatedSubtotal
    || order.total !== order.subtotal
  ) {
    return false;
  }

  if (typeof order.status !== "string" || order.status.trim() === "") {
    return false;
  }

  return typeof order.createdAt === "string" && order.createdAt.trim() !== "";
}

export class OrderRepository {
  constructor(storage = getBrowserStorage()) {
    this.storage = storage;
  }

  getOrders() {
    if (!this.storage) return [];

    try {
      const rawValue = this.storage.getItem(STORAGE_KEY);
      if (!rawValue) return [];

      const parsedValue = JSON.parse(rawValue);
      if (!Array.isArray(parsedValue)) return [];

      return parsedValue.filter(isValidOrder);
    } catch {
      return [];
    }
  }

  saveOrders(orders) {
    if (!this.storage || !Array.isArray(orders)) return false;

    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(orders));
      return true;
    } catch {
      return false;
    }
  }

  addOrder(order) {
    if (!isValidOrder(order)) return false;

    return this.saveOrders([...this.getOrders(), order]);
  }
}
