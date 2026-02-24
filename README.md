# Amazon Clone - Full Stack E-Commerce Application

A fully developed Amazon-like e-commerce platform built with React and Vite, featuring a complete shopping experience with product catalog, cart management, checkout, and user authentication.

## 🎯 Features

### Core Features
- **Product Catalog**: Browse thousands of products with detailed information
- **Advanced Search & Filtering**: Search by name, filter by category, price range, and ratings
- **Product Details Page**: View comprehensive product information with images and reviews
- **Shopping Cart**: Add/remove items, update quantities, view cart summary
- **Checkout Process**: Complete checkout with shipping and payment information
- **Order Management**: View order history and order details
- **User Authentication**: Sign in/Sign up with local storage persistence
- **User Dashboard**: View profile, orders, and order statistics

### Additional Features
- **Responsive Design**: Mobile-friendly interface that works on all devices
- **Real-time Cart Updates**: Cart count badge updates in real-time
- **Price Filtering**: Range-based price filter for better product discovery
- **Rating Filter**: Filter products by minimum rating (4+, 4.5+)
- **Discount Badges**: View product discounts and savings
- **Stock Status**: Check product availability
- **Sorting Options**: Sort by price, rating, discount, and newest
- **Sticky Navigation**: Easy access to cart and navigation while browsing
- **Order Summary**: Clear order summary on checkout page
- **Form Validation**: Complete form validation with error messages

## 🛠️ Tech Stack

- **Frontend**: React 18.2
- **Build Tool**: Vite 5.0
- **Routing**: React Router v6
- **State Management**: Context API
- **Storage**: LocalStorage for data persistence
- **Styling**: CSS3 with Flexbox and Grid

## 📁 Project Structure

```
AmazonClone/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx              # Navigation header with search & user menu
│   │   ├── Home.jsx                # Landing page with featured products
│   │   ├── Products.jsx            # Product listing with filters & sorting
│   │   ├── ProductCard.jsx         # Individual product card component
│   │   ├── ProductDetails.jsx      # Detailed product view
│   │   ├── Cart.jsx                # Shopping cart page
│   │   ├── Checkout.jsx            # Order checkout & payment
│   │   ├── Auth.jsx                # Sign in/Sign up
│   │   └── Dashboard.jsx           # User dashboard with order history
│   ├── context/
│   │   └── CartContext.jsx         # Global state management for cart & user
│   ├── data/
│   │   └── products.js             # Mock product data (12 sample products)
│   ├── App.jsx                     # Main app component with routing
│   ├── main.jsx                    # React DOM entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── vite.config.js
└── .eslintrc.cjs
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory**
```bash
cd AmazonClone
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📦 Sample Products

The application comes pre-loaded with 12 sample products including:
- Premium Wireless Headphones ($129.99)
- Ultra HD 4K Camera ($599.99)
- Smart Watch Pro ($249.99)
- Portable Bluetooth Speaker ($89.99)
- Professional Laptop Backpack ($79.99)
- Wireless Gaming Mouse ($59.99)
- Mechanical Keyboard RGB ($119.99)
- USB-C Hub 7-in-1 ($44.99)
- Phone Screen Protector ($12.99)
- Power Bank 20000mAh ($32.99)
- Wireless Charging Pad ($24.99)
- LED Ring Light 10 inch ($34.99)

## 🎨 Key Pages

### 1. **Home Page** (/)
- Featured products showcase
- Hero banner with call-to-action
- Benefits section
- Navigation to shop

### 2. **Products Page** (/products)
- Full product catalog
- Advanced filtering (category, price, rating)
- Multiple sorting options
- Real-time search functionality
- Responsive product grid

### 3. **Product Details** (/product/:id)
- Detailed product information
- High-quality product image
- Customer reviews and ratings
- Price comparison (original vs current)
- Quantity selector
- Add to cart and buy now options

### 4. **Shopping Cart** (/cart)
- View all cart items
- Modify quantities
- Remove items
- Cart summary with totals
- Proceed to checkout button

### 5. **Checkout** (/checkout)
- Shipping address form
- Payment details section
- Form validation
- Order summary
- Final order confirmation

### 6. **User Authentication** (/auth)
- Sign in form
- Sign up form
- Form validation
- Error handling
- Toggle between login and signup

### 7. **Dashboard** (/dashboard)
- User profile information
- Order history
- Order status tracking
- Quick statistics (total orders, total spent, delivered)
- Order details view

## 💾 State Management

The application uses **Context API** with `CartContext` for global state management:

```javascript
{
  cart: [],              // Array of items in cart
  user: null,            // Currently logged-in user
  orders: [],            // User's order history
  // Methods
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getTotalPrice,
  getTotalItems,
  login,
  logout,
  placeOrder
}
```

All state is persisted to localStorage automatically.

## 🔐 Authentication

The app includes a mock authentication system:
- **Sign Up**: Create new accounts with email and password
- **Sign In**: Login with existing credentials
- **Persistence**: User data stored in localStorage
- **Dashboard Access**: Restricted to authenticated users

## 🛒 Shopping Flow

1. Browse products on home or products page
2. Use search and filters to find items
3. Click on a product to view details
4. Add items to cart with desired quantity
5. View and manage cart
6. Proceed to checkout
7. Enter shipping and payment details
8. Place order
9. View order in dashboard

## 💳 Dummy Data for Testing

### Test Credentials
- Email: `test@example.com`
- Password: `password123`

### Payment Information (Any values work)
- Card Number: 1234 5678 9012 3456
- Expiry: 12/25
- CVV: 123

## 🎯 Features Breakdown

### Cart Management
- Add/remove items
- Update quantities
- Real-time price calculation
- Cart persistence across sessions
- View cart count in header

### Product Filtering
- **By Category**: Electronics, Accessories, Clothing, etc.
- **By Price**: Range slider (0 - 1000)
- **By Rating**: Minimum rating selector
- **By Stock**: Only in-stock items

### Sorting Options
- Featured (default)
- Price (Low to High)
- Price (High to Low)
- Best Rating
- Best Discount
- Newest First

### Form Validation
- Required field validation
- Email format validation
- Password confirmation matching
- Real-time error display
- Error clearing on input

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

All components adapt to different screen sizes for optimal viewing experience.

## 🔄 API Simulation

All data is mocked and stored locally:
- Product data in `src/data/products.js`
- User data in localStorage
- Order data in localStorage

## 🎨 Styling

- Modern, clean UI design
- Amazon-inspired color scheme
- Consistent component styling
- Smooth transitions and hover effects
- Professional typography

## 🐛 Known Limitations

1. **Authentication**: Uses mock authentication with localStorage
2. **Payment**: Payment information is not actually processed
3. **Products**: Sample data set with 12 products
4. **Images**: Uses placeholder images from via.placeholder.com
5. **Shipping**: Shipping is always free (simulated)

## 🔮 Future Enhancements

- Backend API integration
- Real payment gateway integration
- User profile management
- Product reviews and ratings
- Wishlist functionality
- Real-time inventory management
- Email notifications
- Admin panel
- Analytics dashboard
- Multiple payment methods
- Discount codes and coupons

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development Notes

- Components are functional and use React Hooks
- All styling is done with inline CSS and a global stylesheet
- No external UI libraries (Bootstrap, Tailwind) used for maximum customization
- Code is well-organized and documented
- Following React best practices and conventions

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Happy Shopping! 🛍️**
