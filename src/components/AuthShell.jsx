import { useState } from "react";
import { Link } from "react-router-dom";
import RollCallLogo from "./RollCallLogo";

export default function AuthShell({
  portal,
  icon,
  headline,
  blurb,
  points = [],
  dept,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="rc-auth">
      <aside className="rc-auth-aside">
        <Link to="/" className="rc-auth-logo" aria-label="RollCall home">
          <RollCallLogo subtitle="KUET Attendance" />
        </Link>

        <div className="rc-auth-aside-body">
          <span className="rc-auth-portal">
            <i className={`fa-solid ${icon}`} /> {portal} Portal
          </span>
          <h1>{headline}</h1>
          {blurb && <p>{blurb}</p>}
          {points.length > 0 && (
            <ul className="rc-auth-points">
              {points.map((p) => (
                <li key={p}>
                  <i className="fa-solid fa-circle-check" /> {p}
                </li>
              ))}
            </ul>
          )}
        </div>

        {dept && (
          <div className="rc-auth-aside-foot">
            <i className="fa-solid fa-building-columns" /> {dept}
          </div>
        )}
      </aside>

      <main className="rc-auth-main">
        <Link to="/" className="rc-auth-mobile-logo" aria-label="RollCall home">
          <RollCallLogo size="sm" />
        </Link>

        <div className="rc-auth-card">
          <div className="rc-auth-icon">
            <i className={`fa-solid ${icon}`} />
          </div>
          <h2>{title}</h2>
          {subtitle && <p className="rc-auth-sub">{subtitle}</p>}
          {dept && (
            <div className="rc-auth-dept">
              <i className="fa-solid fa-building-columns" />
              <span>{dept}</span>
            </div>
          )}
          {children}
        </div>

        {footer && <div className="rc-auth-footer">{footer}</div>}
      </main>
    </div>
  );
}

export function Field({ id, label, icon, type = "text", value, onChange, ...rest }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="rc-field">
      <label htmlFor={id}>{label}</label>
      <div className={`rc-input ${icon ? "has-icon" : ""} ${isPassword ? "has-toggle" : ""}`}>
        {icon && <i className={`fa-solid ${icon} rc-input-icon`} />}
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            className="rc-input-toggle"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
          >
            <i className={`fa-solid ${show ? "fa-eye-slash" : "fa-eye"}`} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Alert({ kind = "error", children }) {
  return (
    <div className={`rc-alert ${kind}`} role="alert">
      <i className={`fa-solid ${kind === "success" ? "fa-circle-check" : "fa-circle-exclamation"}`} />
      <span>{children}</span>
    </div>
  );
}

export function Segmented({ options, value, onChange }) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div className="rc-seg" style={{ "--seg-count": options.length, "--seg-index": index }}>
      <span className="rc-seg-thumb" aria-hidden="true" />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className={o.value === value ? "active" : ""}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
