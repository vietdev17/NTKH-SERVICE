# 🪑 Nội Thất E-commerce Frontend

Frontend application for the furniture e-commerce management system built with Next.js 14, TypeScript, and TailwindCSS.

## 🚀 Features

### Customer Module
- **Product Catalog**: Browse furniture products with advanced filtering
- **Category Tree**: Hierarchical navigation for product categories
- **Shopping Cart**: Persistent cart with local storage
- **COD Checkout**: Complete order flow without online payment
- **Order Tracking**: Real-time status updates
- **Product Reviews**: Customer feedback and ratings
- **Wishlist**: Save favorite products

### Admin Module
- **Dashboard**: Real-time analytics and reports
- **Product Management**: CRUD operations with variant support
- **Category Management**: Tree structure for product categories
- **Inventory Management**: Real-time stock tracking
- **Order Management**: Complete order lifecycle
- **Customer Management**: Customer data and history
- **Shipper Management**: Delivery team coordination
- **POS System**: In-store sales with receipt printing
- **Warranty Management**: Product warranty tracking
- **Reports & Analytics**: Comprehensive business insights

### Shipper Module
- **Delivery Dashboard**: Active deliveries overview
- **Route Optimization**: Efficient delivery planning
- **Status Updates**: Real-time delivery status
- **Photo Confirmation**: Visual proof of delivery
- **GPS Tracking**: Location-based delivery tracking

### POS Module
- **Quick Product Search**: SKU/Barcode scanning
- **Customer Lookup**: Phone number search
- **Multiple Payments**: Cash, card, transfer options
- **Receipt Printing**: PDF and thermal printer support
- **Sales Analytics**: Real-time sales data

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Real-time**: Socket.IO Client
- **Charts**: Recharts
- **PDF Generation**: jsPDF
- **Image Upload**: react-dropzone
- **Date Handling**: date-fns
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB database (backend)
- Google Drive API key (for image storage)

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd noi-that-ecommerce/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SOCKET_URL=http://localhost:8000
GOOGLE_DRIVE_API_KEY=your_google_drive_api_key
GOOGLE_DRIVE_FOLDER_ID=your_folder_id
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── customer/          # Customer routes
│   ├── admin/             # Admin dashboard
│   ├── shipper/           # Shipper portal
│   ├── pos/               # POS system
│   └── api/               # API routes
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── customer/         # Customer components
│   ├── admin/            # Admin components
│   ├── shipper/          # Shipper components
│   └── forms/            # Form components
├── lib/                  # Utility libraries
├── store/                # Zustand state management
├── types/                # TypeScript definitions
├── hooks/                # Custom React hooks
├── utils/                # Utility functions
└── assets/               # Static assets
```

## 🏗️ Architecture

### State Management
- **Zustand** for global state management
- **Persist middleware** for cart and user data
- **Modular store slices** for different features

### Component Architecture
- **shadcn/ui** as the base component library
- **Feature-specific components** organized by module
- **Reusable common components** for shared functionality

### Authentication
- **JWT tokens** with refresh token support
- **Role-based access control** (customer, admin, shipper, staff)
- **Protected routes** with middleware

### Real-time Features
- **Socket.IO** integration for live updates
- **Order status notifications**
- **Inventory updates**
- **POS synchronization**

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000` |
| `NEXT_PUBLIC_SOCKET_URL` | Socket.IO server URL | `http://localhost:8000` |
| `GOOGLE_DRIVE_API_KEY` | Google Drive API key | - |
| `GOOGLE_DRIVE_FOLDER_ID` | Google Drive folder ID | - |
| `NEXTAUTH_SECRET` | NextAuth secret | - |
| `JWT_SECRET` | JWT signing secret | - |

### Google Drive Setup

1. Create a Google Cloud Project
2. Enable Google Drive API
3. Create API credentials
4. Share a folder with the service account
5. Add the folder ID to environment variables

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 📝 Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run type-check
```

## 🚀 Deployment

### Docker Deployment

```bash
# Build Docker image
docker build -t noi-that-frontend .

# Run with Docker Compose
docker-compose up -d
```

### Vercel Deployment

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Manual Deployment

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, please contact:
- Email: support@noithat-ecommerce.com
- Documentation: [Wiki](https://github.com/username/noi-that-ecommerce/wiki)
- Issues: [GitHub Issues](https://github.com/username/noi-that-ecommerce/issues)

## 🔄 Version History

- **1.0.0** - Initial release
  - Customer e-commerce functionality
  - Admin dashboard
  - Real-time features
  - POS integration

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Advanced SEO optimization
- [ ] Progressive Web App (PWA)
- [ ] Integration with payment gateways
- [ ] Advanced inventory management
- [ ] Customer loyalty program
- [ ] Advanced reporting features