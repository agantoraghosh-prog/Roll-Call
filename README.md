# RollCall — Smart University Attendance Prototype



RollCall is a dark-themed, role-based university attendance management interface built for Class Representatives (CRs), Teachers, and Students. It streamlines roll calls, late attendance recovery, and real-time attendance tracking across 14 university departments.

> **Round 1 Compliance Notice:** This repository contains **only** the static frontend prototype and documentation. There is **no backend, database, or AI code** included. All interactions run client-side using pre-seeded mock data (10 students, 2 teachers, 3 courses) with `localStorage` persistence for demonstration purposes.

---

## Live Links & Mockups
- **Live Frontend Prototype:** `[https://roll-call-theta.vercel.app/]`

- **Pitch Deck:** `[https://docs.google.com/document/d/18keAStiGdPtPCEWPXqUVfIllYQ7vTRW5/edit?usp=sharing&ouid=114144584109465034080&rtpof=true&sd=true]`
- **Video Walkthrough (YouTube):** `[https://youtube.com/shorts/ssIICuPyqas?si=oR-PZK01k_AGVm0k]`

---

## Frontend Architecture & Component Diagram

```mermaid
flowchart TD
    Landing["Landing Page<br/>(Role & Department Selector)"] --> Auth{"Role-Based Auth Guard<br/>(SessionStorage)"}

    Auth -->|CR Role| CR["CR Portal<br/>(/cr/dashboard)"]
    Auth -->|Teacher Role| Teacher["Teacher Portal<br/>(/teacher/dashboard)"]
    Auth -->|Student Role| Student["Student Portal<br/>(/student/dashboard)"]

    subgraph StateLayer ["Client-Side State & Persistence (React Context + localStorage)"]
        Store[("Mock Academic Store<br/>14 Depts | 10 Students | 2 Teachers | 3 Courses")]
    end

    CR <-->|Manage Context, Courses & Rosters| Store
    Teacher <-->|Record Roll Call, Late Recovery & Remarks| Store
    Student <-->|Read Attendance %, Alerts & Remarks| Store
```

### UI Screen Mockup Previews
*(Replace the placeholder image paths below with actual screenshots inside a `/docs/mockups/` folder in your repository)*

| Portal View | Preview | Key UI Components |
| :--- | :--- | :--- |
| **Landing & Role Selection** | `![Landing Mockup](./docs/mockups/landing.png)` | Department picker (14 depts), role switcher tabs, quick demo login |
| **CR Academic Setup** | `![CR Portal Mockup](./docs/mockups/cr-portal.png)` | Session/Term/Section configurator, roster table, course assignment |
| **Teacher Live Roll Call** | `![Teacher Roll Call Mockup](./docs/mockups/teacher-rollcall.png)` | Sequential student cards, Present/Absent toggles, Late Recovery pills |
| **Student Analytics View** | `![Student Dashboard Mockup](./docs/mockups/student-dashboard.png)` | Course progress rings, 75% shortage warning badges, instructor remarks |

---

## End-to-End User Workflow

```mermaid
sequenceDiagram
    actor CR as Class Representative
    actor Teacher as Course Instructor
    actor Student as Student
    participant App as RollCall Frontend (localStorage)

    Note over CR,App: Step 1 — Academic Context & Roster Setup
    CR->>App: Log in with Dept Code (e.g., cse123)
    CR->>App: Configure Session, Term, Section & Enroll Students
    App-->>CR: Persist updated roster to localStorage

    Note over Teacher,App: Step 2 — Classroom Roll Call & Late Recovery
    Teacher->>App: Log in (e.g., T-101) & select assigned course
    Teacher->>App: Run step-by-step Present/Absent roll call
    Teacher->>App: Trigger Late/Missed Recovery prompt (quick-pill select)
    Teacher->>App: Add optional remark & submit session
    App-->>Teacher: Update class attendance summary

    Note over Student,App: Step 3 — Real-Time Standing & Alerts
    Student->>App: Log in with Roll Number (e.g., 2507003)
    App-->>Student: Render live attendance %, status badge & teacher remarks
```

---

## Key Features

### 1. Class Representative (CR) Portal
- **Department-Specific Authentication:** Supports 14 university departments (`CSE`, `EEE`, `ME`, `CE`, `IPE`, `ECE`, `BME`, `MSE`, `ARCH`, `URP`, `BECM`, `LE`, `TE`, `ChE`).
- **Academic Context Configuration:** Set active Session, Term, and Section metadata.
- **Roster & Course Management:** Create courses, assign instructors, and manage student enrollment lists dynamically.

### 2. Teacher Portal
- **Course Overview:** View assigned courses and real-time enrolled student rosters.
- **Interactive Present Call:** Distraction-free, step-by-step roll call interface designed for rapid classroom execution.
- **Late / Missed Roll Call Recovery:** Instant post-roll-call prompt allowing teachers to mark late arrivals Present by roll number search or one-click student pills.
- **Reports & Remarks:** Generate class attendance summaries and attach course-specific feedback notes visible to students.

### 3. Student Portal
- **Course-Wise Attendance Dashboard:** Personal breakdown of total classes held, attended, and live percentage per course.
- **Threshold Status Badges:** Color-coded visual indicators for **Healthy Standing** ($\ge 80\%$), **Near-75% Warning** ($75\%–79\%$), and **Shortage Alert** ($< 75\%$).
- **Instructor Feedback Feed:** View remarks/comments posted by course instructors.

---

## Project Documentation

### Folder Structure
```text
RollCall/
├── public/                 # Static assets & favicon
├── docs/
│   └── mockups/            # UI screenshots for README documentation
├── src/
│   ├── components/         # Reusable UI cards, badges, modals, and roll-call pills
│   ├── context/            # React Context providers & localStorage sync logic
│   ├── data/               # Pre-seeded mock datasets (14 depts, students, teachers, courses)
│   ├── pages/              # Landing, CRPortal, TeacherPortal, StudentPortal views
│   ├── styles/             # Dark Emerald & Pine Slate CSS theme variables & layouts
│   ├── App.jsx             # Route definitions & role-based navigation guards
│   └── main.jsx            # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

### State & Persistence Schema (`localStorage`)
All prototype mutations persist locally in the browser so judges can test cross-role workflows (e.g., marking attendance as a Teacher and immediately verifying the updated percentage as a Student):
- `rollcall_academic_context` — Active department, session, term, and section settings.
- `rollcall_courses` — Course catalog, assigned teacher IDs, and enrolled student roll arrays.
- `rollcall_attendance_records` — Session-by-session attendance logs (`Present`, `Absent`, `Late Recovered`) and instructor remarks.
- *(Tip: Clear browser `localStorage` or click **Reset Demo Data** in the navbar to restore initial mock states.)*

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
- *Tip:* Log in as `2507004` (100% standing), `2507003` (near 75% warning), or `2507005` (shortage alert) to preview all UI badge states.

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
git clone [https://github.com/agantoraghosh-prog/Roll-Call](https://github.com/agantoraghosh-prog/Roll-Call)
cd RollCall

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```