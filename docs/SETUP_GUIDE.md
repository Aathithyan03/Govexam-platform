# GovExam Platform — Complete Setup Guide

## Tech Stack Summary
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Bootstrap 5, Recharts, React Router v6 |
| Backend | Java 21, Spring Boot 3.2, Spring Security |
| Auth | JWT (JJWT 0.12), BCrypt |
| Database | MySQL 8.0+ |
| Email | SMTP via Gmail (or any provider) |
| Build | Maven (backend), npm (frontend) |

---

## Prerequisites — Install These First (All Free)

| Tool | Version | Download |
|------|---------|----------|
| JDK 21 | 21+ | https://adoptium.net |
| Maven | 3.9+ | https://maven.apache.org |
| Node.js | 18 LTS+ | https://nodejs.org |
| MySQL | 8.0+ | https://dev.mysql.com/downloads |
| Git | Latest | https://git-scm.com |
| VS Code | Latest | https://code.visualstudio.com |

---

## Step 1 — Database Setup

Open MySQL Workbench or terminal:

```sql
-- Create database and run schema
mysql -u root -p < database/01_schema.sql

-- Load sample data (optional but recommended for testing)
mysql -u root -p < database/02_seed_data.sql
```

This creates:
- Database: `govexam_db`
- All 10 tables with indexes
- 2 roles (ROLE_ADMIN, ROLE_CANDIDATE)
- 1 admin user: `admin@govexam.in` / `Admin@1234`
- 1 test candidate: `candidate@govexam.in` / `Pass@1234`
- 10 exam categories + 8 sample exams + notifications

---

## Step 2 — Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Database — change these
spring.datasource.url=jdbc:mysql://localhost:3306/govexam_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

# JWT — change the secret (must be at least 32 chars)
app.jwt.secret=YourSuperSecretKeyHereMustBe256BitsLongAtLeast

# Email — Gmail SMTP setup
spring.mail.username=your_gmail@gmail.com
spring.mail.password=your_16_char_app_password  # NOT your Gmail password

# Frontend URL (for email links)
app.frontend.url=http://localhost:3000
```

### Gmail App Password Setup (Free):
1. Go to Google Account → Security
2. Enable 2-Factor Authentication
3. Go to App Passwords → Generate a 16-character password
4. Paste it as `spring.mail.password` (NOT your Gmail login password)

---

## Step 3 — Run the Backend

```bash
cd backend

# Build (downloads dependencies — first time takes a few minutes)
mvn clean install -DskipTests

# Run
mvn spring-boot:run
```

Backend starts at: **http://localhost:8080/api**

### Verify it's running:
```
http://localhost:8080/api/categories/public  → should return JSON list
http://localhost:8080/api/swagger-ui.html   → Swagger API docs
```

**First run note:** Spring Boot will validate the schema. If you see errors, ensure you ran `01_schema.sql` first. The `DataInitializer` bean creates roles automatically.

---

## Step 4 — Run the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend starts at: **http://localhost:3000**

The `proxy` setting in `package.json` automatically forwards API calls to port 8080.

---

## Step 5 — Test the Application

Open `http://localhost:3000` and test:

**As Admin:**
1. Login: `admin@govexam.in` / `Admin@1234`
2. Dashboard → check stats and charts
3. Manage Exams → create/edit exams
4. Applications → review and approve/reject
5. Users → view registered candidates

**As Candidate:**
1. Register a new account (email verification email will be sent)
2. OR login: `candidate@govexam.in` / `Pass@1234` (pre-verified)
3. Browse exams, save favourites
4. Apply for an OPEN exam
5. Upload documents to your application
6. Track status on Applications page

---

## Project Folder Structure

