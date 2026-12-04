import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell, { Alert, Field } from "../../components/AuthShell";
import { CR_PASSWORDS, useApp } from "../../context/appContextData";

export default function CrLogin() {
  const { state, setAuth } = useApp();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const expectedPassword = CR_PASSWORDS[state.selectedDept] || "cse123";
    if (password.trim() !== expectedPassword) {
      setError(`Invalid CR password for ${state.selectedDept}.`);
      return;
    }

    setAuth({
      role: "cr",
      user: {
        name: state.crProfile?.name || "Class Representative",
        department: state.selectedDept,
      },
    });
    navigate("/cr/setup");
  };

  return (
    <AuthShell
      portal="Class Rep"
      icon="fa-user-shield"
      headline="Manage courses, teachers, and your entire section."
      blurb="Configure academic sessions, assign instructors, enroll students in bulk, and inspect attendance records."
      points={[
        "Create courses with access passwords",
        "Assign & manage section teachers",
        "Instant student attendance lookup",
      ]}
      dept={state.selectedDept}
      title="CR Sign In"
      subtitle="Enter your department Class Representative password."
      footer={
        <Link to="/portal" className="rc-link">
          <i className="fa-solid fa-arrow-left" /> Back to Main Portal
        </Link>
      }
    >
      <form onSubmit={handleLogin}>
        <Field
          id="crPassword"
          label="CR Password"
          icon="fa-lock"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="e.g., cse123"
          required
        />

        {error && <Alert>{error}</Alert>}

        <button type="submit" className="rc-btn full">
          Login as CR <i className="fa-solid fa-arrow-right" />
        </button>
      </form>
    </AuthShell>
  );
}
