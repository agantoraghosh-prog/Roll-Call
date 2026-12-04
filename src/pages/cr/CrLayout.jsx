import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/appContextData";
import "../../styles/cr.css";

export default function CrLayout() {
  const { state, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/cr/login");
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <i className="fa-solid fa-fingerprint"></i>
          <span>RollCall CR</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/cr/courses" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <i className="fa-solid fa-book-open"></i> 1. Course Management
          </NavLink>
          <NavLink to="/cr/teachers" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <i className="fa-solid fa-chalkboard-user"></i> 2. Teacher Management
          </NavLink>
          <NavLink to="/cr/students" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <i className="fa-solid fa-user-graduate"></i> 3. Student Management
          </NavLink>
          <NavLink to="/cr/profile" className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}>
            <i className="fa-solid fa-id-card"></i> 4. CR Profile
          </NavLink>
        </nav>

        <div className="sidebar-footer" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Link to="/cr/setup" className="btn-outline full-width" style={{ display: "block", textAlign: "center" }}>
            <i className="fa-solid fa-sliders"></i> Change Session/Term
          </Link>
          <Link to="/" className="btn-outline full-width" style={{ display: "block", textAlign: "center" }}>
            <i className="fa-solid fa-arrow-left"></i> Main Portal
          </Link>
          <button type="button" onClick={handleLogout} className="btn-outline full-width" style={{ textAlign: "center" }}>
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="active-context-badges">
            <span className="badge"><i className="fa-regular fa-calendar"></i> Session: <strong>{state.context.session}</strong></span>
            <span className="badge"><i className="fa-solid fa-layer-group"></i> Term: <strong>{state.context.term}</strong></span>
            <span className="badge"><i className="fa-solid fa-users-rectangle"></i> Section: <strong>{state.context.section}</strong></span>
          </div>
          <div className="admin-greeting">
            <span>Logged in as <strong>{state.crProfile?.name || "Class Representative"}</strong></span>
          </div>
        </header>

        <section className="content-section">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
