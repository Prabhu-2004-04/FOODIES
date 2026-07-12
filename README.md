# Foodies - Premium Food Delivery Website

Foodies is a modern, premium, and fully responsive food delivery web application built using **only semantic HTML5, CSS3, and Vanilla JavaScript** (no React, no external frameworks). The user interface is inspired by top-tier food delivery platforms such as Zomato, Swiggy, and Uber Eats.

## 🚀 Features

- **Mobile-First Responsive Design**: Optimized layouts for all screen sizes starting from 360px up to large desktop screens.
- **Sticky Glassmorphic Header**: Blur-effect navigation that shrinks dynamically as you scroll down.
- **Dynamic Hero Slider**: Automatic and manual fading transitions showing featured food slides with floating keyframe details.
- **Food Categories & Active Grid**: A 12-item dynamic food catalog with stars ratings, descriptions, prices, and interactive badges.
- **Full Search & Filter System**: Live character search and category quick buttons that filter the menu in real-time.
- **Persistent Cart System**: An interactive sliding drawer shopping cart that utilizes `localStorage` to save and increment item counts, quantities, prices, and badge counters between page reloads.
- **Interactive Promotions**: Active coupon code cards equipped with one-click clipboard copying.
- **Validations & Alerts**: Custom email/subject form validators for contact page feedback, supported by beautiful sliding snackbar toasts.
- **Interactive Transitions**: Smooth scrolling, card elevations, hover zoom modifications, and Intersection Observer scroll fade-ins.

---

## 📂 Folder Structure

```text
food-delivery/
│
├── index.html         # Home Page (Hero, Categories, Promos, Why Choose Us, Testimonials)
├── menu.html          # Menu Page (12 Food Cards, Search, and Category Filtering)
├── offers.html        # Offers Page (Coupons Showcase with Clipboard copy)
├── about.html         # About Page (Kitchen History, Statistics, Professional Chefs)
├── contact.html       # Contact Page (Information Details, Interactive Form, Map Embed)
│
├── css/
│   ├── style.css      # Core Design System, Variables, Animations & Layouts
│   └── responsive.css # Media Queries adjusting Grids and drawers for mobile
│
├── js/
│   └── script.js      # Cart Logic, Slider, Drawer, Validation, and Observers
│
└── README.md          # Documentation Guide
```

---

## 🎨 Color Palette & Typography

- **Primary Accent**: `#FF6B35` (Warm Orange)
- **Secondary Highlight**: `#FFB703` (Golden Yellow)
- **Teal Accent**: `#2EC4B6` (Fresh Mint)
- **Background Hue**: `#FFF8F3` (Warm White)
- **Typography**: *Poppins* Google Font (Light, Regular, Medium, Semi-bold, Bold)
- **Icons**: *FontAwesome v6* CDN integration

---

## 💻 How to Run Locally

Since this project consists of static files only, you do not need to install complex local compilers:

1. Clone or download this project's folder structure.
2. Open [index.html](index.html) directly in any modern browser (Chrome, Firefox, Safari, Edge).
3. (Optional but recommended) Run it using a local development server like VS Code's "Live Server" extension to ensure all modern browser settings (like file paths and clipboard API copy features) work seamlessly.
