# 🚀 Premium Finance Dashboard

A state-of-the-art, responsive financial management application built with **Next.js**, **Tailwind CSS**, and **React Context API**. This project was designed to exceed assignment requirements with premium aesthetics, fluid animations, and robust functionality.

## 🌟 Key Features

### 1. Unified Dashboard
- **Live Summary**: Dynamically calculated Total Balance, Income, and Expenses.
- **Trend Analysis**: Custom SVG-based Balance Trend chart with gradient overlays.
- **Spending Breakdown**: Visual categorical analysis using animated CSS progress bars.

### 2. Advanced Transactions Hub
- **Digital Receipt Peek**: A unique standout feature—click any transaction to "peel open" a skeuomorphic digital receipt with detailed metadata and barcode.
- **Data Management**: Search, sort by date/amount, and filter by category or type.
- **Admin Controls**: Dedicated actions to Add or Delete transactions (restricted by role).
- **Portability**: Export your filtered data directly to **CSV** with one click.

### 3. Role-Based Access Control (RBAC)
- **Simulated Roles**: Toggle between **Admin** and **Viewer** modes directly from the navbar.
- **Dynamic UI**: "Viewer" mode disables and hides all management actions (Add/Delete), providing a secure read-only experience.

### 4. Smart Insights
- **Comparison Pulse**: A glowing, animated SVG visualization comparing current vs. previous month spending.
- **Automated Observations**: Data-driven findings identifying top spending categories and savings rates.

### 5. Technical Excellence
- **State Management**: Zero-prop-drilling architecture using React Context API.
- **Data Persistence**: Automatic syncing with `localStorage`—your data and role preferences survive page refreshes.
- **Performance**: High-speed rendering using Tailwind CSS v4 and Next.js Turbopack.
- **Premium UX**: Framer-like animations (`animate-in`), glassmorphic UI elements, and full dark-mode support.

---

## 🛠️ Setup Instructions

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📐 Architecture Overview

- **`app/`**: Next.js App Router structure for pages and layouts.
- **`components/`**: Modularized UI components (Cards, Modals, Navbar).
- **`context/`**: Global state logic including RBAC and Persistence.
- **`lib/`**: Centralized data types and initial mock datasets.

## 💡 Standout Creative Factors
- **The "Receipt Peek"**: Elevates the standard table view into an interactive experience.
- **The "Comparison Pulse"**: Transforms boring charts into a modern, glowing data story.
- **RBAC Toggle**: Provides an immediate, visual demonstration of role-based logic.

---
*Created with ❤️ for the Finance Dashboard Assignment.*
