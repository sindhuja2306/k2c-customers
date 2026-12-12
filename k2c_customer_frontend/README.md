[README.md](https://github.com/user-attachments/files/36253415/README.md)
# K2C Customer App — Premium Mobile E-Commerce Frontend

**K2C Agro Tech India Pvt. Ltd.**  
*Tagline: Connecting Farmers to Customers*  
**Platform:** Android, iOS & Web (React Native + Expo SDK 52 + TypeScript)

---

## 🌿 Overview

The **K2C Customer App** is a production-oriented mobile shopping experience built specifically for direct-from-farm agricultural commerce. It empowers customers to discover, verify, and purchase GI-tagged heritage mangoes (Banginapalli, Himayat, Kesar, Alphonso, Chinnarasalu), orchard-fresh fruits, organic vegetables, and rural co-op pantry produce (wood-pressed oils, wild forest honey).

The app features deep agricultural brand styling (Deep Farm Green `#1A4329`, Fresh Leaf Green, and Mango Golden `#E5A100`), full traceability through QR verification, a persistent basket and cart reconciliation engine, address management with Indian PIN code validation, simulated checkout, real-time multi-stage order tracking, customer support ticketing, and an extensible architecture designed for integration with the shared K2C Python FastAPI & MongoDB backend.

---

## 🚀 Key Features

### 1. Storefront & Home Experience
- **Location & Pincode Selector**: Quick header selector with active delivery pincode pill.
- **Interactive Search**: Accessible search field with auto-suggestions, recent searches, and real-time filtering.
- **Hero Campaigns**: Configurable promotional banner engine (`A little sunshine, delivered.`).
- **Mango Season / Mango Fest Feature**: Dedicated seasonal section for carbide-free, tree-matured varieties.
- **Shop by Category**: Category tiles with product counts and high-resolution produce photography.
- **Curated Sections**: Popular Mango Varieties, Fresh from the Farm, Featured Produce, and New Harvest Arrivals.
- **100% Traceability Banner**: Direct shortcut to scan farm packaging QR codes.
- **Brand Storytelling**: Highlights K2C's direct farmer sourcing philosophy and carbide-free promise.

### 2. Catalogue Browsing & Filtering
- **Category Filter Tabs**: Switch between All Produce, Mangoes, Fresh Fruits, Vegetables, and Farm Produce.
- **Filter & Sort Modal**: Sort by Newest, Price Low to High, Price High to Low, or Popularity; toggle In-Stock Only.
- **Product Cards**: Consistent aspect ratio produce photography, variety tag, unit pricing, discount badges, verified origin pills, and dynamic add-to-cart buttons with quantity steppers.

### 3. Immersive Product Details
- **Swipeable Image Gallery**: Edge-to-edge high-resolution photography with pagination dots.
- **Pack & Weight Options**: Select between standard boxes (3 kg, 5 kg, crates) or custom units with instant price updates.
- **Know Its Journey (Traceability)**: Displays verified grower name, orchard village, district, state, harvest date, batch ID, and certification status.
- **Ripening & Storage Guides**: Practical counter-ripening instructions.
- **Sticky Purchase Bar**: Always accessible quantity selector, Add to Basket, and Buy Now buttons.

### 4. Produce QR Verification Engine
- **Visual Viewfinder**: Framing brackets and camera scanner interface.
- **Manual Code Entry Fallback**: Reliable manual verification fallback for development, simulators, and desktop testing.
- **Quick Demo Codes**: One-tap demo codes (`K2C-BGP-2026-01`, `K2C-HIM-2026-02`, `K2C-OIL-2026-11`).
- **Verified Origin Certificate**: Displays tamper-evident certificate details, harvest date, and farmer profile.
- **Invalid Code Handling**: Clear customer assistance messaging with direct support links.

### 5. Basket & Low-Friction Checkout
- **Persistent Cart Engine**: Retains basket across navigation, app restarts, and state changes.
- **Delivery Progress Bar**: Real-time calculation showing how much more to add for Free Delivery (threshold: ₹499).
- **Address Management**: Full CRUD for Indian addresses (recipient, 10-digit mobile, house, street, city, district, state, 6-digit PIN code validator, and Home/Work/Other tags).
- **Payment Options**: Support for UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (simulated development payment gateway).
- **Delightful Order Confirmation**: Celebratory order placement screen with generated order number, itemized breakdown, and direct order tracking link.

### 6. Order Tracking & Customer Service
- **Order Management Tabs**: Filter orders by All, Active, Delivered, and Cancelled.
- **Multi-Stage Delivery Timeline**: Visual progress steps (`PLACED` → `CONFIRMED` → `PACKED` → `SHIPPED` → `OUT_FOR_DELIVERY` → `DELIVERED`).
- **Order Cancellation**: Validated cancellation support before dispatch.
- **In-App Notifications**: Transactional order updates and seasonal harvest alerts with unread badge counters.
- **Customer Support Hub**: Interactive FAQ accordion, direct helpline dialer (`+91 94940 55667`), support email, and a formal ticket creation form.

---

## 🛠️ Architecture & Tech Stack

```
src/
├── assets/                  # App icons, splash screens, favicon
├── constants/
│   ├── config.ts            # Configurable API base URL, mock toggle, thresholds
│   └── strings.ts           # Centralized localized copy (EN + Telugu ready)
├── data/
│   ├── mockAddresses.ts     # Sample Indian addresses
│   ├── mockBanners.ts       # Hero campaign banners
│   ├── mockCategories.ts    # Produce category definitions
│   ├── mockFaqs.ts          # Customer care FAQs
│   ├── mockNotifications.ts # Transactional & harvest notifications
│   ├── mockOrders.ts        # Sample order histories with timelines
│   └── mockProducts.ts      # Authentic GI-tagged produce data
├── services/
│   ├── apiClient.ts         # Axios client with JWT interceptor & error handling
│   ├── addressService.ts    # Address CRUD & PIN code validator
│   ├── authService.ts       # Mobile OTP auth & session manager
│   ├── cartService.ts       # Basket calculations & storage reconciliation
│   ├── categoryService.ts   # Category data queries
│   ├── notificationService.ts # Notifications & read state management
│   ├── orderService.ts      # Order creation, querying, & cancellation
│   ├── paymentService.ts    # Payment intent processing
│   ├── productService.ts    # Produce retrieval, filters, & search
│   ├── qrService.ts         # Produce QR code verification
│   ├── storageService.ts    # AsyncStorage & SecureStore wrapper
│   └── supportService.ts    # Support tickets & FAQs
├── store/
│   ├── AddressContext.tsx   # Global delivery address state
│   ├── AppContextProvider.tsx # Unified store provider wrapper
│   ├── AuthContext.tsx      # Customer authentication state
│   ├── CartContext.tsx      # Global cart state with persistence
│   ├── NotificationContext.tsx # In-app notification state
│   └── OrderContext.tsx     # Order history state
├── theme/
│   ├── colors.ts            # Agricultural green, leaf green, mango yellow, cream
│   ├── index.ts             # Consolidated theme export
│   ├── shadows.ts           # Elevation & shadow tokens
│   ├── spacing.ts           # Spacing scale & border radii
│   └── typography.ts        # Hierarchy & text styles
├── types/
│   ├── address.ts           # Address model & form schemas
│   ├── cart.ts              # Cart item & summary models
│   ├── navigation.ts        # Type-safe React Navigation param lists
│   ├── notification.ts      # Notification models
│   ├── order.ts             # Order, timeline, & payment status types
│   ├── product.ts           # Product, pack size, origin, & category types
│   ├── support.ts           # Ticket & FAQ schemas
│   └── user.ts              # Customer profile & auth session models
├── components/
│   ├── address/             # AddressCard component
│   ├── cart/                # CartItemCard, CartBillSummary
│   ├── common/              # AppHeader, SearchBar, Buttons, Badges, States
│   ├── notification/        # NotificationItem
│   ├── order/               # OrderCard, OrderTimeline
│   └── product/             # ProductCard, ProductGrid, CategoryTile, Banner
├── navigation/
│   ├── AppNavigator.tsx     # NativeStack router with all secondary screens
│   └── BottomTabNavigator.tsx # 5-tab persistent bottom bar
└── screens/
    ├── AddressFormScreen.tsx
    ├── AddressListScreen.tsx
    ├── CartScreen.tsx
    ├── CheckoutScreen.tsx
    ├── ExploreScreen.tsx
    ├── HomeScreen.tsx
    ├── LoginScreen.tsx
    ├── NotificationsScreen.tsx
    ├── OnboardingScreen.tsx
    ├── OrderConfirmationScreen.tsx
    ├── OrderDetailsScreen.tsx
    ├── OrdersScreen.tsx
    ├── OTPScreen.tsx
    ├── ProductDetailsScreen.tsx
    ├── ProfileScreen.tsx
    ├── QRResultScreen.tsx
    ├── QRScannerScreen.tsx
    ├── SearchScreen.tsx
    ├── SplashScreen.tsx
    └── SupportScreen.tsx
```

---

## 🏃 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Verify TypeScript Compilation
```bash
npm run ts:check
```

### 3. Run the Development Server
```bash
npm start
```
- Press `a` for Android Emulator
- Press `i` for iOS Simulator
- Press `w` for Web Preview

---

## 🔌 Connecting to Shared K2C FastAPI Backend

The app is built with an integrated API abstraction layer in `src/services/apiClient.ts` that automatically routes requests through `EXPO_PUBLIC_API_URL` or `APP_CONFIG.apiBaseUrl`.

1. To connect to a live or local K2C FastAPI instance, edit `src/constants/config.ts`:
   ```ts
   useMockMode: false, // Switch from development mock data to live API
   apiBaseUrl: 'http://<your-backend-host>:8000/api/v1',
   ```
2. The client automatically injects the secure Bearer token obtained during OTP verification into the `Authorization` header for all protected endpoints (`/cart`, `/orders`, `/addresses`, `/support`).
