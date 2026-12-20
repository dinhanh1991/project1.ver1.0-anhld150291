# 1Pizza 365 — Wireframe giao diện Desktop và Mobile

- **Tài liệu:** Khung bố cục và cấu trúc giao diện
- **Phiên bản:** 1.2
- **Trạng thái:** Hoàn thiện wireframe độ trung thực cao cho Trang chủ, Thực đơn và Giỏ hàng
- **Phạm vi:** Phase 1
- **Tài liệu liên quan:** [Yêu cầu](./requirements.md), [Kiến trúc phần mềm](./architecture.md), [Sitemap và User Flow](./sitemap-user-flow.md), [Design System](./design-system.md)

## 1. Định hướng giao diện đã thống nhất

- Phong cách thương hiệu pizza hiện đại, nổi bật, thân thiện và dễ nhận diện.
- Nền sáng; màu đỏ là màu nhận diện chính; màu vàng là màu nhấn.
- Không sao chép bố cục, hình ảnh, nội dung, logo hoặc nhận diện của thương hiệu pizza hiện có.
- **Toàn bộ nội dung hiển thị cho khách hàng bằng tiếng Việt:** menu, tiêu đề, nút, nhãn biểu mẫu, thông báo, trạng thái, lỗi xác thực và nội dung chân trang.
- Tên thương hiệu **1Pizza 365**, tên sản phẩm và mã tham chiếu có thể giữ nguyên theo quy ước.
- Wireframe xác định cấu trúc và thứ tự nội dung; màu sắc, font chữ, hình ảnh và thông số hoàn chỉnh được quy định trong Design System.
- Dùng HTML semantic; bố cục Desktop ưu tiên lưới nhiều cột, Mobile ưu tiên một cột và thao tác cảm ứng thuận tiện.

## 2. Thanh điều hướng dùng chung

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│  1PIZZA 365       Trang chủ  Thực đơn  Combo  Giới thiệu  Liên hệ  Giỏ hàng│
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────────┐
│  1PIZZA 365          [Giỏ hàng 0] │
│                         [☰ Menu] │
└──────────────────────────────────┘
```

Menu Mobile mở/đóng bằng nút có nhãn truy cập rõ ràng; các liên kết giống điều hướng Desktop.

## 3. Trang chủ

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ HERO                                                                       │
│ [Tiêu đề nổi bật + mô tả + nút Đặt pizza ngay]      [Ảnh pizza chủ đạo]   │
├────────────────────────────────────────────────────────────────────────────┤
│ 4 ĐIỂM NỔI BẬT                                                             │
│ [Ưu điểm 1]       [Ưu điểm 2]       [Ưu điểm 3]       [Ưu điểm 4]          │
├────────────────────────────────────────────────────────────────────────────┤
│ COMBO ƯU ĐÃI                                                               │
│ [Combo S]                  [Combo M]                  [Combo L]            │
├────────────────────────────────────────────────────────────────────────────┤
│ THỰC ĐƠN PIZZA                                                             │
│ [Tất cả] [Hải sản] [Thịt] [Rau củ] [Cay]                                   │
│ [Thẻ pizza]             [Thẻ pizza]             [Thẻ pizza]                │
│ [Thẻ pizza]             [Thẻ pizza]             [Thẻ pizza]                │
│                         [Xem toàn bộ thực đơn]                             │
├────────────────────────────────────────────────────────────────────────────┤
│ CÂU CHUYỆN 1PIZZA 365                                                      │
│ [Ảnh thương hiệu]                         [Nội dung giới thiệu]            │
├────────────────────────────────────────────────────────────────────────────┤
│ LIÊN HỆ                                                                    │
│ [Thông tin cửa hàng]                     [Họ tên / Email / Nội dung / Gửi]│
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ THANH ĐIỀU HƯỚNG             │
├──────────────────────────────┤
│ HERO                         │
│ Tiêu đề chính                │
│ Nội dung giới thiệu          │
│ [Đặt pizza ngay]             │
│ [Ảnh pizza]                  │
├──────────────────────────────┤
│ VÌ SAO CHỌN 1PIZZA 365?      │
│ [Ưu điểm 1]                  │
│ [Ưu điểm 2]                  │
│ [Ưu điểm 3]                  │
│ [Ưu điểm 4]                  │
├──────────────────────────────┤
│ COMBO ƯU ĐÃI                 │
│ [Combo S]                    │
│ [Combo M]                    │
│ [Combo L]                    │
├──────────────────────────────┤
│ THỰC ĐƠN PIZZA               │
│ [Danh mục cuộn ngang]        │
│ [Thẻ pizza]                  │
│ [Thẻ pizza]                  │
│ [Thẻ pizza]                  │
│ [Xem toàn bộ thực đơn]       │
├──────────────────────────────┤
│ CÂU CHUYỆN THƯƠNG HIỆU       │
│ [Ảnh]                        │
│ [Nội dung]                   │
├──────────────────────────────┤
│ LIÊN HỆ                      │
│ [Họ và tên]                  │
│ [Email]                      │
│ [Nội dung]                   │
│ [Gửi liên hệ]                │
├──────────────────────────────┤
│ CHÂN TRANG                   │
└──────────────────────────────┘
```

