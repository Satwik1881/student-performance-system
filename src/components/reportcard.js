function ReportCard({ student }) {
  if (!student)
    return <div style={{ flex: 1, padding: "40px" }}>No student selected.</div>;

  const suggestion =
    student.grade === "A"
      ? "Excellent Performance! Keep it up."
      : student.grade === "B"
      ? "Good work. Aim higher."
      : student.grade === "C"
      ? "Needs improvement."
      : "Serious improvement required.";

  return (
    <div style={{ flex: 1, padding: "40px", backgroundColor: "#f8fafc" }}>
      <h2>Performance Report</h2>

      <div style={card}>
        <p><strong>Name:</strong> {student.name}</p>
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

        <p><strong>Recommendation:</strong> {suggestion}</p>
      </div>
    </div>
  );
}

const card = {
  backgroundColor: "white",
  padding: "30px",
  borderRadius: "14px",
  width: "400px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.05)"
};

export default ReportCard;