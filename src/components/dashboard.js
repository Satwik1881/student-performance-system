function Dashboard({ totalStudents }) {
  return (
    <div style={main}>
      <h1>Student Performance Dashboard</h1>

      <div style={card}>
        <h3>Total Students</h3>
        <h2>{totalStudents}</h2>
      </div>
    </div>
  );
}

const main = {
  flex: 1,
  padding: "40px",
  backgroundColor: "#f8fafc"
};

const card = {
  marginTop: "30px",
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "14px",
  width: "260px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
};

export default Dashboard;