## 4. Trang thực đơn

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ THỰC ĐƠN PIZZA                                                             │
│ Khám phá các loại pizza của 1Pizza 365                                     │
│ [Tất cả] [Hải sản] [Thịt] [Rau củ] [Cay]                                   │
│                                                                            │
│ [Thẻ sản phẩm]       [Thẻ sản phẩm]       [Thẻ sản phẩm]                   │
│ [Thẻ sản phẩm]       [Thẻ sản phẩm]       [Thẻ sản phẩm]                   │
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ THANH ĐIỀU HƯỚNG             │
├──────────────────────────────┤
│ THỰC ĐƠN PIZZA               │
│ [Danh mục cuộn ngang]        │
│ [Thẻ sản phẩm]               │
│ [Thẻ sản phẩm]               │
│ [Thẻ sản phẩm]               │
│ [Thẻ sản phẩm]               │
├──────────────────────────────┤
│ CHÂN TRANG                   │
└──────────────────────────────┘
```

## 5. Trang chi tiết pizza

Đường dẫn: `product.html?productId={id}`

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ Trang chủ / Thực đơn / Tên pizza                                           │
│                                                                            │
│ [Ảnh pizza lớn]              TÊN PIZZA                                     │
│                              Mô tả sản phẩm                                │
│                              Giá bán                                       │
│                              [ - ] [ 1 ] [ + ]                             │
│                              [Thêm vào giỏ hàng]                           │
│                              [Tiếp tục xem thực đơn]                       │
├────────────────────────────────────────────────────────────────────────────┤
│ CÓ THỂ BẠN CŨNG THÍCH                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ THANH ĐIỀU HƯỚNG             │
├──────────────────────────────┤
│ Trang chủ / Thực đơn         │
│ [Ảnh pizza]                  │
│ TÊN PIZZA                    │
│ Mô tả sản phẩm               │
│ Giá bán                      │
│ [ - ] [ 1 ] [ + ]             │
│ [Thêm vào giỏ hàng]          │
│ CÓ THỂ BẠN CŨNG THÍCH        │
├──────────────────────────────┤
│ CHÂN TRANG                   │
└──────────────────────────────┘
```

Nếu thiếu hoặc không tìm thấy `productId`, hiển thị thông báo **Không tìm thấy sản phẩm** và liên kết **Quay lại thực đơn**.

