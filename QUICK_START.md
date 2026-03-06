# ⚡ Quick Start Checklist

Use this checklist to set up and run the Invoice Processing System immediately.

---

## ✅ Prerequisites Check (2 minutes)

- [ ] Java 25+ installed: `java -version`
- [ ] Node.js & npm: `node -v` and `npm -v`
- [ ] MySQL running: `mysql --version`
- [ ] Administrator/sudo access for MySQL

---

## ✅ Database Setup (1 minute)

Open MySQL command line and run:

```sql
CREATE DATABASE invoice_db;
```

Verify:

```sql
SHOW DATABASES;
-- You should see 'invoice_db' in the list
```

---

## ✅ Backend Configuration (2 minutes)

**File:** `server/src/main/resources/application.properties`

Check if these values match your MySQL setup:

```properties
spring.datasource.username=root      # Change if needed
spring.datasource.password=root      # Change if needed
```

Save and close file.

---

## ✅ Start Backend (5 minutes)

Open PowerShell in `server` folder:

```bash
# On Windows
mvnw clean package
mvnw spring-boot:run

# Wait for: "Started ServerApplication in ... seconds"
```

✅ Backend running at: **http://localhost:8080**

---

## ✅ Start Frontend (3 minutes)

Open new PowerShell in `client` folder:

```bash
# First time only
npm install

# Every time
npm start

# Wait for: "Compiled successfully!"
```

✅ Frontend running at: **http://localhost:3000**

---

## ✅ Test Application (2 minutes)

1. Open browser: **http://localhost:3000**
2. Click **"Add Invoice"** button
3. Fill form:
   - Vendor: `Test Company`
   - Product: `Test Product`
   - Amount: `5000`
   - Date: Select today
4. Click **"Add Invoice"**
5. See ✅ **"Invoice added successfully!"**
6. Form clears automatically

---

## ✅ Verify Database (2 minutes)

```sql
USE invoice_db;
SELECT * FROM invoices;
```

You should see your invoice record!

---

## ✅ Test More Features (Optional)

### Add Another Invoice

- Click "Add Invoice" again
- Fill different data
- Submit

### View All with API

```bash
curl http://localhost:8080/invoice
```

### Filter by Status

```bash
curl http://localhost:8080/invoice/action/pending
```

---

## 🎯 Success Criteria

- ✅ Backend starts without errors
- ✅ Frontend displays on port 3000
- ✅ Can add invoice via form
- ✅ Form shows success message
- ✅ Data appears in MySQL database
- ✅ API returns all invoices

---

## 🔥 Common Issues & Quick Fixes

### ❌ Backend: "Access denied for user"

```sql
-- Check your MySQL password and update in application.properties
-- Default in file: root / root
```

### ❌ Backend: "Address already in use"

```bash
# Change port in application.properties
server.port=8081
# Then restart
```

### ❌ Frontend: "Can't reach server"

```
1. Stop: Ctrl+C in backend terminal
2. Check: netstat -ano | findstr :8080
3. Restart: mvnw spring-boot:run
```

### ❌ Database: "invoice_db doesn't exist"

```sql
-- Create it now:
CREATE DATABASE invoice_db;
```

---

## 📱 Using the App

```
1. User adds invoice via React form
        ↓
2. Form validates & shows feedback
        ↓
3. Axios sends POST to /invoice
        ↓
4. Spring Boot processes request
        ↓
5. Data saved to MySQL
        ↓
6. Response returned to frontend
        ↓
7. Success message shown to user
        ↓
8. Form clears for next entry
```

---

## ⏱️ Total Setup Time: ~15 minutes

| Step           | Time        |
| -------------- | ----------- |
| Prerequisites  | 2 min       |
| Database setup | 1 min       |
| Backend config | 2 min       |
| Start backend  | 5 min       |
| Start frontend | 3 min       |
| Test           | 2 min       |
| **TOTAL**      | **~15 min** |

---

## 📚 Need Help?

- Full setup: → [SETUP_GUIDE.md](SETUP_GUIDE.md)
- Backend code: → [BACKEND_SUMMARY.md](BACKEND_SUMMARY.md)
- API testing: → [API_TESTING_GUIDE.md](API_TESTING_GUIDE.md)
- Complete info: → [README_COMPLETE.md](README_COMPLETE.md)

---

## 🚀 You're Ready!

Once both servers are running, your Invoice Processing System is **Live & Ready** 🎉

Keep this window open:

- **Backend Terminal**: Running `mvnw spring-boot:run`
- **Frontend Terminal**: Running `npm start`
- **Browser**: Open to `http://localhost:3000`
- **MySQL**: Running in background

Happy invoicing! 📋✨
