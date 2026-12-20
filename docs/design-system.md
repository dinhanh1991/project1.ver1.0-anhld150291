# 1Pizza 365 — Định hướng Design System

- **Tài liệu:** Nguyên tắc giao diện và Design Tokens
- **Phiên bản:** 1.0
- **Trạng thái:** Định hướng đã được người dùng phê duyệt; thông số là đề xuất ban đầu
- **Phạm vi:** Phase 1
- **Tài liệu liên quan:** [Wireframe](./wireframes.md), [Sitemap và User Flow](./sitemap-user-flow.md)

## 1. Định hướng thương hiệu

1Pizza 365 theo phong cách thương hiệu pizza hiện đại, nổi bật, thân thiện và dễ sử dụng.

### Quyết định đã chốt

- Nền giao diện sáng.
- Đỏ là màu nhận diện chính.
- Vàng là màu nhấn.
- Thiết kế độc lập; không sao chép logo, bố cục đặc trưng, hình ảnh, nội dung hoặc nhận diện của thương hiệu pizza khác.
- Toàn bộ nội dung hướng tới khách hàng hiển thị bằng tiếng Việt.

### Tính cách thương hiệu

- Năng động, gần gũi, ngon miệng và đáng tin cậy.
- Hình ảnh sản phẩm là trọng tâm; tránh trang trí dày đặc làm giảm khả năng đọc.
- CTA rõ ràng, ưu tiên hành động xem thực đơn, thêm giỏ và đặt hàng.

## 2. Bảng màu đề xuất

Các mã màu dưới đây là token khởi đầu để thử nghiệm trên wireframe độ trung thực cao; có thể tinh chỉnh sau khi kiểm tra độ tương phản và hình ảnh thực tế.

| Token | Giá trị | Vai trò |
|---|---|---|
| `--color-brand-primary` | `#C62828` | Đỏ thương hiệu; CTA chính, liên kết quan trọng |
| `--color-brand-primary-hover` | `#A91F1F` | Trạng thái hover/active của đỏ |
| `--color-brand-accent` | `#FFC928` | Vàng nhấn; nhãn ưu đãi, điểm nhấn nhỏ |
| `--color-brand-accent-soft` | `#FFF3C4` | Nền nhấn nhẹ |
| `--color-background` | `#FFFFFF` | Nền chính |
| `--color-surface` | `#FFFDF9` | Bề mặt thẻ và khu vực phụ |
| `--color-text-primary` | `#242424` | Nội dung chính |
| `--color-text-secondary` | `#666666` | Nội dung phụ |
| `--color-border` | `#E7E2DC` | Viền và đường phân cách |
| `--color-success` | `#247A45` | Thành công |
| `--color-error` | `#B42318` | Lỗi xác thực |
| `--color-warning` | `#8A5700` | Cảnh báo |

Không dùng chữ trắng nhỏ trên nền vàng nếu độ tương phản không đạt. Nút vàng nên dùng chữ tối. Đỏ và vàng không được dùng làm nền cho mọi thành phần; cần giữ khoảng trắng và nền trung tính.

## 3. Typography

- Ưu tiên font sans-serif hỗ trợ đầy đủ tiếng Việt và dấu.
- Đề xuất ban đầu: Be Vietnam Pro; cần kiểm tra tải font và phương án fallback.
- Tiêu đề có độ đậm rõ ràng; nội dung đoạn văn dễ đọc, không dùng quá nhiều kiểu chữ.
- Không dùng chữ in hoa toàn bộ cho đoạn văn dài.

Phân cấp tham khảo:
- H1: tiêu đề chính của trang.
- H2: tiêu đề từng khu vực.
- H3: tên thẻ sản phẩm hoặc nhóm nội dung.
- Body: mô tả, thông tin và hướng dẫn.
- Caption: nhãn phụ, thông tin bổ sung.

## 4. Spacing và bố cục

Dùng thang spacing nhất quán theo bội số 4 hoặc 8 px. Các giá trị khởi đầu:

| Token | Giá trị |
|---|---:|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 48px |
| `--space-8` | 64px |

- Nội dung Desktop căn giữa trong vùng chứa có chiều rộng tối đa hợp lý.
- Khoảng cách giữa các section phải đủ thoáng.
- Mobile giảm padding ngang nhưng không để nội dung sát mép màn hình.

## 5. Thành phần giao diện

