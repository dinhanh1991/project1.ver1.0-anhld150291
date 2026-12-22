# 1Pizza 365 — Nhật ký sử dụng công cụ AI

- **Dự án:** Website quảng bá và đặt hàng 1Pizza 365
- **Công cụ AI:** ChatGPT (OpenAI)
- **Vai trò của AI:** Trợ lý phân tích yêu cầu, tư vấn kiến trúc, hỗ trợ viết và rà soát mã nguồn, đề xuất kiểm thử và cải thiện UI/UX.
- **Người thực hiện:** Sinh viên phát triển, quyết định áp dụng thay đổi, chạy thử và chịu trách nhiệm về sản phẩm cuối cùng.
- **Phạm vi:** Giai đoạn Frontend sử dụng HTML5, CSS3 và JavaScript ES Modules.

> Tài liệu này ghi lại các nhóm công việc AI đã hỗ trợ trong quá trình trao đổi và phát triển dự án. Đây không phải bản xuất toàn bộ lịch sử hội thoại. Khi nộp bài, sinh viên nên đính kèm ảnh chụp các phiên trao đổi thực tế và kết quả chạy thử để làm minh chứng bổ sung.

## 1. Các hoạt động có AI hỗ trợ

| STT | Giai đoạn | Nội dung AI hỗ trợ | Kết quả/đầu ra trong dự án | Cách người thực hiện xác minh |
|---|---|---|---|---|
| 1 | Phân tích yêu cầu | Phân rã đề bài thành các phân đoạn Landing Page, chức năng, yêu cầu responsive và tiêu chí nghiệm thu. | Tài liệu yêu cầu, sitemap và checklist chức năng. | Đối chiếu lại từng mục với đề bài học phần. |
| 2 | Thiết kế kiến trúc | Trao đổi về phân lớp UI – Service – Repository, trách nhiệm module, SOLID, DRY và lựa chọn mẫu thiết kế phù hợp. | Các module CartService, CartRepository, OrderService, OrderRepository và validation dùng chung. | Rà soát import, luồng dữ liệu và thử các thao tác thực tế. |
| 3 | Phát triển giao diện | Nhận góp ý về bố cục, responsive, khả năng truy cập, biểu mẫu và tính nhất quán giữa các trang. | Các trang chủ, thực đơn, chi tiết sản phẩm, giỏ hàng, thanh toán và kết quả đơn hàng. | Kiểm tra giao diện trên trình duyệt và các kích thước màn hình. |
| 4 | Phát triển chức năng | Trao đổi về tìm/lọc/sắp xếp sản phẩm, giỏ hàng, lưu LocalStorage, xác thực dữ liệu và mô phỏng đặt hàng. | JavaScript ES Modules, CartService, OrderService và các repository. | Chạy các ca kiểm thử thủ công, kiểm tra trạng thái và dữ liệu lưu trữ. |
| 5 | Sửa lỗi và rà soát | Cung cấp mã nguồn/lỗi để AI phân tích nguyên nhân, đề xuất sửa theo phạm vi nhỏ. | Các điều chỉnh trong validation, luồng giỏ hàng và luồng đơn hàng. | Người thực hiện áp dụng thay đổi, chạy lại ca kiểm thử và kiểm tra Console. |
| 6 | Hoàn thiện UI/UX | Yêu cầu đánh giá trang kết quả đơn hàng và thống nhất cách dùng Bootstrap Icons. | Tách CSS trang kết quả, đồng bộ header/footer và bổ sung icon. | Kiểm tra trực quan sau khi cập nhật mã nguồn. |
| 7 | Hoàn thiện theo đề bài | Đối chiếu form liên hệ và footer với yêu cầu nộp bài. | Bổ sung trường số điện thoại, kiểm tra số điện thoại và biểu tượng mạng xã hội ở footer. | Kiểm tra trường bắt buộc, số điện thoại hợp lệ/không hợp lệ và giao diện footer. |

## 2. Ví dụ câu lệnh (prompt) đã sử dụng

Các ví dụ dưới đây được biên soạn ngắn gọn để mô tả những yêu cầu thực tế đã trao đổi trong quá trình làm dự án:

1. “Đối chiếu các chức năng website hiện có với đề bài và chỉ ra những phần còn thiếu trước khi hoàn thiện Frontend.”
2. “Rà soát kiến trúc giỏ hàng theo hướng tách UI, Service và Repository; chỉ ra lỗi, nguyên nhân và cách sửa.”
3. “Kiểm tra luồng Checkout → lưu đơn hàng → trang kết quả; bảo đảm dữ liệu đơn hàng được lưu và giỏ hàng chỉ xóa sau khi lưu thành công.”
4. “Đánh giá giao diện trang kết quả đơn hàng để đồng nhất với các trang còn lại, đồng thời giữ responsive.”
5. “Bổ sung trường số điện thoại cho form liên hệ, kiểm tra dữ liệu nhập và cập nhật footer có thông tin liên hệ cùng Social Icons.”

## 3. Nguyên tắc sử dụng AI

- AI được dùng như công cụ hỗ trợ, không thay thế việc đọc hiểu yêu cầu và quyết định kỹ thuật của sinh viên.
- Không đưa thông tin đăng nhập, khóa bí mật hoặc dữ liệu cá nhân nhạy cảm vào prompt.
- Mã nguồn do sinh viên xem xét, tích hợp và kiểm thử trước khi sử dụng.
- Không xem gợi ý của AI là bằng chứng rằng chức năng đã chạy đúng; cần kiểm thử thực tế.
- Các thông tin minh họa (sản phẩm, giá, địa chỉ hoặc tài khoản mạng xã hội) phải được ghi rõ, không trình bày như thông tin kinh doanh có thật.

## 4. Minh chứng nên đính kèm trong báo cáo

Sinh viên bổ sung ảnh chụp màn hình từ các phiên ChatGPT thực tế, ưu tiên các nội dung:

1. Trao đổi phân tích đề bài và lập kế hoạch 7 Section.
2. Trao đổi thiết kế kiến trúc và phân tách Service/Repository.
3. Trao đổi sửa lỗi hoặc kiểm thử giỏ hàng và thanh toán.
4. Trao đổi đánh giá responsive/UI/UX và hoàn thiện trang kết quả.
5. Trao đổi đối chiếu đề bài, bổ sung form liên hệ và footer.

Mỗi ảnh nên có chú thích ngắn: **Vấn đề – AI hỗ trợ – Thay đổi đã áp dụng – Kết quả kiểm thử**.

## 5. Kết luận

ChatGPT được sử dụng xuyên suốt các hoạt động nghiên cứu yêu cầu, thiết kế, triển khai, rà soát và tối ưu giao diện/chức năng. Sinh viên vẫn trực tiếp quản lý mã nguồn, lựa chọn giải pháp, kiểm thử và chịu trách nhiệm về sản phẩm nộp. Nhật ký này cần được đối chiếu với lịch sử trao đổi và ảnh minh chứng thực tế trước khi đưa vào báo cáo chính thức.
