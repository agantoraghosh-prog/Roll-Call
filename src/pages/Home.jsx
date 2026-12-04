import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import RollCallLogo from "../components/RollCallLogo";
import { useApp } from "../context/appContextData";
import "../styles/home.css";

const FEATURES = [
  {
    icon: "fa-user-graduate",
    role: "Students",
    title: "Know where you stand",
    text: "Live course-wise percentages, shortage alerts before it's too late, and teacher comments in one place.",
    points: ["Course-wise attendance", "75% shortage alerts", "Date-wise history"],
  },
  {
    icon: "fa-chalkboard-user",
    role: "Teachers",
    title: "Roll call in seconds",
    text: "One student at a time, one tap each. Pause mid-class and resume later. Nothing gets lost.",
    points: ["One-tap Present / Absent", "Resumable sessions", "Ranked course reports"],
  },
  {
    icon: "fa-user-shield",
    role: "Class Reps",
    title: "Run the whole section",
    text: "Set up courses, assign teachers, enroll students, and look up any record from a single dashboard.",
    points: ["Course & teacher setup", "Bulk enrollment", "Instant record lookup"],
  },
];

const STEPS = [
  { icon: "fa-building-columns", title: "Pick your department", text: "All 14 KUET departments, each with its own space." },
  { icon: "fa-door-open", title: "Choose your portal", text: "Student, Teacher or CR. Each gets a view built for its role." },
  { icon: "fa-chart-line", title: "Track everything", text: "Attendance updates the moment a session is finished." },
];

const isAbsent = (i) => i % 4 === 2;
const YEAR = new Date().getFullYear();

function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

function Stat({ value, suffix = "", label }) {
  const n = useCountUp(value);
  return (
    <div className="home-stat">
      <div className="home-stat-value">
        {n}
        {suffix}
      </div>
      <div className="home-stat-label">{label}</div>
    </div>
  );
}

