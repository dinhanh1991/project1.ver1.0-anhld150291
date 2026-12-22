/**
 * Các hàm kiểm tra dữ liệu dùng chung cho biểu mẫu.
 * Không thao tác DOM và không chứa thông báo giao diện.
 */

export function isRequired(value) {
    return String(value ?? "").trim().length > 0;
}

export function hasMinLength(value, minLength) {
    return String(value ?? "").trim().length >= minLength;
}

export function normalizePhone(value) {
    const phone = String(value ?? "").replace(/[\s().-]/g, "");
    return phone.startsWith("+84") ? "0" + phone.slice(3) : phone;
}

export function isValidVietnamesePhone(value) {
    return /^0\d{9}$/.test(normalizePhone(value));
}

export function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim());
}
