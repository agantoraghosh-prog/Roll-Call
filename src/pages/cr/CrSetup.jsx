import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthShell from "../../components/AuthShell";
import { useApp } from "../../context/appContextData";

export default function CrSetup() {
  const { state, setState } = useApp();
  const navigate = useNavigate();

  const defaultSessions = ["21-22", "22-23", "23-24", "24-25", "25-26"];
  const defaultTerms = ["1.1", "1.2", "2.1", "2.2", "3.1", "3.2", "4.1", "4.2"];
  const defaultSections = ["A", "B"];

  const [sessions, setSessions] = useState(() =>
    defaultSessions.includes(state.context.session)
      ? defaultSessions
      : [...defaultSessions, state.context.session]
  );
  const [terms, setTerms] = useState(() =>
    defaultTerms.includes(state.context.term)
      ? defaultTerms
      : [...defaultTerms, state.context.term]
  );
  const [sections, setSections] = useState(() =>
    defaultSections.includes(state.context.section)
      ? defaultSections
      : [...defaultSections, state.context.section]
  );

  const [session, setSession] = useState(state.context.session);
  const [term, setTerm] = useState(state.context.term);
  const [section, setSection] = useState(state.context.section);

  const handleAddCustom = (list, setList, setValue, label) => {
    const val = prompt(`Enter custom ${label}:`);
    if (!val || !val.trim()) return;
    const clean = val.trim();
    if (!list.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      setList([...list, clean]);
    }
    setValue(clean);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setState((prev) => ({
      ...prev,
      context: { session, term, section },
    }));
    navigate("/cr/courses");
  };

  return (
    <AuthShell
      portal="Class Rep"
      icon="fa-sliders"
      headline="Set the active session, term, and section."
      blurb="Your chosen academic context tags new courses and newly registered students across the CR console."
      points={[
        "Switch sessions or terms anytime",
        "Add custom sessions, terms, or sections",
      ]}
      dept={state.selectedDept}
      title="CR Control Setup"
      subtitle="Select the academic context for this workspace."
    >
      <form onSubmit={handleSubmit}>
        <div className="rc-field-row">
          <div className="rc-field">
            <label htmlFor="crSession">Academic Session</label>
            <div className="rc-input has-icon">
              <i className="fa-regular fa-calendar rc-input-icon" />
              <select id="crSession" value={session} onChange={(e) => setSession(e.target.value)} required>
                {sessions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            className="btn-icon"
            title="Add custom session"
            onClick={() => handleAddCustom(sessions, setSessions, setSession, "Session (e.g., 26-27)")}
          >
            <i className="fa-solid fa-plus" />
          </button>
        </div>

        <div className="rc-field-row">
          <div className="rc-field">
            <label htmlFor="crTerm">Academic Term / Semester</label>
            <div className="rc-input has-icon">
              <i className="fa-solid fa-layer-group rc-input-icon" />
              <select id="crTerm" value={term} onChange={(e) => setTerm(e.target.value)} required>
                {terms.map((t) => (
                  <option key={t} value={t}>Term {t}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            className="btn-icon"
            title="Add custom term"
            onClick={() => handleAddCustom(terms, setTerms, setTerm, "Term (e.g., 5.1)")}
          >
            <i className="fa-solid fa-plus" />
          </button>
        </div>

        <div className="rc-field-row">
          <div className="rc-field">
            <label htmlFor="crSection">Section</label>
            <div className="rc-input has-icon">
              <i className="fa-solid fa-users-rectangle rc-input-icon" />
              <select id="crSection" value={section} onChange={(e) => setSection(e.target.value)} required>
                {sections.map((sec) => (
                  <option key={sec} value={sec}>Section {sec}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            className="btn-icon"
            title="Add custom section"
            onClick={() => handleAddCustom(sections, setSections, setSection, "Section (e.g., C)")}
          >
            <i className="fa-solid fa-plus" />
          </button>
        </div>

        <div className="rc-setup-actions">
          <button type="submit" className="rc-btn full">
            Enter CR Menu <i className="fa-solid fa-arrow-right" />
          </button>
          <button
            type="button"
            className="rc-btn-ghost"
            onClick={() => navigate("/portal")}
          >
            <i className="fa-solid fa-arrow-left" /> Back to Main Portal
          </button>
        </div>
      </form>
    </AuthShell>
  );
}
