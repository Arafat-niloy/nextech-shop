# 🚀 NexTech - Premium Gadget E-Commerce

**NexTech** is a modern, responsive, and interactive e-commerce platform dedicated to high-end electronics and gadgets. Built with **Next.js** and **Tailwind CSS**, it features a sleek user interface with smooth animations powered by **Framer Motion**.

---

## 📋 Table of Contents
- [Project Description](#project-description)
- [Tech Stack](#tech-stack)
- [Setup & Installation](#setup--installation)
- [Route Summary](#route-summary)
- [Features & Explanations](#features--explanations)

---

## 📖 Project Description
NexTech aims to provide a seamless shopping experience for tech enthusiasts. The application includes a dynamic landing page, product listings, category filtering, and a fully responsive layout. It showcases modern web design principles with glassmorphism effects, gradient texts, and interactive hover states.

---

## 🛠 Tech Stack
- **Framework:** Next.js (React)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons (FontAwesome 6)
- **Notifications:** React Hot Toast

---

## ⚙️ Setup & Installation

Follow these steps to run the project locally:

**1. Clone the repository:**
```bash
git clone [https://github.com/Arafat-niloy/nextech-shop.git](https://github.com/Arafat-niloy/nextech-shop.git)
cd nextech-shop
```

**2. Install dependencies:**

```bash

npm install
# or
yarn install
```

**3. Install required packages (if not already in package.json):**

```bash

npm install framer-motion react-hot-toast react-icons
```

**4. Set up Environment Variables (Optional):** Create a .env.local file in the root directory if you have database connections or API keys.

```bash

NEXT_PUBLIC_API_URL=http://localhost:3000
```

**5. Run the development server:**

```bash

npm run dev
```

**6. Open the project:** Visit http://localhost:3000 in your browser.

## Road Map Route Summary

| Route | Description | Access |
| :--- | :--- | :--- |
| `/` | **Home Page** - Landing page with hero section, featured products, and testimonials. | Public |
| `/items` | **All Products** - Catalog page listing all available gadgets with filtering options. | Public |
| `/items/[id]` | **Product Details** - Dynamic page showing details for a specific product. | Public |
| `/login` | **Login/Auth** - User authentication page. | Public |
| `/api/items` | **API Endpoint** - Returns JSON data for products. | API |

---

## ✨ List of Implemented Features

### 1. 🎨 Modern & Responsive UI
- **Explanation:** The entire application is built with a mobile-first approach using Tailwind CSS. It adapts perfectly to desktops, tablets, and mobile devices.

### 2. ⚡ Smooth Animations (Framer Motion)
- **Explanation:**
    - **Fade In Up:** Elements smoothly slide up as the user scrolls.
    - **Staggered Lists:** Product cards and categories load sequentially for a premium feel.
    - **Hover Effects:** Interactive scaling and shadow effects on product cards and buttons.

### 3. 🛍️ Dynamic Product Fetching
- **Explanation:** The Home page fetches "Featured Products" data dynamically from the internal API (`/api/items`) using React `useEffect` and `fetch`. It includes a loading spinner state.

### 4. 📂 Category Navigation
- **Explanation:** A visually appealing category section allowing users to browse items by types (Laptops, Smartphones, Headphones, etc.).

### 5. ⭐ Customer Testimonials
- **Explanation:** A review section showcasing customer feedback with dynamic star ratings and brand colors, building trust with potential buyers.

### 6. 🦶 Comprehensive Footer
- **Explanation:** A fully detailed footer containing:
    - Newsletter subscription input.
    - Social Media links (Facebook, X/Twitter, Instagram, LinkedIn) using `react-icons`.
    - Quick links to support and shop pages.
    - Contact information and payment methods.

### 7. 🍞 Toast Notifications
- **Explanation:** Integrated `react-hot-toast` to show non-intrusive success or error messages (e.g., when adding items to the cart or subscribing).

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

&copy; 2025 NexTech. All rights reserved.