import { useState } from "react";

export default function StudentsPage({ students, onAddStudent, onDeleteStudent }) {
  const [showForm, setShowForm] = useState(false);
  const [roll, setRoll] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [email, setEmail] = useState("");

  function handleSave() {
    const added = onAddStudent({ roll, name, course, email });
    if (added) {
      setRoll("");
      setName("");
      setCourse("");
      setEmail("");
      setShowForm(false);
    }
  }

  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Students</h2>
          <p>Manage student records</p>
        </div>
        <button
          type="button"
          className="primary-btn"
          onClick={() => setShowForm((prev) => !prev)}
        >
          + Add Student
        </button>
      </div>

      <div className="panel">
        {showForm && (
          <div className="form-grid">
            <input
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
              placeholder="Roll No."
            />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Student Name"
            />
            <input
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Course"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
            <button type="button" className="primary-btn" onClick={handleSave}>
              Add Student
            </button>
          </div>
        )}

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>ROLL NO.</th>
                <th>NAME</th>
                <th>COURSE</th>
                <th>EMAIL</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6">No students added yet.</td>
                </tr>
              ) : (
                students.map((student, index) => (
                  <tr key={student.roll}>
                    <td>{index + 1}</td>
                    <td>{student.roll}</td>
                    <td>{student.name}</td>
                    <td>{student.course}</td>
                    <td>{student.email}</td>
                    <td>
                      <button
                        type="button"
                        className="absent-all"
                        onClick={() => onDeleteStudent(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
