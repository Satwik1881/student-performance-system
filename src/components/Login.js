import { useState } from "react";

function Login({ onLogin }) {
  const [data, setData] = useState({
    username: "",
    password: "",
    role: "admin"
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ================= ADMIN LOGIN =================
    if (
      data.role === "admin" &&
      data.username === "admin" &&
      data.password === "admin@123"
    ) {
      localStorage.setItem("role", "admin");
      onLogin("admin");
      return;
    }

    // ================= STUDENT LOGIN =================
    if (data.role === "student") {
      const savedStudents =
        JSON.parse(localStorage.getItem("students")) || [];

      if (savedStudents.length === 0) {
        alert("No students available. Contact Admin.");
        return;
      }

      const student = savedStudents.find(
        (s) => s.name.toLowerCase() === data.username.toLowerCase()
      );

      if (!student) {
        alert("Student not found.");
        return;
      }

      const expectedPassword = student.name + "@123";

      if (data.password === expectedPassword) {
        localStorage.setItem("role", "student");
        localStorage.setItem("studentData", JSON.stringify(student));
        onLogin("student", student);
        return;
      }
    }

    alert("Invalid Credentials");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ marginBottom: "20px" }}>
          Student Performance System
        </h2>

        <form onSubmit={handleSubmit}>
          <select
            name="role"
            value={data.role}
            onChange={handleChange}
            style={input}
          >
            <option value="admin">Admin</option>
            <option value="student">Student</option>
          </select>

          <input
            name="username"
            placeholder="Username"
            value={data.username}
            onChange={handleChange}
            style={input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={handleChange}
            style={input}
            required
          />

          <button style={button}>Login</button>
        </form>
      </div>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f1f5f9"
};

const card = {
  backgroundColor: "white",
  padding: "40px",
  borderRadius: "12px",
  width: "360px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)"
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #cbd5e1"
};

const button = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Login;