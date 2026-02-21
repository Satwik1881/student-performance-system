function StudentList({ students, viewReport }) {
  return (
    <div style={{ flex: 1, padding: "40px", backgroundColor: "#f8fafc" }}>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students added.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Average</th>
              <th>Grade</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{s.name}</td>
                <td>{s.average}</td>
                <td>{s.grade}</td>
                <td>
                  <button style={viewBtn} onClick={() => viewReport(s)}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const tableStyle = {
  width: "100%",
  marginTop: "20px",
  backgroundColor: "white",
  borderRadius: "10px",
  overflow: "hidden"
};

const viewBtn = {
  backgroundColor: "#16a34a",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer"
};

export default StudentList;