import { useState } from "react";

export default function SubjectsPage({ subjects, onAddSubject, onDeleteSubject }) {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  function handleAdd() {
    const added = onAddSubject({ code, name });
    if (added) {
      setCode("");
      setName("");
    }
  }

  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Subjects</h2>
          <p>Manage subjects and classes</p>
        </div>
      </div>

      <div className="panel">
        <div className="form-grid">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Subject Code e.g. java123"
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Subject Name e.g. Java Programming"
          />
          <button type="button" className="primary-btn" onClick={handleAdd}>
            + Add Subject
          </button>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>SUBJECT CODE</th>
                <th>SUBJECT NAME</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan="4">No subjects added yet.</td>
                </tr>
              ) : (
                subjects.map((subject, index) => (
                  <tr key={subject.code}>
                    <td>{index + 1}</td>
                    <td>{subject.code}</td>
                    <td>{subject.name}</td>
                    <td>
                      <button
                        type="button"
                        className="absent-all"
                        onClick={() => onDeleteSubject(index)}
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
