import { Order } from "../model/Order.js";
import {
  hasMinLength,
  isRequired,
  isValidVietnamesePhone,
  normalizePhone
} from "../utils/validation.js";

export class OrderService {
  constructor(orderRepository, cartService, products) {
    this.orderRepository = orderRepository;
    this.cartService = cartService;
    this.products = Array.isArray(products) ? products : [];
  }

  createOrder(customerInfo = {}) {
    if (
      !customerInfo ||
      typeof customerInfo !== "object" ||
      Array.isArray(customerInfo)
    ) {
      return {
        success: false,
        message: "Thông tin khách hàng không hợp lệ."
      };
    }

    const customerName = String(customerInfo.customerName ?? "").trim();
    const customerPhone = normalizePhone(customerInfo.customerPhone);
    const deliveryAddress = String(customerInfo.deliveryAddress ?? "").trim();
    const deliveryNote = String(customerInfo.deliveryNote ?? "").trim();

    if (!isRequired(customerName) || !hasMinLength(customerName, 2)) {
      return {
        success: false,
        message: "Họ và tên phải có ít nhất 2 ký tự."
      };
    }

    if (customerName.length > 80) {
      return {
        success: false,
        message: "Họ và tên không được vượt quá 80 ký tự."
      };
    }

    if (!isValidVietnamesePhone(customerPhone)) {
      return {
        success: false,
        message: "Số điện thoại không hợp lệ."
      };
    }

    if (!isRequired(deliveryAddress) || !hasMinLength(deliveryAddress, 5)) {
      return {
        success: false,
        message: "Địa chỉ giao hàng phải có ít nhất 5 ký tự."
      };
    }

    if (deliveryAddress.length > 255) {
      return {
        success: false,
        message: "Địa chỉ giao hàng không được vượt quá 255 ký tự."
      };
    }

    if (deliveryNote.length > 500) {
      return {
        success: false,
        message: "Ghi chú đơn hàng không được vượt quá 500 ký tự."
      };
    }

    if (
      typeof this.cartService?.getItems !== "function"
    ) {
      return {
        success: false,
        message: "Không thể truy xuất giỏ hàng."
      };
    }

    const items = this.cartService.getItems();

    if (!Array.isArray(items) || items.length === 0) {
      return {
        success: false,
        message: "Giỏ hàng đang trống."
      };
    }

    const productIds = new Set();
    const snapshotItems = [];

    for (const item of items) {
      if (
        !item ||
        typeof item.productId !== "string" ||
        !item.productId.trim() ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      ) {
        return {
          success: false,
          message: "Giỏ hàng có dữ liệu sản phẩm hoặc số lượng không hợp lệ."
        };
      }

      if (productIds.has(item.productId)) {
        return {
          success: false,
          message: "Giỏ hàng có mã sản phẩm bị trùng."
        };
      }
      productIds.add(item.productId);

      const product = this.products.find(
        currentProduct => currentProduct.id === item.productId
      );

      if (!product) {
        return {
          success: false,
          message: "Một sản phẩm trong giỏ hàng không còn tồn tại."
        };
      }

      if (
        typeof product.name !== "string" ||
        !product.name.trim() ||
        typeof product.price !== "number" ||
        !Number.isFinite(product.price) ||
        product.price < 0
      ) {
        return {
          success: false,
          message: "Thông tin sản phẩm không hợp lệ."
        };
      }

      const lineTotal = product.price * item.quantity;

      if (!Number.isFinite(lineTotal) || lineTotal < 0) {
        return {
          success: false,
          message: "Không thể tính thành tiền cho sản phẩm."
        };
      }

      snapshotItems.push({
        productId: product.id,
        name: product.name,
        unitPrice: product.price,
        quantity: item.quantity,
        lineTotal
      });
    }

    const subtotal = snapshotItems.reduce(
      (total, item) => total + item.lineTotal,
      0
    );

    if (!Number.isFinite(subtotal) || subtotal < 0) {
      return {
        success: false,
        message: "Không thể tính tổng tiền đơn hàng."
      };
    }

    const total = subtotal;
    const createdAt = new Date().toISOString();
    const order = new Order({
      id: this.createOrderId(),
      customerName,
      customerPhone,
      deliveryAddress,
      deliveryNote,
      items: snapshotItems,
      subtotal,
      total,
      status: "pending",
      createdAt
    });

    if (typeof this.orderRepository?.addOrder !== "function") {
      return {
        success: false,
        message: "Chức năng lưu đơn hàng hiện không khả dụng."
      };
    }

    const saved = this.orderRepository.addOrder(order);

    if (!saved) {
      return {
        success: false,
        message: "Không thể lưu đơn hàng. Vui lòng thử lại."
      };
    }

    const cartCleared =
      typeof this.cartService?.clearCart === "function"
      && this.cartService.clearCart()?.success === true;

    return {
      success: true,
      order,
      cartCleared,
      message: cartCleared
        ? "Đặt hàng thành công."
        : "Đơn hàng đã được lưu, nhưng giỏ hàng chưa thể xóa."
    };
  }

  createOrderId() {
    if (
      typeof globalThis.crypto?.randomUUID === "function"
    ) {
      return `PZ-${globalThis.crypto.randomUUID()}`;
    }

    return `PZ-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
