# 1Pizza 365 — Kiến trúc phần mềm

- **Tài liệu:** Kiến trúc phần mềm
- **Phiên bản:** 1.0
- **Trạng thái:** Đường cơ sở cho Giai đoạn 1
- **Phong cách kiến trúc:** Kiến trúc phân lớp tinh gọn với JavaScript thuần và ES Modules
- **Tài liệu liên quan:** [Đặc tả yêu cầu](./requirements.md)

## 1. Mục tiêu kiến trúc

1. Tách biệt trách nhiệm trình bày, quy tắc nghiệp vụ và lưu trữ dữ liệu.
2. Giúp kiểm thử logic nghiệp vụ mà không phụ thuộc vào DOM hoặc LocalStorage.
3. Cho phép chuyển từ LocalStorage sang API từ xa/Supabase với tác động tối thiểu đến các dịch vụ nghiệp vụ.
4. Giữ mã nguồn dễ hiểu, phù hợp với dự án quy mô nhỏ và một người phát triển.
5. Chỉ áp dụng SOLID, DRY và các mẫu thiết kế khi chúng giải quyết một vấn đề thiết kế thực tế.

Đây là kiến trúc tinh gọn, không nhằm tái tạo sự phức tạp của một framework doanh nghiệp lớn.

## 2. Công nghệ và môi trường thực thi

- HTML5 với các thẻ ngữ nghĩa.
- CSS3 sử dụng custom properties, Flexbox và Grid.
- JavaScript thuần với ES Modules gốc của trình duyệt.
- LocalStorage của trình duyệt để lưu giỏ hàng trong Giai đoạn 1.
- Supabase được để dành cho Giai đoạn 2.
- Mã nguồn website tiếp tục nằm trong thư mục `public/`.

Các module JavaScript được nạp bằng `type="module"`. Không đưa thêm hệ thống build nếu chưa có yêu cầu cụ thể chứng minh sự cần thiết.

## 3. Các tầng logic

### 3.1. Tầng trình bày

**Vị trí:** `components/` và các module giao diện theo từng trang.

Trách nhiệm:
- Hiển thị thẻ sản phẩm, điều hướng, giỏ hàng và phản hồi của biểu mẫu.
- Tiếp nhận tương tác của người dùng.
- Gọi các dịch vụ ứng dụng.
- Cập nhật giao diện dựa trên kết quả dịch vụ hoặc sự kiện của ứng dụng.

Quy tắc:
- Không tự tính toán các tổng tiền nghiệp vụ có tính quyết định.
- Không đọc/ghi LocalStorage trực tiếp.
- Không gọi Supabase trực tiếp.
- Không chứa các quy tắc kiểm tra nghiệp vụ bị lặp lại.

### 3.2. Tầng ứng dụng / nghiệp vụ

**Vị trí:** `services/`.

Trách nhiệm:
- Triển khai các ca sử dụng như lấy danh sách sản phẩm, thêm sản phẩm vào giỏ, thay đổi số lượng, xóa sản phẩm và chuẩn bị thanh toán.
- Thực thi quy tắc nghiệp vụ và điều phối các repository.
- Trả về kết quả nhất quán hoặc phát sinh các lỗi miền nghiệp vụ/ứng dụng đã được mô tả.

Quy tắc:
- Không phụ thuộc vào các phần tử DOM.
- Không cần biết dữ liệu được lưu trong LocalStorage, bộ nhớ hay dịch vụ từ xa.
- Nhận các thành phần phụ thuộc thông qua tham số hàm/constructor (Dependency Injection thủ công).

### 3.3. Tầng truy cập dữ liệu

**Vị trí:** `repositories/`.

Trách nhiệm:
- Xác định và triển khai các thao tác truy cập dữ liệu.
- Cô lập việc tuần tự hóa dữ liệu, truy cập LocalStorage và các lời gọi API trong tương lai.
- Kiểm tra và chuẩn hóa dữ liệu tại ranh giới tiếp nhận dữ liệu từ nơi lưu trữ.

Các triển khai có thể có trong Giai đoạn 1:
- `LocalStorageCartRepository`
- `StaticProductRepository` (hoặc repository sử dụng dữ liệu tĩnh/trong bộ nhớ)

Giai đoạn 2 có thể bổ sung các triển khai từ xa mà không chuyển logic lưu trữ vào tầng dịch vụ hoặc module giao diện.