## 6. Trang giỏ hàng

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ GIỎ HÀNG CỦA BẠN                                                           │
│ [Ảnh] Tên pizza       [ - ] [SL] [ + ]       Đơn giá       [Xóa]           │
│ [Ảnh] Tên pizza       [ - ] [SL] [ + ]       Đơn giá       [Xóa]           │
│                                                                            │
│ [Tiếp tục mua sắm]                              Tạm tính                   │
│                                                 Tổng cộng                  │
│                                                 [Tiến hành đặt hàng]       │
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ THANH ĐIỀU HƯỚNG             │
├──────────────────────────────┤
│ GIỎ HÀNG CỦA BẠN             │
│ [Ảnh] Tên pizza              │
│       Đơn giá                │
│       [ - ] [SL] [ + ]       │
│       [Xóa sản phẩm]         │
│ [Ảnh] Tên pizza              │
│       Đơn giá                │
│       [ - ] [SL] [ + ]       │
│       [Xóa sản phẩm]         │
│ [Tiếp tục mua sắm]           │
│ Tạm tính                     │
│ Tổng cộng                    │
│ [Tiến hành đặt hàng]         │
├──────────────────────────────┤
│ CHÂN TRANG                   │
└──────────────────────────────┘
```

Trạng thái giỏ hàng trống: hiển thị **Giỏ hàng của bạn đang trống** và nút **Khám phá thực đơn**. Không cho phép tiến hành đặt hàng khi giỏ trống.

## 7. Trang đặt hàng

### Desktop
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│ THÔNG TIN ĐẶT HÀNG                                                         │
│                                                                            │
│ THÔNG TIN KHÁCH HÀNG                    ĐƠN HÀNG CỦA BẠN                   │
│ [Họ và tên]                             Pizza × số lượng                   │
│ [Số điện thoại]                         Pizza × số lượng                   │
│ [Địa chỉ giao hàng]                     Tạm tính                           │
│ [Ghi chú (không bắt buộc)]              Tổng cộng                          │
│ [Xác nhận đặt hàng demo]                                                   │
│                                                                            │
│ Lưu ý: Đây là chức năng mô phỏng. Không có đơn hàng thật hoặc thanh toán.  │
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

### Mobile
```text
┌──────────────────────────────┐
│ THANH ĐIỀU HƯỚNG             │
├──────────────────────────────┤
│ THÔNG TIN ĐẶT HÀNG           │
│ ĐƠN HÀNG CỦA BẠN             │
│ Pizza × số lượng             │
│ Tạm tính / Tổng cộng         │
│ THÔNG TIN KHÁCH HÀNG         │
│ [Họ và tên]                  │
│ [Số điện thoại]              │
│ [Địa chỉ giao hàng]          │
│ [Ghi chú không bắt buộc]     │
│ [Xác nhận đặt hàng demo]     │
│ Lưu ý: Đơn hàng mô phỏng     │
├──────────────────────────────┤
│ CHÂN TRANG                   │
└──────────────────────────────┘
```

Lỗi xác thực hiển thị ngay cạnh trường tương ứng. Giữ lại dữ liệu khách đã nhập khi có lỗi.

## 8. Trang kết quả đặt hàng

### Desktop và Mobile
```text
┌────────────────────────────────────────────────────────────────────────────┐
│ THANH ĐIỀU HƯỚNG                                                           │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│                         [Biểu tượng hoàn tất]                             │
│                         ĐẶT HÀNG DEMO THÀNH CÔNG                          │
│                         Mã tham chiếu: DEMO-...                            │
│                         Tóm tắt đơn hàng                                  │
│                         Tổng tiền                                         │
│                                                                            │
│          Đây chỉ là mô phỏng. Đơn hàng chưa được gửi đến cửa hàng.         │
│                         [Tiếp tục mua sắm]                                │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ CHÂN TRANG                                                                 │
└────────────────────────────────────────────────────────────────────────────┘
```

Nếu không có kết quả hợp lệ, hiển thị **Không tìm thấy thông tin đặt hàng** và liên kết về Trang chủ hoặc Thực đơn. Không tự tạo kết quả thành công giả.

## 9. Biểu mẫu liên hệ

Các trường hiển thị bằng tiếng Việt: **Họ và tên**, **Email**, **Nội dung liên hệ**, nút **Gửi liên hệ**. Lỗi bắt buộc và lỗi định dạng email hiển thị ngay cạnh trường. Phase 1 chỉ phản hồi mô phỏng; không gửi email và không lưu lên cloud.

## 10. Quy tắc Responsive và khả năng truy cập

- Desktop: lưới sản phẩm nhiều cột; trang chi tiết và đặt hàng có thể chia hai cột.
- Tablet: giảm số cột, điều chỉnh thanh điều hướng, không gây tràn ngang.
- Mobile: bố cục một cột, biểu mẫu xếp dọc, danh mục có thể cuộn ngang, nút thao tác đủ lớn.
- Mọi kích thước: không tràn ngang; nội dung dễ đọc; có trạng thái focus bàn phím; nhãn form rõ ràng; lỗi được thông báo dễ hiểu.
- Không dùng màu sắc làm cách duy nhất để biểu đạt trạng thái.

## 11. Checklist rà soát

- [ ] Trang chủ có đủ các section bắt buộc.
- [ ] Tất cả nhãn, nút, thông báo và nội dung giao diện bằng tiếng Việt.
- [ ] Điều hướng nhất quán trên mọi trang.
- [ ] Chi tiết sản phẩm lấy dữ liệu theo `productId`.
- [ ] Giỏ hàng có trạng thái trống và có sản phẩm.
- [ ] Trang đặt hàng có kiểm tra dữ liệu và thông báo mô phỏng.
- [ ] Trang kết quả có trạng thái thành công và không tìm thấy.
- [ ] Có bố cục Desktop và Mobile.
- [ ] Không có màn hình đăng nhập, cloud, thanh toán hoặc quản trị thuộc Phase 2.
- [ ] Thiết kế độc lập, không sao chép nhận diện thương hiệu khác.


## 12. High-Fidelity Wireframe — quy ước trình bày

Phần này chốt cách tổ chức thị giác và hành vi của ba màn hình ưu tiên trước khi chuyển sang HTML/CSS. Đây là đặc tả giao diện có độ chi tiết cao, không phải bản thiết kế hình ảnh cuối cùng; ảnh sản phẩm, logo và nội dung thật sẽ được thay bằng tài nguyên độc lập của 1Pizza 365.

### 12.1 Khung hiển thị và lưới

| Hạng mục | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Khung tham chiếu | 1440 px | 768 px | 390 px |
| Chiều rộng nội dung tối đa | 1200 px | 100% trừ lề 32 px | 100% trừ lề 32 px |
| Lề nội dung | Tự căn giữa | 24 px | 16 px |
| Lưới thẻ pizza | 3 cột | 2 cột | 1 cột |
| Khoảng cách cột | 24 px | 20 px | 16 px |
| Bo góc thẻ | 16 px | 16 px | 14 px |
| Chiều cao header tham chiếu | 80 px | 72 px | 64 px |

- Nội dung chính dùng một container thống nhất, tránh mỗi trang có một độ rộng khác nhau.
- Khoảng cách giữa các section Desktop khoảng 88–104 px; Mobile khoảng 56–64 px.
- Ảnh sản phẩm dùng cùng tỷ lệ khung hình 4:3 hoặc 1:1 nhất quán trong cùng một khu vực.
- Không đặt chữ trực tiếp lên ảnh nếu độ tương phản không được bảo đảm.
- Các giá trị trên là mốc thiết kế ban đầu; có thể tinh chỉnh sau khi dựng giao diện thật nhưng phải giữ tính nhất quán.

### 12.2 Thứ bậc thị giác

1. **Primary:** hành động chính của màn hình, dùng nền đỏ và chữ trắng.
2. **Secondary:** hành động phụ, nền trắng, viền màu trung tính và chữ đỏ/đen.
3. **Accent:** nhãn ưu đãi, điểm nhấn giá hoặc chi tiết trang trí, dùng vàng có kiểm soát.
4. **Content:** tiêu đề và mô tả dùng màu chữ chính; nội dung phụ dùng màu chữ thứ cấp.
5. **Feedback:** thành công, cảnh báo và lỗi dùng màu trạng thái trong Design System, luôn đi kèm nội dung chữ hoặc biểu tượng.

### 12.3 Header dùng chung — bản hoàn thiện

**Desktop**
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ [LOGO 1Pizza 365]   Trang chủ  Thực đơn  Ưu đãi  Về chúng tôi  Liên hệ       │
│                                                        [♡] [Giỏ hàng  (2)]   │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Mobile**
```text
┌──────────────────────────────────┐
│ [LOGO 1Pizza 365]   [Giỏ hàng 2]  │
│                         [☰ Menu]  │
└──────────────────────────────────┘
```

- Header nền trắng, có đường viền dưới mảnh; có thể sticky khi cuộn nhưng không che nội dung hoặc focus bàn phím.
- Logo là chữ/biểu tượng do dự án tự thiết kế, không lấy logo của thương hiệu khác.
- Liên kết đang ở trang hiện tại có dấu hiệu active ngoài màu sắc, ví dụ gạch chân hoặc nền nhạt.
- Số lượng trên giỏ hàng là tổng số đơn vị sản phẩm, cập nhật khi giỏ thay đổi.
- Nút menu Mobile có `aria-expanded`, `aria-controls` và nhãn truy cập tiếng Việt.

## 13. High-Fidelity Wireframe — Trang chủ

### 13.1 Mục tiêu và bố cục

Trang chủ phải giúp khách nhận diện 1Pizza 365 ngay khi tải trang, hiểu sản phẩm chính và có đường đi rõ ràng tới Thực đơn. Hero là vùng nổi bật nhất; ảnh pizza chiếm diện tích lớn nhưng không lấn át tiêu đề và nút đặt hàng.

**Desktop — khung 1440 px**
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER: LOGO | Trang chủ | Thực đơn | Ưu đãi | Về chúng tôi | Liên hệ | GIỎ │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  [NHÃN: HƯƠNG VỊ ĐÁNG NHỚ]                  ┌─────────────────────────────┐  │
│  Pizza ngon,                               │                             │  │
│  vui trọn từng                             │       ẢNH PIZZA HERO         │  │
│  khoảnh khắc.                              │       (ảnh tự sản xuất)      │  │
│                                             │                             │  │
│  Nguyên liệu chọn lọc,                     └─────────────────────────────┘  │
│  chiếc bánh nóng hổi và                                                     │
│  hương vị dành cho mọi cuộc vui.          [Xem thực đơn] [Khám phá ưu đãi] │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│       LÝ DO CHỌN 1PIZZA 365                                                  │
│   [Icon] Nguyên liệu chọn lọc  [Icon] Nướng nóng mỗi ngày                    │
│   [Icon] Nhiều lựa chọn       [Icon] Đặt hàng thuận tiện                     │
├──────────────────────────────────────────────────────────────────────────────┤
│  COMBO ĐƯỢC YÊU THÍCH                                      [Xem tất cả]       │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                  │
│  │ ẢNH COMBO      │  │ ẢNH COMBO      │  │ ẢNH COMBO      │                  │
│  │ Tên combo      │  │ Tên combo      │  │ Tên combo      │                  │
│  │ Mô tả ngắn     │  │ Mô tả ngắn     │  │ Mô tả ngắn     │                  │
│  │ Giá            │  │ Giá            │  │ Giá            │                  │
│  │ [Chọn combo]   │  │ [Chọn combo]   │  │ [Chọn combo]   │                  │
│  └────────────────┘  └────────────────┘  └────────────────┘                  │
├──────────────────────────────────────────────────────────────────────────────┤
│  MÓN NGON HÔM NAY                                         [Xem thực đơn]     │
│  [Tất cả] [Hải sản] [Thịt] [Rau củ] [Cay]                                   │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                  │
│  │ ẢNH PIZZA      │  │ ẢNH PIZZA      │  │ ẢNH PIZZA      │                  │
│  │ Tên pizza      │  │ Tên pizza      │  │ Tên pizza      │                  │
│  │ Mô tả 1 dòng   │  │ Mô tả 1 dòng   │  │ Mô tả 1 dòng   │                  │
│  │ Giá       [+]  │  │ Giá       [+]  │  │ Giá       [+]  │                  │
│  └────────────────┘  └────────────────┘  └────────────────┘                  │
├──────────────────────────────────────────────────────────────────────────────┤
│  CÂU CHUYỆN CỦA CHÚNG TÔI                                                    │
│  ┌────────────────────────────┐  Từ niềm yêu thích pizza đến 1Pizza 365      │
│  │ ẢNH NGUYÊN LIỆU / BẾP      │  Nội dung giới thiệu ngắn, chân thực.        │
│  └────────────────────────────┘  [Tìm hiểu thêm]                             │
├──────────────────────────────────────────────────────────────────────────────┤
│  FOOTER: LOGO | Điều hướng | Thông tin liên hệ | Mạng xã hội                 │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Mobile — khung 390 px**
```text
┌──────────────────────────────────┐
│ HEADER                           │
├──────────────────────────────────┤
│ [NHÃN: HƯƠNG VỊ ĐÁNG NHỚ]        │
│ Pizza ngon, vui trọn từng        │
│ khoảnh khắc.                     │
│ Mô tả ngắn về sản phẩm           │
│ [Xem thực đơn]                   │
│ [Khám phá ưu đãi]                │
│ ┌──────────────────────────────┐ │
│ │         ẢNH PIZZA HERO       │ │
│ └──────────────────────────────┘ │
├──────────────────────────────────┤
│ LÝ DO CHỌN 1PIZZA 365            │
│ [Icon] Nguyên liệu chọn lọc      │
│ [Icon] Nướng nóng mỗi ngày       │
│ [Icon] Nhiều lựa chọn            │
│ [Icon] Đặt hàng thuận tiện       │
├──────────────────────────────────┤
│ COMBO ĐƯỢC YÊU THÍCH             │
│ [Thẻ combo]                      │
│ [Thẻ combo]                      │
│ [Thẻ combo]                      │
├──────────────────────────────────┤
│ MÓN NGON HÔM NAY                 │
│ [Tất cả] [Hải sản] [Thịt] →      │
│ [Thẻ pizza]                      │
│ [Thẻ pizza]                      │
│ [Thẻ pizza]                      │
│ [Xem toàn bộ thực đơn]           │
├──────────────────────────────────┤
│ CÂU CHUYỆN CỦA CHÚNG TÔI         │
│ [Ảnh]                            │
│ Nội dung giới thiệu              │
│ [Tìm hiểu thêm]                  │
├──────────────────────────────────┤
│ FOOTER                           │
└──────────────────────────────────┘
```

### 13.2 Đặc tả thành phần

| Thành phần | Quy cách hiển thị | Hành vi |
|---|---|---|
| Hero eyebrow | Nhãn ngắn nền vàng nhạt, chữ đỏ đậm | Chỉ mang tính nhận diện |
| Hero heading | Ở Desktop 48–56 px; Mobile 34–38 px; tối đa 3 dòng | Nội dung cố định, không nhấp nháy |
| Hero CTA chính | Nút đỏ, cao tối thiểu 48 px | Mở trang Thực đơn |
| Hero CTA phụ | Nút nền sáng/viền đỏ | Cuộn tới Combo |
| Hero image | Ảnh pizza lớn, tỷ lệ ngang, bo góc lớn | Có alt mô tả món ăn |
| USP | Bốn mục, icon đơn giản và mô tả ngắn | Không dùng claim không có căn cứ |
| Combo card | Ảnh, tên, mô tả, giá, CTA | CTA dẫn tới sản phẩm/luồng chọn combo phù hợp |
| Pizza highlight | Tái sử dụng cấu trúc Product Card ở trang Thực đơn | Bấm ảnh/tên mở chi tiết; nút thêm nhanh thêm một sản phẩm |
| Story | Ảnh và đoạn giới thiệu ngắn | CTA cuộn hoặc mở phần giới thiệu |
| Footer | Điều hướng phụ, thông tin liên hệ, bản quyền | Liên kết hoạt động và có trạng thái focus |

### 13.3 Trạng thái và tương tác

- Khi tải trang: hiển thị nội dung chính và ảnh; không dùng popup che Hero.
- Khi ảnh lỗi: dùng ảnh dự phòng có cùng tỷ lệ, không để vỡ bố cục.
- Khi thêm nhanh sản phẩm: cập nhật số lượng trên header và thông báo ngắn bằng tiếng Việt; không điều hướng khỏi trang.
- Nếu LocalStorage không khả dụng: thông báo rằng giỏ hàng có thể không được lưu sau khi tải lại; vẫn cho phép tiếp tục trong phiên nếu có thể.
- CTA chính phải nhìn thấy ngay trên màn hình đầu tiên ở Desktop và không bị đẩy quá sâu trên Mobile.

## 14. High-Fidelity Wireframe — Trang thực đơn

### 14.1 Mục tiêu và bố cục

Thực đơn là màn hình khám phá và lựa chọn. Ảnh món ăn là yếu tố dẫn dắt; tên, mô tả và giá phải đọc nhanh; thao tác mở chi tiết và thêm vào giỏ phải rõ ràng, không cạnh tranh thị giác.

**Desktop — khung 1440 px**
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ THỰC ĐƠN  /  Pizza dành cho cuộc vui của bạn                                 │
│ Chọn hương vị yêu thích và thêm món ngon vào giỏ hàng.                       │
│                                                                              │
│ [Tất cả] [Hải sản] [Thịt] [Gà] [Rau củ] [Cay]                                │
│                                                                              │
│ Sắp xếp: [Phổ biến ▼]                         Hiển thị 6 sản phẩm             │
│                                                                              │
│ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐               │
│ │                  │ │                  │ │                  │               │
│ │    ẢNH PIZZA     │ │    ẢNH PIZZA     │ │    ẢNH PIZZA     │               │
│ │   [Nhãn mới]     │ │  [Bán chạy]      │ │                  │               │
│ ├──────────────────┤ ├──────────────────┤ ├──────────────────┤               │
│ │ Tên pizza        │ │ Tên pizza        │ │ Tên pizza        │               │
│ │ Mô tả ngắn...    │ │ Mô tả ngắn...    │ │ Mô tả ngắn...    │               │
│ │                  │ │                  │ │                  │               │
│ │ Giá bán          │ │ Giá bán          │ │ Giá bán          │               │
│ │ [Xem chi tiết] [+]│ │ [Xem chi tiết] [+]│ │ [Xem chi tiết] [+]│              │
│ └──────────────────┘ └──────────────────┘ └──────────────────┘               │
│                                                                              │
│ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐               │
│ │    ẢNH PIZZA     │ │    ẢNH PIZZA     │ │    ẢNH PIZZA     │               │
│ │ ...              │ │ ...              │ │ ...              │               │
│ └──────────────────┘ └──────────────────┘ └──────────────────┘               │
│                                                                              │
│                         [Xem thêm sản phẩm]                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Mobile — khung 390 px**
```text
┌──────────────────────────────────┐
│ HEADER                           │
├──────────────────────────────────┤
│ THỰC ĐƠN                         │
│ Chọn hương vị bạn yêu thích      │
│                                  │
│ [Tất cả] [Hải sản] [Thịt] →      │
│ Sắp xếp: [Phổ biến ▼]            │
│                                  │
│ ┌──────────────────────────────┐ │
│ │          ẢNH PIZZA           │ │
│ │          [Bán chạy]          │ │
│ ├──────────────────────────────┤ │
│ │ Tên pizza                    │ │
│ │ Mô tả ngắn, tối đa 2 dòng    │ │
│ │ Giá bán                      │ │
│ │ [Xem chi tiết]   [Thêm +]    │ │
│ └──────────────────────────────┘ │
│ ┌──────────────────────────────┐ │
│ │          ẢNH PIZZA           │ │
│ │ ...                          │ │
│ └──────────────────────────────┘ │
│                                  │
│ [Xem thêm sản phẩm]              │
├──────────────────────────────────┤
│ FOOTER                           │
└──────────────────────────────────┘
```

### 14.2 Product Card — đặc tả chi tiết

- Ảnh chiếm toàn bộ chiều rộng thẻ, tỷ lệ 4:3; ảnh phải là ảnh riêng của món tương ứng, không dùng một ảnh lặp cho toàn bộ danh sách.
- Nhãn như **Mới**, **Bán chạy** chỉ xuất hiện khi dữ liệu sản phẩm có thông tin đó; không tự gán nhãn để trang trí.
- Tên pizza đậm, tối đa hai dòng; mô tả tối đa hai dòng và có cắt dòng hợp lý.
- Giá là thông tin nổi bật thứ hai sau ảnh/tên; dùng định dạng tiền Việt Nam nhất quán.
- CTA **Xem chi tiết** là hành động phụ; CTA **Thêm +** là hành động nhanh. Trên màn hình hẹp, hai nút không được chồng lấn.
- Toàn bộ thẻ không nên là một nút duy nhất vì có nhiều hành động độc lập; ảnh và tên có thể là liên kết tới trang chi tiết.
- Hover Desktop: nâng nhẹ bóng/viền, không phóng to ảnh quá mức; Mobile không phụ thuộc hover.

### 14.3 Bộ lọc, sắp xếp và trạng thái

| Trạng thái | Giao diện và hành vi |
|---|---|
| Mặc định | Danh mục **Tất cả** được chọn; danh sách sản phẩm hiển thị |
| Đang lọc | Nút danh mục được chọn có nền đỏ, chữ trắng và trạng thái truy cập phù hợp |
| Không có kết quả | Hiển thị **Không tìm thấy pizza phù hợp** và nút **Xóa bộ lọc** |
| Đang tải (nếu dữ liệu bất đồng bộ ở Phase 2) | Skeleton cùng kích thước thẻ, không nhảy bố cục |
| Lỗi dữ liệu | Thông báo dễ hiểu và nút thử lại; không hiển thị danh sách giả |
| Thêm thành công | Cập nhật giỏ và thông báo **Đã thêm vào giỏ hàng** |
| Thêm thất bại | Thông báo lỗi, không tự tăng số lượng trên giao diện |

- Bộ lọc danh mục là các nút thật, có thể thao tác bằng bàn phím; Mobile có thể cuộn ngang nhưng phải cho thấy còn nội dung phía sau.
- Sắp xếp chỉ cung cấp lựa chọn được triển khai thật, ví dụ **Phổ biến**, **Giá tăng dần**, **Giá giảm dần**. Nếu chưa có dữ liệu phổ biến thì không hiển thị lựa chọn đó.
- Khi đổi bộ lọc/sắp xếp, không làm mất trạng thái giỏ hàng.
- Phase 1 có thể tải toàn bộ dữ liệu mẫu ở phía client; không hiển thị phân trang giả nếu danh sách chưa có cơ chế phân trang.

## 15. High-Fidelity Wireframe — Trang giỏ hàng

### 15.1 Mục tiêu và bố cục

Giỏ hàng phải giúp người mua xác nhận món, điều chỉnh số lượng, nhận biết tổng tiền và đi tiếp tới Checkout. Tổng tiền và CTA chính luôn dễ tìm; hành động xóa phải phân biệt rõ với thao tác giảm số lượng.

**Desktop — khung 1440 px**
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│ HEADER                                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│ GIỎ HÀNG CỦA BẠN                                                             │
│ Kiểm tra lại lựa chọn trước khi đặt hàng.                                    │
│                                                                              │
│ ┌─────────────────────────────────────────────┐ ┌─────────────────────────┐ │
│ │ SẢN PHẨM                         SỐ LƯỢNG    │ │ TÓM TẮT ĐƠN HÀNG       │ │
│ ├─────────────────────────────────────────────┤ │                         │ │
│ │ [Ảnh] Tên pizza                 [−]  1  [+] │ │ Tạm tính       xxx.xxxđ│ │
│ │       Tùy chọn / mô tả ngắn       Đơn giá    │ │ Phí giao hàng  Chưa áp │ │
│ │       [Xóa]                                  │ │ ───────────────────── │ │
│ ├─────────────────────────────────────────────┤ │ Tổng cộng      xxx.xxxđ│ │
│ │ [Ảnh] Tên pizza                 [−]  2  [+] │ │                         │ │
│ │       Tùy chọn / mô tả ngắn       Đơn giá    │ │ [Tiến hành đặt hàng]  │ │
│ │       [Xóa]                                  │ │                         │ │
│ └─────────────────────────────────────────────┘ │ [Tiếp tục mua sắm]     │ │
│                                                 │                         │ │
│ [← Tiếp tục xem thực đơn]                       │ Lưu ý: Đặt hàng demo,   │ │
│                                                 │ chưa gửi đơn thật.     │ │
│                                                 └─────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                       │
└──────────────────────────────────────────────────────────────────────────────┘
```