```
govexam-platform/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/govexam/
│       │   ├── GovExamPlatformApplication.java
│       │   ├── config/          (SecurityConfig, AppConfig, DataInitializer)
│       │   ├── controller/      (Auth, Exam, Application, User, Category, ...)
│       │   ├── dto/             (request/*, response/*)
│       │   ├── entity/          (User, Exam, Application, Document, ...)
│       │   ├── exception/       (GlobalExceptionHandler, custom exceptions)
│       │   ├── repository/      (JPA repositories)
│       │   ├── security/        (JwtUtils, JwtAuthFilter, UserDetailsServiceImpl)
│       │   └── service/         (Auth, Exam, Application, Email, File, ...)
│       └── resources/
│           ├── application.properties
│           └── templates/email/ (HTML email templates)
│
├── frontend/
│   ├── package.json
│   └── src/
│       ├── App.js               (Router + all routes)
│       ├── index.js
│       ├── index.css            (All styles + CSS variables)
│       ├── context/AuthContext.js
│       ├── services/            (api.js + index.js with all API calls)
│       ├── utils/helpers.js
│       ├── components/
│       │   ├── layout/          (Navbar, Sidebar, Footer, DashboardLayout)
│       │   ├── common/          (ProtectedRoute, Modal, Pagination, ...)
│       │   └── candidate/       (ExamCard)
│       └── pages/
│           ├── public/          (Home, ExamList, ExamDetail)
│           ├── auth/            (Login, Register, ForgotPassword)
│           ├── candidate/       (Dashboard, Applications, Profile, ...)
│           ├── admin/           (Dashboard, Exams, Applications, Users, ...)
│           └── UtilPages.js     (VerifyEmail, Unauthorized, NotFound)
│
└── database/
    ├── 01_schema.sql            (Full schema with indexes)
    └── 02_seed_data.sql         (Sample data with demo users)
```

---

## REST API Reference

All endpoints prefixed with `/api`

### Authentication (public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register new candidate |
| GET | /auth/verify-email?token= | Verify email |
| POST | /auth/login | Login → returns JWT |
| POST | /auth/forgot-password | Request password reset |
| POST | /auth/reset-password | Reset with token |
| POST | /auth/refresh-token | Refresh access token |

### Exams (mixed auth)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /exams/public | None | Browse all exams |
| GET | /exams | JWT | Browse with personalization |
| GET | /exams/{id} | Optional | Exam detail |
| GET | /exams/featured | Optional | Featured exams |
| POST | /admin/exams | Admin | Create exam |
| PUT | /admin/exams/{id} | Admin | Update exam |
| DELETE | /admin/exams/{id} | Admin | Remove exam |
| POST | /candidate/exams/{id}/save | Candidate | Save/unsave |
| GET | /candidate/exams/saved | Candidate | Saved exams |

### Applications
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /candidate/applications | Candidate | Apply for exam |
| GET | /candidate/applications | Candidate | My applications |
| GET | /candidate/applications/{id} | Candidate | Application detail |
| POST | /candidate/applications/{id}/withdraw | Candidate | Withdraw |
| GET | /admin/applications | Admin | All applications |
| PATCH | /admin/applications/{id}/status | Admin | Update status |

### Documents
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /documents/upload | JWT | Upload file |
| GET | /documents/my-documents | JWT | My documents |
| DELETE | /documents/{id} | JWT | Delete document |

### Categories (public read)
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /categories/public | None | Active categories |
| POST | /admin/categories | Admin | Create category |
| PUT | /admin/categories/{id} | Admin | Update category |
| DELETE | /admin/categories/{id} | Admin | Remove category |

### Notifications
| GET | /notifications | JWT | My notifications |
| GET | /notifications/unread-count | JWT | Unread count |
| PATCH | /notifications/{id}/read | JWT | Mark read |
| PATCH | /notifications/mark-all-read | JWT | Mark all read |

### Users & Dashboard
| GET | /users/me | JWT | My profile |
| PUT | /users/me | JWT | Update profile |
| GET | /admin/users | Admin | All users |
| GET | /admin/dashboard/stats | Admin | Analytics stats |

---

## JWT Authentication Flow