### 3.4. Tiện ích dùng chung và cấu hình

**Vị trí:** `utils/` và `config/`.

Trách nhiệm:
- Cung cấp các hàm thuần có thể tái sử dụng, chẳng hạn định dạng tiền tệ và chuẩn hóa dữ liệu nhập.
- Quản lý cấu hình ứng dụng và việc kết nối các thành phần phụ thuộc.
- Không đặt các quy trình nghiệp vụ vào những tệp tiện ích chung chung.

### 3.5. Dữ liệu tĩnh và model

**Vị trí:** `data/` và có thể có `models/`.

- Tách dữ liệu danh mục sản phẩm ban đầu khỏi mã hiển thị giao diện.
- Ưu tiên các đối tượng dữ liệu đơn giản đã được kiểm tra, trừ khi một lớp model thực sự cung cấp hành vi hoặc các bất biến có ý nghĩa.
- Không tạo class chỉ để mô phỏng Java hoặc để lấp đầy cấu trúc thư mục.

## 4. Cấu trúc thư mục đề xuất

Chỉ tạo tệp theo từng bước khi bắt đầu triển khai; không tạo hàng loạt tệp giữ chỗ rỗng.

```text
public/
├── index.html
├── assets/
│   ├── images/
│   │   ├── banners/
│   │   ├── pizzas/
│   │   └── icons/
│   └── fonts/
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
└── js/
    ├── main.js
    ├── config/
    │   └── create-app.js
    ├── data/
    │   └── products.js
    ├── components/
    │   ├── Navbar.js
    │   ├── ProductCard.js
    │   └── CartUI.js
    ├── services/
    │   ├── ProductService.js
    │   ├── CartService.js
    │   └── OrderService.js
    ├── repositories/
    │   ├── ProductRepository.js
    │   └── CartRepository.js
    ├── events/
    │   └── EventBus.js
    └── utils/
        ├── currency.js
        └── validation.js

docs/
├── requirements.md
└── architecture.md
```

Cấu trúc trên là bản đồ định hướng, không phải yêu cầu phải tạo mọi tệp ngay lập tức. Chỉ bổ sung `factories/`, `strategies/` hoặc module khác khi có ca sử dụng cụ thể cần đến.

## 5. Hướng phụ thuộc

Hướng phụ thuộc dự kiến:

```text
Thành phần giao diện (UI Components)
              |
              v
Dịch vụ ứng dụng (Application Services)
              |
              v
Hợp đồng Repository / Các thao tác được kỳ vọng
              ^
              |
Các triển khai Repository
              |
              v
LocalStorage / Dữ liệu tĩnh / API trong tương lai
```

Việc kết nối các thành phần được thực hiện tại điểm khởi tạo ứng dụng (`config/create-app.js` hoặc `main.js`): khởi tạo các repository cụ thể, truyền chúng vào dịch vụ, sau đó cung cấp dịch vụ cho các thành phần giao diện.

Các dịch vụ nghiệp vụ phải phụ thuộc vào những thao tác mà chúng cần, không phụ thuộc trực tiếp vào API lưu trữ của trình duyệt hoặc một Supabase client cụ thể.

## 6. Hướng dẫn áp dụng SOLID

### S — Single Responsibility Principle (Nguyên tắc đơn trách nhiệm)

Mỗi module nên có một lý do thay đổi mang tính gắn kết.

Ví dụ:
- `CartService`: các ca sử dụng và quy tắc nghiệp vụ của giỏ hàng.
- `CartRepository`: lưu trữ và tuần tự hóa dữ liệu giỏ hàng.
- `CartUI`: hiển thị trạng thái giỏ hàng và xử lý tương tác giao diện liên quan.
- `currency.js`: chỉ định dạng tiền tệ.

Không tạo một module lớn vừa hiển thị giao diện, tính toán, lưu trữ vừa xử lý thanh toán.

### O — Open/Closed Principle (Nguyên tắc đóng/mở)

Ưu tiên các điểm mở rộng khi thực sự dự kiến có nhiều biến thể.

Ví dụ: tạo một triển khai repository riêng cho dữ liệu giỏ hàng/đơn hàng từ xa thay vì thêm các điều kiện phân biệt LocalStorage và Supabase ở khắp tầng dịch vụ.

