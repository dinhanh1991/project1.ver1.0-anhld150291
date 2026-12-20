# 1Pizza 365 — Đặc tả yêu cầu phần mềm

- **Tài liệu:** Đặc tả yêu cầu phần mềm (SRS)
- **Phiên bản:** 1.0
- **Trạng thái:** Đường cơ sở cho Giai đoạn 1
- **Sản phẩm:** 1Pizza 365
- **Repository:** `dinhanh1991/project1.ver1.0-anhld150291`

## 1. Mục đích

1Pizza 365 là website kinh doanh pizza có khả năng hiển thị thích ứng, bao gồm trang giới thiệu thương hiệu và quy trình đặt hàng dành cho khách hàng. Phiên bản đầu tiên tập trung hoàn thiện trải nghiệm frontend bằng HTML5, CSS3 và JavaScript thuần với ES Modules. Cấu trúc hệ thống phải cho phép tích hợp backend cloud trong Giai đoạn 2 mà không cần viết lại các quy tắc nghiệp vụ cốt lõi.

## 2. Mục tiêu sản phẩm

1. Giới thiệu thương hiệu 1Pizza 365, thực đơn, chương trình khuyến mãi và các lợi thế chính.
2. Cho phép khách hàng duyệt, lọc, xem chi tiết và thêm sản phẩm pizza vào giỏ hàng.
3. Duy trì nội dung giỏ hàng qua các lần tải lại trang bằng LocalStorage của trình duyệt.
4. Kiểm tra dữ liệu thanh toán và cung cấp kết quả đặt hàng mô phỏng rõ ràng trong Giai đoạn 1.
5. Duy trì mã nguồn dễ đọc, dễ kiểm thử và có khả năng mở rộng bằng cách áp dụng SOLID, mẫu thiết kế phù hợp và DRY.
6. Tạo ra dự án có thể triển khai, đủ chất lượng đưa vào portfolio, đồng thời đáp ứng yêu cầu học phần là phục vụ website từ thư mục `public/`.

## 3. Phạm vi

### 3.1. Giai đoạn 1 — Frontend và lưu trữ cục bộ

**Bao gồm**
- Trang chủ giới thiệu và danh mục sản phẩm có khả năng hiển thị thích ứng.
- Lọc sản phẩm theo danh mục và hiển thị chi tiết sản phẩm.
- Thêm sản phẩm, cập nhật số lượng và xóa sản phẩm khỏi giỏ hàng.
- Tính tổng phụ giỏ hàng và tóm tắt đơn hàng.
- Lưu giỏ hàng bằng LocalStorage và khôi phục dữ liệu.
- Kiểm tra biểu mẫu thanh toán và hiển thị xác nhận mô phỏng tại trình duyệt.
- HTML ngữ nghĩa, hỗ trợ khả năng tiếp cận và bố cục thích ứng.
- Kiểm thử, tài liệu và triển khai thư mục `public/`.

**Không bao gồm**
- Xử lý thanh toán thật.
- Tạo đơn hàng phía máy chủ hoặc lưu dữ liệu khách hàng trên máy chủ.
- Tài khoản khách hàng và xác thực.
- Trang quản trị và quản lý sản phẩm.
- Tải hình ảnh lên cloud.
- Tích hợp giao hàng, tồn kho, thuế và vận chuyển trong môi trường thực tế.

Quy trình thanh toán trong Giai đoạn 1 chỉ là mô phỏng frontend. Hệ thống không được khiến khách hàng hiểu nhầm rằng đơn hàng hoặc khoản thanh toán thật đã được gửi đi.

### 3.2. Giai đoạn 2 — Tích hợp Supabase

Các chức năng dự kiến, sẽ được thiết kế và rà soát bảo mật riêng:
- Supabase Database để lưu sản phẩm, danh mục, hồ sơ khách hàng, đơn hàng và chi tiết đơn hàng.
- Supabase Storage để lưu hình ảnh sản phẩm và danh mục.
- Xác thực nếu triển khai tài khoản khách hàng.
- Row Level Security (RLS) và chính sách quyền tối thiểu cần thiết.
- Kiểm tra dữ liệu tạo đơn hàng và các thao tác nhạy cảm ở phía máy chủ hoặc backend đáng tin cậy.

