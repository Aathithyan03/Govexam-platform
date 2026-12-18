-- ============================================================
-- GOVEXAM PLATFORM — Seed Data Script
-- Run AFTER 01_schema.sql
-- ============================================================

USE govexam_db;

-- ---- ROLES ----
INSERT INTO roles (name, description) VALUES
('ROLE_CANDIDATE', 'Government exam candidate'),
('ROLE_ADMIN',     'Platform administrator');

-- ---- ADMIN USER (password = " ") ----
INSERT INTO users (full_name, email, password, phone, is_enabled, is_account_non_locked) VALUES
('Platform Admin',
 'example@govexam.in',
 '$$$$$$$$$$$$$$$$$$$',
 '$$$$$$$$$$',
 $, $);

-- Assign ADMIN role
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r
WHERE u.email = 'example@govexam.in' AND r.name = 'ROLE_ADMIN';

-- ---- SAMPLE CANDIDATE (password = candi@1234) ----
INSERT INTO users (full_name, email, password, phone, gender, city, state, is_enabled, is_account_non_locked) VALUES
('Rahul Kumar',
 'candi@govexam.in',
 '$$$$$$$$$$$$$$$$$$',
 '$$$$$$$$$$',
 'Male', 'Delhi', 'Delhi',
 $, $);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r
WHERE u.email = 'candi@govexam.in' AND r.name = 'ROLE_CANDIDATE';

-- ---- CATEGORIES ----
INSERT INTO categories (name, description, icon_url, is_active) VALUES
('Banking & Finance',   'IBPS, SBI, RBI, NABARD and other banking sector exams', '🏦', 1),
('Defence & Police',    'Army, Navy, Air Force, CRPF, BSF, NDA, CDS exams',      '🛡️', 1),
('Judiciary & Law',     'High Court, District Court, Law Officer recruitment',    '⚖️', 1),
('Medical & Health',    'AIIMS, NEET, State health department exams',             '🏥', 1),
('Railways',            'RRB NTPC, Group D, ALP, JE, RPF recruitment exams',      '🚂', 1),
('Postal Services',     'India Post GDS, MTS, PA/SA recruitment',                 '✉️', 1),
('Education & Teaching','TET, CTET, KVS, NVS, UGC NET teaching recruitment',     '🏫', 1),
('Engineering & PSUs',  'GATE, BARC, ISRO, DRDO, BHEL, NTPC, SAIL recruitment',  '⚡', 1),
('Civil Services',      'UPSC IAS/IPS/IFS, State PSC, SDM recruitment',           '🏛️', 1),
('Staff Selection',     'SSC CGL, CHSL, MTS, CPO, JHT recruitment',              '📋', 1);

-- ---- SAMPLE EXAMS ----
-- Get admin user ID (will be used as created_by)
SET @admin_id = (SELECT id FROM users WHERE email = 'example@govexam.in');
SET @cat_banking = (SELECT id FROM categories WHERE name = 'Banking & Finance');
SET @cat_railways = (SELECT id FROM categories WHERE name = 'Railways');
SET @cat_ssc = (SELECT id FROM categories WHERE name = 'Staff Selection');
SET @cat_defence = (SELECT id FROM categories WHERE name = 'Defence & Police');
SET @cat_civil = (SELECT id FROM categories WHERE name = 'Civil Services');
SET @cat_teaching = (SELECT id FROM categories WHERE name = 'Education & Teaching');
SET @cat_psu = (SELECT id FROM categories WHERE name = 'Engineering & PSUs');

INSERT INTO exams (title, short_description, full_description, organizing_body, post_name, total_vacancies,
                   education_qualification, min_age, max_age, salary_range, official_website,
                   notification_date, application_start_date, application_end_date, exam_date,
                   application_fee, exam_mode, status, category_id, created_by, is_featured, is_active) VALUES

-- OPEN EXAMS
('IBPS PO 2024 — Probationary Officer Recruitment',
 'IBPS invites online applications for Probationary Officer (PO) posts in 11 participating public sector banks across India.',
 'The Institute of Banking Personnel Selection (IBPS) has released the CRP PO/MT-XIV notification for recruitment of Probationary Officers in participating banks.\n\nEligibility: Graduate in any discipline from a recognised University.\n\nSelection: Preliminary Exam → Main Exam → Interview.\n\nPosting: All India',
 'Institute of Banking Personnel Selection (IBPS)',
 'Probationary Officer (PO)',
 4455, 'Graduation', 20, 30, '₹36,000–₹63,840/month',
 'https://www.ibps.in',
 '2024-08-01', '2024-08-01', '2024-08-21', '2024-10-19',
 '₹175 (General/OBC), ₹Nil (SC/ST/PwD)',
 'Online', 'OPEN', @cat_banking, @admin_id, 1, 1),

