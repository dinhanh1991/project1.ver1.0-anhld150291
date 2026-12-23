# 1Pizza 365 — Sơ đồ trang và luồng người dùng

- **Tài liệu:** Kiến trúc thông tin và luồng người dùng
- **Phiên bản:** 1.1
- **Trạng thái:** Mô tả luồng triển khai thực tế của Giai đoạn 1
- **Tài liệu liên quan:** [Đặc tả yêu cầu](./requirements.md), [Kiến trúc phần mềm](./architecture.md), [Bản phác thảo giao diện](./wireframes.md)

## 1. Các quyết định sản phẩm

1. Trang chủ chứa phần giới thiệu thương hiệu, combo, các món nổi bật trong thực đơn và khu vực liên hệ.
2. Giỏ hàng, Thanh toán và Kết quả đặt hàng là các trang HTML riêng.
3. Chi tiết sản phẩm dùng chung một file HTML, nội dung được xác định bằng tham số `productId`.
4. Khách hàng có thể đặt đơn hàng mô phỏng mà không cần đăng nhập.
5. Giai đoạn 1 chỉ mô phỏng quy trình đặt hàng trên trình duyệt; không gửi đơn hàng thật, không tích hợp thanh toán hoặc cloud backend.

## 2. Sơ đồ trang và đường dẫn file thực tế

Website sử dụng HTML tĩnh, không cấu hình route kiểu SPA như `/menu`. Các đường dẫn dưới đây tính từ thư mục triển khai `public/`:

```text
1Pizza 365
|
├── Trang chủ
│   └── /index.html
│       ├── #combo
│       ├── #thuc-don
│       ├── #gioi-thieu
│       └── #lien-he
│
└── Các trang trong /pages/
    ├── /pages/menu.html
    │   ├── ?category=all|seafood|meat|chicken|vegetarian|spicy
    │   └── ?search={keyword}
    │
    ├── /pages/product.html?productId={id}
    │
    ├── /pages/cart.html
    │
    ├── /pages/checkout.html
    │
    └── /pages/order-result.html?orderId={id}
```

Ví dụ URL đầy đủ theo cấu trúc GitLab Pages của dự án:
- Trang chủ: `/index.html`
- Thực đơn: `/pages/menu.html`
- Chi tiết sản phẩm: `/pages/product.html?productId=seafood-tropical`
- Giỏ hàng: `/pages/cart.html`
- Thanh toán: `/pages/checkout.html`
- Kết quả đặt hàng: `/pages/order-result.html?orderId={orderId}`

Các đường dẫn trên là đường dẫn tương đối với gốc website đã triển khai. Trong mã HTML, liên kết được viết tương đối theo vị trí file, ví dụ từ trang chủ dùng `./pages/menu.html`, còn từ trang nằm trong `pages/` dùng `./cart.html` hoặc `../index.html`.

## 3. Nội dung từng trang

### 3.1. Trang chủ — `public/index.html`

- Header và điều hướng chính.
- Hero / khu vực nổi bật.
- Lợi thế thương hiệu.
- Các combo S, M, L.
- Các sản phẩm pizza nổi bật.
- Giới thiệu thương hiệu.
- Biểu mẫu liên hệ gồm họ tên, email, số điện thoại và nội dung lời nhắn.
- Footer.

Các liên kết Thực đơn và sản phẩm nổi bật điều hướng đến các file HTML trong `pages/`.

### 3.2. Thực đơn — `public/pages/menu.html`

- Danh sách sản phẩm.
- Lọc theo danh mục.
- Tìm kiếm theo tên sản phẩm.
- Sắp xếp sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Mở trang chi tiết sản phẩm.

### 3.3. Chi tiết sản phẩm — `public/pages/product.html?productId={id}`

- Đọc mã sản phẩm từ query string.
- Hiển thị hình ảnh, tên, mô tả và giá.
- Cho phép chọn số lượng.
- Thêm sản phẩm vào giỏ hàng.
- Hiển thị trạng thái không tìm thấy nếu mã sản phẩm không hợp lệ.

### 3.4. Giỏ hàng — `public/pages/cart.html`

- Hiển thị sản phẩm và số lượng.
- Tăng/giảm số lượng.
- Xóa sản phẩm.
- Hiển thị tạm tính và tổng tiền.
- Điều hướng đến trang thanh toán.

### 3.5. Thanh toán — `public/pages/checkout.html`

- Nhập họ tên, số điện thoại, địa chỉ giao hàng và ghi chú tùy chọn.
- Hiển thị tóm tắt đơn hàng.
- Kiểm tra dữ liệu trước khi tạo đơn mô phỏng.
- Lưu đơn hàng ở phía trình duyệt và điều hướng đến trang kết quả.

### 3.6. Kết quả đặt hàng — `public/pages/order-result.html?orderId={id}`

- Đọc mã đơn hàng từ query string.
- Hiển thị kết quả nếu tìm được dữ liệu đơn hàng phù hợp.
- Hiển thị trạng thái không tìm thấy nếu thiếu hoặc sai mã.
- Nêu rõ đây là đơn hàng mô phỏng được lưu trên trình duyệt, không phải đơn hàng thật gửi đến máy chủ.

## 4. Quy tắc điều hướng

