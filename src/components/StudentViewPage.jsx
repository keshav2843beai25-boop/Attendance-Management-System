import StatCards from "./StatCards";
import { calculateAttendance } from "../utils/attendance";

export default function StudentViewPage({ students, attendance, studentRoll }) {
  const student = students.find((item) => item.roll === studentRoll);

  if (!student) {
    return (
      <section className="page active">
        <div className="page-heading">
          <div>
            <h2>My Attendance</h2>
            <p>Check your attendance and shortage warning</p>
          </div>
        </div>
        <div className="panel">Student record not found. Please sign in again.</div>
      </section>
    );
  }

  const result = calculateAttendance(attendance, student.roll);
  const warning = result.total > 0 && result.pct < 75;

  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>My Attendance</h2>
          <p>Check your attendance and shortage warning</p>
        </div>
      </div>

      <div className="panel student-result-card">
        <div className="student-profile">
          <div>
            <h3>{student.name}</h3>
            <p>
              {student.roll} • {student.course}
            </p>
          </div>
          <div className="attendance-circle">{result.pct}%</div>
        </div>

        <div className={warning ? "warning-box" : "good-box"}>
          {warning
            ? "⚠ Warning: Your attendance is below 75%. Please attend classes regularly."
            : "✓ Good attendance. Keep attending classes regularly."}
        </div>

        <StatCards
          items={[
            ["✓", "Present", result.present, "green"],
            ["✕", "Absent", result.absent, "red"],
            ["▣", "Total Classes", result.total, "blue"],
            ["%", "Attendance", `${result.pct}%`, "orange"],
          ]}
        />
      </div>
    </section>
  );
}
