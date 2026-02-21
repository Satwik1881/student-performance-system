function StudentDashboard({ logout }) {
  const student = JSON.parse(localStorage.getItem("studentData"));

  if (!student) {
    return (
      <div style={{ padding: "40px" }}>
        No student record found.
        <br /><br />
        <button onClick={logout}>Back to Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      <h2>Welcome, {student.name}</h2>

      <div style={card}>
        <h3>Subject Marks</h3>
        <p><strong>Math:</strong> {student.math}</p>
        <p><strong>Science:</strong> {student.science}</p>
        <p><strong>English:</strong> {student.english}</p>

        <hr style={{ margin: "15px 0" }} />

        <p><strong>Average:</strong> {student.average}</p>
        <p>
          <strong>Grade:</strong>{" "}
          <span style={{
            color:
              student.grade === "A" ? "#16a34a" :
              student.grade === "B" ? "#2563eb" :
              student.grade === "C" ? "#f59e0b" :
              "#dc2626"
          }}>
            {student.grade}
          </span>
        </p>
      </div>

      <button style={logoutBtn} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const card = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "14px",
  width: "380px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
  marginTop: "20px"
};

const logoutBtn = {
  marginTop: "30px",
  padding: "10px 20px",
  backgroundColor: "#dc2626",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default StudentDashboard;