**Mobile — khung 390 px**
```text
┌──────────────────────────────────┐
│ HEADER                           │
├──────────────────────────────────┤
│ GIỎ HÀNG CỦA BẠN                 │
│ Kiểm tra lại lựa chọn của bạn.   │
│                                  │
│ ┌──────────────────────────────┐ │
│ │ [Ảnh] Tên pizza              │ │
│ │       Mô tả / tùy chọn       │ │
│ │       Đơn giá                │ │
│ │       [−]   1   [+]  [Xóa]   │ │
│ └──────────────────────────────┘ │
│ ┌──────────────────────────────┐ │
│ │ [Ảnh] Tên pizza              │ │
│ │       Đơn giá                │ │
│ │       [−]   2   [+]  [Xóa]   │ │
│ └──────────────────────────────┘ │
│ [← Tiếp tục xem thực đơn]        │
│                                  │
│ ┌──────────────────────────────┐ │
│ │ TÓM TẮT ĐƠN HÀNG             │ │
│ │ Tạm tính           xxx.xxxđ  │ │
│ │ Tổng cộng          xxx.xxxđ  │ │
│ │ [Tiến hành đặt hàng]         │ │
│ │ Đặt hàng demo, chưa gửi thật │ │
│ └──────────────────────────────┘ │
├──────────────────────────────────┤
│ FOOTER                           │
└──────────────────────────────────┘
```

