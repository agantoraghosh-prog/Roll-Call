import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/appContextData";
import "../../styles/teacher.css";

export default function TeacherDashboard() {
  const { state, auth, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.role !== "teacher" || !auth.user) {
      navigate("/teacher/login");
    }
  }, [auth, navigate]);

  if (auth.role !== "teacher" || !auth.user) return null;

  const teacher = state.teachers.find((t) => t.id === auth.user.id) || auth.user;
  const displayCourses = state.courses.filter((c) => c.teacherId === teacher.id);

  const handleLogout = () => {
    logout();
    navigate("/teacher/login");
  };

  return (
    <div className="teacher-shell">
      <main className="dashboard-page">
        <header className="dashboard-header">
          <div>
            <span className="teacher-badge">KUET | {state.selectedDept}</span>
            <h1>Teacher Dashboard</h1>
            <p className="dashboard-subtitle">Smart Attendance Management System</p>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            <i className="fa-solid fa-right-from-bracket" /> Logout
          </button>
        </header>

        <section className="welcome-card">
          <div>
            <p className="welcome-small">Welcome back,</p>
            <h2>{teacher.name}</h2>
            <p>Teacher ID: {teacher.id} · {teacher.email}</p>
          </div>
          <div className="welcome-icon"><i className="fa-solid fa-chalkboard-user" /></div>
        </section>

        <section className="courses-section">
          <div className="section-heading">
            <div>
              <h2>My Assigned Courses</h2>
              <p>Select a course to manage attendance and reports.</p>
            </div>
            <span className="course-count">{displayCourses.length} Courses</span>
          </div>

          {displayCourses.length === 0 ? (
            <div className="selected-course-card" style={{ textAlign: "center" }}>
              <p style={{ color: "#93b5a6" }}>No courses are currently assigned to your ID. Ask CR to assign a course.</p>
            </div>
          ) : (
            <div className="course-grid">
              {displayCourses.map((course) => (
                <div key={course.code} className="course-card">
                  <div className="course-icon"><i className="fa-solid fa-book-open" /></div>
                  <span className="course-code">{course.code}</span>
                  <h3>{course.title}</h3>
                  <p>{course.semester || `Term ${state.context.term}`} · {course.totalClasses} Total Classes</p>
                  <button
                    type="button"
                    className="course-open-btn"
                    onClick={() => navigate(`/teacher/course/${encodeURIComponent(course.code)}`)}
                  >
                    Select Course →
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">KUET RollCall | Teacher Portal</footer>
      </main>
    </div>
  );
}