# 💰 Smart Expense Tracker

A full-stack Expense Management System built using React, Node.js, Express.js, and MySQL. The application enables users to securely manage their expenses, monitor monthly budgets, and gain financial insights through interactive dashboards and visual analytics.

---

## 🚀 Live Features

### 🔐 Authentication
- User Registration
- User Login
- JWT-Based Authentication
- Protected Routes
- Secure User-Specific Data Access

### 💵 Expense Management
- Add New Expenses
- Update Existing Expenses
- Delete Expenses
- View Expense History
- Search Expenses
- Filter Expenses by Category

### 📊 Dashboard Analytics
- Total Expenses Overview
- Total Transactions
- Average Expense Calculation
- Category-Wise Expense Distribution
- Monthly Spending Trend Analysis

### 🎯 Budget Management
- Set Monthly Budget
- Track Budget Usage
- View Remaining Budget
- Budget Health Monitoring
- Dynamic Progress Indicators

### 👤 User Profile
- User Information Display
- Account Status Overview
- Authentication Status
- Personalized Dashboard Access

---

# 📸 Screenshots

## Login Page
<img width="1917" height="1012" alt="image" src="https://github.com/user-attachments/assets/227da542-dc0d-488d-9100-c51c3e6fc541" />



---

## Registration Page
<img width="1916" height="1020" alt="image" src="https://github.com/user-attachments/assets/746f5826-7468-47ef-8984-37ef69310c2d" />



---

## Dashboard

<img width="1917" height="1022" alt="image" src="https://github.com/user-attachments/assets/3a1ec42a-a0c7-4459-8e4e-36cf518cbb4b" />

<img width="1917" height="1020" alt="image" src="https://github.com/user-attachments/assets/9231272c-4fb5-4eab-a536-9b3fe8dd4808" />

---

## Expense Management

<img width="1895" height="1017" alt="image" src="https://github.com/user-attachments/assets/34beb0e3-2a70-4b7e-8a22-7f0f86189a36" />


## Budget Management

<img width="1917" height="1015" alt="image" src="https://github.com/user-attachments/assets/573069e8-6a7f-4dee-b2f0-83f302267760" />


---

## Profile Page

<img width="1917" height="1020" alt="image" src="https://github.com/user-attachments/assets/ffcd5672-6089-4453-b0fa-ecd758eb3f09" />


---

# 🛠️ Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS
- Recharts

## Backend
- Node.js
- Express.js
- JWT Authentication

## Database
- MySQL

## Development Tools
- VS Code
- Git
- GitHub
- Postman

---

# 🏗️ System Architecture

```text
Frontend (React + Tailwind CSS)
            │
            ▼
REST APIs (Express.js)
            │
            ▼
Authentication (JWT)
            │
            ▼
MySQL Database
```

---

# 📂 Project Structure

```text
SMART-EXPENSE-TRACKER
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── src
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── routes
│   └── app.js
│
├── .env
├── package.json
└── README.md
```

---

# ⚙️ Installation Guide

## Clone Repository

```bash
git clone https://github.com/kritikarana06/smart-expense-tracker.git

cd smart-expense-tracker
```

---

## Backend Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=expense_tracker

JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

Navigate to frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# 🗄️ Database Setup

Create Database:

```sql
CREATE DATABASE expense_tracker;
```

Select Database:

```sql
USE expense_tracker;
```

### Users Table

```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Expenses Table

```sql
CREATE TABLE expenses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    amount DECIMAL(10,2),
    category VARCHAR(100),
    description TEXT,
    expense_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
);
```

### Budgets Table

```sql
CREATE TABLE budgets (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    month INT,
    year INT,
    budget_limit DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
);
```

---

# 🔄 Application Workflow

## User Registration & Login

```text
Register Account
       │
       ▼
Login
       │
       ▼
JWT Token Generated
       │
       ▼
Protected Routes Accessible
```

---

## Expense Management Workflow

```text
Add Expense
     │
     ▼
Stored in Database
     │
     ▼
Expense History Updated
     │
     ▼
Dashboard Analytics Updated
```

---

## Budget Management Workflow

```text
Set Monthly Budget
        │
        ▼
Track Spending
        │
        ▼
Calculate Remaining Budget
        │
        ▼
Display Budget Health Status
```

---

## Dashboard Analytics Workflow

```text
Expense Records
       │
       ▼
Analytics APIs
       │
       ▼
Charts & Insights
       │
       ▼
Interactive Dashboard
```

---

# ✨ Key Highlights

- Secure JWT Authentication System
- Complete Expense CRUD Operations
- Monthly Budget Planning
- Interactive Data Visualizations
- User-Specific Expense Tracking
- Responsive UI Design
- RESTful API Architecture
- Protected Routes & Authorization
- Search & Filtering Functionality
- Real-Time Financial Insights

---

# 📚 Learning Outcomes

This project demonstrates practical implementation of:

- Full Stack Web Development
- REST API Design
- JWT Authentication
- React State Management
- Database Design & Queries
- Frontend-Backend Integration
- Data Visualization Techniques
- Secure Route Protection
- CRUD Operations
- Responsive UI Development

---

# 🔮 Future Enhancements

- Export Expenses to PDF/Excel
- Expense Category Management
- Monthly Email Reports
- Dark/Light Theme Support
- Cloud Deployment
- Multi-Currency Support
- Advanced Financial Analytics

---

# 👩‍💻 Author

**Kritika Rana**

B.Tech Computer Science Engineering

📧 Email: kritikarana006@gmail.com

🔗 LinkedIn: (https://www.linkedin.com/in/kritika-rana-917a27231/)

💻 GitHub: https://github.com/kritikarana06

---

## ⭐ If you found this project useful, consider giving it a star on GitHub.
