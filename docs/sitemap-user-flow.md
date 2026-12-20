# 1Pizza 365 — Sơ đồ trang và luồng người dùng

- **Tài liệu:** Kiến trúc thông tin và luồng người dùng
- **Phiên bản:** 1.0
- **Trạng thái:** Đường cơ sở đã được phê duyệt cho Giai đoạn 1
- **Tài liệu liên quan:** [Đặc tả yêu cầu](./requirements.md), [Kiến trúc phần mềm](./architecture.md), [Bản phác thảo giao diện](./wireframes.md)

## 1. Các quyết định sản phẩm đã thống nhất

Các quyết định sau đã được phê duyệt cho Giai đoạn 1:

1. Trang chủ chứa phần giới thiệu thương hiệu, combo, các món nổi bật trong thực đơn và khu vực liên hệ.
2. Giỏ hàng, Thanh toán và Kết quả đặt hàng là các trang riêng biệt.
3. Chi tiết sản phẩm sử dụng một trang động, được xác định bằng `productId`.
4. Khách hàng có thể đặt đơn hàng mô phỏng mà không cần đăng nhập.
5. Giai đoạn 1 chỉ mô phỏng quy trình thanh toán; không tích hợp cloud hoặc gửi đơn hàng thật.

## 2. Sơ đồ trang

```text
1Pizza 365
├── Trang chủ (/)
│   ├── Phần đầu trang / Điều hướng chính
│   ├── Khu vực nổi bật
│   ├── Lợi thế thương hiệu
│   ├── Các combo nổi bật
│   ├── Thực đơn pizza / Danh mục nổi bật
│   ├── Giới thiệu / Câu chuyện thương hiệu
│   ├── Biểu mẫu liên hệ
│   └── Chân trang
├── Thực đơn (/menu) [có thể dùng trang danh sách riêng]
│   ├── Bộ lọc danh mục
│   ├── Danh sách sản phẩm
│   └── Thẻ sản phẩm
├── Chi tiết sản phẩm (/product.html?productId={id})
│   ├── Hình ảnh sản phẩm
│   ├── Tên, mô tả, giá
│   ├── Bộ chọn số lượng
│   └── Thêm vào giỏ hàng
├── Giỏ hàng (/cart.html)
│   ├── Danh sách sản phẩm trong giỏ
│   ├── Điều khiển số lượng
│   ├── Xóa sản phẩm
│   └── Tổng phụ / Tổng tiền
├── Thanh toán (/checkout.html)
│   ├── Biểu mẫu thông tin khách hàng
│   ├── Tóm tắt đơn hàng
│   └── Xác nhận mô phỏng
└── Kết quả đặt hàng (/order-result.html)
    ├── Trạng thái mô phỏng
    ├── Mã tham chiếu
    ├── Tóm tắt khách hàng/đơn hàng
    └── Tiếp tục mua sắm
```

Trang chủ là trang đích chính và bao gồm các khu vực tiếp thị bắt buộc. Có thể sử dụng một trang Thực đơn riêng để hiển thị đầy đủ danh mục; các món nổi bật trên Trang chủ sẽ liên kết đến trang này. Chi tiết sản phẩm là một trang có thể tái sử dụng, nội dung được xác định bằng `productId`, không tạo một tệp HTML cho từng sản phẩm.

## 3. Quy tắc điều hướng

- Logo thương hiệu dẫn về Trang chủ.
- Các mục điều hướng chính dẫn đến những khu vực trên Trang chủ hoặc trang Thực đơn riêng.
- Thẻ sản phẩm dẫn đến trang Chi tiết sản phẩm động kèm `productId` hợp lệ.
- Thao tác thêm vào giỏ hàng cập nhật trạng thái giỏ và chỉ báo số lượng trên biểu tượng giỏ hàng.
- Chỉ báo giỏ hàng mở trang Giỏ hàng.
- Có thể chuyển từ Giỏ hàng sang Thanh toán khi giỏ có ít nhất một sản phẩm hợp lệ.
- Từ Thanh toán có thể quay lại Giỏ hàng mà không làm mất trạng thái giỏ hàng.
- Sau khi thanh toán mô phỏng thành công, hệ thống chuyển đến trang Kết quả đặt hàng.
- Trang Kết quả đặt hàng phải xử lý an toàn khi thiếu hoặc sai dữ liệu kết quả; không được tự tạo ra một đơn hàng thành công giả.
- Giai đoạn 1 không hiển thị yêu cầu đăng nhập.

## 4. Luồng người dùng chính — Duyệt và mua hàng

1. Khách truy cập mở Trang chủ.
2. Khách truy cập xem các sản phẩm nổi bật hoặc mở trang Thực đơn.
3. Khách truy cập lọc sản phẩm hoặc mở trang chi tiết một sản phẩm.
4. Khách truy cập chọn số lượng và thêm sản phẩm vào Giỏ hàng.
5. CartService cập nhật giỏ hàng; repository giỏ hàng lưu trạng thái mới.
6. Khách truy cập có thể tiếp tục mua sắm hoặc mở Giỏ hàng.
7. Khách truy cập kiểm tra sản phẩm, điều chỉnh số lượng hoặc xóa sản phẩm.
8. Khách truy cập chuyển đến Thanh toán khi giỏ hàng hợp lệ và không rỗng.

