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
