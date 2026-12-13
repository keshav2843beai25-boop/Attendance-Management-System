export default function ProfilePage({ role, student }) {
  return (
    <section className="page active">
      <div className="page-heading">
        <div>
          <h2>Profile</h2>
          <p>Account information</p>
        </div>
      </div>

      <div className="panel profile-card">
        {role === "student" && student ? (
          <>
            <div className="profile-line">
              <span>Name</span>
              <b>{student.name}</b>
            </div>
            <div className="profile-line">
              <span>Roll No.</span>
              <b>{student.roll}</b>
            </div>
            <div className="profile-line">
              <span>Course</span>
              <b>{student.course}</b>
            </div>
            <div className="profile-line">
              <span>Email</span>
              <b>{student.email}</b>
            </div>
          </>
        ) : (
          <>
            <div className="profile-line">
              <span>Role</span>
              <b>Teacher</b>
            </div>
            <div className="profile-line">
              <span>Teacher ID</span>
              <b>T001</b>
            </div>
            <div className="profile-line">
              <span>Access</span>
              <b>Attendance Management</b>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
