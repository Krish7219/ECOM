# NutriCart - Healthy Food Marketplace

A fully functional React + Chakra UI e-commerce application for healthy meal delivery with CRM and SCM features.

## Features

### User Experience
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **User Authentication** - Login/Register with session persistence
- **Complete Shopping Flow** - Browse products → Add to cart → Checkout → Order confirmation
- **Smart Search & Filtering** - Search by name, filter by health goal, category, price, and dietary tags
- **Goal-Based Meal Discovery** - Filter meals by weight loss, muscle gain, maintenance, keto, detox
- **Complete Nutrition Transparency** - Full nutrition facts, ingredients, allergens per product
- **Subscription Plans** - Weekly meal plan subscriptions with discounts

### CRM (Customer Relationship Management)
- **Personalized Onboarding** - Guided setup of health goals and dietary preferences
- **Personalized Recommendations** - AI-powered meal suggestions based on goals and past orders
- **Loyalty Points System** - Earn points per purchase, onboarding bonus, and redeem rewards
- **Weekly Health Reports** - Track calories, protein intake, order history, and progress
- **Repeat Order Suggestions** - Smart reordering of frequently purchased items
- **Customer Analytics** - Dashboard with nutritional insights and goal progress tracking

### SCM (Supply Chain Management)
- **Demand-Based Recommendations** - Real-time trending products based on purchase patterns
- **Vendor Performance Tracking** - Order counts, ratings, and product popularity
- **Market Demand Analytics** - Category-wise demand, peak ordering times
- **Trending Products** - Top-selling items with trend scores
- **Supply-Demand Matching** - Products with high demand and adequate stock prioritized

### Technical Implementation
- **Context API** - Centralized state management for auth, cart, user data
- **React Router** - Complete routing with protected routes
- **Chakra UI** - Clean, modern, accessible UI components
- **Vite** - Fast development and build tool

## Project Structure

```
src/
├── components/
│   ├── Layout/          # Navbar, Footer, main layout
│   ├── ProductCard/     # Reusable product card
│   └── ProtectedRoute/  # Route guard for authenticated access
├── context/
│   ├── auth/           # Authentication state
│   ├── cart/           # Shopping cart state
│   ├── user/           # User profile & CRM data
│   └── demand/         # SCM & demand analytics
├── data/
│   └── mockData.js     # Comprehensive mock data
├── pages/
│   ├── Home/           # Landing page with hero, featured products
│   ├── Login/          # User authentication
│   ├── Register/       # Multi-step registration with health goals
│   ├── Products/       # Product listing with advanced filtering
│   ├── ProductDetail/  # Detailed product view with nutrition info
│   ├── Cart/           # Shopping cart
│   ├── Checkout/       # Multi-step checkout (shipping, payment, review)
│   ├── Dashboard/      # User dashboard with CRM features
│   ├── Subscription/   # Meal plan subscription management
│   └── VendorInsights/ # Vendor & market analytics (SCM)
├── App.jsx             # Main app with routing
└── main.jsx            # Entry point with Chakra provider
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Demo Accounts

**Regular User:**
- Email: john.doe@email.com
- Password: password123

**Admin:**
- Email: admin@nutricart.com
- Password: admin123

## Key Features Walkthrough

### 1. User Registration & Onboarding
- Multi-step registration (Account → Health Goals → Address)
- Set health goal (weight loss, muscle gain, maintenance, etc.)
- Configure dietary preferences (vegan, keto, high-protein, etc.)
- Earn 50 loyalty points upon completion

### 2. Smart Product Discovery
- Browse all products with search and filters
- Filter by:
  - Health goal alignment
  - Category (meals, breakfast, snacks, beverages, pantry, subscription)
  - Price range
  - Dietary tags (organic, vegan, gluten-free, etc.)
- Sorting by trending, rating, price, newest

### 3. Product Details
- High-quality product images
- Complete nutrition facts (calories, protein, carbs, fat, fiber, sugar, sodium)
- Ingredients and allergen information
- Prep time and servings
- Tags for dietary compliance
- Related and frequently bought together items

### 4. Shopping Cart
- Easy quantity management
- Real-time price calculation
- Free shipping on orders over $50
- Persistent cart across sessions

### 5. Checkout Process
- 3-step checkout: Shipping → Payment → Review
- Form validation
- Payment simulation (demo mode)
- Order confirmation with ID
- Loyalty points awarded automatically

### 6. User Dashboard
- **Overview Tab:** Weekly nutrition report, recommended meals, repeat order suggestions
- **Profile Tab:** Health profile, daily calorie target, dietary preferences
- **Loyalty Tab:** Points balance, earning history, redemption options
- **Orders Tab:** Complete order history with status tracking

### 7. Subscription Plans
- Weekly and bi-weekly meal plans
- Significant savings vs à la carte pricing
- Active subscription management
- Easy cancellation or modification

### 8. Vendor Insights (SCM Dashboard)
- **Trending Products:** Top 10 best-sellers with trend scores
- **Top Vendors:** Performance metrics (orders, rating, products, efficiency)
- **Market Demand:** Category demand analysis, peak ordering times
- **Recommendation Engine Insights:** How products are ranked

## Technology Stack

- **Framework:** React 18 with Vite
- **UI Library:** Chakra UI v2
- **State Management:** Context API + useReducer
- **Routing:** React Router v6
- **Charts:** Recharts (for analytics)
- **Icons:** React Icons (Feather Icons)
- **Styling:** Emotion

## Data Model

### Users
- Basic auth (email, password)
- Health profile (goal, calorie target, preferences)
- Address book
- Loyalty points
- Order history
- Subscription management

### Products
- Name, description, pricing
- Category & subcategory
- Images
- Nutrition facts
- Ingredients & allergens
- Tags (dietary attributes)
- Vendor association
- Stock management
- Ratings & reviews
- Trend score for demand-based ranking

### Orders
- User association
- Line items with quantities
- Shipping address
- Payment method
- Status tracking
- Timestamps

### Vendors
- Business details
- Product catalog
- Performance metrics
- Order statistics

## Future Enhancements

- Real payment gateway integration (Stripe)
- Email notifications
- Push notifications for order status
- Social login
- Advanced recommendation engine (ML-based)
- Vendor portal for inventory management
- Admin dashboard for platform management
- Mobile app (React Native)
- Real-time inventory tracking
- Customer reviews & ratings system
- Referral program
- Gift cards

## Design Principles

- **Clean & Modern:** Minimalist design with brand colors (green for health, orange for accent)
- **Nutrition-First:** All nutrition info visible at a glance
- **Personalization:** Tailored to individual health goals
- **Transparency:** No hidden costs, full ingredient lists, clear allergen warnings
- **Accessibility:** WCAG compliant components from Chakra UI

## License

MIT License

---

Made with ❤️ by the NutriCart Team
