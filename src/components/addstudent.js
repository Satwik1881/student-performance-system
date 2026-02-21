import { useState } from "react";

function AddStudent({ addStudent }) {
  const [student, setStudent] = useState({
    name: "",
    math: "",
    science: "",
    english: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(student);
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ marginBottom: "20px" }}>Add Student Performance</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Student Name" onChange={handleChange} style={input} required />
          <input name="math" type="number" placeholder="Math Marks" onChange={handleChange} style={input} required />
          <input name="science" type="number" placeholder="Science Marks" onChange={handleChange} style={input} required />
          <input name="english" type="number" placeholder="English Marks" onChange={handleChange} style={input} required />
          <button style={button}>Submit</button>
        </form>
      </div>
    </div>
  );
}

const container = {
  flex: 1,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#f8fafc"
};

const card = {
  backgroundColor: "white",
  padding: "35px",
  borderRadius: "14px",
  width: "400px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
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
  fontWeight: "600",
  cursor: "pointer"
};

export default AddStudent;