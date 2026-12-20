export class CartService {
  constructor(cartRepository) {
    this.cartRepository = cartRepository;
  }

  addProduct(product) {
    if (!product || typeof product.id !== "string" || !product.id) {
      return { success: false, message: "Không thể thêm sản phẩm không hợp lệ." };
    }

    const items = this.cartRepository.getItems();
    const existingItem = items.find(item => item.productId === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      items.push({ productId: product.id, quantity: 1 });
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
}