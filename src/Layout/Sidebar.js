function Sidebar({ setPage }) {
  return (
    <div style={sidebarStyle}>
      <h2>Admin Panel</h2>

      <p style={linkStyle} onClick={() => setPage("dashboard")}>Dashboard</p>
      <p style={linkStyle} onClick={() => setPage("add")}>Add Student</p>
      <p style={linkStyle} onClick={() => setPage("students")}>Student List</p>
    </div>
  );
}

const sidebarStyle = {
  width: "240px",
  height: "100vh",
  backgroundColor: "#0f172a",
  color: "#e2e8f0",
  padding: "30px"
};

const linkStyle = {
  cursor: "pointer",
  marginBottom: "20px"
};

export default Sidebar;