Tuyệt đối không để lộ Supabase service-role key trong mã trình duyệt. Kiểm tra dữ liệu phía client nhằm cải thiện trải nghiệm, không phải ranh giới bảo mật.

## 4. Các tác nhân

| Tác nhân | Mô tả |
|---|---|
| Khách hàng vãng lai | Duyệt sản phẩm, quản lý giỏ hàng và hoàn thành quy trình thanh toán mô phỏng ở Giai đoạn 1. |
| Khách hàng đã đăng ký trong tương lai | Tác nhân của Giai đoạn 2; có thể quản lý hồ sơ và xem đơn hàng của chính mình sau khi thiết kế xác thực. |
| Quản trị viên trong tương lai | Tác nhân của Giai đoạn 2; có thể quản lý dữ liệu danh mục thông qua giao diện quản trị được phân quyền. |

Giai đoạn 1 không có xác thực hoặc kiểm soát truy cập theo vai trò.

## 5. Yêu cầu chức năng

### 5.1. Thương hiệu và điều hướng

| ID | Yêu cầu | Tiêu chí nghiệm thu |
|---|---|---|
| FR-01 | Hiển thị phần đầu trang và thanh điều hướng chính. | Các liên kết dẫn đến đúng khu vực/trang; điều hướng trên điện thoại vẫn dễ sử dụng. |
| FR-02 | Hiển thị khu vực nổi bật/ảnh bìa với lời kêu gọi hành động chính. | Nút hành động dẫn đến thực đơn hoặc khu vực đặt hàng. |
| FR-03 | Giới thiệu các lợi thế của thương hiệu. | Khu vực này hiển thị bốn điểm nổi bật rõ ràng. |
| FR-04 | Giới thiệu các ưu đãi combo (S/M/L). | Mỗi ưu đãi hiển thị tên, thành phần/mô tả và giá. |
| FR-05 | Giới thiệu các danh mục/loại pizza. | Việc chọn danh mục rõ ràng và có thể dẫn đến bộ lọc tương ứng trong danh mục sản phẩm. |
| FR-06 | Cung cấp biểu mẫu liên hệ. | Các trường bắt buộc được kiểm tra và phản hồi có thể tiếp cận; Giai đoạn 1 không gửi dữ liệu lên máy chủ. |
| FR-07 | Hiển thị chân trang. | Chân trang có điều hướng liên quan và thông tin thương hiệu/liên hệ. |

### 5.2. Danh mục sản phẩm và giỏ hàng