## 5. Luồng thanh toán

1. Trang Thanh toán tải giỏ hàng hiện tại và hiển thị tóm tắt đơn hàng.
2. Khách truy cập nhập họ tên, số điện thoại và địa chỉ giao hàng. Ghi chú là tùy chọn.
3. Khách truy cập gửi biểu mẫu.
4. Ứng dụng kiểm tra dữ liệu khách hàng và nội dung giỏ hàng.
5. Nếu dữ liệu không hợp lệ, hệ thống hiển thị lỗi ngay tại trường tương ứng và giữ lại các giá trị đã nhập.
6. Nếu dữ liệu hợp lệ, OrderService tạo một kết quả mô phỏng cục bộ với mã tham chiếu duy nhất.
7. Kết quả mô phỏng được lưu tách biệt với dữ liệu giỏ hàng để trang Kết quả đặt hàng có thể hiển thị sau khi điều hướng hoặc tải lại.
8. Giỏ hàng chỉ được xóa sau khi tạo kết quả mô phỏng thành công.
9. Khách truy cập được chuyển đến trang Kết quả đặt hàng.
10. Trang kết quả phải ghi rõ đây là bản mô phỏng; không có đơn hàng thật nào được gửi và không có khoản thanh toán nào được thực hiện.

## 6. Luồng liên hệ

1. Khách truy cập mở khu vực Liên hệ trên Trang chủ.
2. Khách truy cập nhập tên, email và nội dung liên hệ.
3. Hệ thống thực hiện kiểm tra dữ liệu phía trình duyệt.
4. Giá trị không hợp lệ sẽ tạo thông báo lỗi ngay tại trường tương ứng và giữ lại nội dung đã nhập.
5. Dữ liệu hợp lệ hiển thị thông báo tiếp nhận mô phỏng rõ ràng. Trong Giai đoạn 1, hệ thống không gửi email hoặc lưu nội dung liên hệ lên dịch vụ cloud.

## 7. Các luồng ngoại lệ và khôi phục

| Tình huống | Hành vi mong đợi |
|---|---|
| Giỏ hàng rỗng | Ngăn chuyển sang Thanh toán và cung cấp đường dẫn quay lại Thực đơn. |
| `productId` không hợp lệ hoặc bị thiếu | Hiển thị trạng thái không tìm thấy sản phẩm và liên kết đến Thực đơn. |
| Số lượng không hợp lệ | Từ chối thao tác; số lượng phải là số nguyên dương. |
| Thêm lại sản phẩm đã có | Tăng số lượng của dòng sản phẩm hiện có thay vì tạo dòng trùng lặp. |
| Dữ liệu thanh toán không hợp lệ | Hiển thị lỗi tại từng trường; giữ nội dung đã nhập và giỏ hàng. |
| Dữ liệu LocalStorage sai định dạng | Khôi phục an toàn; không làm trang bị lỗi. |
| Không thể sử dụng bộ nhớ | Hiển thị thông báo có thể khắc phục hoặc duy trì trạng thái trong bộ nhớ cho phiên hiện tại. |
| Gửi biểu mẫu nhiều lần | Vô hiệu hóa thao tác gửi trong khi xử lý và ngăn tạo nhiều kết quả mô phỏng từ cùng một lần gửi. |
| Truy cập trực tiếp trang Kết quả đặt hàng | Hiển thị trạng thái không có kết quả nếu không tồn tại kết quả mô phỏng hợp lệ. |
| Tải lại trình duyệt | Khôi phục giỏ hàng; khôi phục kết quả mô phỏng gần nhất nếu có. |

## 8. Ranh giới giữa Giai đoạn 1 và Giai đoạn 2

Giai đoạn 1 bao gồm duyệt danh mục, xem chi tiết sản phẩm, giỏ hàng, lưu trữ bằng LocalStorage, mô phỏng biểu mẫu liên hệ và thanh toán mô phỏng. Xác thực, cơ sở dữ liệu cloud, lưu trữ hình ảnh cloud, gửi đơn hàng thật, thanh toán và quản trị được chuyển sang Giai đoạn 2.

## 9. Tiêu chí nghiệm thu

- Tất cả các trang và khu vực chính của Trang chủ đều được thể hiện trong sơ đồ trang.
- Khách truy cập có thể điều hướng từ Trang chủ đến Chi tiết sản phẩm, Giỏ hàng, Thanh toán và Kết quả đặt hàng.
- Chi tiết sản phẩm được xác định bằng `productId`.
- Thanh toán không yêu cầu xác thực.
- Trạng thái giỏ hàng được duy trì qua điều hướng trang và tải lại trình duyệt thông qua lớp repository.
- Nếu thanh toán thất bại, giỏ hàng không bị xóa.
- Thanh toán thành công chỉ tạo kết quả mô phỏng cục bộ và công khai rõ trạng thái mô phỏng đó.
- Truy cập trực tiếp hoặc với dữ liệu không hợp lệ vào trang Kết quả đặt hàng không được khẳng định rằng một đơn hàng thật đã tồn tại.
