# PlacePro – College Placement Management System

**PlacePro** is a modern, responsive, SaaS-grade **College Placement Management System** designed for university training & placement cells, corporate recruiters, and graduating students.

---

## 🌟 Key Modules & Capabilities

### 1. Student Registration & Profile Management
- Comprehensive multi-step registration (Personal details, USN, Contact, Academics, CGPA, 10th %, 12th %, Backlogs, Skills, Projects, Certifications, Resume).
- Dynamic **Profile Completion & Placement Readiness Calculator** with animated circular progress indicator.
- Student Dashboard featuring personalized greetings, readiness meter, eligible job recommendations, active application tracker timeline, and upcoming interview countdowns.
- Profile Editor with tabbed sections (Personal, Academics, Skills & Badges, Projects, Verified Certifications, Resume uploader with PDF preview).

### 2. Job & Placement Management
- **Admin / TPO Command Center**:
  - Add & manage corporate hiring partners (Tier badges: *Super Dream*, *Dream*, *Core*, *Mass*).
  - Post campus recruitment drives with salary breakdown (LPA / Stipend), location, vacancies, deadlines, and strict eligibility rules.
  - Applicant management pipeline: view all applicants by drive, filter by CGPA, branch, or stage, view full student dossier, and transition stages (`Applied → Under Review → Shortlisted → Interview Scheduled → Selected → Placed`).
- **Student Job Portal**:
  - Filter by branch, salary range, role type (FTE / Internship), and "Eligible Only" toggle.
  - Job cards with tier badges, salary, vacancies, skills tags, deadline countdowns, and eligibility match pills.
  - Deep Job Details modal with role description, hiring process rounds, and 1-click apply action.

### 3. Intelligent Eligibility Checker
- Automated real-time criteria evaluator comparing candidate profiles with company requirements:
  - CGPA requirement (`CGPA >= Min CGPA`)
  - 10th standard percentage (`10th % >= Min 10th %`)
  - 12th standard / Diploma percentage (`12th % >= Min 12th %`)
  - Backlogs limit (`Backlogs <= Max allowed`)
  - Eligible branch list (`CSE, ISE, AI&DS, ECE, MECH, CIVIL`)
  - Required skills match percentage
- **Eligibility Output**:
  - Itemized pass (`✓`) and fail (`✕`) breakdown with descriptive diagnostic feedback.
  - Overall **Eligibility Match Score (0–100%)**.
  - Strict application locking: Ineligible students cannot submit applications for drives where they don't meet mandatory criteria.
- **Dedicated Eligibility Checker & What-If Simulator**:
  - Allows students to simulate changes in CGPA and backlogs to see which dream companies they can unlock.

### 4. Campus Interview Hub & Calendar
- Placement officers can schedule interview rounds (`Aptitude Test`, `Technical Interview`, `HR Interview`, `Group Discussion`, `Final Interview`) with Google Meet / venue links, interviewers, and candidate instructions.
- Student Interview Hub with live countdown timers (`"Interview in 01d 14h 22m 10s"`), Google Meet launch buttons, and calendar schedule.
- Status management: `Scheduled`, `Completed`, `Rescheduled`, `Selected`, `Rejected`.

### 5. Interactive Placement Analytics & Reporting
- Real-time KPIs: Total Students Registered, Total Placed, Placement Rate (%), Highest Package (LPA), Average Package (LPA), Active Companies, Active Drives.
- Dynamic Chart.js visualizations:
  1. Department-wise Placed Students (Donut Chart)
  2. Salary Bracket Distribution (Super Dream, Dream, High Core, Standard)
  3. Recruitment Pipeline Funnel
  4. Confirmed Offers by Hiring Partner
- **Official Placement Dossier Export**:
  - Download full student placement report in CSV format.
  - Print-ready university placement summary view (`window.print()`).

---

## 👥 Demo Personas & Quick Switcher

Use the top **Quick Demo Persona Bar** to instantly switch between accounts without logging in:

| Persona | Role | Department / Stats | Status / Highlights |
|---|---|---|---|
| **Dr. K. S. Venkatesh** | TPO Head (Admin) | Central Placement Cell | Full administrative command center |
| **Priya Patel** | Student (`1RV21IS018`) | ISE • 9.32 CGPA • 0 Backlogs | In Process (Google & AWS drives) |
| **Rahul Sharma** | Student (`1RV21CS042`) | CSE • 8.95 CGPA • 0 Backlogs | Placed at Microsoft (28.5 LPA) |
| **Karthik Gowda** | Student (`1RV21ME062`) | MECH • 7.20 CGPA • 1 Backlog | Looking (Tests backlog eligibility rules) |

---

## 🗄️ Relational Database Schema (12 Entities)

1. `students` — USN, name, contact, academics, CGPA, backlogs, placement status, placed company, CTC.
2. `admins` — Placement officers and TPO coordinators.
3. `companies` — Visiting recruitment firms, logos, tiers, ratings, locations.
4. `jobs` — Campus drives, designations, CTC, vacancies, deadlines, descriptions.
5. `job_eligibility` — Mandatory CGPA, 10th %, 12th %, max backlogs, eligible branches, skills.
6. `applications` — Student job submissions, status logs, audit timestamps.
7. `interviews` — Round types, dates, times, Google Meet URLs, interviewer notes.
8. `notifications` — Real-time alerts for jobs, shortlisting, interviews, and offers.
9. `skills` — Master repository of tech & soft skills.
10. `student_skills` — Student skill proficiencies.
11. `certifications` — AWS, Azure, HackerRank, Coursera credentials.
12. `projects` — Portfolio showcases with live URLs and GitHub repositories.

---

## 🚀 How to Run

### Option 1: Direct File Launch
Simply double click `index.html` to open PlacePro in any modern web browser (Google Chrome, Microsoft Edge, Firefox, Safari).

### Option 2: Local Web Server (PowerShell)
Right-click `start-server.ps1` and select **Run with PowerShell**, or run in PowerShell:
```powershell
powershell -ExecutionPolicy Bypass -File .\start-server.ps1
```
This starts a lightweight HTTP server on `http://localhost:5500` and automatically opens your browser.