export default function Home() {
  const { state } = useApp();
  const navigate = useNavigate();
  const rootRef = useRef(null);

  const demoStudents = state.students.slice(0, 6);
  const [tick, setTick] = useState(0);

  // Mock live roll call animation
  useEffect(() => {
    if (demoStudents.length === 0) return;
    const id = setInterval(() => setTick((t) => t + 1), 1300);
    return () => clearInterval(id);
  }, [demoStudents.length]);

  // Scroll reveal
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll(".reveal") || [];
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const cycle = demoStudents.length + 3;
  const marked = demoStudents.length ? Math.min(tick % cycle, demoStudents.length) : 0;
  const presentCount = demoStudents.slice(0, marked).filter((_, i) => !isAbsent(i)).length;
  const progress = demoStudents.length ? Math.round((marked / demoStudents.length) * 100) : 0;
  const done = marked === demoStudents.length && demoStudents.length > 0;

  // Real numbers from app data
  let attended = 0;
  let held = 0;
  state.students.forEach((s) => {
    s.enrolledCourses.forEach((code) => {
      const course = state.courses.find((c) => c.code === code);
      if (!course) return;
      attended += s.attendance?.[code] || 0;
      held += course.totalClasses || 0;
    });
  });
  const avgPct = held > 0 ? Math.round((attended / held) * 100) : 0;

  const go = () => navigate("/portal");
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="home" ref={rootRef}>
      <div className="home-bg" aria-hidden="true">
        <div className="home-blob b1" />
        <div className="home-blob b2" />
        <div className="home-blob b3" />
        <div className="home-grid" />
      </div>

      {/* NAV */}
      <header className="home-nav">
        <RollCallLogo subtitle="KUET Attendance" />
        <nav className="home-nav-links">
          <button type="button" onClick={() => scrollTo("features")}>Features</button>
          <button type="button" onClick={() => scrollTo("how")}>How it works</button>
          <button type="button" className="home-nav-cta" onClick={go}>
            Get Started <i className="fa-solid fa-arrow-right" />
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="home-eyebrow">
            <span className="home-pulse" /> Live for KUET · Session {state.context.session}
          </span>
          <h1 className="home-title">
            Roll call,
            <br />
            <span className="home-grad">reimagined.</span>
          </h1>
          <p className="home-lead">
            RollCall replaces paper sheets with a fast attendance workflow for students,
            teachers and class representatives. Mark a class in seconds and see every
            percentage update straight away.
          </p>
          <div className="home-cta-row">
            <button type="button" className="home-btn-primary" onClick={go}>
              Get Started <i className="fa-solid fa-arrow-right" />
            </button>
            <button type="button" className="home-btn-ghost" onClick={() => scrollTo("how")}>
              <i className="fa-regular fa-circle-play" /> See how it works
            </button>
          </div>
          <div className="home-trust">
            <span><i className="fa-solid fa-check" /> No paper sheets</span>
            <span><i className="fa-solid fa-check" /> No proxy guesswork</span>
            <span><i className="fa-solid fa-check" /> Instant reports</span>
          </div>
        </div>

        {/* Mock live session card */}
        <div className="home-hero-visual">
          <div className="home-float chip-a">
            <i className="fa-solid fa-bolt" /> +{presentCount} present
          </div>
          <div className="home-float chip-b">
            <i className="fa-solid fa-triangle-exclamation" /> 75% threshold watch
          </div>

          <div className="home-device">
            <div className="home-device-head">
              <div>
                <div className="home-device-kicker">LIVE SESSION</div>
                <div className="home-device-title">
                  {state.courses[0]?.code || "CSE-1102"} · {state.courses[0]?.title || "Programming Lab"}
                </div>
              </div>
              <span className={`home-live ${done ? "is-done" : ""}`}>
                {done ? "Synced" : "Recording"}
              </span>
            </div>

            <div className="home-progress">
              <div className="home-progress-bar" style={{ width: `${progress}%` }} />
            </div>
            <div className="home-progress-meta">
              <span>Marked {marked} / {demoStudents.length}</span>
              <span>{progress}%</span>
            </div>

            <ul className="home-roll">
              {demoStudents.map((s, i) => {
                const isMarked = i < marked;
                const isCurrent = i === marked;
                const absent = isAbsent(i);
                return (
                  <li
                    key={s.roll}
                    className={`home-roll-row ${isCurrent ? "is-current" : ""} ${isMarked ? "is-marked" : ""}`}
                  >
                    <span className="home-avatar">
                      {s.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    </span>
                    <span className="home-roll-name">
                      {s.name}
                      <small>{s.roll}</small>
                    </span>
                    {isMarked ? (
                      <span className={`home-tag ${absent ? "absent" : "present"}`}>
                        <i className={`fa-solid ${absent ? "fa-xmark" : "fa-check"}`} />
                        {absent ? "Absent" : "Present"}
                      </span>
                    ) : isCurrent ? (
                      <span className="home-tag waiting">
                        <span className="home-dots"><i /><i /><i /></span>
                      </span>
                    ) : (
                      <span className="home-tag idle">Pending</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="home-stats reveal">
        <Stat value={14} label="Departments" />
        <Stat value={state.courses.length} label="Active courses" />
        <Stat value={state.students.length} label="Students tracked" />
        <Stat value={avgPct} suffix="%" label="Average attendance" />
      </section>

      {/* FEATURES */}
      <section id="features" className="home-section">
        <div className="home-section-head reveal">
          <span className="home-kicker">Three portals, one system</span>
          <h2>Built for everyone in the classroom</h2>
        </div>
        <div className="home-features">
          {FEATURES.map((f, i) => (
            <article key={f.role} className="home-feature reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="home-feature-icon">
                <i className={`fa-solid ${f.icon}`} />
              </div>
              <span className="home-feature-role">{f.role}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <ul>
                {f.points.map((p) => (
                  <li key={p}><i className="fa-solid fa-circle-check" /> {p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="home-section">
        <div className="home-section-head reveal">
          <span className="home-kicker">How it works</span>
          <h2>From login to report in three steps</h2>
        </div>
        <div className="home-steps">
          {STEPS.map((s, i) => (
            <div key={s.title} className="home-step reveal" style={{ transitionDelay: `${i * 110}ms` }}>
              <div className="home-step-num">0{i + 1}</div>
              <div className="home-step-icon"><i className={`fa-solid ${s.icon}`} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-final reveal">
        <h2>Ready to take roll?</h2>
        <p>Pick your department and jump into your portal.</p>
        <button type="button" className="home-btn-primary big" onClick={go}>
          Enter RollCall <i className="fa-solid fa-arrow-right" />
        </button>
      </section>

      <footer className="home-footer">
        <RollCallLogo size="sm" />
        <span>© {YEAR} RollCall · Khulna University of Engineering &amp; Technology</span>
      </footer>
    </div>
  );
}
