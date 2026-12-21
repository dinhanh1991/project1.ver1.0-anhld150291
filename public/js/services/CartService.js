export class CartService {
  constructor(cartRepository) {
    this.cartRepository = cartRepository;
  }

  addProduct(product, quantity = 1) {
    if (!product || typeof product.id !== "string" || !product.id.trim()) {
      return {
        success: false,
        message: "Không thể thêm sản phẩm không hợp lệ."
      };
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return {
        success: false,
        message: "Số lượng sản phẩm phải từ 1 đến 99."
      };
    }

    const items = this.cartRepository.getItems();
    const existingItem = items.find(item => item.productId === product.id);

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > 99) {
        return {
          success: false,
          message: "Mỗi sản phẩm chỉ được đặt tối đa 99 chiếc."
        };
      }

      existingItem.quantity = newQuantity;
    } else {
      items.push({ productId: product.id, quantity });
    }

    const saved = this.cartRepository.saveItems(items);

    if (!saved) {
      return {
        success: false,
        message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại."
      };
    }

    return {
      success: true,
      itemCount: this.getItemCount()
    };
  }

  updateQuantity(productId, quantity) {
    if (typeof productId !== "string" || !productId.trim()) {
      return {
        success: false,
        message: "Mã sản phẩm không hợp lệ."
      };
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return {
        success: false,
        message: "Số lượng sản phẩm phải từ 1 đến 99."
      };
    }

    const items = this.cartRepository.getItems();
    const item = items.find(item => item.productId === productId);

    if (!item) {
      return {
        success: false,
        message: "Sản phẩm không tồn tại trong giỏ hàng."
      };
    }

    item.quantity = quantity;

    const saved = this.cartRepository.saveItems(items);

    if (!saved) {
      return {
        success: false,
        message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại."
      };
    }

    return {
      success: true,
      itemCount: this.getItemCount()
    };
  }

  removeProduct(productId) {
    if (typeof productId !== "string" || !productId.trim()) {
      return {
        success: false,
        message: "Mã sản phẩm không hợp lệ."
      };
    }

    const items = this.cartRepository.getItems();
    const updatedItems = items.filter(item => item.productId !== productId);

    if (updatedItems.length === items.length) {
      return {
        success: false,
        message: "Sản phẩm không tồn tại trong giỏ hàng."
      };
    }

    const saved = this.cartRepository.saveItems(updatedItems);

    if (!saved) {
      return {
        success: false,
        message: "Trình duyệt không thể lưu giỏ hàng. Vui lòng thử lại."
      };
    }

    return {
      success: true,
      itemCount: this.getItemCount()
    };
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

  getItems() {
    return this.cartRepository.getItems();
  }

  getItemCount() {
    return this.getItems()
      .reduce((total, item) => total + item.quantity, 0);
  }
}