### 15.2 Đặc tả thành phần và quy tắc tính tiền

| Thành phần | Quy cách / quy tắc |
|---|---|
| Cart item | Ảnh thumbnail, tên pizza, mô tả/tùy chọn nếu có, đơn giá, số lượng, hành động xóa |
| Quantity control | Nút giảm, số lượng, nút tăng; vùng bấm tối thiểu 44 × 44 px |
| Nút giảm | Nếu số lượng đang là 1, không âm thầm xóa; giữ 1 hoặc hỏi xác nhận theo quyết định UX. Bản Phase 1 chọn giữ tối thiểu 1 và dùng nút Xóa riêng |
| Nút tăng | Tăng một đơn vị; không vượt giới hạn số lượng được quy định trong business rules |
| Nút Xóa | Xóa đúng dòng sản phẩm; có thể dùng xác nhận nhẹ hoặc thông báo hoàn tác nếu triển khai được |
| Tạm tính | Tổng của đơn giá × số lượng của tất cả dòng |
| Phí giao hàng | Phase 1 chưa triển khai tính phí; hiển thị **Chưa áp dụng** hoặc không hiển thị dòng này |
| Tổng cộng | Bằng tạm tính trong Phase 1; không cộng phí giả |
| CTA checkout | Đỏ, toàn chiều rộng panel; bị vô hiệu hóa khi giỏ trống |
| Tiếp tục mua sắm | Nút phụ, dẫn tới Thực đơn |
| Demo disclosure | Luôn hiển thị trước khi người dùng sang Checkout |

