# 🚀 Product Analytics Backend

A high-performance Node.js/Express server built to process, analyze, and serve large-scale product review data.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (pg-promise)
- **File Processing**: ExcelJS, CSV-Parser
- **Dev Tools**: Nodemon, Dotenv

## 📁 Key Features

- **Bulk Data Ingestion**: Robust parser for `.xlsx` and `.csv` files with automatic data normalization.
- **Hierarchical Categorization**: Extracts primary categories from complex hierarchical strings (e.g., `Home & Kitchen | Kitchen Appliances`).
- **Relational Analytics**: Complex SQL queries to provide real-time insights into discount ranges, trust scores, and sales velocity.
- **Transaction-Safe Imports**: Uses SQL transactions to ensure data integrity during massive bulk uploads.

## 🚀 Getting Started

### 1. Environment Setup
Create a `.env` file in the root:
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=dipl_task
DB_PASS=your_password
DB_PORT=5432
PORT=4000
```

### 2. Installation
```bash
npm install
```

### 3. Database Initialization
Ensure PostgreSQL is running and the database `dipl_task` exists. Tables will be created automatically on the first run.

### 4. Start Server
```bash
# Development
npm run dev

# Production
npm start
```

## 📊 API Endpoints

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/products/upload` | POST | Bulk upload dataset (FormData: `file`) |
| `/api/products` | GET | Paginated catalog with search/filter |
| `/api/products/analytics/categories` | GET | Volume distribution stats |
| `/api/products/analytics/top-reviewed` | GET | Performance leaders |
| `/api/products/analytics/discounts` | GET | Pricing/Discount distribution |
| `/api/products/analytics/avg-rating` | GET | Quality metrics per category |
