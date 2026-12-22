const STORAGE_KEY = "1pizza365_orders";

function getBrowserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidOrder(order) {
  if (!order || typeof order !== "object") return false;

  const id = typeof order.id === "string"
    ? order.id
    : order.OrderId;

  if (typeof id !== "string" || id.trim() === "") return false;

  // Dữ liệu mới dùng items; quantity được hỗ trợ để đọc dữ liệu cũ.
  return Array.isArray(order.items)
    || (Number.isInteger(order.quantity) && order.quantity > 0);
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
