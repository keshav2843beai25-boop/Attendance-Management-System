import { useState } from "react";
import { calculateAttendance, csvEscape, localDate } from "../utils/attendance";

export default function ReportsPage({ students, subjects, attendance, onNotify }) {
  const [subjectCode, setSubjectCode] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const query = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.roll} ${student.course}`.toLowerCase().includes(query)
  );

  function handleExportCsv() {
    const rows = [
      ["Roll No", "Name", "Course", "Present", "Absent", "Attendance", "Status"],
    ];
    students.forEach((student) => {
      const result = calculateAttendance(attendance, student.roll, subjectCode);
      const status =
        result.total === 0
          ? "No data"
          : result.pct < 75
          ? "Short Attendance"
          : "Good";
      rows.push([
        student.roll,
        student.name,
        student.course,
        result.present,
        result.absent,
        `${result.pct}%`,
        status,
      ]);
    });

    const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `attendance_report_${localDate()}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify("Attendance report exported");
  }

  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Attendance Reports</h2>
          <p>Student-wise attendance summary</p>
        </div>
        <button type="button" className="primary-btn" onClick={handleExportCsv}>
          ⬇ Export CSV
        </button>
      </div>

      <div className="panel">
        <div className="report-filters">
          <select value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)}>
            <option value="">All subjects</option>
            {subjects.map((subject) => (
              <option key={subject.code} value={subject.code}>
                {subject.name} — {subject.code}
              </option>
            ))}
          </select>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student or roll number"
          />
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ROLL NO.</th>
                <th>NAME</th>
                <th>COURSE</th>
                <th>PRESENT</th>
                <th>ABSENT</th>
                <th>ATTENDANCE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="7">No students match your search.</td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const result = calculateAttendance(attendance, student.roll, subjectCode);
                  const label =
                    result.total === 0
                      ? "No data"
                      : result.pct < 75
                      ? "Short Attendance"
                      : "Good";
                  const dotClass =
                    result.total && result.pct < 75 ? "absent-dot" : "present-dot";
                  return (
                    <tr key={student.roll}>
                      <td>{student.roll}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>{result.present}</td>
                      <td>{result.absent}</td>
                      <td>
                        <b>{result.pct}%</b>
                      </td>
                      <td>
                        <span className={`status-dot ${dotClass}`} />
                        {label}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
