import { products } from "../data/products.js";
import { CartRepository } from "../repositories/CartRepository.js";
import { CartService } from "../services/CartService.js";

const cartService = new CartService(new CartRepository());
const params = new URLSearchParams(window.location.search);
const productId = params.get("productId");
const product = products.find(item => item.id === productId);

const detailSection = document.querySelector("#product-detail");
const notFoundSection = document.querySelector("#product-not-found");
const relatedSection = document.querySelector("#related-section");

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0
});

const categoryBackgrounds = {
  seafood: "linear-gradient(135deg,#E9A09A,#C62828)",
  meat: "linear-gradient(135deg,#F3C5A2,#A95A3A)",
  chicken: "linear-gradient(135deg,#FBE3B1,#E5A84B)",
  vegetarian: "linear-gradient(135deg,#C9DDBB,#658D56)",
  spicy: "linear-gradient(135deg,#F6B5A7,#C94B35)"
};

function updateHeaderCart(itemCount) {
  document.querySelectorAll("[data-cart-count]").forEach(counter => {
    counter.textContent = String(itemCount);
  });
  document.querySelectorAll(".header-cart").forEach(link => {
    link.setAttribute("aria-label", "Giỏ hàng, hiện có " + itemCount + " sản phẩm");
  });
}

function createRelatedCard(relatedProduct) {
  const article = document.createElement("article");
  article.className = "related-card";

  const visual = document.createElement("div");
  visual.className = "related-card-visual";
  visual.style.setProperty("--related-background", categoryBackgrounds[relatedProduct.category] || "#FFF3C4");
  visual.setAttribute("role", "img");
  const image = document.createElement("img");
  image.src = relatedProduct.image;
  image.alt = relatedProduct.imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  visual.append(image);

  const body = document.createElement("div");
  body.className = "related-card-body";

  const category = document.createElement("p");
  category.className = "related-card-category";
  category.textContent = relatedProduct.categoryLabel;

  const title = document.createElement("h3");
  const link = document.createElement("a");
  link.href = "./product.html?productId=" + encodeURIComponent(relatedProduct.id);
  link.textContent = relatedProduct.name;
  title.append(link);

  const price = document.createElement("p");
  price.className = "related-card-price";
  price.textContent = currencyFormatter.format(relatedProduct.price);

  body.append(category, title, price);
  article.append(visual, body);
  return article;
}

function renderRelatedProducts(currentProduct) {
  const otherProducts = products
    .filter(item => item.id !== currentProduct.id)
    .sort((a, b) => {
      const sameCategoryA = a.category === currentProduct.category ? 0 : 1;
      const sameCategoryB = b.category === currentProduct.category ? 0 : 1;
      return sameCategoryA - sameCategoryB || a.sortOrder - b.sortOrder;
    })
    .slice(0, 3);

  document.querySelector("#related-products").replaceChildren(
    ...otherProducts.map(createRelatedCard)
  );
  relatedSection.hidden = otherProducts.length === 0;
}

function showProduct(productData) {
  document.title = productData.name + " | 1Pizza 365";
  document.querySelector("#breadcrumb-product").textContent = productData.name;
  document.querySelector("#product-category").textContent = productData.categoryLabel.toUpperCase();
  document.querySelector("#product-name").textContent = productData.name;
  document.querySelector("#product-description").textContent = productData.description;
  document.querySelector("#product-price").textContent = currencyFormatter.format(productData.price);

  const visual = document.querySelector("#product-visual");
  visual.style.setProperty("--product-background", categoryBackgrounds[productData.category] || "#FFF3C4");
  const productImage = document.createElement("img");
  productImage.className = "product-visual-image";
  productImage.src = productData.image;
  productImage.alt = productData.imageAlt;
  productImage.loading = "eager";
  productImage.decoding = "async";
  document.querySelector("#product-visual-icon").replaceWith(productImage);

  const decreaseButton = document.querySelector("#decrease-quantity");
  const increaseButton = document.querySelector("#increase-quantity");
  const quantityOutput = document.querySelector("#quantity-value");
  const addButton = document.querySelector("#add-to-cart");
  const feedback = document.querySelector("#product-feedback");
  let quantity = 1;

  function renderQuantity() {
    quantityOutput.textContent = String(quantity);
    decreaseButton.disabled = quantity <= 1;
    increaseButton.disabled = quantity >= 99;
  }

  decreaseButton.addEventListener("click", () => {
    if (quantity > 1) quantity -= 1;
    renderQuantity();
  });

  increaseButton.addEventListener("click", () => {
    if (quantity < 99) quantity += 1;
    renderQuantity();
  });

  addButton.disabled = false;
  addButton.addEventListener("click", () => {
    const result = cartService.addProduct(productData, quantity);
    if (!result.success) {
      feedback.textContent = result.message;
      feedback.dataset.status = "error";
      return;
    }

    updateHeaderCart(result.itemCount);
    feedback.textContent = "Đã thêm " + quantity + " " + productData.name + " vào giỏ hàng.";
    feedback.dataset.status = "success";
  });

  renderQuantity();
  renderRelatedProducts(productData);
}

if (!product) {
  detailSection.hidden = true;
  relatedSection.hidden = true;
  notFoundSection.hidden = false;
} else {
  showProduct(product);
}
