import { useState } from "react";

export default function LoginScreen({ students, onLogin }) {
  const [role, setRole] = useState("student");
  const [studentId, setStudentId] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [teacherPassword, setTeacherPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  function switchRole(nextRole) {
    setRole(nextRole);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (role === "teacher") {
      if (teacherId.trim() === "T001" && teacherPassword === "teacher123") {
        onLogin({ role: "teacher", studentRoll: "", remember });
        return;
      }
      setError("Invalid teacher ID or password. Demo: T001 / teacher123");
      return;
    }

    const id = studentId.trim();
    const email = studentEmail.trim().toLowerCase();
    const list = students.length
      ? students
      : [{ roll: "2510992893", email: "bharat@example.com" }];
    const match = list.find((item) => item.roll === id);
    if (match && (!match.email || match.email.toLowerCase() === email)) {
      onLogin({ role: "student", studentRoll: id, remember });
      return;
    }
    setError("Student ID or email is incorrect.");
  }

  return (
    <div className="login-body">
      <div className="login-shell">
        <div className="login-brand-panel">
          <div className="brand-mark">🎓</div>
          <h1>EduAttend</h1>
          <h2>Attendance Management System</h2>
          <p>Smart attendance tracking for teachers and students.</p>
          <div className="feature-list">
            <div>✓ Real-time attendance records</div>
            <div>✓ Student attendance percentage</div>
            <div>✓ Automatic shortage warnings</div>
            <div>✓ Reports and CSV export</div>
          </div>
        </div>

        <div className="login-panel">
          <div className="login-heading">
            <h2>Welcome back</h2>
            <p>Sign in to your EduAttend account</p>
          </div>

          <div className="role-tabs">
            <button
              type="button"
              className={`role-tab ${role === "student" ? "active" : ""}`}
              onClick={() => switchRole("student")}
            >
              🎓 Student
            </button>
            <button
              type="button"
              className={`role-tab ${role === "teacher" ? "active" : ""}`}
              onClick={() => switchRole("teacher")}
            >
              🧑‍🏫 Teacher
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {role === "student" ? (
              <>
                <div className="field">
                  <label htmlFor="studentId">Student ID / Roll No.</label>
                  <input
                    id="studentId"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g. 2510992893"
                    autoComplete="username"
                  />
                </div>
                <div className="field">
                  <label htmlFor="studentEmail">Email address</label>
                  <input
                    id="studentEmail"
                    type="email"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="student@example.com"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="teacherId">Teacher ID</label>
                  <input
                    id="teacherId"
                    value={teacherId}
                    onChange={(e) => setTeacherId(e.target.value)}
                    placeholder="e.g. T001"
                  />
                </div>
                <div className="field">
                  <label htmlFor="teacherPassword">Password</label>
                  <input
                    id="teacherPassword"
                    type="password"
                    value={teacherPassword}
                    onChange={(e) => setTeacherPassword(e.target.value)}
                    placeholder="Enter password"
                  />
                </div>
              </>
            )}

            <label className="remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <button className="login-btn" type="submit">
              ↪ {role === "student" ? "Sign in as Student" : "Sign in as Teacher"}
            </button>
          </form>

          <div className="demo-box">
            <b>Demo accounts</b>
            <span>
              Student: <strong>2510992893</strong> + <strong>bharat@example.com</strong>
            </span>
            <span>
              Teacher: <strong>T001</strong> + <strong>teacher123</strong>
            </span>
          </div>

          <div className="login-error">{error}</div>
        </div>
      </div>
    </div>
  );
}