- Định dạng tiền: `129.000đ`; dùng cùng quy tắc định dạng ở thẻ pizza, chi tiết, giỏ và Checkout.
- Số lượng phải là số nguyên dương; mọi thay đổi phải cập nhật lại tạm tính/tổng cộng ngay.
- Mỗi dòng sản phẩm phải có định danh ổn định; không dùng tên sản phẩm làm khóa duy nhất.
- Nếu sản phẩm không còn tồn tại trong dữ liệu, không tính tiền cho một dòng không hợp lệ; thông báo và yêu cầu người dùng rà soát giỏ.

### 15.3 Trạng thái giỏ hàng

**A. Giỏ có sản phẩm**
- Hiển thị danh sách dòng sản phẩm và tóm tắt đơn hàng.
- CTA **Tiến hành đặt hàng** hoạt động khi có ít nhất một dòng hợp lệ.
- Khi số lượng thay đổi, cập nhật tổng tiền và badge trên header.
- Giữ vị trí cuộn hợp lý; không tải lại toàn trang chỉ để thay đổi số lượng.

**B. Giỏ trống**
```text
┌──────────────────────────────────────────────────────────┐
│                                                          │
│                  [Minh họa giỏ hàng]                     │
│                                                          │
│             Giỏ hàng của bạn đang trống                  │
│       Hãy khám phá thực đơn và chọn món yêu thích.       │
│                                                          │
│                  [Khám phá thực đơn]                     │
│                                                          │
└──────────────────────────────────────────────────────────┘
```
- Không hiển thị bảng sản phẩm rỗng hoặc tổng tiền bằng 0 như một đơn hàng có thể đặt.
- CTA Checkout không xuất hiện hoặc ở trạng thái disabled có giải thích rõ; ưu tiên không hiển thị CTA khi giỏ trống.

