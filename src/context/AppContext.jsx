import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export const CR_PASSWORDS = {
  "Computer Science and Engineering (CSE)": "cse123",
  "Electrical and Electronic Engineering (EEE)": "eee123",
  "Mechanical Engineering (ME)": "me123",
  "Civil Engineering (CE)": "ce123",
  "Electronics and Communication Engineering (ECE)": "ece123",
  "Biomedical Engineering (BME)": "bme123",
  "Materials Science and Engineering (MSE)": "mse123",
  "Industrial Engineering and Management (IEM)": "iem123",
  "Leather Engineering (LE)": "le123",
  "Textile Engineering (TE)": "te123",
  "Chemical Engineering (ChE)": "che123",
  "Building Engineering and Construction Management (BECM)": "becm123",
  "Urban and Regional Planning (URP)": "urp123",
  Architecture: "arch123",
};

const INITIAL_DATA = {
  selectedDept: "Computer Science and Engineering (CSE)",
  context: { session: "24-25", term: "1.2", section: "A" },
  courses: [
    { code: "CSE-1102", title: "Structured Programming Lab", teacherId: "T-101", semester: "Level 1, Term 1", totalClasses: 20, password: "cse1102" },
    { code: "CSE-1201", title: "Object Oriented Programming", teacherId: "T-101", semester: "Level 1, Term 2", totalClasses: 18, password: "cse1201" },
    { code: "CSE-1203", title: "Discrete Mathematics", teacherId: "T-102", semester: "Level 1, Term 2", totalClasses: 16, password: "cse1203" },
  ],
  teachers: [
    { id: "T-101", name: "Dr. Mahmudul Hasan", email: "mahmud@kuet.ac.bd", password: "t101" },
    { id: "T-102", name: "Prof. Farhana Yasmin", email: "farhana@kuet.ac.bd", password: "t102" },
  ],
  students: [
    { roll: "2507001", name: "Nazmus Sadat", dept: "CSE", session: "24-25", email: "2507001@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 19, "CSE-1201": 17, "CSE-1203": 15 }, comments: { "CSE-1102": "Great consistency." } },
    { roll: "2507002", name: "Ayesha Siddiqua", dept: "CSE", session: "24-25", email: "2507002@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 18, "CSE-1201": 16, "CSE-1203": 14 }, comments: {} },
    { roll: "2507003", name: "Rafiqul Islam", dept: "CSE", session: "24-25", email: "2507003@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 14, "CSE-1201": 12, "CSE-1203": 11 }, comments: { "CSE-1201": "Attendance dropping near 75%." } },
    { roll: "2507004", name: "Tasnim Tabassum", dept: "CSE", session: "24-25", email: "2507004@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 20, "CSE-1201": 18, "CSE-1203": 16 }, comments: {} },
    { roll: "2507005", name: "Mehedi Hasan", dept: "CSE", session: "24-25", email: "2507005@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 11, "CSE-1201": 10, "CSE-1203": 9 }, comments: { "CSE-1102": "Shortage warning. Meet instructor." } },
    { roll: "2507006", name: "Nusrat Jahan", dept: "CSE", session: "24-25", email: "2507006@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 17, "CSE-1201": 15, "CSE-1203": 13 }, comments: {} },
    { roll: "2507007", name: "Tanvir Ahmed", dept: "CSE", session: "24-25", email: "2507007@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 16, "CSE-1201": 14, "CSE-1203": 12 }, comments: {} },
    { roll: "2507008", name: "Farzana Akter", dept: "CSE", session: "24-25", email: "2507008@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 19, "CSE-1201": 17, "CSE-1203": 15 }, comments: {} },
    { roll: "2507009", name: "Sajidul Haque", dept: "CSE", session: "24-25", email: "2507009@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 13, "CSE-1201": 13, "CSE-1203": 10 }, comments: {} },
    { roll: "2507010", name: "Maliha Rahman", dept: "CSE", session: "24-25", email: "2507010@stud.kuet.ac.bd", password: "1234", enrolledCourses: ["CSE-1102", "CSE-1201", "CSE-1203"], attendance: { "CSE-1102": 18, "CSE-1201": 16, "CSE-1203": 15 }, comments: {} },
  ],
  crProfile: {
    name: "Class Representative",
    roll: "2507001",
    email: "cr.cse@kuet.ac.bd",
    contact: "+880 1711-000000",
  },
  sessions: {},
};

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem("rollCallDemoV1");
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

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

export const useApp = () => useContext(AppContext);