### Nút

- Nút chính: nền đỏ, chữ trắng, dùng cho hành động quan trọng như **Đặt pizza ngay**, **Thêm vào giỏ hàng**, **Xác nhận đặt hàng demo**.
- Nút phụ: nền sáng hoặc trong suốt, viền trung tính.
- Nút nhấn vàng: chữ tối, chỉ dùng khi phù hợp với phân cấp hành động.
- Có trạng thái hover, focus-visible, active và disabled rõ ràng.

### Thẻ sản phẩm

Mỗi thẻ cần có:
- Ảnh pizza.
- Tên sản phẩm.
- Mô tả ngắn nếu cần.
- Giá bán.
- Nút **Xem chi tiết** hoặc **Thêm vào giỏ hàng**.

Ảnh cần có tỷ lệ nhất quán, không méo; nội dung và nút không bị lệch giữa các thẻ.

### Biểu mẫu

- Nhãn tiếng Việt luôn hiển thị, không chỉ dùng placeholder.
- Đánh dấu trường bắt buộc.
- Hiển thị lỗi gần trường tương ứng.
- Giữ lại dữ liệu khi validation thất bại.
- Có trạng thái focus rõ và thông báo có thể đọc bằng công nghệ hỗ trợ.

### Thông báo

- Dùng nội dung ngắn, cụ thể và tiếng Việt.
- Không chỉ dùng màu để phân biệt thành công/lỗi.
- Phân biệt rõ kết quả đặt hàng mô phỏng với đơn hàng thật.

## 6. Quy tắc ngôn ngữ

Toàn bộ giao diện khách hàng dùng tiếng Việt tự nhiên, nhất quán. Ví dụ nhãn được chuẩn hóa:

| Không hiển thị | Hiển thị |
|---|---|
| Home | Trang chủ |
| Menu | Thực đơn |
| Combos | Combo |
| About | Giới thiệu |
| Contact | Liên hệ |
| Cart | Giỏ hàng |
| Checkout | Đặt hàng |
| Order Result | Kết quả đặt hàng |
| Add to cart | Thêm vào giỏ hàng |
| Continue shopping | Tiếp tục mua sắm |
| Proceed to checkout | Tiến hành đặt hàng |
| Full name | Họ và tên |
| Phone | Số điện thoại |
| Delivery address | Địa chỉ giao hàng |
| Submit | Gửi thông tin |

Tên class, biến, hàm, file và API trong mã nguồn có thể dùng tiếng Anh theo quy ước lập trình; yêu cầu tiếng Việt áp dụng cho nội dung hiển thị tới khách hàng.

## 7. Hình ảnh và tính độc lập thương hiệu

- Ưu tiên ảnh sản phẩm có bản quyền phù hợp hoặc ảnh tự tạo/tự chụp được phép sử dụng.
- Không lấy logo, mascot, bao bì hoặc ảnh nhận diện từ thương hiệu pizza khác.
- Không tái tạo một bố cục đặc trưng chỉ bằng cách đổi màu.
- Dùng phong cách chụp ảnh, icon và minh họa nhất quán với 1Pizza 365.
- Văn bản quảng bá phải được viết riêng cho thương hiệu dự án.

## 8. Responsive và khả năng truy cập

- Thiết kế Mobile-first cho các thành phần tương tác.
- Đảm bảo thao tác cảm ứng dễ dàng, không phụ thuộc hover.
- Duy trì độ tương phản văn bản phù hợp.
- Có focus-visible cho bàn phím.
- Dùng nhãn form, alt ảnh có ý nghĩa và cấu trúc heading hợp lý.
- Tôn trọng `prefers-reduced-motion` nếu có hiệu ứng chuyển động.

## 9. Tiêu chí nghiệm thu Design System

- [ ] Đỏ là màu nhận diện chính; vàng là màu nhấn.
- [ ] Nền sáng và nội dung có độ tương phản tốt.
- [ ] Font hiển thị tiếng Việt đầy đủ, không lỗi dấu.
- [ ] Các nút, thẻ, form và thông báo có quy tắc nhất quán.
- [ ] Nội dung khách hàng nhìn thấy hoàn toàn bằng tiếng Việt.
- [ ] Không sao chép tài sản hoặc nhận diện của thương hiệu khác.
- [ ] Các token được triển khai tập trung trong CSS custom properties.