| ID | Yêu cầu | Tiêu chí nghiệm thu |
|---|---|---|
| FR-08 | Hiển thị danh mục sản phẩm. | Mỗi thẻ sản phẩm hiển thị tối thiểu tên, hình ảnh, giá và thao tác đặt hàng. |
| FR-09 | Hiển thị chi tiết sản phẩm. | Khách hàng có thể xem mô tả, hình ảnh, giá và các tùy chọn liên quan. |
| FR-10 | Lọc sản phẩm theo danh mục. | Chọn một danh mục sẽ hiển thị các sản phẩm phù hợp; tùy chọn xem tất cả khôi phục toàn bộ danh sách. |
| FR-11 | Thêm sản phẩm vào giỏ hàng. | Sản phẩm được chọn được thêm vào; nếu dòng sản phẩm đã tồn tại thì cập nhật theo định danh sản phẩm và các tùy chọn đã chọn. |
| FR-12 | Thay đổi số lượng trong giỏ hàng. | Thay đổi số lượng cập nhật thành tiền từng dòng và tổng phụ; số lượng không được nhỏ hơn một. |
| FR-13 | Xóa sản phẩm khỏi giỏ hàng. | Dòng được chọn bị xóa và các khoản tổng được tính lại. |
| FR-14 | Hiển thị tóm tắt giỏ hàng. | Giỏ hàng hiển thị số lượng, thành tiền từng dòng, tổng phụ và trạng thái giỏ hàng trống. |
| FR-15 | Hoàn thành quy trình thanh toán mô phỏng Giai đoạn 1. | Dữ liệu hợp lệ tạo xác nhận cục bộ rõ ràng; dữ liệu không hợp lệ bị từ chối kèm phản hồi tại từng trường. |
| FR-16 | Lưu dữ liệu giỏ hàng trong LocalStorage. | Thay đổi giỏ hàng được lưu và có thể đọc lại sau khi tải lại trang. |
| FR-17 | Khôi phục giỏ hàng khi ứng dụng khởi động. | Giỏ hàng đã lưu hợp lệ được khôi phục; dữ liệu bị thiếu hoặc sai định dạng được xử lý an toàn, không làm hỏng trang. |
| FR-18 | Kiểm tra dữ liệu người dùng nhập. | Kiểm tra trường bắt buộc, định dạng và giới hạn độ dài; lỗi được liên kết với trường tương ứng. |

### 5.3. Yêu cầu Giai đoạn 2 (dự kiến)

| ID | Yêu cầu | Tiêu chí nghiệm thu |
|---|---|---|
| FR-19 | Lưu đơn hàng đã gửi lên cloud. | Đơn hàng chỉ được lưu sau khi backend đáng tin cậy kiểm tra hợp lệ và thực hiện thao tác được phân quyền. |
| FR-20 | Quản lý hồ sơ khách hàng. | Khách hàng đã xác thực chỉ có thể truy cập dữ liệu hồ sơ của chính mình trong phạm vi được cấp quyền. |
| FR-21 | Lưu trữ và cung cấp hình ảnh danh mục. | Hình ảnh được cung cấp từ hệ thống lưu trữ có chính sách truy cập an toàn, cấu hình phù hợp. |
| FR-22 | Quản lý dữ liệu danh mục. | Quản trị viên được phân quyền có thể tạo, cập nhật và ngừng kinh doanh sản phẩm/danh mục. |

FR-19 đến FR-22 không thuộc tiêu chí nghiệm thu của Giai đoạn 1.

## 6. Quy tắc nghiệp vụ

1. Mỗi dòng trong giỏ hàng phải tham chiếu đến một mã định danh sản phẩm hợp lệ.
2. Số lượng trong giỏ hàng phải là số nguyên dương.
3. Giá sản phẩm dùng để tính giỏ hàng/đơn hàng phải là giá trị hợp lệ, không âm.
4. Thành tiền từng dòng = đơn giá × số lượng.
5. Tổng phụ = tổng thành tiền của tất cả các dòng.
6. Khi thay đổi số lượng hoặc xóa một dòng, phần tóm tắt phải được tính lại.
7. Giỏ hàng phải có trạng thái rỗng được xác định rõ.
8. Dữ liệu LocalStorage là dữ liệu đầu vào không đáng tin cậy: phải kiểm tra cấu trúc và giá trị trước khi sử dụng.
9. Trình duyệt không phải nguồn có thẩm quyền xác nhận giá cuối cùng hoặc chấp nhận đơn hàng trong Giai đoạn 2; backend đáng tin cậy phải kiểm tra lại tình trạng sản phẩm và giá.
10. Giai đoạn 1 phải ghi rõ thanh toán chỉ là mô phỏng và không được thu thập hoặc lưu thông tin xác thực thanh toán thật.

## 7. Yêu cầu phi chức năng

