# 1Pizza 365 — Kiến trúc phần mềm

- **Tài liệu:** Kiến trúc phần mềm
- **Phiên bản:** 1.1
- **Trạng thái:** Mô tả kiến trúc triển khai thực tế của Giai đoạn 1
- **Phong cách kiến trúc:** Kiến trúc phân lớp tinh gọn với JavaScript thuần và ES Modules
- **Tài liệu liên quan:** [Đặc tả yêu cầu](./requirements.md), [Sơ đồ trang và luồng người dùng](./sitemap-user-flow.md)

## 1. Mục tiêu kiến trúc

1. Tách biệt phần trình bày, xử lý nghiệp vụ và truy cập dữ liệu.
2. Giữ các quy tắc giỏ hàng và đơn hàng trong các service thay vì phân tán vào mã giao diện.
3. Cô lập việc lưu trữ trên trình duyệt thông qua repository.
4. Giữ cấu trúc đủ đơn giản cho website học phần sử dụng HTML, CSS và JavaScript thuần.
5. Tạo nền tảng có thể mở rộng sang API hoặc Supabase ở giai đoạn sau mà không tuyên bố rằng backend đã được triển khai.

Đây là kiến trúc phân lớp tinh gọn, không phải ứng dụng có backend hoặc framework phía máy chủ.

## 2. Công nghệ và môi trường thực thi

- **HTML5:** các trang HTML tĩnh, sử dụng phần tử ngữ nghĩa.
- **CSS3:** custom properties, Flexbox, CSS Grid và media queries.
- **JavaScript:** JavaScript thuần, ES Modules gốc của trình duyệt.
- **Lưu trữ:** LocalStorage lưu giỏ hàng và dữ liệu đơn hàng mô phỏng; SessionStorage hỗ trợ truyền dữ liệu tạm thời sang trang kết quả.
- **Thư viện giao diện:** Bootstrap Icons và Google Fonts (Be Vietnam Pro).
- **Triển khai:** các tài nguyên tĩnh được phục vụ từ thư mục `public/`; GitLab Pages được sử dụng cho bản triển khai học phần.

Không có hệ thống build hoặc backend riêng trong phạm vi Giai đoạn 1.

## 3. Cấu trúc thư mục đang triển khai

Cấu trúc dưới đây phản ánh các thư mục và tệp đang có trong repository, không phải cấu trúc đề xuất cho tương lai.

```text
project-root/
├── public/
│   ├── index.html
│   ├── pages/
│   │   ├── menu.html
│   │   ├── product.html
│   │   ├── cart.html
│   │   ├── checkout.html
│   │   └── order-result.html
│   ├── assets/
│   │   └── images/
│   ├── css/
│   │   ├── variables.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   ├── responsive.css
│   │   └── pages/
│   │       └── [CSS riêng cho từng trang]
│   └── js/
│       ├── main.js
│       ├── data/
│       │   └── products.js
│       ├── model/
│       │   └── Order.js
│       ├── pages/
│       │   ├── menu-page.js
│       │   ├── product-page.js
│       │   ├── cart-page.js
│       │   ├── checkout-page.js
│       │   └── order-result-page.js
│       ├── repositories/
│       │   ├── CartRepository.js
│       │   └── OrderRepository.js
│       ├── services/
│       │   ├── CartService.js
│       │   └── OrderService.js
│       └── utils/
│           └── validation.js
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   └── sitemap-user-flow.md
└── .gitlab-ci.yml
```

Ghi chú:
- `public/index.html` là trang chủ; các trang chức năng nằm trong `public/pages/`.
- `css/pages/` chứa stylesheet dành riêng cho từng trang; các file CSS gốc cung cấp token, nền tảng, bố cục, component và responsive.
- `data/products.js` cung cấp danh mục sản phẩm tĩnh. Giai đoạn hiện tại chưa có `ProductRepository`.
- Dự án hiện dùng thư mục `model/` (số ít), không phải `models/`.
- Không có các thư mục `components/`, `config/` hoặc `events/` trong cấu trúc triển khai hiện tại; tài liệu không mô tả chúng như module đã tồn tại.

## 4. Các tầng và trách nhiệm

### 4.1. Tầng giao diện / trang

**Vị trí:** các file HTML trong `public/`, JavaScript trong `public/js/pages/` và mã giao diện dùng chung trong `public/js/main.js`.