**C. Lỗi lưu trữ**
- Nếu không đọc được dữ liệu giỏ: thông báo **Không thể khôi phục giỏ hàng trên thiết bị này** và cung cấp đường dẫn về Thực đơn.
- Nếu không ghi được LocalStorage: thông báo rằng thay đổi có thể không được lưu sau khi tải lại trang.
- Không báo đã lưu thành công nếu thao tác lưu thất bại.

**D. Xóa sản phẩm**
- Sau khi xóa, tính lại tổng tiền và badge.
- Nếu xóa dòng cuối cùng, chuyển sang trạng thái giỏ trống.
- Không xóa các dòng khác do nhầm chỉ số mảng; thao tác phải dựa trên productId.

### 15.4 Hành vi Mobile và CTA

- Các Cart Item xếp dọc; ảnh nằm bên trái, thông tin bên phải hoặc ảnh nằm trên tùy chiều rộng, nhưng điều khiển số lượng và nút Xóa phải dễ thao tác.
- Tóm tắt đơn hàng nằm sau danh sách sản phẩm; có thể sticky ở cạnh dưới chỉ khi không che nội dung, không che bàn phím ảo và có thể truy cập bằng bàn phím. Bản đầu tiên ưu tiên đặt sau danh sách để giảm độ phức tạp.
- Nút **Tiến hành đặt hàng** cao tối thiểu 48 px và chiếm toàn chiều rộng panel trên Mobile.
- Không dùng thao tác vuốt làm cách duy nhất để xóa sản phẩm.
- Khi cập nhật số lượng, thông báo thay đổi tổng tiền qua vùng live status phù hợp, tránh đọc lại toàn bộ giỏ bằng trình đọc màn hình.

