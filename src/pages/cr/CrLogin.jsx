import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp, CR_PASSWORDS } from "../../context/appContextData";
import "../../styles/dark-theme.css";
import "../../styles/cr.css";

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
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#09120e",
        color: "#f3faf6",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          background: "#101e18",
          border: "1px solid #1e3a2f",
          borderRadius: "16px",
          padding: "32px",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(34, 197, 94, 0.14)",
            color: "#4ade80",
            border: "1px solid rgba(74, 222, 128, 0.3)",
            fontSize: "12px",
            fontWeight: 700,
            padding: "5px 14px",
            borderRadius: "999px",
            marginBottom: "14px",
          }}
        >
          CR Portal · {state.selectedDept}
        </div>

        <h1 style={{ fontSize: "24px", marginBottom: "8px", color: "#f3faf6" }}>CR Login</h1>
        <p style={{ color: "#c2d8ce", fontSize: "14px", marginBottom: "24px" }}>
          Enter the Class Representative password for <strong>{state.selectedDept}</strong>.
        </p>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "16px" }}>
            <label htmlFor="crPassword" style={{ display: "block", marginBottom: "6px", color: "#f3faf6" }}>
              CR Password
            </label>
            <input
              id="crPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="e.g., cse123"
              required
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: "10px",
                border: "1px solid #2d5948",
                background: "#0b1712",
                color: "#f3faf6",
                fontSize: "14px",
              }}
            />
          </div>

          {error && (
            <p
              style={{
                color: "#fca5a5",
                background: "rgba(239, 68, 68, 0.15)",
                border: "1px solid rgba(239, 68, 68, 0.4)",
                padding: "10px 12px",
                borderRadius: "8px",
                fontSize: "13px",
                marginBottom: "14px",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: "10px",
              border: "none",
              background: "#16a34a",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            Login as CR
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{
            marginTop: "18px",
            background: "none",
            border: "none",
            color: "#c2d8ce",
            fontSize: "13px",
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          ← Back to Main Portal
        </button>
      </div>
    </div>
  );
}