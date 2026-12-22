import { products, productCategories } from "../data/products.js";
import { CartRepository } from "../repositories/CartRepository.js";
import { CartService } from "../services/CartService.js";

const cartService = new CartService(new CartRepository());

const productGrid = document.querySelector("#product-grid");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-products");
const searchInput = document.querySelector("#search-products");
const clearSearchButton = document.querySelector("#clear-search");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const emptyStateTitle = document.querySelector("#empty-state-title");
const emptyStateMessage = document.querySelector("#empty-state-message");
const clearFilterButton = document.querySelector("#clear-filter");
const cartFeedback = document.querySelector("#cart-feedback");

const validCategoryIds = new Set(productCategories.map(category => category.id));
const params = new URLSearchParams(window.location.search);
const requestedCategory = params.get("category");
let activeCategory = validCategoryIds.has(requestedCategory) ? requestedCategory : "all";
let searchQuery = params.get("search") ?? "";

searchInput.value = searchQuery;

const currencyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0
});

function getVisibleProducts() {
  let filteredProducts = activeCategory === "all"
    ? [...products]
    : products.filter(product => product.category === activeCategory);

  const normalizedQuery = normalizeSearch(searchQuery);
  if (normalizedQuery) {
    filteredProducts = filteredProducts.filter(product =>
      normalizeSearch(product.name).includes(normalizedQuery)
    );
  }

  switch (sortSelect.value) {
    case "price-asc":
      return filteredProducts.sort((a, b) => a.price - b.price);
    case "price-desc":
      return filteredProducts.sort((a, b) => b.price - a.price);
    case "name-asc":
      return filteredProducts.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    default:
      return filteredProducts.sort((a, b) => a.sortOrder - b.sortOrder);
  }
}

function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .trim();
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "catalog-product-card";

  const visual = document.createElement("div");
  visual.className = "catalog-product-visual";
  visual.style.setProperty("--visual-background", product.category === "seafood" ? "linear-gradient(135deg,#E9A09A,#C62828)" :
    product.category === "meat" ? "linear-gradient(135deg,#F3C5A2,#A95A3A)" :
    product.category === "chicken" ? "linear-gradient(135deg,#FBE3B1,#E5A84B)" :
    product.category === "vegetarian" ? "linear-gradient(135deg,#C9DDBB,#658D56)" :
    "linear-gradient(135deg,#F6B5A7,#C94B35)");
  visual.setAttribute("role", "img");
  visual.setAttribute("aria-label", product.visualLabel);

  const visualIcon = document.createElement("span");
  visualIcon.setAttribute("aria-hidden", "true");
  visualIcon.textContent = product.visual;
  visual.append(visualIcon);

  if (product.badge) {
    const badge = document.createElement("small");
    badge.textContent = product.badge;
    visual.append(badge);
  }

  const body = document.createElement("div");
  body.className = "catalog-product-body";

  const category = document.createElement("p");
  category.className = "catalog-product-category";
  category.textContent = product.categoryLabel;

  const title = document.createElement("h3");
  const detailLink = document.createElement("a");
  detailLink.href = "./product.html?productId=" + encodeURIComponent(product.id);
  detailLink.textContent = product.name;
  title.append(detailLink);

  const description = document.createElement("p");
  description.className = "catalog-product-description";
  description.textContent = product.description;

  const bottom = document.createElement("div");
  bottom.className = "catalog-product-bottom";

  const price = document.createElement("span");
  price.className = "catalog-product-price";
  price.textContent = currencyFormatter.format(product.price);

  const actions = document.createElement("div");
  actions.className = "catalog-product-actions";

  const detailAction = document.createElement("a");
  detailAction.className = "catalog-product-link";
  detailAction.href = detailLink.href;
  detailAction.textContent = "Xem chi tiết";

  const addAction = document.createElement("button");
  addAction.className = "catalog-product-add";
  addAction.type = "button";
  addAction.dataset.addProduct = product.id;
  addAction.textContent = "Thêm +";

  actions.append(detailAction, addAction);
  bottom.append(price, actions);
  body.append(category, title, description, bottom);
  article.append(visual, body);
  return article;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  productGrid.replaceChildren(...visibleProducts.map(createProductCard));
  resultCount.textContent = "Đang hiển thị " + visibleProducts.length + " / " + products.length + " sản phẩm";
  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;
  clearSearchButton.hidden = searchQuery.trim().length === 0;

  if (visibleProducts.length === 0) {
    emptyStateTitle.textContent = searchQuery.trim()
      ? "Không tìm thấy sản phẩm"
      : "Không tìm thấy pizza phù hợp";
    emptyStateMessage.textContent = searchQuery.trim()
      ? `Không có sản phẩm nào tên khớp với "${searchQuery.trim()}".`
      : "Hãy thử tìm kiếm hoặc chọn danh mục khác để khám phá thêm.";
  }
}

function setActiveCategory(categoryId, updateUrl = true) {
  if (!validCategoryIds.has(categoryId)) return;
  activeCategory = categoryId;

  categoryFilter.querySelectorAll("[data-category]").forEach(button => {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (updateUrl) {
    const nextUrl = new URL(window.location.href);
    if (activeCategory === "all") nextUrl.searchParams.delete("category");
    else nextUrl.searchParams.set("category", activeCategory);
    window.history.replaceState({}, "", nextUrl);
  }

  renderProducts();
}

categoryFilter.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setActiveCategory(button.dataset.category);
});

sortSelect.addEventListener("change", renderProducts);

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  const nextUrl = new URL(window.location.href);
  if (searchQuery.trim()) nextUrl.searchParams.set("search", searchQuery);
  else nextUrl.searchParams.delete("search");
  window.history.replaceState({}, "", nextUrl);
  renderProducts();
});

clearSearchButton.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.delete("search");
  window.history.replaceState({}, "", nextUrl);
  searchInput.focus();
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-product]");
  if (!addButton) return;

  const product = products.find(item => item.id === addButton.dataset.addProduct);
  const result = cartService.addProduct(product);
  if (!result.success) {
    cartFeedback.textContent = result.message;
    cartFeedback.dataset.status = "error";
    return;
  }

  document.querySelectorAll("[data-cart-count]").forEach(counter => {
    counter.textContent = String(result.itemCount);
  });
  document.querySelectorAll(".header-cart").forEach(link => {
    link.setAttribute("aria-label", "Giỏ hàng, hiện có " + result.itemCount + " sản phẩm");
  });
  cartFeedback.textContent = "Đã thêm " + product.name + " vào giỏ hàng.";
  cartFeedback.dataset.status = "success";
});
clearFilterButton.addEventListener("click", () => {
  sortSelect.value = "recommended";
  searchQuery = "";
  searchInput.value = "";
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.delete("search");
  window.history.replaceState({}, "", nextUrl);
  setActiveCategory("all");
});

setActiveCategory(activeCategory, false);
