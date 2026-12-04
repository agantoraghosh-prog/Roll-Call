import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell, { Alert, Field, Segmented } from "../../components/AuthShell";
import { useApp } from "../../context/appContextData";

export default function TeacherLogin() {
  const { state, setState, setAuth } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState("signin");
  const isSignUp = mode === "signup";

  const [teacherId, setTeacherId] = useState("");
  const [password, setPassword] = useState("");

  const [regId, setRegId] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    const cleanId = teacherId.trim().toLowerCase();
    const matched = state.teachers.find(
      (t) => t.id.toLowerCase() === cleanId && t.password === password
    );

    if (!matched) {
      setMessage("Invalid Teacher ID or password.");
      return;
    }

    setAuth({ role: "teacher", user: matched });
    navigate("/teacher/dashboard");
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    const cleanCode = regId.trim().toUpperCase();
    const cleanEmail = regEmail.trim().toLowerCase();

    const existing = state.teachers.find(
      (t) => t.id.toUpperCase() === cleanCode || t.email.toLowerCase() === cleanEmail
    );

    if (existing) {
      setMessage("A teacher account with this ID or email already exists.");
      return;
    }

    const created = {
      id: cleanCode,
      name: regName.trim(),
      email: cleanEmail,
      department: state.selectedDept,
      password: regPassword,
    };

    setState((prev) => ({
      ...prev,
      teachers: [...prev.teachers, created],
    }));

    setIsSuccess(true);
    setMessage("Account created! Signing you in...");
    setAuth({ role: "teacher", user: created });
    navigate("/teacher/dashboard");
  };

  return (
    <AuthShell
      portal="Teacher"
      icon="fa-chalkboard-user"
      headline="Mark roll call in seconds, resume anytime."
      blurb="Run live one-tap attendance sessions, pause mid-class without losing progress, and review ranked reports."
      points={[
        "One-tap Present / Absent cards",
        "Auto-saved unfinished sessions",
        "Instant course & student reports",
      ]}
      dept={state.selectedDept}
      title={isSignUp ? "Teacher Sign Up" : "Teacher Sign In"}
      subtitle={
        isSignUp
          ? "Create your teacher account to manage courses and attendance."
          : "Sign in with your Teacher ID and password."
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
          setMessage("");
          setIsSuccess(false);
        }}
        options={[
          { value: "signin", label: "Sign In" },
          { value: "signup", label: "Sign Up" },
        ]}
      />

      {!isSignUp ? (
        <form onSubmit={handleLogin}>
          <Field
            id="teacherId"
            label="Teacher ID"
            icon="fa-id-badge"
            value={teacherId}
            onChange={setTeacherId}
            placeholder="e.g., T-101"
            required
          />
          <Field
            id="teacherPassword"
            label="Password"
            icon="fa-lock"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter your password"
            required
          />

          {message && (
            <Alert kind={isSuccess ? "success" : "error"}>{message}</Alert>
          )}

          <button type="submit" className="rc-btn full">
            Sign In <i className="fa-solid fa-arrow-right" />
          </button>
        </form>
      ) : (
        <form onSubmit={handleSignUp}>
          <Field
            id="regId"
            label="Teacher ID"
            icon="fa-id-badge"
            value={regId}
            onChange={setRegId}
            placeholder="e.g., T-105"
            required
          />
          <Field
            id="regName"
            label="Full Name"
            icon="fa-user"
            value={regName}
            onChange={setRegName}
            placeholder="Enter full name"
            required
          />
          <Field
            id="regEmail"
            label="Email Address"
            icon="fa-envelope"
            type="email"
            value={regEmail}
            onChange={setRegEmail}
            placeholder="name@kuet.ac.bd"
            required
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

          {message && (
            <Alert kind={isSuccess ? "success" : "error"}>{message}</Alert>
          )}

          <button type="submit" className="rc-btn full">
            Create Teacher Account <i className="fa-solid fa-arrow-right" />
          </button>
        </form>
      )}
    </AuthShell>
  );
}
