import { useState, useEffect } from "react";
import { AppContext, INITIAL_DATA } from "./appContextData";

function loadInitialState() {
  try {
    const saved = localStorage.getItem("rollCallDemoV1");
    if (!saved) return INITIAL_DATA;
    const parsed = JSON.parse(saved);
    return {
      ...INITIAL_DATA,
      ...parsed,
      context: { ...INITIAL_DATA.context, ...(parsed.context || {}) },
      crProfile: { ...INITIAL_DATA.crProfile, ...(parsed.crProfile || {}) },
      courses: Array.isArray(parsed.courses) ? parsed.courses : INITIAL_DATA.courses,
      teachers: Array.isArray(parsed.teachers) ? parsed.teachers : INITIAL_DATA.teachers,
      students: Array.isArray(parsed.students) ? parsed.students : INITIAL_DATA.students,
      sessions: parsed.sessions && typeof parsed.sessions === "object" ? parsed.sessions : {},
    };
  } catch {
    return INITIAL_DATA;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  const [auth, setAuth] = useState(() => {
    try {
      const savedAuth = sessionStorage.getItem("rollCallAuth");
      return savedAuth ? JSON.parse(savedAuth) : { role: null, user: null };
    } catch {
      return { role: null, user: null };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("rollCallDemoV1", JSON.stringify(state));
    } catch {}
  }, [state]);

  useEffect(() => {
    try {
      sessionStorage.setItem("rollCallAuth", JSON.stringify(auth));
    } catch {}
  }, [auth]);

  const logout = () => setAuth({ role: null, user: null });

  const resetDemoData = () => {
    localStorage.removeItem("rollCallDemoV1");
    setState(INITIAL_DATA);
  };

  return (
    <AppContext.Provider value={{ state, setState, auth, setAuth, logout, resetDemoData }}>
      {children}
    </AppContext.Provider>
  );
}