('RRB NTPC 2024 — Graduate Level Posts',
 'Railway Recruitment Boards invite applications for Non-Technical Popular Categories (NTPC) Graduate Level posts across all Indian Railways zones.',
 'RRB NTPC Graduate Level recruitment notification. Various posts including Junior Clerk cum Typist, Station Master, Goods Guard, Junior Account Assistant.\n\nVacancies are spread across all 21 Railway Recruitment Boards.\n\nSelection Process: CBT 1 → CBT 2 → Skill Test (as applicable) → Document Verification',
 'Railway Recruitment Boards (RRB)',
 'Multiple Posts (Station Master, Junior Clerk, etc.)',
 11558, 'Graduation', 18, 36, '₹19,900–₹35,400/month',
 'https://indianrailways.gov.in',
 '2024-09-01', '2024-09-14', '2024-10-13', '2024-12-01',
 '₹500 (General/OBC/EWS), ₹250 (SC/ST/Ex-SM/PwBD/Female)',
 'Online (CBT)', 'OPEN', @cat_railways, @admin_id, 1, 1),

('SSC CGL 2024 — Combined Graduate Level Examination',
 'Staff Selection Commission invites applications for various Group-B and Group-C posts in various Ministries, Departments, and Offices of Government of India.',
 'SSC CGL 2024 notification for posts like Assistant Section Officer, Inspector (IT), Sub-Inspector (CBI), Junior Statistical Officer etc.\n\nTier-I: Computer Based Examination (Objective)\nTier-II: Computer Based Examination (Objective)\n\nPosting: All India',
 'Staff Selection Commission (SSC)',
 'Multiple Group B & C Posts',
 17727, 'Graduation', 18, 32, '₹25,500–₹81,100/month',
 'https://ssc.nic.in',
 '2024-06-24', '2024-06-24', '2024-07-24', '2024-09-09',
 '₹100 (General/OBC/EWS), ₹Nil (SC/ST/PwD/Ex-SM/Female)',
 'Online (CBT)', 'OPEN', @cat_ssc, @admin_id, 1, 1),

-- UPCOMING EXAMS
('UPSC Civil Services Prelims 2025',
 'Union Public Service Commission invites applications for the Civil Services Examination 2025 (IAS, IPS, IFS and other Group A & B Central Services).',
 'UPSC CSE 2025 for recruitment to Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS) and other Central Services.\n\nPreliminary Examination followed by Main Examination and Personality Test (Interview).\n\nApproximate vacancies: 979',
 'Union Public Service Commission (UPSC)',
 'IAS / IPS / IFS and Allied Services',
 979, "Bachelor's Degree in any subject", 21, 32, '₹56,100–₹2,50,000/month',
 'https://upsc.gov.in',
 '2025-01-22', '2025-02-22', '2025-03-11', '2025-05-25',
 '₹100 (General/OBC/EWS), ₹Nil (SC/ST/PwD/Female)',
 'Offline (OMR)', 'UPCOMING', @cat_civil, @admin_id, 1, 1),

('CTET December 2024 — Central Teacher Eligibility Test',
 'CBSE conducts CTET for certification of teachers for Classes I-VIII in Central Government Schools including Kendriya Vidyalayas and Navodaya Vidyalayas.',
 'Central Teacher Eligibility Test (CTET) December 2024.\n\nPaper I: For Teachers of Classes I–V (Primary Stage)\nPaper II: For Teachers of Classes VI–VIII (Elementary Stage)\n\nCTET Certificate is now valid for lifetime.',
 'Central Board of Secondary Education (CBSE)',
 'Primary Teacher (Paper I) / Upper Primary Teacher (Paper II)',
 null, "D.El.Ed / B.Ed / B.El.Ed", 18, null, 'Based on Employing Organization',
 'https://ctet.nic.in',
 '2024-09-16', '2024-09-17', '2024-10-16', '2024-12-01',
 '₹1000 (Both Papers - General/OBC), ₹500 (SC/ST/PwD)',
 'Online (CBT)', 'UPCOMING', @cat_teaching, @admin_id, 0, 1),

