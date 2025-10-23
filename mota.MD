🏗️ MÔ TẢ HỆ THỐNG WEB BÁN HÀNG NỘI THẤT
1. Giới thiệu

Hệ thống bán hàng nội thất được xây dựng nhằm phục vụ cả khách hàng mua online và bán hàng trực tiếp tại cửa hàng.
Toàn bộ hệ thống vận hành trên nền tảng:

Backend: Node.js + MongoDB + Socket.IO

Frontend: Next.js (React), giao diện hiện đại, dễ sử dụng

Realtime: cập nhật trạng thái đơn hàng, thông báo, và quản lý giao hàng thời gian thực

Mục tiêu:

Bán hàng nội thất theo cấu trúc danh mục dạng cây phân cấp (Category Tree)

Hỗ trợ quản lý đơn hàng, quản lý kho, vận chuyển, POS bán tại quầy, báo cáo doanh thu, và tồn kho realtime

2. Cấu trúc hệ thống tổng thể

Hệ thống gồm 4 phần chính:

Website khách hàng (Frontend)

Giao diện hiển thị sản phẩm, giỏ hàng, tìm kiếm, đặt hàng COD

Trang quản trị (Admin Panel)

Quản lý toàn bộ dữ liệu: sản phẩm, danh mục, đơn hàng, shipper, kho, báo cáo, POS

Hệ thống shipper (Delivery Portal)

Mỗi shipper có link riêng để xem đơn được giao, cập nhật trạng thái, chụp ảnh xác nhận

Hệ thống tính tiền tại quầy (POS)

Dành cho nhân viên bán hàng tại cửa hàng, có tính năng tìm khách theo SĐT, tính tiền, in hóa đơn, lưu doanh thu

3. Tính năng chi tiết theo vai trò
3.1. Khách hàng (User)

Xem sản phẩm theo danh mục dạng cây:
Ví dụ: Tủ → Tủ gỗ → Tủ gỗ 3 cánh

Bộ lọc sản phẩm theo giá, chất liệu, thương hiệu, loại gỗ, màu sắc, kích thước (theo loại kích thước tương ứng với từng danh mục)

Tìm kiếm thông minh (search theo tên, tag)

Trang chi tiết sản phẩm (ảnh, mô tả, thông số kích thước chi tiết theo loại sản phẩm, giá, tình trạng còn hàng theo từng màu/kích thước)

Thêm sản phẩm vào giỏ hàng, wishlist

Đặt hàng COD: nhập thông tin (họ tên, số điện thoại, địa chỉ), không cần thanh toán online

Xem trạng thái đơn hàng trực tiếp trên website (thông báo popup với tiếng "ting ting" khi có cập nhật)

Xem lại lịch sử mua hàng, trạng thái giao hàng

Gửi đánh giá, phản hồi về sản phẩm

3.2. Quản trị viên (Admin)
1. Quản lý danh mục (Category Management)

Tạo danh mục theo dạng cây (parent – child)

Tự động hiển thị breadcrumb

Mỗi danh mục có slug SEO-friendly, meta title, description

2. Quản lý sản phẩm (Product Management)

CRUD sản phẩm: tên, mô tả, hình ảnh, giá, tồn kho, SKU

Cho phép sản phẩm có nhiều phiên bản (màu sắc, kích thước, vật liệu)

Quản lý màu sắc sản phẩm:
- Mỗi sản phẩm có thể có nhiều màu sắc khác nhau
- Mỗi màu có hình ảnh riêng, giá riêng, tồn kho riêng
- Khách hàng có thể chọn màu trực tiếp trên trang sản phẩm
- Quản lý tồn kho theo từng màu sắc của sản phẩm

Quản lý kích thước sản phẩm theo loại sản phẩm:
- Tùy chỉnh loại kích thước theo từng danh mục sản phẩm (Ví dụ: Tủ có Cao x Rộng x Sâu, Ghế có Cao x Rộng x Sâu, Bàn có Dài x Rộng x Cao, Giường có Dài x Rộng x Cao)
- Mỗi kích thước có giá riêng và tồn kho riêng
- Hiển thị thông số kích thước chi tiết trên trang sản phẩm
- Bộ lọc tìm kiếm theo kích thước (theo loại kích thước tương ứng)
- Quản lý tồn kho theo từng kích thước cụ thể của sản phẩm