- Logo thương hiệu dẫn đến `/index.html`.
- Các mục trên header trang chủ có thể dẫn đến section tương ứng qua fragment như `#combo`, `#thuc-don`, `#gioi-thieu`, `#lien-he`.
- Liên kết Thực đơn mở `/pages/menu.html`.
- Thẻ sản phẩm mở `/pages/product.html?productId={id}`.
- Bộ đếm/biểu tượng giỏ hàng mở `/pages/cart.html`.
- Từ giỏ hàng có thể chuyển sang `/pages/checkout.html` khi có sản phẩm hợp lệ.
- Sau khi tạo đơn mô phỏng thành công, ứng dụng chuyển đến `/pages/order-result.html?orderId={id}`.
- Các trang con dùng liên kết tương đối quay về `../index.html` hoặc mở trang cùng cấp như `./menu.html`, `./cart.html`.
- Giai đoạn 1 không yêu cầu đăng nhập.

## 5. Luồng duyệt và mua hàng

1. Khách truy cập mở `index.html`.
2. Khách xem sản phẩm nổi bật hoặc mở `pages/menu.html`.
3. Khách lọc, tìm kiếm hoặc sắp xếp danh sách sản phẩm.
4. Khách mở trang chi tiết sản phẩm với `productId` hợp lệ.
5. Khách chọn số lượng và thêm sản phẩm vào giỏ.
6. CartService kiểm tra thao tác và CartRepository lưu trạng thái giỏ trong LocalStorage.
7. Khách mở giỏ hàng để kiểm tra, điều chỉnh số lượng hoặc xóa sản phẩm.
8. Khách chuyển đến trang thanh toán khi giỏ hàng có sản phẩm hợp lệ.

## 6. Luồng thanh toán mô phỏng

1. Trang checkout tải giỏ hàng và hiển thị tóm tắt.
2. Khách nhập họ tên, số điện thoại, địa chỉ giao hàng; ghi chú là tùy chọn.
3. Khách gửi biểu mẫu.
4. Trang và OrderService kiểm tra dữ liệu khách hàng, giỏ hàng và sản phẩm.
5. Nếu dữ liệu không hợp lệ, trang hiển thị thông báo và không tạo đơn hàng.
6. Nếu dữ liệu hợp lệ, OrderService tạo snapshot đơn hàng với mã định danh.
7. OrderRepository lưu đơn hàng mô phỏng trong LocalStorage.
8. Sau khi lưu đơn thành công, ứng dụng yêu cầu xóa giỏ hàng.
9. Ứng dụng điều hướng đến `order-result.html?orderId={id}`.
10. Trang kết quả đọc dữ liệu đơn hàng và hiển thị thông tin phù hợp; nội dung xác nhận rõ đây là mô phỏng trên trình duyệt.

## 7. Luồng liên hệ

1. Khách truy cập đến section Liên hệ trên trang chủ.
2. Khách nhập họ tên, email, số điện thoại và nội dung lời nhắn.
3. JavaScript kiểm tra các trường bắt buộc, định dạng email, số điện thoại và độ dài nội dung.
4. Nếu dữ liệu không hợp lệ, thông báo lỗi xuất hiện tại trường tương ứng.
5. Nếu dữ liệu hợp lệ, trang hiển thị thông báo thử nghiệm và reset biểu mẫu. Trong Giai đoạn 1, nội dung không được gửi email hoặc lưu lên máy chủ.

## 8. Các tình huống ngoại lệ cần xử lý

| Tình huống | Hành vi |
|---|---|
| Giỏ hàng rỗng | Không tạo đơn; hướng dẫn khách quay lại thực đơn. |
| `productId` thiếu hoặc không hợp lệ | Hiển thị trạng thái không tìm thấy sản phẩm và liên kết về thực đơn. |
| Số lượng không hợp lệ | Từ chối thao tác; số lượng phải là số nguyên trong giới hạn cho phép. |
| Thêm lại sản phẩm đã có | Tăng số lượng của sản phẩm hiện tại nếu không vượt giới hạn. |
| Dữ liệu checkout không hợp lệ | Hiển thị lỗi, không tạo đơn hàng. |
| LocalStorage sai định dạng hoặc không khả dụng | Repository xử lý an toàn; giao diện không được khẳng định đã lưu thành công khi thao tác lưu thất bại. |
| Truy cập trang kết quả không có mã đơn hợp lệ | Hiển thị trạng thái không tìm thấy, không giả lập thành công. |
| Tải lại trang | Giỏ hàng và đơn hàng mô phỏng được khôi phục từ dữ liệu lưu trong trình duyệt nếu storage còn khả dụng. |

## 9. Ranh giới Giai đoạn 1 và Giai đoạn 2

**Giai đoạn 1:** website tĩnh, danh mục sản phẩm phía frontend, lọc/tìm kiếm/sắp xếp, chi tiết sản phẩm, giỏ hàng, LocalStorage, kiểm tra biểu mẫu liên hệ và tạo đơn hàng mô phỏng.

**Giai đoạn 2 (định hướng):** backend/API hoặc Supabase, cơ sở dữ liệu tập trung, xác thực nếu cần, gửi đơn hàng thật, thanh toán, quản trị và lưu trữ cloud. Những nội dung này chưa được xem là chức năng đã triển khai.

## 10. Tiêu chí nghiệm thu

- Các đường dẫn trong tài liệu khớp với các file HTML thực tế trong `public/`.
- Khách có thể đi từ trang chủ đến thực đơn, chi tiết sản phẩm, giỏ hàng, checkout và trang kết quả.
- Chi tiết sản phẩm được xác định bằng `productId`; trang kết quả được xác định bằng `orderId`.
- Giỏ hàng được duy trì qua điều hướng và tải lại trang khi LocalStorage hoạt động.
- Checkout không tạo đơn khi dữ liệu không hợp lệ hoặc giỏ hàng rỗng.
- Kết quả chỉ được hiển thị khi tìm thấy dữ liệu đơn hàng phù hợp.
- Website thông báo rõ chức năng đặt hàng và liên hệ trong Giai đoạn 1 chỉ là mô phỏng phía trình duyệt.
