-- ============================================================
-- GOVEXAM PLATFORM — MySQL Database Schema
-- Run this entire file ONCE to create the database
-- ============================================================

CREATE DATABASE IF NOT EXISTS govexam_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE govexam_db;

-- ---- ROLES ----
CREATE TABLE roles (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(30)  NOT NULL UNIQUE,
  description VARCHAR(200)
);

-- ---- USERS ----
CREATE TABLE users (
  id                          BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name                   VARCHAR(100) NOT NULL,
  email                       VARCHAR(150) NOT NULL UNIQUE,
  password                    VARCHAR(255) NOT NULL,
  phone                       VARCHAR(15)  UNIQUE,
  gender                      VARCHAR(20),
  date_of_birth               DATE,
  address                     VARCHAR(500),
  city                        VARCHAR(100),
  state                       VARCHAR(100),
  pincode                     VARCHAR(10),
  profile_picture             VARCHAR(200),
  is_enabled                  TINYINT(1) DEFAULT 0,
  is_account_non_locked       TINYINT(1) DEFAULT 1,
  email_verification_token    VARCHAR(255),
  email_verification_expiry   DATETIME,
  password_reset_token        VARCHAR(255),
  password_reset_expiry       DATETIME,
  created_at                  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at                  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_phone (phone)
);

-- ---- USER_ROLES (join) ----
CREATE TABLE user_roles (
  user_id BIGINT NOT NULL,
  role_id BIGINT NOT NULL,
  PRIMARY KEY (user_id, role_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- ---- CATEGORIES ----
CREATE TABLE categories (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(500),
  icon_url    VARCHAR(200),
  is_active   TINYINT(1) DEFAULT 1,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ---- EXAMS ----
CREATE TABLE exams (
  id                      BIGINT AUTO_INCREMENT PRIMARY KEY,
  title                   VARCHAR(200) NOT NULL,
  short_description       VARCHAR(500) NOT NULL,
  full_description        TEXT,
  organizing_body         VARCHAR(200),
  post_name               VARCHAR(100),
  total_vacancies         INT,
  education_qualification VARCHAR(50),
  min_age                 INT,
  max_age                 INT,
  salary_range            VARCHAR(100),
  official_website        VARCHAR(200),
  notification_date       DATE,
  application_start_date  DATE,
  application_end_date    DATE,
  exam_date               DATE,
  result_date             DATE,
  application_fee         VARCHAR(50),
  exam_mode               VARCHAR(50),
  status                  ENUM('UPCOMING','OPEN','CLOSED','RESULT_DECLARED','CANCELLED') DEFAULT 'UPCOMING',
  category_id             BIGINT,
  created_by              BIGINT,
  is_featured             TINYINT(1) DEFAULT 0,
  is_active               TINYINT(1) DEFAULT 1,
  created_at              DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at              DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (created_by)  REFERENCES users(id),
  INDEX idx_exams_status     (status),
  INDEX idx_exams_category   (category_id),
  INDEX idx_exams_featured   (is_featured),
  INDEX idx_exams_active     (is_active),
  FULLTEXT idx_exams_search  (title, organizing_body, post_name)
);

-- ---- SAVED_EXAMS (join) ----
CREATE TABLE saved_exams (
  exam_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  PRIMARY KEY (exam_id, user_id),
  FOREIGN KEY (exam_id) REFERENCES exams(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ---- APPLICATIONS ----
CREATE TABLE applications (
  id                       BIGINT AUTO_INCREMENT PRIMARY KEY,
  application_number       VARCHAR(20) UNIQUE,
  user_id                  BIGINT NOT NULL,
  exam_id                  BIGINT NOT NULL,
  status                   ENUM('SUBMITTED','UNDER_REVIEW','DOCUMENTS_REQUIRED','APPROVED','REJECTED','WITHDRAWN') DEFAULT 'SUBMITTED',
  admin_remarks            VARCHAR(1000),
  candidate_statement      VARCHAR(1000),
  education_qualification  VARCHAR(100),
  category                 VARCHAR(20),
  submitted_at             DATETIME,
  reviewed_at              DATETIME,
  reviewed_by              BIGINT,
  created_at               DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at               DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_exam  (user_id, exam_id),
  FOREIGN KEY (user_id)    REFERENCES users(id),
  FOREIGN KEY (exam_id)    REFERENCES exams(id),
  FOREIGN KEY (reviewed_by) REFERENCES users(id),
  INDEX idx_applications_status    (status),
  INDEX idx_applications_user      (user_id),
  INDEX idx_applications_exam      (exam_id)
);

-- ---- DOCUMENTS ----
CREATE TABLE documents (
  id              BIGINT AUTO_INCREMENT PRIMARY KEY,
  application_id  BIGINT,
  user_id         BIGINT NOT NULL,
  document_type   ENUM('PHOTO','SIGNATURE','EDUCATIONAL_CERTIFICATE','IDENTITY_PROOF','AGE_PROOF','CASTE_CERTIFICATE','DISABILITY_CERTIFICATE','RESUME','OTHER') NOT NULL,
  file_name       VARCHAR(300) NOT NULL,
  file_path       VARCHAR(500) NOT NULL,
  content_type    VARCHAR(100),
  file_size       BIGINT,
  is_verified     TINYINT(1) DEFAULT 0,
  uploaded_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE SET NULL,
  FOREIGN KEY (user_id)        REFERENCES users(id),
  INDEX idx_documents_user        (user_id),
  INDEX idx_documents_application (application_id)
);

-- ---- APPLICATION_STATUS_HISTORY ----
CREATE TABLE application_status_history (
  id              BIGINT AUTO_INCREMENT PRIMARY KEY,
  application_id  BIGINT NOT NULL,
  status          ENUM('SUBMITTED','UNDER_REVIEW','DOCUMENTS_REQUIRED','APPROVED','REJECTED','WITHDRAWN') NOT NULL,
  remarks         VARCHAR(500),
  changed_by      BIGINT,
  changed_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE,
  FOREIGN KEY (changed_by)     REFERENCES users(id),
  INDEX idx_history_application (application_id)
);

-- ---- NOTIFICATIONS ----
CREATE TABLE notifications (
  id                    BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id               BIGINT NOT NULL,
  title                 VARCHAR(200) NOT NULL,
  message               TEXT NOT NULL,
  type                  ENUM('EXAM_NOTIFICATION','APPLICATION_STATUS','SYSTEM','REMINDER') NOT NULL,
  is_read               TINYINT(1) DEFAULT 0,
  related_entity_id     BIGINT,
  related_entity_type   VARCHAR(50),
  created_at            DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_notifications_user   (user_id),
  INDEX idx_notifications_read   (user_id, is_read)
);

-- ---- AUDIT_LOGS ----
CREATE TABLE audit_logs (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  action        VARCHAR(50) NOT NULL,
  entity_type   VARCHAR(100) NOT NULL,
  entity_id     BIGINT,
  details       TEXT,
  ip_address    VARCHAR(45),
  performed_by  BIGINT,
  performed_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (performed_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_audit_entity (entity_type, entity_id),
  INDEX idx_audit_user   (performed_by)
);

SELECT 'Schema created successfully!' AS status;
