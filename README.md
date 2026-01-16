# Beauty House - Modern E-commerce Website

A complete, premium e-commerce website for beauty and essential oils products with a modern design and full shopping cart functionality.

## 🌟 Features

### Pages

- **Home Page** (`index.html`) - Video hero, promo banners, category sections
- **Shop Page** (`shop.html`) - Advanced filtering, search, price range, category filters
- **Product Details** (`product.html`) - Image gallery, quantity selector, add to cart
- **Shopping Cart** (`cart.html`) - Real-time cart management, quantity updates
- **Checkout** (`checkout.html`) - Order form with shipping details
- **Login** (`login.html`) - User authentication page
- **Register** (`register.html`) - User registration page

### Design Features

- ✨ Premium "Beauty House" branding
- 🎨 Modern, clean interface with gold accents
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎬 Video hero section on homepage
- 🔍 Advanced product search and filtering
- 🛒 Persistent shopping cart (localStorage)
- 🎯 Category-based navigation
- 💳 Features bar highlighting key benefits

### Technical Features

- **Cart System**: Full shopping cart with add/remove/update functionality
- **Product Data**: Dynamic loading from `products.json`
- **Image Gallery**: Multiple product images with thumbnails
- **Category Filtering**: Filter by Essential Oils, Face Care, Hair Care, etc.
- **Price Range Filter**: Min/Max price filtering
- **Search**: Real-time product search
- **URL Parameters**: Direct category linking via URL
- **Toast Notifications**: User feedback for cart actions

## 📁 Project Structure

```
modern-ecommerce/
├── index.html          # Homepage with video hero
├── shop.html           # Shop page with filters
├── product.html        # Product details page
├── cart.html           # Shopping cart
├── checkout.html       # Checkout page
├── login.html          # Login page
├── register.html       # Registration page
├── style.css           # Main stylesheet
├── script.js           # Homepage logic
├── cart.js             # Cart management system
├── products.json       # Product database
└── docs/               # Product images
    ├── img/
    ├── img2/
    ├── imgs-products/
    ├── products-huiles/
    ├── huiles complement/
    ├── flash/
    └── contact us/
```

## 🚀 How to Use

1. **Open the website**: Simply open `index.html` in your web browser
2. **Browse products**: Navigate through categories or use the Shop page
3. **Add to cart**: Click the shopping bag icon on any product
4. **View cart**: Click the cart icon in the header
5. **Checkout**: Complete your order from the cart page

## 🎨 Design System

### Colors

- **Primary**: Gold (#D4AF37)
- **Text**: Dark Gray (#1A1A1A)
- **Background**: Light Gray (#F9F9F9)
- **Accent**: White (#FFFFFF)

### Typography

- **Headings**: Cinzel (serif)
- **Body**: Jost (sans-serif)

### Components

- Modern header with search bar
- Sticky navigation menu
- Product cards with hover effects
- Sidebar filters (mobile-responsive)
- Toast notifications
- Features bar
- Newsletter subscription

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with flexbox/grid
- **JavaScript (ES6+)**: Dynamic functionality
- **Font Awesome**: Icons
- **Google Fonts**: Typography
- **LocalStorage**: Cart persistence

## 📱 Responsive Design

The website is fully responsive with breakpoints for:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Adding Products

Edit `products.json` to add/modify products:

```json
{
  "id": 1,
  "name": "Product Name",
  "category": "Huiles essentielles",
  "new_price": "120.00 Dhs",
  "old_price": "140.00 Dhs",
  "promo": "-12%",
  "image_principale": "docs/imgs-products/product.jpg",
  "detail1": "docs/imgs-products/detail1.jpg"
}
```

### Changing Colors

Edit CSS variables in `style.css`:

```css
:root {
  --primary-color: #d4af37;
  --text-dark: #1a1a1a;
  --bg-light: #f9f9f9;
}
```

## 📦 Cart System

The cart system uses localStorage to persist data:

- **Add items**: `Cart.add(product, quantity)`
- **Remove items**: `Cart.remove(id)`
- **Update quantity**: `Cart.updateQuantity(id, qty)`
- **Get total**: `Cart.getTotal()`
- **Clear cart**: `Cart.clear()`

## 🎯 Categories

Available product categories:

- Essential Oils (Huiles essentielles)
- Organic Oils (Huiles bio)
- Face Care (Huiles visage)
- Hair Care (Huiles cheveux)
- Argan Oils (Huiles argan)
- Gift Sets (coffer)

## 📄 License

This project is created for educational/commercial purposes.

## 👨‍💻 Development

To continue development:

1. Edit HTML files for structure changes
2. Modify `style.css` for design updates
3. Update `script.js` for functionality enhancements
4. Add products to `products.json`
5. Place product images in the `docs/` folder

---

**Beauty House** - Your destination for premium beauty and essential oils products.
"# beauty-house" 
