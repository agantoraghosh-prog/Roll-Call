# RollCall — Smart University Attendance Prototype

**Round 1 Frontend Prototype for AETHERMIND (BRAC University Computer Club)**

RollCall is a dark-themed, role-based university attendance management interface built for Class Representatives (CRs), Teachers, and Students. It streamlines roll calls, late attendance recovery, and real-time attendance tracking across 14 university departments.

> **Round 1 Compliance Notice:** This repository contains **only** the static frontend prototype and documentation. There is **no backend, database, or AI code** included. All interactions run client-side using pre-seeded mock data (10 students, 2 teachers, 3 courses) with `localStorage` persistence for demonstration purposes.

---

## Live Links
- **Live Frontend Prototype:** `[Add your Vercel / Netlify link here]`
- **Pitch Deck / Lean Canvas:** `[Add your public Google Drive PDF link here]`
- **Video Pitch (YouTube):** `[Add your public/unlisted YouTube link here]`

---

## Key Features

### 1. Class Representative (CR) Portal
- Department-specific CR authentication across 14 departments.
- Configure academic context (Session, Term, Section).
- Manage courses, teachers, student rosters, and enrollments.

### 2. Teacher Portal
- View assigned courses and enrolled student lists.
- **Interactive Present Call:** Step-by-step roll call interface.
- **Late / Missed Roll Call:** Prompt after roll call to quickly mark missed students Present by roll number or one-click pill selection.
- Attendance reports and class summaries.

### 3. Student Portal
- Personal dashboard with course-wise attendance percentages.
- Visual status indicators for healthy standing, near-75% warnings, and shortage alerts.
- View instructor remarks/comments per course.

---

## Business Model (B2B SaaS for Higher Education)

RollCall operates on a **B2B Institutional SaaS + Freemium Campus Adoption** model tailored for universities, engineering colleges, and polytechnic institutes in Bangladesh.

### 1. Value Proposition
- **Eliminates Paper & Proxy Bottlenecks:** Replaces slow paper attendance sheets and manual Excel tabulation with a 60-second mobile/web workflow.
- **CR-Assisted Onboarding:** Empowers Class Representatives to manage batch/section rosters, cutting administrative setup overhead for faculty and IT offices.
- **Proactive Shortage Prevention:** Real-time 75% threshold alerts reduce exam-ineligibility disputes and manual term-end recalculations.

### 2. Customer Segments
- **Primary (Paying Customers):** Private universities, public university departments/institutes, and affiliated colleges across Bangladesh.
- **End Users (Champions):** Class Representatives (CRs), Course Instructors, Department Heads, and Undergraduate Students.

### 3. Revenue Streams (Tiered Annual Subscription)
| Plan Tier | Target Segment | Pricing Model (BDT) | Key Deliverables |
| :--- | :--- | :--- | :--- |
| **Campus Pilot (Free)** | Individual Sections / Student Batches | **৳0 / semester** (Up to 3 sections) | Core CR, Teacher & Student portals; CSV export; bottom-up campus adoption. |
| **Department Pro** | Single University Department (e.g., CSE, EEE) | **৳25,000 – ৳40,000 / year** | Unlimited courses & sections, automated 75% shortage reports, term-end PDF/Excel grade-sheet exports. |
| **University Enterprise** | Full University Campus (14+ Departments) | **৳1,50,000 – ৳3,00,000 / year** | Custom institutional domain, LMS/ERP API integration, role-based admin analytics, and dedicated SLA support. |

### 4. Go-To-Market (GTM) & Growth Strategy
- **Bottom-Up Wedge:** Offer free semester access directly to CRs and course teachers to demonstrate immediate time savings in large lecture halls.
- **Departmental Conversion:** Convert active batches into paid department-wide licenses before mid-term/final exam eligibility audits.
- **Add-On Monetization (Future Roadmap):** SMS/automated guardian notification packs for attendance shortages and AI-driven dropout risk analytics.

### 5. Key Cost Structure
- **Cloud & Database Hosting:** Lightweight serverless backend and relational database scaling per active semester.
- **Support & Onboarding:** Campus ambassador/CR training workshops and institutional ERP integration support.

---

## Demo Credentials (Mock Data)

### CR Login *(Select Department on Landing Page first)*
- **CSE:** `cse123`
- **EEE:** `eee123`
- **ME:** `me123`
- *(Pattern: `<dept_short>123` for all 14 departments)*

### Teacher Login
| Teacher ID | Name | Password |
| :--- | :--- | :--- |
| `T-101` | Dr. Mahmudul Hasan | `t101` |
| `T-102` | Prof. Farhana Yasmin | `t102` |

### Student Login
- **Roll Numbers:** `2507001` through `2507010`
- **Password (all students):** `1234`
- *Tip:* Log in as `2507004` (100% standing), `2507003` (near 75% warning), or `2507005` (shortage alert) to see different UI states.

---

## Tech Stack (Round 1 Frontend)
- **Framework:** React + Vite
- **Routing:** React Router DOM
- **State & Demo Persistence:** React Context API + `localStorage` / `sessionStorage`
- **Styling:** Custom CSS (Dark Emerald & Pine Slate high-contrast theme)

---

## Run Locally

```bash
# 1. Clone the repository
git clone [https://github.com/](https://github.com/)<your-username>/RollCall.git
cd RollCall

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev 