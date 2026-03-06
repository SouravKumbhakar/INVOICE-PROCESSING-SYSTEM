# API Testing Guide

## 🛠️ Testing with Postman or cURL

### Prerequisites

- Backend running: `mvnw spring-boot:run` (port 8080)
- MySQL database created with `invoice_db`

---

## 📝 Test Cases

### 1. Create Invoice (POST)

```bash
curl -X POST http://localhost:8080/invoice \
  -H "Content-Type: application/json" \
  -d '{
    "vendor": "XYZ Industries",
    "product": "Raw Materials",
    "amount": 50000,
    "date": "2026-03-06",
    "action": "pending"
  }'
```

**Expected Response (201 Created):**

```json
{
  "id": 1,
  "vendor": "XYZ Industries",
  "product": "Raw Materials",
  "amount": 50000.0,
  "date": "2026-03-06",
  "action": "pending",
  "createdAt": "2026-03-06"
}
```

---

### 2. Get All Invoices (GET)

```bash
curl http://localhost:8080/invoice
```

**Expected Response (200 OK):**

```json
[
  {
    "id": 1,
    "vendor": "XYZ Industries",
    "product": "Raw Materials",
    "amount": 50000.0,
    "date": "2026-03-06",
    "action": "pending",
    "createdAt": "2026-03-06"
  }
]
```

---

### 3. Get Invoice by ID (GET)

```bash
curl http://localhost:8080/invoice/1
```

**Expected Response (200 OK):**

```json
{
  "id": 1,
  "vendor": "XYZ Industries",
  "product": "Raw Materials",
  "amount": 50000.0,
  "date": "2026-03-06",
  "action": "pending",
  "createdAt": "2026-03-06"
}
```

---

### 4. Get Invoices by Status (GET)

```bash
curl http://localhost:8080/invoice/action/pending
```

**Expected Response (200 OK):**

```json
[
  {
    "id": 1,
    "vendor": "XYZ Industries",
    "product": "Raw Materials",
    "amount": 50000.0,
    "date": "2026-03-06",
    "action": "pending",
    "createdAt": "2026-03-06"
  }
]
```

---

### 5. Get Invoices by Vendor (GET)

```bash
curl http://localhost:8080/invoice/vendor/XYZ%20Industries
```

**Expected Response (200 OK):**

```json
[
  {
    "id": 1,
    "vendor": "XYZ Industries",
    "product": "Raw Materials",
    "amount": 50000.0,
    "date": "2026-03-06",
    "action": "pending",
    "createdAt": "2026-03-06"
  }
]
```

---

### 6. Update Invoice (PUT)

```bash
curl -X PUT http://localhost:8080/invoice/1 \
  -H "Content-Type: application/json" \
  -d '{
    "vendor": "XYZ Industries",
    "product": "Raw Materials (Updated)",
    "amount": 55000,
    "date": "2026-03-07",
    "action": "approved"
  }'
```

**Expected Response (200 OK):**

```json
{
  "id": 1,
  "vendor": "XYZ Industries",
  "product": "Raw Materials (Updated)",
  "amount": 55000.0,
  "date": "2026-03-07",
  "action": "approved",
  "createdAt": "2026-03-06"
}
```

---

### 7. Delete Invoice (DELETE)

```bash
curl -X DELETE http://localhost:8080/invoice/1
```

**Expected Response (200 OK):**

```json
"Invoice deleted successfully"
```

---

## 🧪 Testing Sequence

1. **Create 3 invoices** with different vendors
2. **Get all invoices** - should show 3 records
3. **Filter by status** - get only pending invoices
4. **Filter by vendor** - get invoices from specific vendor
5. **Update** - change status to "approved"
6. **Get by updated status** - verify update
7. **Delete** - remove an invoice
8. **Get all** - verify deletion

---

## ✅ Postman Collection

If using Postman, create requests with these details:

| Method | Endpoint                | Body                | Expected Status |
| ------ | ----------------------- | ------------------- | --------------- |
| POST   | /invoice                | JSON invoice object | 201 Created     |
| GET    | /invoice                | -                   | 200 OK          |
| GET    | /invoice/1              | -                   | 200 OK          |
| GET    | /invoice/action/pending | -                   | 200 OK          |
| GET    | /invoice/vendor/XYZ     | -                   | 200 OK          |
| PUT    | /invoice/1              | Updated JSON object | 200 OK          |
| DELETE | /invoice/1              | -                   | 200 OK          |

---

## 🔍 Database Verification

Check records in MySQL:

```sql
USE invoice_db;
SELECT * FROM invoices;
```

Expected output shows all created invoices with correct data.

---

## ⚠️ Error Responses

### Bad Request (400)

- Missing required fields
- Invalid JSON format

### Not Found (404)

- Invoice ID doesn't exist
- GET /invoice/999 (non-existent ID)

### Internal Server Error (500)

- Database connection issues
- Invalid data types

---

## 🎯 Frontend Testing

1. Start frontend: `npm start` (runs on port 3000)
2. Click "Add Invoice" button
3. Fill in vendor, product, amount, date
4. Click "Add Invoice"
5. See success message
6. Form resets automatically
7. Data persists in MySQL database

---

## 📊 Sample Test Data

```json
{
  "vendor": "TechCorp Ltd",
  "product": "Software License",
  "amount": 75000,
  "date": "2026-03-05",
  "action": "pending"
}
```

```json
{
  "vendor": "BuildPro",
  "product": "Construction Materials",
  "amount": 150000,
  "date": "2026-03-04",
  "action": "approved"
}
```

```json
{
  "vendor": "OfficeSupply Inc",
  "product": "Office Equipment",
  "amount": 25000,
  "date": "2026-03-06",
  "action": "pending"
}
```

---

## 🚀 Troubleshooting Tests

If tests fail:

1. ✅ Verify MySQL is running
2. ✅ Check backend is on port 8080
3. ✅ Verify database `invoice_db` exists
4. ✅ Check Spring Boot logs for errors
5. ✅ Ensure JSON format is correct
