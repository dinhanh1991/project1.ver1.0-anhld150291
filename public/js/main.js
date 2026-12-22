import { CartRepository } from "./repositories/CartRepository.js";
import { CartService } from "./services/CartService.js";
import {
  hasMinLength,
  isRequired,
  isValidEmail,
  isValidVietnamesePhone
} from "./utils/validation.js";

const cartService = new CartService(new CartRepository());

function updateCartCount() {
  const itemCount = cartService.getItemCount();
  document.querySelectorAll("[data-cart-count]").forEach(counter => {
    counter.textContent = String(itemCount);
  });
  document.querySelectorAll(".header-cart").forEach(link => {
    link.setAttribute("aria-label", "Giỏ hàng, hiện có " + itemCount + " sản phẩm");
  });
}

updateCartCount();
window.addEventListener("storage", updateCartCount);
window.addEventListener("cart-updated", updateCartCount);

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  const menuLabel = menuToggle.querySelector(".sr-only");
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    const label = isExpanded ? "Mở menu điều hướng" : "Đóng menu điều hướng";
    if (menuLabel) menuLabel.textContent = label;
    menuToggle.setAttribute("aria-label", label);
    navigation.classList.toggle("is-open", !isExpanded);
  });
  navigation.addEventListener("click", event => {
    if (event.target.closest("a")) {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      if (menuLabel) menuLabel.textContent = "Mở menu điều hướng";
      menuToggle.setAttribute("aria-label", "Mở menu điều hướng");
    }
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const fields = [
    {
      name: "name",
      validate: value => !isRequired(value)
        ? "Vui lòng nhập họ và tên."
        : !hasMinLength(value, 2)
          ? "Vui lòng nhập ít nhất 2 ký tự."
          : ""
    },
    {
      name: "email",
      validate: value => !isRequired(value)
        ? "Vui lòng nhập địa chỉ thư điện tử."
        : !isValidEmail(value)
          ? "Vui lòng nhập địa chỉ thư điện tử hợp lệ."
          : ""
    },
    {
      name: "phone",
      validate: value => !isRequired(value)
        ? "Vui lòng nhập số điện thoại."
        : !isValidVietnamesePhone(value)
          ? "Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 chữ số, bắt đầu bằng 0)."
          : ""
    },
    {
      name: "message",
      validate: value => !isRequired(value)
        ? "Vui lòng nhập nội dung lời nhắn."
        : !hasMinLength(value, 10)
          ? "Nội dung cần có ít nhất 10 ký tự."
          : ""
    }
  ];

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let isValid = true;

    fields.forEach(field => {
      const input = contactForm.elements[field.name];
      const error = document.querySelector("#contact-" + field.name + "-error");
      const message = field.validate(input.value);
      input.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
      if (message) isValid = false;
    });

    const feedback = document.querySelector("#contact-feedback");
    if (!isValid) {
      feedback.textContent = "Vui lòng kiểm tra lại các thông tin được đánh dấu.";
      feedback.style.color = "var(--color-error)";
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    feedback.textContent = "Thông tin hợp lệ. Đây là bản thử nghiệm: lời nhắn chưa được gửi hoặc lưu lại.";
    feedback.style.color = "var(--color-success)";
    contactForm.reset();
    fields.forEach(field => {
      contactForm.elements[field.name].removeAttribute("aria-invalid");
      document.querySelector("#contact-" + field.name + "-error").textContent = "";
    });
  });
}
