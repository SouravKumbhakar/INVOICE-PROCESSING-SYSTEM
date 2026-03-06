# 📋 Invoice Processing System - Full Stack Application

A complete invoice management system with React frontend and Spring Boot backend, storing data in MySQL database.

## 🎯 Features

✅ **Add Invoices** - Submit invoice details (vendor, product, amount, date)
✅ **View Invoices** - Retrieve and display all stored invoices
✅ **Filter & Search** - Find invoices by status or vendor
✅ **Update Invoices** - Modify existing invoice details
✅ **Delete Invoices** - Remove invoices from database
✅ **Real-time Feedback** - Success/error messages on form submission
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Production Ready** - All proper Spring Boot annotations and error handling

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   INVOICE PROCESSING SYSTEM                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────┐         ┌──────────────────┐           │
│  │   React App     │         │   Spring Boot    │           │
│  │  (Port 3000)    │◄───────►│   (Port 8080)    │           │
│  │  - AddInvoice   │  HTTP   │  - REST API      │           │
│  │  - Header       │  JSON   │  - Business Logic│           │
│  │  - Home         │         │  - CORS Support  │           │
│  └─────────────────┘         └──────────────────┘           │
│         │                             │                      │
│         │ State: invoice data         │ JPA/Hibernate        │
│         │ axios: HTTP calls           │                      │
│         │                             │                      │
│         └─────────────────────────────┼──────────────────┐   │
│                                       │                  │   │
│                                  ┌────▼─────────┐        │   │
│                                  │   MySQL DB   │        │   │
│                                  │  invoice_db  │        │   │
│                                  │  (invoices)  │        │   │
│                                  └──────────────┘        │   │
│                                                          │   │
└──────────────────────────────────────────────────────────┘   │
```

---

## 📚 Tech Stack

### Frontend

- **React 19** - UI library
- **Material UI 7** - Component library
- **Axios** - HTTP client
- **Tailwind CSS** - Styling

### Backend

- **Spring Boot 4.0.3** - Framework
- **Spring Data JPA** - Database access
- **Hibernate** - ORM
- **MySQL** - Database
- **Tomcat** - Embedded server

---

## 🚀 Quick Start Guide

### 1️⃣ Prerequisites

```bash
# Verify installations
java -version          # Java 25+
npm -v               # Node.js & npm
mysql --version      # MySQL 5.7+
```

### 2️⃣ Database Setup

```sql
-- Open MySQL CLI and run:
CREATE DATABASE invoice_db;
USE invoice_db;
-- Tables will be created automatically by Hibernate
```

### 3️⃣ Backend Setup

```bash
cd server

# Build the project
mvnw clean package

# Run the application
mvnw spring-boot:run
```

✅ Backend runs on: **http://localhost:8080**

### 4️⃣ Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start development server
npm start
```

✅ Frontend runs on: **http://localhost:3000**

### 5️⃣ Use the Application

1. Open http://localhost:3000 in browser
2. Click "Add Invoice" button
3. Fill in form fields:
   - **Vendor**: Company/supplier name
   - **Product**: Item description
   - **Amount**: Price in rupees
   - **Date**: Invoice date
4. Click "Add Invoice"
5. See success message
6. Repeat to add more invoices

---

## 📁 Project Structure

