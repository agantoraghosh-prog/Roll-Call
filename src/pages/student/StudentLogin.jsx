import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell, { Alert, Field, Segmented } from "../../components/AuthShell";
import { useApp } from "../../context/appContextData";

export default function StudentLogin() {
  const { state, setState, setAuth } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");
  const isSignUp = mode === "signup";

  // Login state
  const [roll, setRoll] = useState("");
  const [password, setPassword] = useState("");

  // Sign-up state
  const [regRoll, setRegRoll] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regSession, setRegSession] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const cleanRoll = roll.trim();

    if (!/^[0-9]+$/.test(cleanRoll)) {
      setError("Roll number must contain numbers only.");
      return;
    }

    const matched = state.students.find(
      (s) => s.roll === cleanRoll && s.password === password
    );

    if (!matched) {
      setError("Invalid roll number or password.");
      return;
    }

    setAuth({ role: "student", user: matched });
    navigate("/student/dashboard");
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setError("");
    const cleanRoll = regRoll.trim();
    const cleanEmail = regEmail.trim().toLowerCase();

    if (!/^[0-9]+$/.test(cleanRoll)) {
      setError("Roll number must contain numbers only.");
      return;
    }

    const existing = state.students.find(
      (s) => s.roll === cleanRoll || s.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      setError("A student with this roll number or email already exists.");
      return;
    }

    const deptMatch = state.selectedDept?.match(/\(([^)]+)\)/);
    const deptShort = deptMatch ? deptMatch[1] : state.selectedDept || "CSE";

    const created = {
      roll: cleanRoll,
      name: regName.trim(),
      dept: deptShort,
      session: regSession.trim() || state.context.session,
      email: cleanEmail,
      password: regPassword,
      enrolledCourses: [],
      attendance: {},
      comments: {},
    };

    setState((prev) => ({
      ...prev,
      students: [...prev.students, created],
    }));

    setAuth({ role: "student", user: created });
    navigate("/student/dashboard");
  };

  return (
    <AuthShell
      portal="Student"
      icon="fa-user-graduate"
      headline="Check your attendance before the semester decides it for you."
      blurb="View live course-wise percentages, teacher comments, shortage alerts, and date-wise attendance history."
      points={[
        "Live course-wise percentages",
        "75% threshold shortage alerts",
        "Date-wise session history",
      ]}
      dept={state.selectedDept}
      title={isSignUp ? "Student Sign Up" : "Student Sign In"}
      subtitle={
        isSignUp
          ? "Register with your roll number and set a password."
          : "Use your registered roll number and password."
      }
      footer={
        <Link to="/portal" className="rc-link">
          <i className="fa-solid fa-arrow-left" /> Back to Main Portal
        </Link>
      }
    >
      <Segmented
        value={mode}
        onChange={(next) => {
          setMode(next);
          setError("");
        }}
        options={[
          { value: "signin", label: "Sign In" },
          { value: "signup", label: "Sign Up" },
        ]}
      />

      {!isSignUp ? (
        <form onSubmit={handleLogin}>
          <Field
            id="roll"
            label="Roll Number"
            icon="fa-id-card"
            inputMode="numeric"
            value={roll}
            onChange={setRoll}
            placeholder="e.g., 2507001"
            required
          />
          <Field
            id="pw"
            label="Password"
            icon="fa-lock"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter your password"
            required
          />

          {error && <Alert>{error}</Alert>}

          <button type="submit" className="rc-btn full">
            Sign In <i className="fa-solid fa-arrow-right" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleSignUp}>
          <Field
            id="regRoll"
            label="Roll Number"
            icon="fa-id-card"
            inputMode="numeric"
            value={regRoll}
            onChange={setRegRoll}
            placeholder="e.g., 2507001"
            required
          />
          <Field
            id="regName"
            label="Full Name"
            icon="fa-user"
            value={regName}
            onChange={setRegName}
            placeholder="Enter your full name"
            required
          />
          <Field
            id="regEmail"
            label="Email"
            icon="fa-envelope"
            type="email"
            value={regEmail}
            onChange={setRegEmail}
            placeholder="your.email@stud.kuet.ac.bd"
            required
          />
          <Field
            id="regSession"
            label="Session"
            icon="fa-regular fa-calendar"
            value={regSession}
            onChange={setRegSession}
            placeholder={`e.g., ${state.context.session}`}
          />
          <Field
            id="regPassword"
            label="Create Password"
            icon="fa-lock"
            type="password"
            value={regPassword}
            onChange={setRegPassword}
            placeholder="At least 6 characters"
            minLength={6}
            required
          />

          {error && <Alert>{error}</Alert>}

          <button type="submit" className="rc-btn full">
            Create Account <i className="fa-solid fa-arrow-right" />
          </button>
        </form>
      )}
    </AuthShell>
  );
}
