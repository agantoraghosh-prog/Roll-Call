import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import RollCallLogo from "../components/RollCallLogo";
import { DEPARTMENTS, useApp } from "../context/appContextData";

const DEPT_ICONS = {
  CSE: "fa-laptop-code",
  EEE: "fa-bolt",
  ME: "fa-gears",
  CE: "fa-bridge",
  ECE: "fa-tower-broadcast",
  BME: "fa-heart-pulse",
  MSE: "fa-atom",
  IEM: "fa-industry",
  LE: "fa-shoe-prints",
  TE: "fa-shirt",
  ChE: "fa-flask",
  BECM: "fa-helmet-safety",
  URP: "fa-city",
  Arch: "fa-compass-drafting",
};

const ROLES = [
  {
    id: "Student",
    title: "Student Login",
    text: "Check course-wise attendance, alerts, and session history.",
    icon: "fa-user-graduate",
    to: "/student/login",
  },
  {
    id: "Teacher",
    title: "Teacher Login",
    text: "Take live roll call and view ranked course attendance reports.",
    icon: "fa-chalkboard-user",
    to: "/teacher/login",
  },
  {
    id: "Admin",
    title: "CR / Admin Login",
    text: "Manage courses, assign teachers, and enroll section students.",
    icon: "fa-user-shield",
    to: "/cr/login",
  },
];

function parseDept(dept) {
  const match = dept.match(/^(.*)\s+\(([^)]+)\)$/);
  if (!match) return { name: dept, code: dept };
  return { name: match[1], code: match[2] };
}

export default function Landing() {
  const { state, setState } = useApp();
  const [selectedDept, setSelectedDept] = useState(state.selectedDept || DEPARTMENTS[0]);
  const [step, setStep] = useState("department");
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = DEPARTMENTS.filter((d) =>
    d.toLowerCase().includes(query.trim().toLowerCase())
  );

  const selectedInfo = parseDept(selectedDept);

  const handleContinue = () => {
    if (!selectedDept) return;
    setState((prev) => ({ ...prev, selectedDept }));
    setStep("role");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="rc-portal">
      <header className="rc-portal-nav">
        <Link to="/" aria-label="RollCall Home">
          <RollCallLogo subtitle="KUET Portal" />
        </Link>
        <Link to="/" className="rc-btn-ghost rc-btn-sm">
          <i className="fa-solid fa-house" />
          <span>Home</span>
        </Link>
      </header>

      <main className="rc-portal-main">
        <div className="rc-stepper" aria-label="Portal steps">
          <div className={`rc-step ${step === "department" ? "active" : "done"}`}>
            <span>{step === "role" ? <i className="fa-solid fa-check" /> : "1"}</span>
            <span>Department</span>
          </div>
          <div className="rc-step-line" />
          <div className={`rc-step ${step === "role" ? "active" : ""}`}>
            <span>2</span>
            <span>Portal</span>
          </div>
        </div>

        {step === "department" ? (
          <section className="rc-portal-section" key="dept">
            <h1 className="rc-portal-title">
              Pick your <span className="rc-grad">department</span>
            </h1>
            <p className="rc-portal-lead">
              Choose your KUET academic department to enter the right workspace.
            </p>

            <div className="rc-search">
              <i className="fa-solid fa-magnifying-glass" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search department (e.g., CSE, EEE, Architecture)..."
                aria-label="Search department"
              />
            </div>

            <div className="rc-dept-grid">
              {filtered.length === 0 ? (
                <div className="rc-empty">No departments match "{query}".</div>
              ) : (
                filtered.map((dept) => {
                  const { name, code } = parseDept(dept);
                  const active = selectedDept === dept;
                  const icon = DEPT_ICONS[code] || "fa-building-columns";
                  return (
                    <button
                      key={dept}
                      type="button"
                      className={`rc-dept ${active ? "active" : ""}`}
                      onClick={() => setSelectedDept(dept)}
                    >
                      <span className="rc-dept-icon">
                        <i className={`fa-solid ${icon}`} />
                      </span>
                      <span className="rc-dept-text">
                        <span className="rc-dept-code">{code}</span>
                        <span className="rc-dept-name">{name}</span>
                      </span>
                      <span className="rc-dept-check" aria-hidden="true">
                        <i className="fa-solid fa-check" />
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </section>
        ) : (
          <section className="rc-portal-section" key="role">
            <button
              type="button"
              className="rc-chip-btn"
              onClick={() => setStep("department")}
            >
              <i className="fa-solid fa-building-columns" />
              <span>{selectedDept}</span>
              <span className="rc-chip-change">Change</span>
            </button>

            <h1 className="rc-portal-title">
              Choose your <span className="rc-grad">portal</span>
            </h1>
            <p className="rc-portal-lead">
              Sign in as a student, teacher, or class representative.
            </p>

            <div className="rc-role-grid">
              {ROLES.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  className="rc-role"
                  style={{ animationDelay: `${i * 70}ms` }}
                  onClick={() => navigate(r.to)}
                >
                  <span className="rc-role-icon">
                    <i className={`fa-solid ${r.icon}`} />
                  </span>
                  <span className="rc-role-body">
                    <span className="rc-role-title">{r.title}</span>
                    <span className="rc-role-text">{r.text}</span>
                  </span>
                  <span className="rc-role-arrow" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === "department" && (
          <div className="rc-portal-actions">
            <button
              type="button"
              className="rc-btn"
              disabled={!selectedDept}
              onClick={handleContinue}
            >
              Continue with {selectedInfo.code} <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
