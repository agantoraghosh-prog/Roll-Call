import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { useApp } from "./context/appContextData";
import AmbientBg from "./components/AmbientBg";
import TableLabeler from "./components/TableLabeler";

import Home from "./pages/Home";
import Landing from "./pages/Landing";

// CR Pages
import CrLogin from "./pages/cr/CrLogin";
import CrSetup from "./pages/cr/CrSetup";
import CrLayout from "./pages/cr/CrLayout";
import CrCourses from "./pages/cr/CrCourses";
import CrTeachers from "./pages/cr/CrTeachers";
import CrStudents from "./pages/cr/CrStudents";
import CrProfile from "./pages/cr/CrProfile";

// Teacher Pages
import TeacherLogin from "./pages/teacher/TeacherLogin";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherCourseDetails from "./pages/teacher/TeacherCourseDetails";
import TakeAttendance from "./pages/teacher/TakeAttendance";
import TeacherReports from "./pages/teacher/TeacherReports";

// Student Pages
import StudentLogin from "./pages/student/StudentLogin";
import StudentDashboard from "./pages/student/StudentDashboard";

function RequireCr({ children }) {
  const { auth } = useApp();
  if (auth?.role !== "cr") {
    return <Navigate to="/cr/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <AmbientBg />
      <TableLabeler />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portal" element={<Landing />} />

          {/* CR Routes */}
          <Route path="/cr/login" element={<CrLogin />} />
          <Route
            path="/cr/setup"
            element={
              <RequireCr>
                <CrSetup />
              </RequireCr>
            }
          />
          <Route
            path="/cr"
            element={
              <RequireCr>
                <CrLayout />
              </RequireCr>
            }
          >
            <Route index element={<Navigate to="courses" replace />} />
            <Route path="courses" element={<CrCourses />} />
            <Route path="teachers" element={<CrTeachers />} />
            <Route path="students" element={<CrStudents />} />
            <Route path="profile" element={<CrProfile />} />
          </Route>

          {/* Teacher Routes */}
          <Route path="/teacher/login" element={<TeacherLogin />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/course/:code" element={<TeacherCourseDetails />} />
          <Route path="/teacher/course/:code/attendance" element={<TakeAttendance />} />
          <Route path="/teacher/course/:code/reports" element={<TeacherReports />} />

          {/* Student Routes */}
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/dashboard" element={<StudentDashboard />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}