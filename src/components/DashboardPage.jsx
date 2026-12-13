import StatCards from "./StatCards";
import {
  attendanceKey,
  calculateAttendance,
  formatAttendanceDate,
} from "../utils/attendance";

export default function DashboardPage({
  role,
  studentRoll,
  data,
  selectedSubject,
  selectedDate,
  onNavigate,
}) {
  if (role === "student") {
    const student = data.students.find((item) => item.roll === studentRoll);
    const result = student
      ? calculateAttendance(data.attendance, student.roll)
      : { present: 0, absent: 0, total: 0, pct: 0 };

    return (
      <section className="page active">
        <div className="page-heading">
          <div>
            <h2>Student Dashboard</h2>
            <p>Your attendance overview and alerts</p>
          </div>
        </div>

        <StatCards
          items={[
            ["✓", "Present", result.present, "green"],
            ["✕", "Absent", result.absent, "red"],
            ["▣", "Total Classes", result.total, "blue"],
            ["⚠", "Attendance", `${result.pct}%`, "orange"],
          ]}
        />

        <div className="dashboard-grid">
          <div className="panel">
            <div className="panel-title">
              <div>
                <h3>Today&apos;s Attendance</h3>
                <p>Selected subject overview</p>
              </div>
            </div>
            <div className="big-percentage">{result.pct}%</div>
            <div className="large-progress">
              <i style={{ width: `${result.pct}%` }} />
            </div>
            <div className="legend">
              <span>
                <i className="dot green-dot" /> Present
              </span>
              <span>
                <i className="dot red-dot" /> Absent
              </span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">
              <div>
                <h3>Attendance Alerts</h3>
                <p>Students requiring attention</p>
              </div>
            </div>
            {result.total > 0 && result.pct < 75 ? (
              <div className="alert-row">
                <div>
                  <b>⚠ Short Attendance Warning</b>
                  <small>Your attendance is below 75%.</small>
                </div>
                <span className="alert-pct">{result.pct}%</span>
              </div>
            ) : (
              <div className="alert-row">
                <div>
                  <b>✓ Attendance overview</b>
                  <small>Keep attending classes regularly.</small>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="panel quick-panel">
          <div className="panel-title">
            <div>
              <h3>Quick Actions</h3>
              <p>Frequently used options</p>
            </div>
          </div>
          <div className="quick-actions">
            <button type="button" className="quick-card" onClick={() => onNavigate("reports")}>
              ▤<b>View Reports</b>
              <small>Attendance summary</small>
            </button>
            <button type="button" className="quick-card" onClick={() => onNavigate("profile")}>
              ◉<b>My Profile</b>
              <small>Account information</small>
            </button>
          </div>
        </div>
      </section>
    );
  }

  let present = 0;
  let absent = 0;
  let unmarked = 0;

  data.students.forEach((student) => {
    const status = selectedSubject
      ? data.attendance[attendanceKey(selectedSubject.code, student.roll, selectedDate)]
      : "";
    if (status === "present") present += 1;
    else if (status === "absent") absent += 1;
    else unmarked += 1;
  });

  const marked = present + absent;
  const percentage = marked ? Math.round((present / marked) * 100) : 0;
  const shortage = data.students.filter((student) => {
    const result = calculateAttendance(data.attendance, student.roll);
    return result.total > 0 && result.pct < 75;
  }).length;

  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Dashboard</h2>
          <p>Attendance overview and quick actions</p>
        </div>
        <button
          type="button"
          className="primary-btn"
          onClick={() => onNavigate("attendance")}
        >
          ✓ Mark Attendance
        </button>
      </div>

      <StatCards
        items={[
          ["👥", "Total Students", data.students.length, "blue"],
          ["✓", "Present Today", present, "green"],
          ["✕", "Absent Today", absent, "red"],
          ["⚠", "Below 75%", shortage, "orange"],
        ]}
      />

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-title">
            <div>
              <h3>Today&apos;s Attendance</h3>
              <p>Selected subject overview</p>
            </div>
          </div>
          <div className="big-percentage">{percentage}%</div>
          <div className="large-progress">
            <i style={{ width: `${percentage}%` }} />
          </div>
          <div className="legend">
            <span>
              <i className="dot green-dot" /> Present
            </span>
            <span>
              <i className="dot red-dot" /> Absent
            </span>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <div>
              <h3>Attendance Alerts</h3>
              <p>Students requiring attention</p>
            </div>
          </div>
          <div className="alert-row">
            <div>
              <b>{selectedSubject?.name || "No subject selected"}</b>
              <small>
                {formatAttendanceDate(selectedDate)}: {marked} marked, {unmarked} not marked
              </small>
            </div>
            <span className="alert-pct">{percentage}%</span>
          </div>
          {shortage > 0 && (
            <div className="alert-row">
              <div>
                <b>⚠ {shortage} student(s) below 75%</b>
                <small>Open reports to review attendance.</small>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="panel quick-panel">
        <div className="panel-title">
          <div>
            <h3>Quick Actions</h3>
            <p>Frequently used options</p>
          </div>
        </div>
        <div className="quick-actions">
          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate("attendance")}
          >
            ✓<b>Take Attendance</b>
            <small>Mark today&apos;s class</small>
          </button>
          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate("students")}
          >
            👥<b>Manage Students</b>
            <small>Add or remove students</small>
          </button>
          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate("reports")}
          >
            ▤<b>View Reports</b>
            <small>Attendance summary</small>
          </button>
          <button
            type="button"
            className="quick-card"
            onClick={() => onNavigate("profile")}
          >
            ◉<b>My Profile</b>
            <small>Account information</small>
          </button>
        </div>
      </div>
    </section>
  );
}