Liên kết với danh mục tương ứng

Cho phép import/export file Excel

Theo dõi lượng tồn kho (real-time)

Quản lý tag, thương hiệu, nhà cung cấp

3. Quản lý kho hàng (Inventory Management)

Nhập hàng (phiếu nhập kho): chọn sản phẩm, số lượng, giá nhập

Xuất hàng: khi đơn hàng bán thành công, hệ thống tự trừ tồn

Điều chỉnh tồn kho thủ công (nếu có sai lệch)

Lịch sử nhập xuất (import/export history)

Cảnh báo tồn kho thấp (low stock alert)

Báo cáo tồn kho cuối kỳ, giá trị hàng tồn

4. Quản lý đơn hàng (Order Management)

Xem danh sách đơn hàng theo trạng thái:

Đơn mới (pending)

Đã xác nhận (confirmed)

Đang giao (shipping)

Hoàn tất (delivered)

Hủy (cancelled)

Xem chi tiết đơn hàng, thông tin khách, sản phẩm, tổng tiền

Gán đơn cho shipper

Ghi chú đơn hàng nội bộ

Theo dõi tiến trình giao hàng realtime (Socket.IO)

Xuất đơn hàng ra file CSV hoặc PDF

5. Quản lý vận chuyển (Shipping Management)

Tạo danh sách shipper, cấp tài khoản / link đăng nhập riêng

Giao đơn cho từng shipper

Theo dõi trạng thái từng đơn hàng đang giao

Xem vị trí giao hàng (nếu shipper bật định vị)

Xem ảnh xác nhận giao hàng và ghi chú của shipper

6. Quản lý khách hàng (Customer Management)

Tìm kiếm khách hàng theo số điện thoại

Xem lịch sử mua hàng của từng khách

Ghi chú nội bộ (ví dụ: khách thân thiết, hay trả chậm,…)

Tự động nhóm khách theo giá trị mua hàng (LTV)

7. POS – Bán tại cửa hàng

Nhập sản phẩm nhanh bằng mã SKU hoặc tìm tên, chọn màu sắc và kích thước sản phẩm (hiển thị loại kích thước theo danh mục)

Thêm / xoá / chỉnh số lượng sản phẩm trong giỏ POS

Tìm khách theo số điện thoại → nếu chưa có, hệ thống tạo mới

Nhập thông tin thanh toán (tiền mặt / chuyển khoản)

In hóa đơn trực tiếp (PDF / máy in nhiệt)

Tự động trừ tồn kho khi bán tại quầy

Ghi nhận doanh thu trong ngày và người thực hiện giao dịch

8. Thống kê & báo cáo

Doanh thu theo ngày / tháng / nhân viên / sản phẩm

Biểu đồ sản phẩm bán chạy

Tỷ lệ giao hàng thành công / thất bại

Báo cáo nhập – xuất – tồn kho

Top khách hàng thân thiết

Báo cáo doanh thu hàng ngày hiển thị trực tiếp trên admin dashboard

9. Thông báo (Notifications) - Popup + Âm thanh "ting ting"

Khi có đơn hàng mới → Admin nhận popup thông báo realtime với tiếng "ting ting"

Khi shipper cập nhật trạng thái → Admin nhận popup thông báo với tiếng "ting ting"

Khi tồn kho xuống thấp → Admin nhận popup cảnh báo với tiếng "ting ting"

Khi POS hoàn tất giao dịch → Admin nhận popup thông báo với tiếng "ting ting"

Khi có yêu cầu bảo hành mới → Admin nhận popup thông báo với tiếng "ting ting"

3.3. Shipper (Giao hàng)

Có trang web / link riêng (login bằng token)

Nhận danh sách đơn hàng được giao

Xem thông tin khách hàng & địa chỉ (có bản đồ chỉ đường)

Cập nhật trạng thái:

Đang giao

Giao thành công

Không giao được (chọn lý do)

Khi giao xong:

Chụp ảnh sản phẩm giao tại nhà khách (upload trực tiếp)

Ghi chú (ví dụ: khách nhận đủ, không có vấn đề)