Trách nhiệm:
- Hiển thị nội dung và tiếp nhận tương tác người dùng.
- Đọc dữ liệu biểu mẫu, tham số URL và trạng thái trang.
- Gọi service để thực hiện thao tác nghiệp vụ.
- Cập nhật DOM, thông báo lỗi và trạng thái giao diện.
- Điều hướng giữa các trang HTML tĩnh.

Mỗi trang chức năng có module JavaScript riêng; `main.js` xử lý các hành vi dùng chung như menu điều hướng, số lượng giỏ hàng và kiểm tra biểu mẫu liên hệ.

### 4.2. Tầng dịch vụ / nghiệp vụ

**Vị trí:** `public/js/services/`.

- **CartService:** thêm sản phẩm, cập nhật số lượng, xóa sản phẩm, xóa giỏ hàng và truy vấn dữ liệu/số lượng giỏ. Service kiểm tra mã sản phẩm và giới hạn số lượng trước khi lưu.
- **OrderService:** kiểm tra thông tin khách hàng, xác thực nội dung giỏ, đối chiếu sản phẩm với danh mục tĩnh, tạo snapshot đơn hàng và yêu cầu lưu đơn hàng. Sau khi lưu thành công, service thực hiện xóa giỏ hàng và trả về trạng thái thao tác.

Service nhận repository thông qua constructor, không tự khởi tạo repository bên trong.

### 4.3. Tầng repository / lưu trữ

**Vị trí:** `public/js/repositories/`.

- **CartRepository:** đọc và ghi dữ liệu giỏ hàng trong LocalStorage với khóa `1pizza365_cart`; xử lý JSON lỗi, dữ liệu sai cấu trúc hoặc LocalStorage không khả dụng.
- **OrderRepository:** đọc và ghi các đơn hàng mô phỏng trong LocalStorage với khóa `1pizza365_orders`; kiểm tra cấu trúc đơn hàng và các giá trị tổng tiền trước khi chấp nhận dữ liệu.

Repository che giấu chi tiết truy cập LocalStorage khỏi service. Đây là các triển khai lưu trữ phía trình duyệt, không phải API hoặc cơ sở dữ liệu máy chủ.

### 4.4. Dữ liệu, model và tiện ích

- **`data/products.js`:** danh mục sản phẩm tĩnh được các trang và service sử dụng.
- **`model/Order.js`:** biểu diễn dữ liệu đơn hàng và các dòng sản phẩm đã được chụp tại thời điểm tạo đơn.
- **`utils/validation.js`:** các hàm kiểm tra dữ liệu dùng chung như trường bắt buộc, độ dài, email và số điện thoại Việt Nam.

Các module này không thay thế service hoặc repository và không trực tiếp điều khiển giao diện.

## 5. Hướng phụ thuộc và khởi tạo

Luồng phụ thuộc chính:

```text
HTML / Page modules / main.js
             |
             v
       CartService
       OrderService
             |
             v
 CartRepository / OrderRepository
             |
             v
          LocalStorage

Page modules / OrderService
             |
             v
       data/products.js
```

Các trang khởi tạo service và truyền repository cụ thể vào constructor. Đây là Dependency Injection thủ công ở mức đơn giản, không sử dụng DI container.

Danh mục sản phẩm hiện được import trực tiếp từ `data/products.js`; chưa có lớp ProductRepository. Các module trang chịu trách nhiệm kết nối dữ liệu trang với service và DOM.

## 6. Các quyết định thiết kế đang áp dụng

| Quyết định | Cách áp dụng trong mã nguồn |
|---|---|
| Tách trang theo chức năng | Mỗi chức năng có file HTML và page module riêng trong `pages/`. |
| Tách nghiệp vụ khỏi lưu trữ | `CartService` và `OrderService` gọi repository thay vì thao tác LocalStorage trực tiếp. |
| Repository pattern | Đang áp dụng với giỏ hàng và đơn hàng. |
| Dependency Injection | Repository được truyền vào service qua constructor. |
| Model đơn hàng | `Order.js` đóng gói dữ liệu snapshot của đơn hàng. |
| Module pattern / ES Modules | Các file JavaScript chia sẻ chức năng qua `import/export`. |
| DRY | Các hàm validation được dùng chung qua `utils/validation.js`; phần giao diện dùng chung được đặt trong `main.js` và CSS nền tảng. |

