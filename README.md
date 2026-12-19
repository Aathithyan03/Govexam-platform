# GovExam Platform – Government Exam Notification & Application Management

A centralized web-based platform that helps candidates discover government exam notifications, track application deadlines, and manage their applications. It also provides an admin dashboard to manage exams, candidates, applications, and reports.

## 🚀 Features

### 👨‍🎓 Candidate Module
- User registration and secure login.
- Browse and search government exam notifications.
- View detailed exam information and eligibility criteria.
- Save favourite exams.
- Apply for available government examinations.
- Track application status.
- Manage personal profile.
- Receive notifications and email updates.

### 👨‍💼 Admin Module
- Secure admin authentication.
- Dashboard with application and user statistics.
- Add, update, and delete exam notifications.
- Manage registered candidates.
- View and manage candidate applications.
- Approve or reject applications.
- Manage exam categories.
- Generate and view reports.
- Enable or disable user accounts.

### 🔐 Security Features
- JWT-based authentication.
- Role-based access control.
- Password encryption using BCrypt.
- Protected routes for candidates and administrators.
- Input validation and exception handling.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Java, Spring Boot |
| Database | MySQL |
| Authentication | Spring Security, JWT |
| API | RESTful APIs |
| Build Tool | Maven |
| Version Control | Git, GitHub |
| API Testing | Postman |

## 📁 Project Structure

```text
GovExam-platform/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/govexam/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── dto/
│   │       │   ├── entity/
│   │       │   ├── exception/
│   │       │   ├── repository/
│   │       │   ├── security/
│   │       │   └── service/
│   │       └── resources/
│   └── pom.xml
│
├── database/
│   └── 01_schema.sql
│
├── docs/
│   └── SETUP_GUIDE.md
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Aathithyan03/Govexam-platform.git
cd Govexam-platform
```

### 2. Configure the MySQL Database

1. Start your MySQL server.
2. Open MySQL Workbench.
3. Create the database:

```sql
CREATE DATABASE govexam_db;
```

4. Execute `database/01_schema.sql` to create the required tables.

### 3. Configure the Backend

Navigate to the backend folder:

```bash
cd backend
```

Create `src/main/resources/application.properties` using the example configuration file.

Configure your local database credentials and JWT secret:

```properties
spring.application.name=govexam-platform
server.port=8080
server.servlet.context-path=/api

spring.datasource.url=jdbc:mysql://localhost:3306/govexam_db
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD

jwt.secret=YOUR_JWT_SECRET
jwt.expiration=86400000
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

### 4. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend URL: `http://localhost:3000`

## 🔗 Application URLs

| Application | URL |
|---|---|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080/api |

## 🔒 Important Security Note

- Do not upload your actual `application.properties` file.
- Never commit database passwords, email credentials, or JWT secrets.
- Use environment-specific configuration for deployment.
- Demo account credentials, if used, should be changed before production deployment.

## 🎯 Project Objective

The main objective of GovExam Platform is to provide a centralized and user-friendly system for government exam notifications and application management. It reduces the effort required to track different recruitment notifications and helps administrators manage candidate applications efficiently.

## 👨‍💻 Developer
Aathithyan Veerappan
