# NEXUS — Financial Dashboard

> A neo-brutalist financial tracking dashboard built with React, Redux Toolkit, Material UI, Tailwind CSS, and Recharts.

---

## 🚀 Quick Start

### Prerequisites
- Node.js **v18+** installed ([download](https://nodejs.org))
- npm or yarn

### Installation & Run

```bash
# 1. Navigate to the project folder
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
finance-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx         # Main dashboard page
│   │   │   ├── SummaryCards.jsx      # KPI cards with animated numbers
│   │   │   ├── BalanceTrend.jsx      # Line/Bar combo chart
│   │   │   ├── CategoryPie.jsx       # Donut chart
│   │   │   └── RecentTransactions.jsx
│   │   ├── Transactions/
│   │   │   ├── Transactions.jsx      # Full transactions table
│   │   │   └── TransactionModal.jsx  # Add/Edit modal
│   │   ├── Insights/
│   │   │   └── Insights.jsx          # Analytics & insights
│   │   └── Layout/
│   │       ├── Sidebar.jsx
│   │       ├── TopBar.jsx
│   │       └── Ticker.jsx            # Live scrolling data ticker
│   ├── store/
│   │   ├── index.js                  # Redux store with localStorage persistence
│   │   └── slices/
│   │       ├── transactionsSlice.js  # Transactions state + selectors
│   │       ├── uiSlice.js            # UI state (theme, modals, tabs)
│   │       └── roleSlice.js          # RBAC role management
│   ├── data/
│   │   └── mockData.js               # Generated mock transactions + helpers
│   ├── utils/
│   │   └── formatters.js             # Currency, date, CSV/JSON export
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## ✨ Features

### Dashboard Overview
- **4 KPI Cards**: Net Balance, Total Income, Total Expenses, Avg Monthly — with animated number counting
- **Balance Trend Chart**: Composed bar + area chart showing 6-month income/expense/balance with view toggles
- **Category Donut Chart**: Interactive pie with hover labels and legend bars
- **Recent Transactions**: Quick-view of latest 8 transactions

### Transactions Ledger
- Full paginated transaction table with 15 records per page
- **Search**: Real-time full-text search across description and category
- **Filters**: Type (All/Income/Expense), Category dropdown, Date range (7d/30d/3m/6m/All)
- **Sorting**: Sort by Date, Amount, or Name with toggle ASC/DESC
- **Bulk select** with multi-delete
- **Export**: Download CSV or JSON
- Row-level Edit and Delete actions (role-dependent)

### Role-Based UI (RBAC)
Three roles switchable from the top-right dropdown:
| Role | Permissions |
|------|-------------|
| **Admin** | View, Add, Edit, Delete, Export |
| **Analyst** | View, Add, Export |
| **Viewer** | View, Export only |

### Insights & Analytics
- Top spending category highlight
- Savings rate with contextual advice
- Month-over-month expense change indicator
- 3-month bar chart comparison
- Spending radar chart (6 categories)
- Full category breakdown with animated progress bars
- 6-month MoM trends table

### Technical Highlights
- **Redux Toolkit** for all state management
- **LocalStorage persistence** for transactions and role
- **Dark/Light mode** toggle with CSS class switching
- **Framer Motion** animations throughout
- **Recharts** for all data visualizations
- **Material UI** for Select, Tooltip components
- **Tailwind CSS** for utility-first styling
- **Vite** for ultra-fast development builds

---

## 🎨 Design Aesthetic

**"Neo-Brutalist Finance"** — inspired by Bloomberg Terminal and modern editorial design:
- Monochrome dark base (`#0A0A0A`) with electric lime (`#C8FF00`) as primary accent
- Cyan (`#00FFD1`) for income, Crimson (`#FF3366`) for expenses
- `Bebas Neue` display font for headings
- `JetBrains Mono` for all data/labels
- `DM Sans` for body text
- Sharp rectangular borders (no border-radius)
- Grid background overlay
- Noise texture for depth

---

## 📊 Mock Data

The app generates ~120–180 realistic transactions over 6 months including:
- Monthly salary (₹80,000–90,000)
- Freelance income (bi-monthly)
- Investment dividends
- 15+ expense categories (food, transport, shopping, entertainment, utilities, rent, etc.)

Data is seeded randomly on first load and persisted to `localStorage` thereafter.