Không tạo plugin registry hoặc framework mở rộng tổng quát khi chưa có triển khai thứ hai hay ca sử dụng thực tế.

### L — Liskov Substitution Principle (Nguyên tắc thay thế Liskov)

Khi có nhiều triển khai cùng đáp ứng một hợp đồng repository, mỗi triển khai phải giữ nguyên hành vi, cấu trúc đầu vào/đầu ra và cách biểu đạt lỗi như kỳ vọng.

Ví dụ: repository giỏ hàng dùng LocalStorage và repository giỏ hàng từ xa trong tương lai đều phải đáp ứng các thao tác mà CartService cần. Không khẳng định có thể thay thế cho nhau nếu một triển khai âm thầm thay đổi ý nghĩa của thao tác.

### I — Interface Segregation Principle (Nguyên tắc phân tách interface)

JavaScript không bắt buộc khai báo interface theo kiểu Java. Hãy thể hiện hợp đồng nhỏ thông qua các thao tác mà bên sử dụng thực sự cần.

Ví dụ: dịch vụ chỉ đọc sản phẩm nên nhận khả năng truy cập repository chỉ đọc, thay vì một đối tượng lớn chứa cả các phương thức quản trị không liên quan.

### D — Dependency Inversion Principle (Nguyên tắc đảo ngược phụ thuộc)

Các dịch vụ nghiệp vụ cấp cao không được tự khởi tạo hoặc phụ thuộc trực tiếp vào API trình duyệt hay API của nhà cung cấp cấp thấp.

Truyền repository vào dịch vụ dưới dạng dependency. Việc tạo các dependency cụ thể được tập trung tại composition root (điểm kết nối thành phần).

## 7. Các mẫu thiết kế

Chỉ sử dụng mẫu thiết kế để giải quyết nhu cầu cụ thể; không dùng chúng làm yếu tố trang trí.

| Mẫu thiết kế | Dự kiến áp dụng | Thời điểm đưa vào |
|---|---|---|
| Repository | Cô lập việc truy cập dữ liệu sản phẩm/giỏ hàng/đơn hàng. | Từ ca sử dụng đầu tiên cần lưu trữ dữ liệu. |
| Dependency Injection | Cung cấp triển khai repository cho các dịch vụ. | Khi kết nối các thành phần của ứng dụng. |
| Observer / Pub-Sub | Thông báo cho các vùng giao diện độc lập khi trạng thái giỏ hàng thay đổi. | Khi nhiều thành phần cần nhận cùng thay đổi trạng thái mà không phụ thuộc trực tiếp vào nhau. |
| Strategy | Đóng gói các cách tính giá, giảm giá hoặc phí giao hàng có thể thay thế. | Chỉ khi tồn tại ít nhất hai thuật toán/biến thể thực tế. |
| Factory | Tập trung việc tạo đối tượng có cấu hình hoặc biến thể đáng kể. | Chỉ khi logic khởi tạo trở nên phức tạp hoặc có nhiều biến thể. |
| Module pattern | Đóng gói mã thông qua ranh giới ES Modules. | Xuyên suốt ứng dụng. |

Không đưa một mẫu thiết kế vào chỉ vì nó xuất hiện trong tài liệu này. Ưu tiên thiết kế đơn giản nhất đáp ứng được yêu cầu.

## 8. DRY và tái sử dụng mã nguồn

- Đặt mỗi quy tắc nghiệp vụ tại một nơi có thẩm quyền duy nhất.
- Tái sử dụng các hàm thuần cho quy tắc định dạng và kiểm tra thực sự được dùng chung.
- Tránh sao chép phép tính giá/số lượng vào các thành phần giao diện.
- Chỉ dùng chung hàm tạo giao diện khi phần trừu tượng vẫn rõ ràng.
- Không ép các đoạn mã không liên quan vào một hàm tiện ích chung chỉ vì chúng trông giống nhau.
- Chấp nhận sự lặp lại rõ ràng hơn một phần trừu tượng được tạo quá sớm và che khuất ý định; chỉ tái cấu trúc khi phần lặp lại thực sự đại diện cho cùng một quy tắc hoặc trách nhiệm.

## 9. Xử lý lỗi và ranh giới dữ liệu

