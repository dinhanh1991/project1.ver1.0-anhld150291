# 1Pizza 365 — Wireframe giao diện Desktop và Mobile

- **Tài liệu:** Khung bố cục và cấu trúc giao diện
- **Phiên bản:** 1.1
- **Trạng thái:** Bản nháp đã chốt định hướng thương hiệu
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
