export class CartService {
  constructor(cartRepository) {
    this.cartRepository = cartRepository;
  }

  addProduct(product, quantity = 1) {
    if (!product || typeof product.id !== "string" || !product.id) {
      return { success: false, message: "Không thể thêm sản phẩm không hợp lệ." };
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return { success: false, message: "Số lượng sản phẩm không hợp lệ." };
    }

    const items = this.cartRepository.getItems();
    const existingItem = items.find(item => item.productId === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.push({ productId: product.id, quantity });
    }

    const saved = this.cartRepository.saveItems(items);
    if (!saved) {
      return { success: false, message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại." };
    }

    return { success: true, itemCount: this.getItemCount() };
  }

  getItemCount() {
    return this.cartRepository.getItems().reduce((total, item) => total + item.quantity, 0);
  }
  updateQuantity(productId, quantity) {
    if (typeof productId !== "string" || !productId.trim()) {
      return { success: false, message: "Mã sản phẩm không hợp lệ." };
    }
    if (!Number.isInteger(quantity) || quantity < 1|| quantity >= 100) {
      return { success: false, message: "Số lượng sản phẩm không hợp lệ." };
    }
    const items = this.cartRepository.getItems();
    const item = items.find(item => item.productId === productId);

    if (!item) {
      return { success: false, message: "Sản phẩm không tồn tại trong giỏ hàng." };
    }
    item.quantity = quantity;
    const saved = this.cartRepository.saveItems(items);
    if (!saved) {
      return { success: false, message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại." };
    }

    return { success: true, itemCount: this.getItemCount() };
  }
  removeCartItem(productId) {
    if (typeof productId !== "string" || !productId.trim()) {
        return { success: false, message: "Mã sản phẩm không hợp lệ." };
      }
      const items = this.cartRepository.getItems();
      const exists = items.some(item => item.productId === productId);

      if (!exists) {
        return {
          success: false,
          message: "Sản phẩm không tồn tại trong giỏ hàng."
        };
      }
      const updatedItems = items.filter(item => item.productId !== productId);
      const saved = this.cartRepository.saveItems(updatedItems);
      if (!saved) {
        return { success: false, message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại." };
      }
      return { success: true, itemCount: this.getItemCount() };
    }
    clearCart() {
    const saved = this.cartRepository.saveItems([]);

    if (!saved) {
      return {
        success: false,
        message: "Không thể xóa giỏ hàng. Vui lòng thử lại."
      };
    }

    return {
      success: true,
      itemCount: 0
    };
  }
}