('GATE 2025 — Graduate Aptitude Test in Engineering',
 'GATE 2025 is a national examination for admission to M.Tech/M.S. programs and PSU recruitment. Organized by IIT Roorkee.',
 'Graduate Aptitude Test in Engineering (GATE) 2025 organized by IIT Roorkee.\n\n30 test papers covering Engineering, Science and Humanities streams.\n\nGATE score used for: M.Tech/Ph.D admissions + PSU recruitment (BHEL, GAIL, HPCL, IOCL, NTPC, ONGC, PGCIL etc.)',
 'IIT Roorkee (on behalf of MHRD)',
 'Qualifying Exam for M.Tech/PSU Recruitment',
 null, "B.Tech/B.E/B.Sc (Research)/M.Sc", 18, null, 'PSU-specific (₹8–18 LPA)',
 'https://gate2025.iitr.ac.in',
 '2024-08-24', '2024-08-24', '2024-09-26', '2025-02-01',
 '₹1800 (General/OBC/EWS), ₹900 (SC/ST/PwD/Female)',
 'Online (CBT)', 'UPCOMING', @cat_psu, @admin_id, 0, 1),

-- CLOSED EXAM
('SBI Clerk 2024 — Junior Associates (Customer Support & Sales)',
 'State Bank of India invites applications for Junior Associates (Clerk) posts for Customer Support and Sales in SBI branches across India.',
 'SBI Clerk 2024 recruitment for 13,735 vacancies across all SBI Local Head Office circles.\n\nPreliminary Examination → Main Examination → Language Proficiency Test\n\nCandidates must know the official language of the state they apply to.',
 'State Bank of India (SBI)',
 'Junior Associate (Customer Support & Sales)',
 13735, 'Graduation', 20, 28, '₹17,900–₹47,920/month',
 'https://sbi.co.in',
 '2024-01-17', '2024-01-17', '2024-02-07', '2024-03-05',
 '₹750 (General/OBC/EWS), ₹Nil (SC/ST/PwD/Ex-SM)',
 'Online (CBT)', 'CLOSED', @cat_banking, @admin_id, 0, 1),

-- RESULT DECLARED
('NDA I 2024 — National Defence Academy & Naval Academy Examination',
 'UPSC conducts NDA & NA (I) 2024 exam for admission to Army, Navy, and Air Force Wings of NDA and Indian Naval Academy Course (INAC).',
 'National Defence Academy (NDA) I 2024 for male and female candidates.\n\nExam Date: April 21, 2024\nResult Date: August 20, 2024\n\nSelected candidates undergo training at the National Defence Academy, Khadakwasla.',
 'Union Public Service Commission (UPSC)',
 'Army / Navy / Air Force Cadet',
 404, 'Class 12 / Intermediate', 16, 19, 'As per Defence Pay Matrix',
 'https://upsc.gov.in',
 '2023-12-20', '2023-12-20', '2024-01-09', '2024-04-21',
 '₹100 (General/OBC/EWS), ₹Nil (SC/ST/Female)',
 'Offline (OMR)', 'RESULT_DECLARED', @cat_defence, @admin_id, 0, 1);

-- ---- SAMPLE NOTIFICATION for the candidate user ----
SET @cand_id = (SELECT id FROM users WHERE email = 'candi@govexam.in');

INSERT INTO notifications (user_id, title, message, type, is_read) VALUES
(@cand_id, '🎉 Welcome to GovExam Platform!',
 'Your account has been created. Browse thousands of government exam notifications and apply online. Keep your profile updated for better tracking.',
 'SYSTEM', 0),
(@cand_id, '🔔 New Exam: IBPS PO 2024 is now OPEN',
 'IBPS PO 2024 applications are open! 4,455 vacancies for Probationary Officer posts across 11 public sector banks. Last date: 21 Aug 2024.',
 'EXAM_NOTIFICATION', 0),
(@cand_id, '⚠️ Reminder: SSC CGL 2024 deadline approaching',
 'Only 5 days left to apply for SSC CGL 2024. 17,727 vacancies across Group B & C posts. Apply before 24 July 2024.',
 'REMINDER', 0);

SELECT 'Seed data inserted successfully!' AS status;
SELECT 'Admin: admin@govexam.in / example@1234' AS credentials;
SELECT 'Candidate: candi@govexam.in / candi@1234' AS credentials;
