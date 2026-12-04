import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import RollCallLogo from "../../components/RollCallLogo";
import { useApp } from "../../context/appContextData";
import "../../styles/cr.css";

const NAV_ITEMS = [
  { to: "/cr/courses", icon: "fa-book-open", full: "Courses", short: "Courses" },
  { to: "/cr/teachers", icon: "fa-chalkboard-user", full: "Teachers", short: "Teachers" },
  { to: "/cr/students", icon: "fa-user-graduate", full: "Students", short: "Students" },
  { to: "/cr/profile", icon: "fa-id-card", full: "CR Profile", short: "Profile" },
];

export default function CrLayout() {
  const { state, logout } = useApp();
  const navigate = useNavigate();

  const crName = state.crProfile?.name || "Class Representative";
  const initials = crName
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/cr/login");
  };

  return (
    <div className="rc-shell">
      <aside className="rc-sidebar">
        <div className="rc-sidebar-brand">
          <Link to="/" aria-label="RollCall Home">
            <RollCallLogo subtitle="CR Console" size="sm" />
          </Link>
        </div>

        <div className="rc-sidebar-dept">
          <small>Department</small>
          {state.selectedDept}
        </div>

        <nav className="rc-nav" aria-label="CR navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `rc-nav-item ${isActive ? "active" : ""}`}
            >
              <i className={`fa-solid ${item.icon}`} />
              <span className="rc-nav-full">{item.full}</span>
              <span className="rc-nav-short">{item.short}</span>
            </NavLink>
          ))}
        </nav>

        <div className="rc-sidebar-foot">
          <Link to="/cr/setup" className="rc-side-btn">
            <i className="fa-solid fa-sliders" /> Change Session/Term
          </Link>
          <Link to="/portal" className="rc-side-btn">
            <i className="fa-solid fa-arrow-left" /> Main Portal
          </Link>
          <button type="button" onClick={handleLogout} className="rc-side-btn danger">
            <i className="fa-solid fa-right-from-bracket" /> Logout
          </button>
        </div>
      </aside>

      <main className="rc-main">
        <header className="rc-topbar">
          <div className="rc-topbar-brand">
            <Link to="/" aria-label="RollCall Home">
              <RollCallLogo size="sm" />
            </Link>
          </div>

          <div className="rc-context">
            <span className="rc-chip">
              <i className="fa-regular fa-calendar" /> Session: <b>{state.context.session}</b>
            </span>
            <span className="rc-chip">
              <i className="fa-solid fa-layer-group" /> Term: <b>{state.context.term}</b>
            </span>
            <span className="rc-chip">
              <i className="fa-solid fa-users-rectangle" /> Section: <b>{state.context.section}</b>
            </span>
          </div>

          <div className="rc-topbar-right">
            <div className="rc-user">
              <div className="rc-avatar">{initials || "CR"}</div>
              <div className="rc-user-name">
                <span>{crName}</span>
                <small>Class Representative</small>
              </div>
            </div>

            <Link to="/cr/setup" className="rc-icon-btn" title="Change Session/Term" aria-label="Change Session/Term">
              <i className="fa-solid fa-sliders" />
            </Link>
            <button type="button" onClick={handleLogout} className="rc-icon-btn danger" title="Logout" aria-label="Logout">
              <i className="fa-solid fa-right-from-bracket" />
            </button>
          </div>
        </header>

        <section className="rc-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