## 16. Quy tắc nội dung và tài nguyên hình ảnh cho ba màn hình

- Tất cả nội dung khách hàng nhìn thấy tiếp tục dùng tiếng Việt.
- Hình ảnh phải là tài nguyên được phép sử dụng hoặc do dự án tự tạo; không tải ảnh có watermark, không lấy ảnh từ website đối thủ để làm tài sản thương hiệu.
- Ảnh mỗi pizza phải tương ứng đúng tên sản phẩm; không dùng ảnh minh họa một món cho sản phẩm khác.
- Chuẩn bị tối thiểu: 1 ảnh Hero, 3 ảnh Combo, 6 ảnh Pizza, 1 ảnh câu chuyện thương hiệu và 1 ảnh/illustration giỏ trống.
- Dùng ảnh có cùng tỷ lệ, crop bằng `object-fit: cover`; khai báo kích thước hoặc aspect-ratio để tránh layout shift.
- Ảnh nội dung có alt tiếng Việt có ý nghĩa; ảnh trang trí dùng alt rỗng.
- Không nhúng chữ quan trọng như giá, tên sản phẩm hoặc CTA vào trong ảnh.

## 17. Tiêu chí nghiệm thu High-Fidelity

### Trang chủ
- [ ] Hero thể hiện rõ tên thương hiệu, thông điệp, ảnh chủ đạo và CTA.
- [ ] Bốn lợi ích, khu vực Combo, món nổi bật, câu chuyện và Footer có thứ bậc rõ.
- [ ] CTA dẫn đúng tới Thực đơn hoặc khu vực tương ứng.
- [ ] Desktop và Mobile không tràn ngang; CTA chính dễ thấy.

### Thực đơn
- [ ] Có bộ lọc danh mục, sắp xếp (chỉ khi được triển khai), số lượng kết quả.
- [ ] Product Card thống nhất ảnh, nhãn, tên, mô tả, giá và CTA.
- [ ] Có trạng thái mặc định, lọc không kết quả, lỗi và thêm vào giỏ.
- [ ] Ảnh/tên mở chi tiết; nút thêm nhanh không gây điều hướng ngoài ý muốn.

### Giỏ hàng
- [ ] Mỗi dòng có ảnh, tên, đơn giá, số lượng và nút Xóa riêng.
- [ ] Tạm tính/tổng cộng tính đúng và cập nhật tức thời.
- [ ] Giỏ trống không thể Checkout.
- [ ] Có thông báo lỗi lưu trữ và trạng thái cập nhật/xóa.
- [ ] Thông báo mô phỏng được nhìn thấy trước Checkout.

### Chung
- [ ] Dùng đúng token trong `design-system.md`.
- [ ] Tất cả nội dung giao diện bằng tiếng Việt.
- [ ] Có focus state, label, tương phản và thao tác bàn phím.
- [ ] Không sao chép nhận diện hoặc tài nguyên của thương hiệu khác.
- [ ] Không đưa tính năng đăng nhập, thanh toán thật hoặc gửi đơn hàng thật vào Phase 1.