Nhập số tiền thu (COD)

Lưu lịch sử các đơn đã giao

4. Quản lý Bảo hành & Dịch vụ sau bán hàng (Warranty & After-sales Service)

- Quản lý thông tin bảo hành sản phẩm
  - Tạo phiếu bảo hành tự động khi bán hàng (mã bảo hành, thời hạn)
  - Theo dõi lịch sử bảo hành của từng sản phẩm theo số serial
  - Quản lý các gói bảo hành khác nhau (tiêu chuẩn, gia hạn)
  - Lưu trữ hình ảnh sản phẩm tại thời điểm bán hàng (lưu trữ qua Google Drive API)

- Theo dõi lịch sử bảo hành, sửa chữa
  - Quản lý yêu cầu bảo hành từ khách hàng
  - Phân loại lỗi và ghi nhận chi tiết sửa chữa
  - Theo dõi tiến độ xử lý bảo hành
  - Lưu trữ lịch sử các lần bảo hành, sửa chữa

- Quản lý yêu cầu đổi trả hàng
  - Xử lý yêu cầu đổi trả trong thời gian quy định
  - Quản lý lý do đổi trả (lỗi sản xuất, không hài lòng, sai kích thước)
  - Tạo phiếu đổi trả và theo dõi trạng thái
  - Quản lý sản phẩm đổi trả và sản phẩm thay thế

- Lắp đặt và vận chuyển chuyên dụng
  - Quản lý yêu cầu lắp đặt tại nhà khách hàng
  - Lên lịch lắp đặt và phân công đội ngũ
  - Theo dõi tiến trình lắp đặt
  - Quản lý chi phí vận chuyển & lắp đặt

5. Quản lý kho hàng chi tiết (Inventory Module)
4.1. Các loại phiếu

Phiếu nhập kho: ghi nhận hàng nhập mới (nhà cung cấp, ngày, số lượng, giá nhập)

Phiếu xuất kho: khi đơn hàng bán thành công hoặc xuất hàng trả

Phiếu điều chỉnh: dùng khi tồn kho thực tế khác với hệ thống

4.2. Theo dõi tồn kho

Mỗi sản phẩm có trường stock (số lượng hiện tại)

Khi:

Nhập kho → stock += quantity

Bán hàng → stock -= quantity

Khi tồn (của bất kỳ màu sắc hoặc kích thước nào) xuống dưới mức cảnh báo → hiển thị "Sắp hết hàng"

Báo cáo tồn kho: danh sách sản phẩm, tồn đầu kỳ, nhập, xuất, tồn cuối kỳ

4.3. Thống kê kho

Tổng số lượng sản phẩm đang lưu

Tổng giá trị hàng tồn (theo giá nhập)

Top sản phẩm nhập nhiều nhất / bán chạy nhất

Lịch sử thay đổi tồn kho (ai thay đổi, lý do, thời gian)

5. Socket.IO (Realtime)

Admin nhận thông báo khi có đơn mới

Khách hàng thấy trạng thái đơn cập nhật theo thời gian thực

Shipper cập nhật trạng thái đơn hàng ngay khi thao tác

POS cập nhật doanh thu ngay khi nhân viên bán tại quầy

6. Công nghệ triển khai

Frontend: Next.js + TailwindCSS + shadcn/ui (modern UI)

Backend: Node.js (Express hoặc NestJS)

Database: MongoDB (Mongoose ORM)

Realtime: Socket.IO

Storage: Google Drive API (lưu ảnh sản phẩm, ảnh bảo hành, ảnh giao hàng) - ID_DIRECTORY_DRIVE_SAVE_IMAGE=1kjDOkZ5o1QD0xYKK-0Mj-wROBXAeRSCA

Auth: JWT + Refresh Token

Deploy: Docker + Nginx reverse proxy

In hóa đơn: generate PDF bằng pdfmake hoặc reportlab

7. Lợi ích & mục tiêu

Quản lý bán hàng tập trung, đồng bộ web – cửa hàng – shipper

Theo dõi trạng thái giao hàng realtime

Quản lý tồn kho chính xác

Báo cáo doanh thu và hiệu quả hoạt động

Tối ưu vận hành và tiết kiệm chi phí quản lý