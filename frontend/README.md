# Shopper E-Commerce 🛍️

Shopper is a modern, premium, and fully responsive e-commerce web application frontend built with **React** and **Vanilla CSS**, powered by **Vite** for incredibly fast developer workflows.

---

## Key Features & Advancements

### 🚀 High-Performance Vite Architecture
- **Ultra-Fast Development**: Migrated from Webpack (Create React App) to Vite, reducing dev server ready boot time to **~400ms**.
- **Instant Production Bundles**: Builds the entire optimized production bundle into the `/dist` directory in under **1.5 seconds**.
- **Lightweight Workspace**: Streamlined package footprints by removing heavy Webpack dependencies, reducing the overall `node_modules` size.

### 📐 Reworked Layout & Responsive Design
- **Fluid Grid Layouts**: Refined the shop item grid to scale dynamically, changing to an elegant 2-column format on tablets instead of squeezing into 4 microscopic columns.
- **Dynamic Viewports**: Switched rigid layout heights (`height: 1000px;` and fixed `vh` values) to responsive configurations (`height: auto` with balanced padding) so banners, cards, and newsletters stack perfectly on all viewports without overlaps.
- **Star & Hand Icon Scaling**: Resolved responsive media-query bugs where widths were incorrectly applied to flex wrappers (causing squished text artifacts) instead of directly targeting image sizes.

### 👗 State-Driven Apparel Size Selection
- **Interactive Size Selector**: The details page contains fully interactive apparel size choices (`S`, `M`, `L`, `XL`, `XXL`) utilizing React state highlights and border animations.
- **Size Validation**: Added form-level selection checks preventing blank sizes in orders. The app alerts users if they click "ADD TO CART" without selecting a size.

### 🛒 Composite Cart Size Keying
- **Composite State Schema**: Re-architected global React context cart state to track items using composite `productId-size` keys (e.g. `13-M`).
- **Multi-Size Carting**: Supports adding the same product in multiple sizes simultaneously as separate line items in the cart.
- **Checkout Parsing**: Seamlessly calculates and displays accurate total amounts and cart counts parsing size keys.
- **Size-Aware Cart Items**: Dynamically displays selected sizes in parentheses inside checkout rows—e.g. **Men's bomber jacket (M)**.

### 📱 Responsive Drawer Menu
- **Dropdown Drawer Toggle**: Tablet and mobile views feature a slide-out drawer menu with a smooth 90-degree rotating transition on the toggle icon.
- **Z-Index Layering**: Added proper `z-index` and shadow overrides ensuring mobile dropdowns slide above all banners and product items.

---

## Project Structure

```
├── public/                 # Static assets (favicons, manifest.json)
├── src/
│   ├── Components/
│   │   ├── Assets/         # Product assets, banners, and logos
│   │   ├── Navbar/         # Header menu & responsive dropdown toggle
│   │   ├── Hero/           # Splash banner with smooth transforms
│   │   ├── Offers/         # Flush exclusive offers banner
│   │   ├── NewsLetter/     # Responsive flush email input pill-bar
│   │   ├── ProductDisplay/ # Size selection & main/thumbnail image viewer
│   │   ├── CartItems/      # Size-aware dynamic cart line items
│   │   └── Footer/         # Syntax-valid footer link container
│   ├── Context/
│   │   └── ShopContext/    # Composite cart state engine & context provider
│   ├── Pages/              # Shop, ShopCategory, Product details, Login
│   ├── App.jsx             # Main routing and page wrapper
│   ├── index.jsx           # Main React DOM entry point
│   ├── index.css           # Global typography & root styles
│   └── App.css             # Main application layout styles
├── index.html              # Vite template entry point
├── vite.config.js          # Vite config (runs on Port 3000)
└── package.json            # Configuration and script definitions
```

---

## Available Scripts

In the project root folder, you can run:

### `npm run dev` or `npm start`
Starts the local development server on Port `3000` with hot-module reloading and auto-opens the browser:
```bash
npm run dev
```

### `npm run build`
Compiles and optimizes all React JSX and Vanilla CSS assets into high-performance static files inside `/dist`:
```bash
npm run build
```

### `npm run preview`
Previews the compiled production build locally to inspect before deployment:
```bash
npm run preview
```