- Xem dữ liệu từ LocalStorage và API trong tương lai là dữ liệu đầu vào không đáng tin cậy.
- Xử lý trường hợp bộ nhớ không khả dụng, JSON sai định dạng, thiếu trường và giá trị không hợp lệ.
- Thông báo hiển thị cho khách hàng thuộc tầng trình bày; dịch vụ chỉ trả về kết quả/lỗi có ý nghĩa, không thao tác DOM.
- Không âm thầm bỏ qua lỗi.
- Không để lộ stack trace hoặc chi tiết triển khai nội bộ cho khách hàng.
- Trong Giai đoạn 2, backend đáng tin cậy phải kiểm tra lại giá, tình trạng sản phẩm, quyền truy cập và dữ liệu đơn hàng.

## 10. Quản lý trạng thái

Trong Giai đoạn 1, trạng thái giỏ hàng được quản lý thông qua CartService:

1. Giao diện gọi một ca sử dụng của giỏ hàng.
2. CartService kiểm tra thao tác được yêu cầu và cập nhật trạng thái giỏ hàng trong bộ nhớ.
3. CartRepository lưu trạng thái mới.
4. CartService trả về trạng thái đã cập nhật hoặc phát sự kiện cart-changed khi cần phối hợp giữa các thành phần bằng sự kiện.
5. Giao diện hiển thị trạng thái hiện tại/được trả về.

Tránh duy trì nhiều bản tổng tiền hoặc số lượng sản phẩm mâu thuẫn nhau ở các thành phần giao diện khác nhau.

## 11. Chiến lược kiểm thử

- Kiểm thử đơn vị các quy tắc nghiệp vụ thuần như kiểm tra số lượng và tính tổng phụ.
- Kiểm thử CartService bằng repository giả hoặc repository trong bộ nhớ.
- Kiểm thử hành vi LocalStorage repository với các trường hợp dữ liệu hợp lệ, bị thiếu, sai định dạng và bộ nhớ không khả dụng.
- Kiểm thử giao diện với giỏ hàng rỗng, giỏ có sản phẩm, thay đổi số lượng, xóa sản phẩm và lỗi biểu mẫu.
- Kiểm tra khả năng hiển thị thích ứng và điều hướng bằng bàn phím.
- Giai đoạn 2 bổ sung kiểm thử tích hợp cho chính sách truy cập Supabase, phân quyền và tạo đơn hàng tại môi trường đáng tin cậy.

## 12. Mở rộng kiến trúc trong Giai đoạn 2

Khi tích hợp Supabase:
- Bổ sung các triển khai repository từ xa hoặc API adapter phía sau những hợp đồng hiện có mà tầng dịch vụ sử dụng.
- Đặt cấu hình Supabase client trong module hạ tầng/cấu hình riêng.
- Tuyệt đối không để lộ service-role key trong mã frontend.
- Bật và kiểm thử Row Level Security (RLS) cho các bảng chứa dữ liệu thuộc người dùng hoặc dữ liệu cần phân quyền.
- Kiểm tra lại tổng tiền đơn hàng và tình trạng sản phẩm trong môi trường đáng tin cậy.
- Rà soát xác thực, chính sách Storage, xử lý lỗi và di chuyển dữ liệu trước khi phát hành.

## 13. Bản ghi quyết định kiến trúc

| Quyết định | Lý do |
|---|---|
| JavaScript thuần với ES Modules | Phù hợp phạm vi học phần và tạo ranh giới module rõ ràng mà không cần framework. |
| Kiến trúc phân lớp tinh gọn | Tách giao diện, logic nghiệp vụ và lưu trữ nhưng vẫn dễ quản lý với dự án nhỏ. |
| Dependency Injection thủ công | Làm rõ dependency mà không cần thêm container/framework. |
| LocalStorage cho giỏ hàng Giai đoạn 1 | Cho phép lưu trạng thái mà không cần backend; được cô lập thông qua repository. |
| Để Supabase sang Giai đoạn 2 | Cho phép hành vi frontend và các hợp đồng ổn định trước khi tích hợp cloud. |
| Áp dụng SOLID và mẫu thiết kế một cách thực tiễn | Cải thiện khả năng bảo trì mà không thiết kế quá mức cần thiết. |
| Giữ mã nguồn triển khai trong `public/` | Đáp ứng yêu cầu triển khai của học phần/repository. |
