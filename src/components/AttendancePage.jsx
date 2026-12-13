import { useState } from "react";
import { attendanceKey, formatAttendanceDate } from "../utils/attendance";

export default function AttendancePage({
  students,
  subjects,
  attendance,
  selectedSubjectIndex,
  selectedDate,
  onSubjectChange,
  onDateChange,
  onMarkStudent,
  onMarkAll,
  onSaveAttendance,
}) {
  const [saveMessage, setSaveMessage] = useState("");
  const subject = subjects[selectedSubjectIndex] || null;

  function handleDateChange(value) {
    setSaveMessage("");
    onDateChange(value);
  }

  function handleSave() {
    onSaveAttendance();
    const message = `✓ Attendance saved for ${formatAttendanceDate(selectedDate)}`;
    setSaveMessage(message);
    window.setTimeout(() => setSaveMessage(""), 2500);
  }

  return (
    <section className="page active screenshot-attendance">
      <div className="page-heading">
        <div>
          <h2>Mark Attendance</h2>
          <p>{formatAttendanceDate(selectedDate)}</p>
        </div>
        <div className="date-picker-box">
          <label htmlFor="attendanceDate">Attendance Date</label>
          <input
            type="date"
            id="attendanceDate"
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
          />
        </div>
      </div>

      <div className="attendance-controls panel">
        <div>
          <label htmlFor="subjectSelect">Select Subject *</label>
          <select
            id="subjectSelect"
            value={subjects[selectedSubjectIndex] ? selectedSubjectIndex : 0}
            onChange={(e) => onSubjectChange(Number(e.target.value))}
          >
            {subjects.map((subj, index) => (
              <option key={subj.code} value={index}>
                {subj.name} — {subj.code}
              </option>
            ))}
          </select>
        </div>
        <div className="control-buttons">
          <button
            type="button"
            className="present-all"
            onClick={() => onMarkAll("present")}
          >
            ✓ All Present
          </button>
          <button
            type="button"
            className="absent-all"
            onClick={() => onMarkAll("absent")}
          >
            ✕ All Absent
          </button>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>ROLL NO.</th>
                <th>NAME</th>
                <th>COURSE</th>
                <th>PRESENT</th>
                <th>ABSENT</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {!subject ? (
                <tr>
                  <td colSpan="7">Add a subject before marking attendance.</td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan="7">No students added yet.</td>
                </tr>
              ) : (
                students.map((student, index) => {
                  const status =
                    attendance[attendanceKey(subject.code, student.roll, selectedDate)] || "";
                  return (
                    <tr key={student.roll}>
                      <td>{index + 1}</td>
                      <td>{student.roll}</td>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>
                        <input
                          className="att-radio"
                          type="radio"
                          name={`attendance-${student.roll}`}
                          value="present"
                          aria-label={`Mark ${student.name} present`}
                          checked={status === "present"}
                          onChange={() => onMarkStudent(student.roll, "present")}
                        />
                      </td>
                      <td>
                        <input
                          className="att-radio abs"
                          type="radio"
                          name={`attendance-${student.roll}`}
                          value="absent"
                          aria-label={`Mark ${student.name} absent`}
                          checked={status === "absent"}
                          onChange={() => onMarkStudent(student.roll, "absent")}
                        />
                      </td>
                      <td className="status-cell">
                        {!status ? (
                          <>
                            <span className="status-dot" />
                            Not marked
                          </>
                        ) : status === "present" ? (
                          <>
                            <span className="status-dot present-dot" />
                            Present
                          </>
                        ) : (
                          <>
                            <span className="status-dot absent-dot" />
                            Absent
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="save-row">
          <span>{saveMessage}</span>
          <button type="button" className="primary-btn save-btn" onClick={handleSave}>
            ▣ Save Attendance
          </button>
        </div>
      </div>
    </section>
  );
}