```
Client                           Server
  |                                |
  |-- POST /auth/login ----------> |
  |   {email, password}            | Validates credentials
  |                                | Signs JWT (24h) + Refresh (7d)
  |<-- 200 {accessToken, ...} -----|
  |                                |
  |-- GET /exams                   |
  |   Authorization: Bearer <JWT> >| Validates JWT signature + expiry
  |<-- 200 {exams: [...]} ---------|
  |                                |
  |-- POST /auth/refresh-token --->| If access token expired
  |   ?refreshToken=<token>        | Validates refresh token
  |<-- 200 {newAccessToken} -------|
```

---

## Production Deployment (Free Options)

### Option A — Local/VPS Deployment

**Backend (JAR):**
```bash
mvn clean package -DskipTests
java -jar target/govexam-platform-1.0.0.jar \
  --spring.datasource.password=PROD_PASSWORD \
  --app.jwt.secret=PROD_SECRET
```

**Frontend (Static files):**
```bash
npm run build
# Serve with nginx or serve package:
npx serve -s build -l 3000
```

### Option B — Railway.app (Free tier)
1. Push both `backend/` and `frontend/` to separate GitHub repos
2. Create Railway project → Deploy from GitHub
3. Add MySQL add-on → copy DATABASE_URL
4. Set environment variables in Railway dashboard

### Option C — Render.com (Free tier)
1. Backend: Deploy as Java Web Service (Dockerfile or buildpack)
2. Frontend: Deploy as Static Site (npm build command)
3. Database: Add PostgreSQL (adapt datasource URL)

### Option D — Docker Compose (Recommended)
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8
    environment:
      MYSQL_DATABASE: govexam_db
      MYSQL_ROOT_PASSWORD: secret
    ports: ["3306:3306"]
    volumes: [mysql_data:/var/lib/mysql]

  backend:
    build: ./backend
    ports: ["8080:8080"]
    depends_on: [mysql]
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/govexam_db
      SPRING_DATASOURCE_PASSWORD: secret

  frontend:
    build: ./frontend
    ports: ["3000:80"]
    depends_on: [backend]

volumes:
  mysql_data:
```

---

## Security Checklist for Production

- [ ] Change `app.jwt.secret` to a strong random 256-bit key
- [ ] Set `spring.jpa.hibernate.ddl-auto=validate` (already set)
- [ ] Enable HTTPS (SSL certificate via Let's Encrypt — free)
- [ ] Set `CORS` origins to your actual domain
- [ ] Use environment variables for all secrets (not hardcoded)
- [ ] Enable MySQL SSL: `useSSL=true` in datasource URL
- [ ] Change default admin password immediately after first login
- [ ] Configure file upload limits appropriately

---

## Troubleshooting

**Backend won't start:**
- Check MySQL is running: `mysql -u root -p`
- Verify `01_schema.sql` was executed (tables must exist)
- Check port 8080 is free: `lsof -i :8080`

**Frontend API errors:**
- Confirm backend is running on port 8080
- Check `proxy` in `frontend/package.json` is `http://localhost:8080/api`
- Open browser DevTools → Network tab to see actual error

**Email not sending:**
- Verify Gmail App Password (16 chars, not your login password)
- Check 2FA is enabled on Gmail
- Try: `spring.mail.debug=true` to see SMTP logs

**JWT invalid errors:**
- Clear browser localStorage
- Ensure system clock is accurate (JWT validation uses timestamps)
- Verify `app.jwt.secret` is the same between restarts

---

## Free Tools Used (Zero Cost)

| Purpose | Tool | Cost |
|---------|------|------|
| IDE | VS Code | Free |
| Java Runtime | Eclipse Temurin JDK 21 | Free |
| Build | Apache Maven | Free |
| Database | MySQL Community Edition | Free |
| Frontend | Create React App | Free |
| Charts | Recharts | Free |
| Icons | React Icons | Free |
| CSS | Bootstrap 5 | Free |
| Email | Gmail SMTP | Free (500/day) |
| Hosting | Railway/Render/Vercel | Free tier |
| Version Control | GitHub | Free |
| SSL | Let's Encrypt | Free |