```
INVOICE-PROCESSING-SYSTEM/
│
├── client/                              # React Frontend
│   ├── public/
│   │   ├── index.html                  # HTML entry point
│   │   ├── invoice.png                 # Logo
│   │   └── manifest.json
│   │
│   ├── src/
│   │   ├── App.js                      # Main app component
│   │   ├── index.js                    # React root
│   │   ├── index.css                   # Global styles
│   │   │
│   │   ├── components/
│   │   │   ├── AddInvoice.jsx          # Invoice form with feedback
│   │   │   └── Header.jsx              # App header/navbar
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx                # Main page
│   │   │
│   │   └── Services/
│   │       └── api.js                  # API calls (axios)
│   │
│   ├── package.json                    # Dependencies
│   ├── postcss.config.js               # PostCSS config
│   ├── tailwind.config.js              # Tailwind config
│   └── .gitignore
│
├── server/                              # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/invoicehandler/server/
│   │   │   │   ├── ServerApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   └── CorsConfig.java         # CORS configuration
│   │   │   │   ├── controller/
│   │   │   │   │   └── InvoiceController.java  # REST endpoints
│   │   │   │   ├── entity/
│   │   │   │   │   └── Invoice.java            # JPA entity
│   │   │   │   ├── repository/
│   │   │   │   │   └── InvoiceRepository.java  # Data access
│   │   │   │   └── service/
│   │   │   │       └── InvoiceService.java     # Business logic
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties      # Configuration
│   │   │
│   │   └── test/
│   │       └── java/
│   │           └── ServerApplicationTests.java
│   │
│   ├── .mvn/wrapper/                   # Maven wrapper
│   ├── mvnw / mvnw.cmd                 # Maven commands
│   ├── pom.xml                         # Maven dependencies
│   └── .gitignore
│
└── Root Files
    ├── README.md                        # This file
    ├── SETUP_GUIDE.md                  # Detailed setup instructions
    ├── BACKEND_SUMMARY.md              # Backend implementation details
    ├── API_TESTING_GUIDE.md            # API test cases
    └── .gitignore

```

---

## 🔌 API Endpoints

### Base URL: `http://localhost:8080/invoice`

| Method | Endpoint                   | Purpose            | Status |
| ------ | -------------------------- | ------------------ | ------ |
| POST   | `/invoice`                 | Create new invoice | 201    |
| GET    | `/invoice`                 | Get all invoices   | 200    |
| GET    | `/invoice/{id}`            | Get invoice by ID  | 200    |
| GET    | `/invoice/action/{action}` | Filter by status   | 200    |
| GET    | `/invoice/vendor/{vendor}` | Filter by vendor   | 200    |
| PUT    | `/invoice/{id}`            | Update invoice     | 200    |
| DELETE | `/invoice/{id}`            | Delete invoice     | 200    |

---

## 💾 Database Schema

### Table: `invoices`

| Column     | Type          | Properties                    |
| ---------- | ------------- | ----------------------------- |
| id         | BIGINT        | PRIMARY KEY, AUTO_INCREMENT   |
| vendor     | VARCHAR(100)  | NOT NULL                      |
| product    | VARCHAR(100)  | NOT NULL                      |
| amount     | DECIMAL(10,2) | NOT NULL                      |
| date       | DATE          | NOT NULL                      |
| action     | VARCHAR(50)   | NOT NULL (Default: 'pending') |
| created_at | DATE          | NOT NULL, AUTO-FILLED         |

---

## 🛠️ Spring Boot Annotations Used

### Entity & Database

- `@Entity` - Marks class as JPA entity
- `@Table(name = "invoices")` - Maps to database table
- `@Id` - Primary key
- `@GeneratedValue` - Auto-increment ID
- `@Column` - Column properties

### Component Scanning

- `@SpringBootApplication` - Marks main application class
- `@Service` - Business logic layer
- `@Repository` - Data access layer
- `@Configuration` - Configuration class
- `@RestController` - REST endpoint handler

### Web & Mapping

- `@RequestMapping` - Base path for controller
- `@PostMapping` - POST request handler
- `@GetMapping` - GET request handler
- `@PutMapping` - PUT request handler
- `@DeleteMapping` - DELETE request handler
- `@PathVariable` - Extract from URL
- `@RequestBody` - Parse request body
- `@CrossOrigin` - CORS support
- `@Autowired` - Dependency injection

---

## 🧪 Testing

### Backend Testing

```bash
# See API_TESTING_GUIDE.md for complete test cases
curl -X GET http://localhost:8080/invoice
```

### Frontend Testing

1. Add multiple invoices
2. Verify they appear in database:
   ```sql
   SELECT * FROM invoice_db.invoices;
   ```
3. Update and delete invoices
4. Check error handling with empty fields

---

## ⚙️ Configuration

### Database Configuration

File: `server/src/main/resources/application.properties`

```properties
# Change these to match your MySQL setup
spring.datasource.url=jdbc:mysql://localhost:3306/invoice_db
spring.datasource.username=root
spring.datasource.password=root
```