Không nên ghi nhận Observer/EventBus, Strategy, Factory hoặc một hệ thống component độc lập là các mẫu đã triển khai. Hiện tại, một số cập nhật giao diện được thông báo bằng sự kiện trình duyệt `cart-updated`; đây là cơ chế sự kiện DOM tùy chỉnh đơn giản, không phải một EventBus riêng.

## 7. Quản lý trạng thái và luồng đặt hàng

### 7.1. Giỏ hàng

1. Page module gọi phương thức tương ứng của CartService.
2. CartService đọc dữ liệu thông qua CartRepository.
3. CartService kiểm tra thao tác và yêu cầu repository lưu trạng thái mới.
4. Page module cập nhật giao diện; khi cần đồng bộ số lượng trên header, trang phát sự kiện `cart-updated`.
5. `main.js` lắng nghe sự kiện và cập nhật bộ đếm giỏ hàng.

### 7.2. Đơn hàng mô phỏng

1. Trang checkout lấy giỏ hàng và hiển thị bản tóm tắt.
2. OrderService kiểm tra dữ liệu khách hàng và các sản phẩm trong giỏ.
3. OrderService tạo snapshot đơn hàng gồm tên sản phẩm, đơn giá, số lượng và thành tiền tại thời điểm đặt.
4. OrderRepository lưu đơn hàng vào LocalStorage.
5. Sau khi lưu thành công, OrderService yêu cầu CartService xóa giỏ hàng.
6. Trang checkout chuyển sang `order-result.html?orderId=...`; trang kết quả đọc dữ liệu phù hợp từ SessionStorage hoặc OrderRepository.

Đây là quy trình mô phỏng trên trình duyệt. Không có đơn hàng nào được gửi đến máy chủ và không có giao dịch thanh toán thật.

## 8. Xử lý lỗi và ranh giới dữ liệu

- Dữ liệu đọc từ LocalStorage được xem là dữ liệu đầu vào không đáng tin cậy.
- Repository xử lý JSON sai định dạng, dữ liệu thiếu/sai kiểu và trường hợp storage không khả dụng.
- Service kiểm tra dữ liệu đầu vào nghiệp vụ trước khi ghi.
- Page module hiển thị thông báo lỗi phù hợp; service không thao tác DOM.
- Giá sản phẩm trong Giai đoạn 1 đến từ danh mục tĩnh phía frontend. Trong hệ thống thương mại thực tế, backend phải tự xác minh giá, sản phẩm, tồn kho và quyền truy cập; không được tin dữ liệu từ trình duyệt.

## 9. Kiểm thử và xác minh

Các luồng cần kiểm tra thủ công trên website:
- Điều hướng giữa trang chủ, thực đơn, chi tiết sản phẩm, giỏ hàng, checkout và kết quả đơn hàng.
- Lọc, tìm kiếm và sắp xếp sản phẩm.
- Thêm, tăng/giảm số lượng và xóa sản phẩm trong giỏ.
- Kiểm tra biểu mẫu liên hệ và checkout với dữ liệu hợp lệ/không hợp lệ.
- Tạo đơn hàng mô phỏng, kiểm tra dữ liệu kết quả và trạng thái giỏ hàng.
- Kiểm tra giao diện ở kích thước desktop, tablet và mobile.

Chỉ ghi nhận kiểm thử tự động khi có test runner và kết quả chạy thực tế. Các kiểm tra thủ công cần được ghi rõ là kiểm thử thủ công trong báo cáo.

## 10. Phạm vi mở rộng Giai đoạn 2

Nếu tích hợp Supabase hoặc backend trong tương lai:
- Bổ sung adapter/repository từ xa theo nhu cầu thực tế.
- Giữ quy tắc nghiệp vụ trong service; không đưa Supabase client vào mã giao diện.
- Không đặt service-role key trong frontend.
- Bật và kiểm thử Row Level Security (RLS) cho dữ liệu cần phân quyền.
- Xác minh giá, tình trạng sản phẩm, quyền truy cập và đơn hàng ở môi trường đáng tin cậy.
- Bổ sung kiểm thử tích hợp, xử lý lỗi mạng và chính sách bảo mật trước khi phát hành.

Đây là định hướng tương lai, không phải chức năng đã có trong Giai đoạn 1.