| ID | Thuộc tính chất lượng | Yêu cầu |
|---|---|---|
| NFR-01 | Thiết kế thích ứng | Hỗ trợ bố cục điện thoại, máy tính bảng và máy tính để bàn, không xuất hiện tràn ngang trong điều kiện sử dụng thông thường. |
| NFR-02 | Khả năng tiếp cận | Sử dụng HTML ngữ nghĩa, nhãn biểu mẫu được liên kết, alt text có ý nghĩa, điều khiển dùng được bằng bàn phím và trạng thái focus dễ nhận biết. |
| NFR-03 | Hiệu năng | Tối ưu kích thước/định dạng hình ảnh, tránh xử lý JavaScript không cần thiết và tài nguyên quá lớn. |
| NFR-04 | Khả năng bảo trì | Tách giao diện, logic nghiệp vụ, lưu trữ và tiện ích dùng chung thành các module có trách nhiệm rõ ràng. |
| NFR-05 | Khả năng kiểm thử | Khi khả thi, các quy tắc nghiệp vụ phải kiểm thử được mà không cần dựng DOM hoặc kết nối backend đang hoạt động. |
| NFR-06 | Độ tin cậy | Dữ liệu lưu trữ không hợp lệ hoặc không khả dụng không được làm ứng dụng lỗi khi khởi động. |
| NFR-07 | Tương thích | Sử dụng các tính năng trình duyệt được hỗ trợ bởi những trình duyệt evergreen hiện hành; ghi lại mọi yêu cầu hỗ trợ tính năng đặc biệt. |
| NFR-08 | Bảo mật | Không đặt bí mật trong mã frontend; kiểm tra dữ liệu không đáng tin cậy và áp dụng phân quyền backend trong Giai đoạn 2. |
| NFR-09 | Tính dễ sử dụng | Cung cấp trạng thái đang tải, rỗng, thành công và lỗi rõ ràng khi phù hợp. |
| NFR-10 | Chất lượng mã nguồn | Áp dụng SOLID, DRY và mẫu thiết kế một cách thực tiễn; tránh các phần trừu tượng làm tăng độ phức tạp mà không giải quyết vấn đề thực tế. |

## 8. Ràng buộc kỹ thuật

- Frontend: HTML5, CSS3, JavaScript thuần (ES Modules).
- Giai đoạn 1 không yêu cầu framework frontend.
- Mã nguồn tĩnh và website có thể triển khai phải nằm trong `public/`.
- Sử dụng Git để quản lý phiên bản; nhánh mặc định của repository hiện tại là `master`.
- LocalStorage là cơ chế lưu giỏ hàng trong Giai đoạn 1.
- Supabase là tích hợp dự kiến ở Giai đoạn 2, không phải dependency của Giai đoạn 1.

## 9. Định nghĩa hoàn thành (Definition of Done)

Một chức năng được xem là hoàn thành khi:
1. Đáp ứng các tiêu chí nghiệm thu của chức năng đó.
2. Hoạt động đúng trên bố cục máy tính và điện thoại đã thống nhất.
3. Các trường hợp biên và trạng thái lỗi liên quan được xử lý.
4. Không phát sinh lỗi mới trong console.
5. Mã nguồn đã được rà soát về ranh giới trách nhiệm, mã lặp và hướng phụ thuộc.
6. Các bài kiểm thử liên quan hoặc ca kiểm thử thủ công đã được ghi nhận đều đạt.
7. Tài liệu được cập nhật khi hành vi hoặc kiến trúc thay đổi.
8. Thay đổi được commit với thông điệp rõ ràng, tập trung.

## 10. Các quyết định còn để ngỏ

Những chi tiết sau sẽ được chốt trong quá trình thiết kế giao diện và dữ liệu, không tự suy đoán khi lập trình:
- Danh mục sản phẩm chính xác, tùy chọn sản phẩm và giá bán.
- Màu sắc thương hiệu, kiểu chữ và hình ảnh cuối cùng.
- Chi tiết sản phẩm sử dụng trang riêng, hộp thoại hay ngăn trượt.
- Các trường thông tin chính xác trong biểu mẫu liên hệ và thanh toán.
- Quy trình đơn hàng Giai đoạn 2, mô hình xác thực và chính sách RLS.