### API URL Configuration

File: `client/src/Services/api.js`

```javascript
const API_URL = "http://localhost:8080";
```

---

## 🐛 Troubleshooting

### Backend Won't Start

```
❌ Error: java.sql.SQLException: Access denied for user 'root'@'localhost'
✅ Solution: Check MySQL password in application.properties

❌ Error: Database 'invoice_db' doesn't exist
✅ Solution: Create database: CREATE DATABASE invoice_db;

❌ Error: Port 8080 already in use
✅ Solution: Change port in application.properties: server.port=8081
```

### Frontend Can't Connect

```
❌ Error: Network Error
✅ Solution: Ensure backend is running on port 8080

❌ Error: CORS error in console
✅ Solution: CORS is already configured in CorsConfig.java

❌ Error: POST /invoice 404
✅ Solution: Check API_URL in api.js is "http://localhost:8080"
```

### Database Issues

```
❌ Error: Tables don't exist
✅ Solution: Run backend once - Hibernate creates tables automatically

❌ Error: Data not persisting
✅ Solution: Check MySQL is running and database exists
```

---

## 📝 Invoice Data Format

```json
{
  "vendor": "Company Name",
  "product": "Product/Service Description",
  "amount": 5000,
  "date": "2026-03-06",
  "action": "pending"
}
```

### Valid Action Values

- `pending` - Invoice waiting for approval
- `approved` - Invoice approved
- `paid` - Invoice paid
- (or any custom status)

---

## 📊 Sample Testing Workflow

1. **Create Invoice**

   ```bash
   POST /invoice
   {
     "vendor": "ABC Corp",
     "product": "Services",
     "amount": 10000,
     "date": "2026-03-06",
     "action": "pending"
   }
   ```

2. **View All**

   ```bash
   GET /invoice
   ```

3. **Filter by Status**

   ```bash
   GET /invoice/action/pending
   ```

4. **Update**

   ```bash
   PUT /invoice/1
   {
     "vendor": "ABC Corp",
     "product": "Services",
     "amount": 12000,
     "date": "2026-03-07",
     "action": "approved"
   }
   ```

5. **Delete**
   ```bash
   DELETE /invoice/1
   ```

---

## 🎓 Key Concepts

### Frontend to Backend Flow

```
User Input (React Form)
    ↓
AddInvoice Component
    ↓
Handle onChange/Submit
    ↓
API Service (axios)
    ↓
HTTP POST to /invoice
    ↓
Spring Boot Controller
    ↓
InvoiceService
    ↓
InvoiceRepository
    ↓
JPA Hibernate
    ↓
MySQL Database
```

### Data Persistence

- Frontend: React state management
- Backend: Spring Boot dependency injection
- Database: MySQL with auto-increment IDs
- ORM: Hibernate handles SQL generation

---

## 🔐 Security Notes

For production, add:

- Authentication (JWT tokens)
- Validation (Bean Validation)
- Rate limiting
- Input sanitization
- HTTPS encryption
- MySQL user with limited privileges

---

## 📈 Future Enhancements

- ✨ Invoice list with pagination
- ✨ Export to PDF/Excel
- ✨ Email notifications
- ✨ User authentication
- ✨ Invoice template customization
- ✨ Dashboard with charts
- ✨ File upload for documentation

---

## 📞 Support

For issues or questions, check:

1. [SETUP_GUIDE.md](SETUP_GUIDE.md) - Installation steps
2. [BACKEND_SUMMARY.md](BACKEND_SUMMARY.md) - Code explanation
3. [API_TESTING_GUIDE.md](API_TESTING_GUIDE.md) - Testing examples

---

## ✅ Verification Checklist

- [ ] Java 25+ installed
- [ ] Node.js & npm installed
- [ ] MySQL installed and running
- [ ] Created `invoice_db` database
- [ ] Backend runs: `mvnw spring-boot:run`
- [ ] Frontend runs: `npm start`
- [ ] Can add invoices via form
- [ ] Data persists in database
- [ ] All API endpoints working

---

## 📄 License

This is a demo invoice management system.

---

**Happy Invoice Management! 🎉**
