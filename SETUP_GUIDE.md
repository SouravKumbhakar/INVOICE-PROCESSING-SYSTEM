# Invoice Processing System - Complete Setup Guide

## 📋 Project Overview

A full-stack invoice management application with:

- **Frontend**: React + Material UI (port: 3000)
- **Backend**: Spring Boot + MySQL (port: 8080)
- **Database**: MySQL

---

## 🔧 Prerequisites

- Java 25+ (for Spring Boot 4.0.3)
- Node.js & npm
- MySQL Server (5.7 or newer)
- Maven (bundled with the project as `mvnw`)

---

## 📁 Backend Setup (Spring Boot + MySQL)

### Step 1: Create MySQL Database

```sql
CREATE DATABASE invoice_db;
USE invoice_db;
```

### Step 2: Update Database Configuration

Edit `server/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/invoice_db
spring.datasource.username=root         # Change if needed
spring.datasource.password=root         # Change if needed
```

### Step 3: Build & Run Backend

```bash
cd server

# On Windows
mvnw clean package
mvnw spring-boot:run

# On Linux/Mac
./mvnw clean package
./mvnw spring-boot:run
```

Backend will start at: **http://localhost:8080**

---

## 🎨 Frontend Setup (React)

### Step 1: Install Dependencies

```bash
cd client
npm install
```

### Step 2: Start Development Server

```bash
npm start
```

Frontend will start at: **http://localhost:3000**

---

## 📚 API Endpoints

### Create Invoice

```
POST /invoice
Content-Type: application/json

{
  "vendor": "Vendor Name",
  "product": "Product Name",
  "amount": 5000,
  "date": "2026-03-06",
  "action": "pending"
}
```

### Get All Invoices

```
GET /invoice
```

### Get Invoice by ID

```
GET /invoice/{id}
```

### Get Invoices by Status

```
GET /invoice/action/{action}
Example: GET /invoice/action/pending
```

### Get Invoices by Vendor

```
GET /invoice/vendor/{vendor}
```

### Update Invoice

```
PUT /invoice/{id}
Content-Type: application/json

{
  "vendor": "Updated Vendor",
  "product": "Updated Product",
  "amount": 6000,
  "date": "2026-03-07",
  "action": "approved"
}
```

### Delete Invoice

```
DELETE /invoice/{id}
```

---

## 🗂️ Project Structure

```
Invoice-Processing-System/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddInvoice.jsx      # Invoice form
│   │   │   └── Header.jsx          # App header
│   │   ├── pages/
│   │   │   └── Home.jsx            # Main page
│   │   ├── Services/
│   │   │   └── api.js              # API calls
│   │   └── App.js
│   └── package.json
│
└── server/                    # Spring Boot Backend
    ├── src/
    │   ├── main/
    │   │   ├── java/com/invoicehandler/server/
    │   │   │   ├── ServerApplication.java       # Main app
    │   │   │   ├── config/
    │   │   │   │   └── CorsConfig.java          # CORS setup
    │   │   │   ├── controller/
    │   │   │   │   └── InvoiceController.java   # REST API
    │   │   │   ├── entity/
    │   │   │   │   └── Invoice.java             # JPA entity
    │   │   │   ├── repository/
    │   │   │   │   └── InvoiceRepository.java   # Database access
    │   │   │   └── service/
    │   │   │       └── InvoiceService.java      # Business logic
    │   │   └── resources/
    │   │       └── application.properties       # Config
    │   └── test/
    └── pom.xml                                  # Maven config
```

---

## 🛠️ Technology Stack

### Frontend

- React 19
- Material UI 7
- Axios (HTTP client)
- Tailwind CSS

### Backend

- Spring Boot 4.0.3
- Spring Data JPA
- MySQL Connector
- Tomcat (embedded)

---

## ✅ Features Implemented

✅ **Create new invoices** with vendor, product, amount, and date
✅ **View all invoices** from the database
✅ **Filter by status** (pending, approved, etc.)
✅ **Update invoices**
✅ **Delete invoices**
✅ **CORS enabled** for frontend-backend communication
✅ **JPA/Hibernate** automatic database schema creation
✅ **RESTful API** with proper HTTP methods

---

## 🐛 Troubleshooting

### Backend won't start

- Check MySQL is running
- Verify database credentials in `application.properties`
- Ensure port 8080 is not in use

### Frontend can't connect to backend

- Verify backend is running on port 8080
- Check CORS is enabled (already configured)
- Check browser console for error messages

### Database issues

- Check MySQL service is running
- Verify database `invoice_db` exists
- Check user credentials have proper permissions

---

## 📝 Notes

- Database tables are automatically created by Hibernate
- Default action status is "pending"
- All amounts are stored as BigDecimal for precision
- Dates are stored as LocalDate

---

## 🎯 Next Steps

1. Start MySQL server
2. Run backend: `mvnw spring-boot:run` (from server folder)
3. Run frontend: `npm start` (from client folder)
4. Open http://localhost:3000 in browser
5. Add invoices and manage them!
