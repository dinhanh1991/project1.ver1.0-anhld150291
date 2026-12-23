# 1Pizza 365

Website frontend của dự án **1Pizza 365**, xây dựng cho môn học **Thiết kế web và triển khai hệ thống phần mềm**.

## Giới thiệu

1Pizza 365 là website giới thiệu thương hiệu pizza, thực đơn, combo khuyến mãi, giỏ hàng và quy trình thanh toán mô phỏng. Dự án tập trung vào giao diện HTML5/CSS3 và JavaScript thuần, lưu giỏ hàng bằng LocalStorage ở Giai đoạn 1.

## Chức năng chính

- Trang chủ giới thiệu thương hiệu, combo S/M/L và các món nổi bật.
- Danh mục pizza, lọc theo loại, xem chi tiết và thêm vào giỏ hàng.
- Quản lý số lượng, xóa sản phẩm và tính tổng giỏ hàng bằng LocalStorage.
- Biểu mẫu thanh toán mô phỏng và trang kết quả đơn hàng.
- Biểu mẫu liên hệ có kiểm tra dữ liệu phía trình duyệt.
- Bố cục thích ứng cho màn hình máy tính, máy tính bảng và điện thoại.

## Công nghệ

| Thành phần | Chi tiết |
| :--- | :--- |
| Ngôn ngữ giao diện | HTML5, CSS3, JavaScript |
| Framework frontend | Không sử dụng framework ở Giai đoạn 1 |
| Kiến trúc mã nguồn | ES Modules |
| Lưu trữ Giai đoạn 1 | LocalStorage và SessionStorage |
| Cơ sở dữ liệu | Chưa sử dụng; Giai đoạn 2 dự kiến tích hợp Supabase |
| Quản lý mã nguồn | Git/GitLab và GitHub |

## Cấu trúc

Mã nguồn website triển khai nằm trong thư mục `public/`:

- `public/index.html`: trang chủ.
- `public/pages/`: trang thực đơn, chi tiết, giỏ hàng, thanh toán và kết quả.
- `public/css/`: cấu hình giao diện, bố cục và trang responsive.
- `public/js/`: dữ liệu, module nghiệp vụ, repository và trang JavaScript.

## Chạy dự án

Dự án có thể chạy bằng một web server tĩnh. Ví dụ dùng Python:

```powershell
cd public
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`.

## Repository

- GitHub: `https://github.com/dinhanh1991/project1.ver1.0-anhld150291`
- GitLab: `https://git-dnu.onschool.edu.vn/fit4014/project1.ver1.0/project1.ver1.0-anhld150291`

## Người thực hiện

- dinhanh1991 — phát triển dự án.

## Lưu ý

Thanh toán, đặt hàng và biểu mẫu liên hệ ở Giai đoạn 1 chỉ mô phỏng ở trình duyệt; dữ liệu chưa được gửi hoặc lưu trên máy chủ. Các địa chỉ kinh doanh và tài khoản mạng xã hội chưa được xác nhận sẽ được đánh dấu là thông tin minh họa hoặc chưa công bố.
