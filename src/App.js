import { useState } from "react";
import Login from "./components/Login";
import Sidebar from "./Layout/Sidebar";
import Dashboard from "./components/dashboard";
import AddStudent from "./components/addstudent";
import StudentList from "./components/studentlist";
import ReportCard from "./components/reportcard";
import StudentDashboard from "./components/StudentDashboard";

function App() {
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const [role, setRole] = useState(localStorage.getItem("role"));

  const [students, setStudents] = useState(
    JSON.parse(localStorage.getItem("students")) || []
  );

  const [page, setPage] = useState("dashboard");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("role");
    localStorage.removeItem("studentData");
    setLoggedIn(false);
    setRole(null);
  };

  const addStudent = (student) => {
    const avg =
      (Number(student.math) +
        Number(student.science) +
        Number(student.english)) / 3;

    const grade =
      avg >= 85 ? "A" :
      avg >= 70 ? "B" :
      avg >= 50 ? "C" : "D";

    const updatedStudent = {
      ...student,
      average: avg.toFixed(2),
      grade
    };

    const updatedList = [...students, updatedStudent];

    setStudents(updatedList);

    // ✅ SAVE TO LOCAL STORAGE (VERY IMPORTANT)
    localStorage.setItem("students", JSON.stringify(updatedList));

    setPage("students");
  };

  // ================= LOGIN SCREEN =================
  if (!loggedIn) {
    return (
      <Login
        onLogin={(userRole, studentData) => {
          localStorage.setItem("loggedIn", "true");
          localStorage.setItem("role", userRole);

          if (userRole === "student" && studentData) {
            localStorage.setItem(
              "studentData",
              JSON.stringify(studentData)
            );
          }

          setRole(userRole);
          setLoggedIn(true);
        }}
      />
    );
  }

  // ================= STUDENT VIEW =================
  if (role === "student") {
    return <StudentDashboard logout={logout} />;
  }

  // ================= ADMIN VIEW =================
  const renderPage = () => {
    switch (page) {
      case "add":
        return <AddStudent addStudent={addStudent} />;
      case "students":
        return (
          <StudentList
            students={students}
            viewReport={(student) => {
              setSelectedStudent(student);
              setPage("report");
            }}
          />
        );
      case "report":
        return <ReportCard student={selectedStudent} />;
      default:
        return <Dashboard totalStudents={students.length} />;
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar setPage={setPage} />
      {renderPage()}
      <button
        onClick={logout}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          padding: "8px 15px",
          backgroundColor: "#dc2626",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;