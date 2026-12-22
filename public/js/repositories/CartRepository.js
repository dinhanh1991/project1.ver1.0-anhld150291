const STORAGE_KEY = "1pizza365_cart";

function getBrowserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export class CartRepository {
  constructor(storage = getBrowserStorage()) {
    this.storage = storage;
  }

  getItems() {
    if (!this.storage) return [];
    try {
      const rawValue = this.storage.getItem(STORAGE_KEY);
      if (!rawValue) return [];
      const parsedValue = JSON.parse(rawValue);
      if (!Array.isArray(parsedValue)) return [];
      return parsedValue.filter(item =>
        item &&
        typeof item.productId === "string" &&
        item.productId.trim() !== "" &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= 99
      );
    } catch {
      return [];
    }
  }

  saveItems(items) {
    if (!this.storage) return false;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(items));
      return true;
    } catch {
      return false;
    }
  }
}