# Nội Thất E-commerce Backend

Hệ thống backend cho trang bán hàng nội thất với đầy đủ tính năng quản lý sản phẩm, đơn hàng, kho hàng, và vận chuyển theo thời gian thực.

## 🚀 Tính năng chính

### 📦 Quản lý sản phẩm
- CRUD sản phẩm với nhiều biến thể (màu sắc, kích thước)
- Quản lý danh mục dạng cây phân cấp
- Tự động tạo slug SEO-friendly
- Quản lý tồn kho theo từng biến thể
- Import/Export sản phẩm qua Excel

### 🛒 Quản lý đơn hàng
- Đặt hàng COD online
- Quản lý đơn hàng theo trạng thái
- Tạo hóa đơn PDF
- Lịch sử thay đổi đơn hàng
- Tìm kiếm và lọc đơn hàng

### 👥 Quản lý người dùng
- Phân quyền: Admin, Staff, Shipper, Customer
- Xem lịch sử mua hàng
- Quản lý thông tin khách hàng
- Tích lũy điểm thành viên

### 📦 Quản lý kho hàng
- Phiếu nhập/xuất kho
- Cảnh báo tồn kho thấp
- Báo cáo tồn kho
- Điều chỉnh tồn kho thủ công

### 🚚 Quản lý vận chuyển
- Giao đơn cho shipper
- Theo dõi vị trí giao hàng
- Chụp ảnh xác nhận giao hàng
- Cập nhật trạng thái real-time

### 💰 POS (Point of Sale)
- Bán hàng tại cửa hàng
- Tìm khách theo SĐT
- In hóa đơn nhiệt/PDF
- Ghi nhận doanh thu

### 📊 Thống kê & Báo cáo
- Doanh thu theo ngày/tháng
- Sản phẩm bán chạy
- Báo cáo tồn kho
- Phân tích khách hàng

### ⚡ Real-time (Socket.IO)
- Thông báo đơn hàng mới
- Cập nhật trạng thái giao hàng
- Cảnh báo tồn kho thấp
- Popup với âm thanh "ting ting"

## 🛠️ Công nghệ sử dụng

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.IO** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **multer** - File uploads
- **dotenv** - Environment variables

## 📋 Yêu cầu hệ thống

- Node.js 16.0+
- MongoDB 4.4+
- npm 7.0+

## 🚀 Cài đặt

1. Clone repository
```bash
git clone <repository-url>
cd NEW-NTKH/backend
```

2. Cài đặt dependencies
```bash
npm install
```

3. Cấu hình môi trường
```bash
cp .env.example .env
# Chỉnh sửa file .env với thông tin cấu hình của bạn
```

4. Khởi động MongoDB
```bash
# Sử dụng Docker
docker run -d -p 27017:27017 --name mongodb mongo

# Hoặc khởi động MongoDB local
mongod
```

5. Khởi động server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại http://localhost:5000

## 📚 API Documentation

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user hiện tại
- `PUT /api/auth/profile` - Cập nhật profile
- `PUT /api/auth/password` - Đổi mật khẩu

### Categories
- `GET /api/categories` - Lấy tất cả danh mục
- `GET /api/categories/:id` - Lấy chi tiết danh mục
- `POST /api/categories` - Tạo danh mục mới (Admin)
- `PUT /api/categories/:id` - Cập nhật danh mục (Admin)
- `DELETE /api/categories/:id` - Xóa danh mục (Admin)

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/:id` - Lấy chi tiết sản phẩm
- `POST /api/products` - Tạo sản phẩm mới (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)
- `GET /api/products/featured` - Lấy sản phẩm nổi bật
- `GET /api/products/search/:query` - Tìm kiếm sản phẩm

### Orders
- `GET /api/orders` - Lấy danh sách đơn hàng (Admin/Staff)
- `GET /api/orders/my-orders` - Lấy đơn hàng của khách hàng
- `GET /api/orders/:id` - Lấy chi tiết đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới
- `PUT /api/orders/:id/status` - Cập nhật trạng thái đơn hàng (Admin/Staff)

### Users
- `GET /api/users` - Lấy danh sách users (Admin)
- `GET /api/users/:id` - Lấy chi tiết user (Admin)
- `PUT /api/users/:id` - Cập nhật user (Admin)
- `DELETE /api/users/:id` - Xóa user (Admin)

## 🔐 Authentication

API sử dụng JWT tokens để xác thực. Include token trong header:

```
Authorization: Bearer <token>
```

## 📡 Real-time Events

Server emits các events real-time:

### Admin Events
- `new-order-notification` - Thông báo đơn hàng mới
- `order-status-updated` - Cập nhật trạng thái đơn hàng
- `low-stock-alert` - Cảnh báo tồn kho thấp
- `pos-transaction-complete` - Giao dịch POS hoàn tất

### Customer Events
- `order-status-updated` - Cập nhật trạng thái đơn hàng

### Shipper Events
- `new-order-assigned` - Đơn hàng mới được giao
- `order-updated` - Cập nhật đơn hàng

## 🗂️ Cấu trúc thư mục

```
backend/
├── src/
│   ├── config/         # Cấu hình database
│   ├── controllers/    # Controllers (sẽ được tạo)
│   ├── middleware/     # Middleware
│   ├── models/         # Data models
│   ├── routes/         # API routes
│   ├── services/       # Services (Socket.IO, etc.)
│   └── utils/          # Utility functions
├── uploads/            # File uploads
├── logs/              # Log files
├── server.js          # Main server file
├── package.json       # Dependencies
├── .env               # Environment variables
└── README.md          # Documentation
```

## 🔧 Environment Variables

Copy `.env.example` thành `.env` và cấu hình các biến sau:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/furniture_ecommerce
JWT_SECRET=your_secret_key
JWT_EXPIRE=30d
FRONTEND_URL=http://localhost:3000
```

## 🚀 Deployment

### Using Docker

1. Build image
```bash
docker build -t furniture-backend .
```

2. Run container
```bash
docker run -d -p 5000:5000 --env-file .env furniture-backend
```

### Using PM2

1. Install PM2
```bash
npm install -g pm2
```

2. Start application
```bash
pm2 start server.js --name furniture-backend
```

## 🐛 Debugging

Sử dụng `npm run dev` để chạy server với nodemon và auto-restart khi có thay đổi.

Logs được ghi vào file `logs/app.log`.

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

Email: support@furniture-ecommerce.com
Phone: 0123-456-789