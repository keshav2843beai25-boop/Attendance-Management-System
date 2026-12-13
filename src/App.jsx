import { useCallback, useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import LoginScreen from "./components/LoginScreen";
import { Footer, Sidebar, Topbar } from "./components/Navigation";
import DashboardPage from "./components/DashboardPage";
import AttendancePage from "./components/AttendancePage";
import StudentsPage from "./components/StudentsPage";
import SubjectsPage from "./components/SubjectsPage";
import ReportsPage from "./components/ReportsPage";
import StudentViewPage from "./components/StudentViewPage";
import ProfilePage from "./components/ProfilePage";
import SettingsPage from "./components/SettingsPage";
import {
  DEFAULT_DATA,
  attendanceKey,
  cloneData,
  loadEduData,
  localDate,
  saveEduData,
} from "./utils/attendance";

export default function App() {
  const [stage, setStage] = useState("loading");
  const [data, setData] = useState(() => loadEduData());
  const [role, setRole] = useState(() => sessionStorage.getItem("edu_role") || "");
  const [studentRoll, setStudentRoll] = useState(
    () => sessionStorage.getItem("edu_student") || ""
  );
  const [activePage, setActivePage] = useState("attendance");
  const [selectedSubjectIndex, setSelectedSubjectIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(() => localDate());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [notify, setNotify] = useState(true);
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(
    (message, type = "success") => {
      if (!notify) return;
      const id = `${Date.now()}_${Math.random()}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 2600);
    },
    [notify]
  );

  useEffect(() => {
    document.body.classList.toggle("compact", compact);
  }, [compact]);

  const handleFinishLoading = useCallback(() => {
    const savedRole = sessionStorage.getItem("edu_role") || localStorage.getItem("edu_role");
    const savedStudent =
      sessionStorage.getItem("edu_student") || localStorage.getItem("edu_student") || "";
    if (savedRole) {
      setRole(savedRole);
      setStudentRoll(savedStudent);
      setActivePage(savedRole === "student" ? "dashboard" : "attendance");
      setStage("app");
    } else {
      setStage("login");
    }
  }, []);

  function updateData(updater) {
    setData((prev) => {
      const next = updater(prev);
      if (!saveEduData(next)) {
        toast("Unable to save data in this browser.", "error");
      }
      return next;
    });
  }

  function handleLogin({ role: nextRole, studentRoll: nextRoll, remember }) {
    sessionStorage.setItem("edu_role", nextRole);
    if (nextRoll) {
      sessionStorage.setItem("edu_student", nextRoll);
    } else {
      sessionStorage.removeItem("edu_student");
    }

    if (remember) {
      localStorage.setItem("edu_role", nextRole);
      if (nextRoll) localStorage.setItem("edu_student", nextRoll);
      else localStorage.removeItem("edu_student");
    } else {
      localStorage.removeItem("edu_role");
      localStorage.removeItem("edu_student");
    }

    setRole(nextRole);
    setStudentRoll(nextRoll);
    setActivePage(nextRole === "student" ? "dashboard" : "attendance");
    setStage("app");
  }

  function handleLogout() {
    sessionStorage.removeItem("edu_role");
    sessionStorage.removeItem("edu_student");
    localStorage.removeItem("edu_role");
    localStorage.removeItem("edu_student");
    setRole("");
    setStudentRoll("");
    setSidebarOpen(false);
    setStage("login");
  }

  function handleNavigate(pageId) {
    setActivePage(pageId);
    setSidebarOpen(false);
  }

  const selectedSubject = data.subjects[selectedSubjectIndex] || null;

  function handleMarkStudent(roll, status) {
    if (!selectedSubject) return;
    const key = attendanceKey(selectedSubject.code, roll, selectedDate);
    updateData((prev) => ({
      ...prev,
      attendance: { ...prev.attendance, [key]: status },
    }));
  }

  function handleMarkAll(status) {
    if (!selectedSubject) {
      toast("Please add a subject first.", "error");
      return;
    }
    updateData((prev) => {
      const nextAttendance = { ...prev.attendance };
      prev.students.forEach((student) => {
        nextAttendance[attendanceKey(selectedSubject.code, student.roll, selectedDate)] =
          status;
      });
      return { ...prev, attendance: nextAttendance };
    });
    toast(status === "present" ? "All students marked Present" : "All students marked Absent");
  }

  function handleSaveAttendance() {
    if (!saveEduData(data)) {
      toast("Unable to save data in this browser.", "error");
      return;
    }
    toast(`Attendance saved for ${selectedDate}`);
  }

  function handleAddStudent({ roll, name, course, email }) {
    const cleanRoll = roll.trim();
    const cleanName = name.trim();
    const cleanCourse = course.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanRoll || !cleanName || !cleanCourse || !cleanEmail) {
      toast("Fill all student fields", "error");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast("Enter a valid email address", "error");
      return false;
    }
    if (
      data.students.some(
        (student) => student.roll.toLowerCase() === cleanRoll.toLowerCase()
      )
    ) {
      toast("Roll number already exists", "error");
      return false;
    }

    updateData((prev) => ({
      ...prev,
      students: [
        ...prev.students,
        { roll: cleanRoll, name: cleanName, course: cleanCourse, email: cleanEmail },
      ],
    }));
    toast("Student added");
    return true;
  }

  function handleDeleteStudent(index) {
    const student = data.students[index];
    if (
      !student ||
      !window.confirm(`Delete ${student.name} and their attendance records?`)
    ) {
      return;
    }
    updateData((prev) => {
      const nextStudents = prev.students.filter((_, idx) => idx !== index);
      const nextAttendance = {};
      Object.entries(prev.attendance).forEach(([key, val]) => {
        if (!key.endsWith(`_${student.roll}`)) nextAttendance[key] = val;
      });
      return { ...prev, students: nextStudents, attendance: nextAttendance };
    });
    toast("Student deleted.");
  }

  function handleAddSubject({ code, name }) {
    const cleanCode = code.trim();
    const cleanName = name.trim();
    if (!cleanCode || !cleanName) {
      toast("Fill subject fields", "error");
      return false;
    }
    if (
      data.subjects.some(
        (subject) => subject.code.toLowerCase() === cleanCode.toLowerCase()
      )
    ) {
      toast("Subject code already exists", "error");
      return false;
    }
    updateData((prev) => ({
      ...prev,
      subjects: [...prev.subjects, { code: cleanCode, name: cleanName }],
    }));
    toast("Subject added");
    return true;
  }

  function handleDeleteSubject(index) {
    const subject = data.subjects[index];
    if (
      !subject ||
      !window.confirm(`Delete subject "${subject.name}" and its attendance records?`)
    ) {
      return;
    }
    updateData((prev) => {
      const nextSubjects = prev.subjects.filter((_, idx) => idx !== index);
      const nextAttendance = {};
      Object.entries(prev.attendance).forEach(([key, val]) => {
        if (key.split("_")[1] !== subject.code) nextAttendance[key] = val;
      });
      return { ...prev, subjects: nextSubjects, attendance: nextAttendance };
    });
    if (selectedSubjectIndex >= data.subjects.length - 1) {
      setSelectedSubjectIndex(0);
    }
    toast("Subject deleted.");
  }

  function handleResetData() {
    if (!window.confirm("Reset all demo data?")) return;
    localStorage.removeItem("ams_data_v4");
    const fresh = cloneData(DEFAULT_DATA);
    setData(fresh);
    saveEduData(fresh);
    setSelectedSubjectIndex(0);
    toast("Demo data reset");
  }

  if (stage === "loading") {
    return <LoadingScreen onFinish={handleFinishLoading} />;
  }

  if (stage === "login") {
    return <LoginScreen students={data.students} onLogin={handleLogin} />;
  }

  const currentStudent =
    role === "student"
      ? data.students.find((item) => item.roll === studentRoll) || null
      : null;
  const userName = role === "student" ? currentStudent?.name || "Student" : "Teacher";

  return (
    <>
      <Topbar
        userName={userName}
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        onOpenSettings={() => handleNavigate("settings")}
      />

      <Sidebar
        role={role}
        activePage={activePage}
        open={sidebarOpen}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="main">
        {activePage === "dashboard" && (
          <DashboardPage
            role={role}
            studentRoll={studentRoll}
            data={data}
            selectedSubject={selectedSubject}
            selectedDate={selectedDate}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === "attendance" && role === "teacher" && (
          <AttendancePage
            students={data.students}
            subjects={data.subjects}
            attendance={data.attendance}
            selectedSubjectIndex={selectedSubjectIndex}
            selectedDate={selectedDate}
            onSubjectChange={setSelectedSubjectIndex}
            onDateChange={setSelectedDate}
            onMarkStudent={handleMarkStudent}
            onMarkAll={handleMarkAll}
            onSaveAttendance={handleSaveAttendance}
          />
        )}

        {activePage === "students" && role === "teacher" && (
          <StudentsPage
            students={data.students}
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        )}

        {activePage === "subjects" && role === "teacher" && (
          <SubjectsPage
            subjects={data.subjects}
            onAddSubject={handleAddSubject}
            onDeleteSubject={handleDeleteSubject}
          />
        )}

        {activePage === "reports" && (
          <ReportsPage
            students={data.students}
            subjects={data.subjects}
            attendance={data.attendance}
            onNotify={(msg) => toast(msg)}
          />
        )}

        {activePage === "studentView" && role === "student" && (
          <StudentViewPage
            students={data.students}
            attendance={data.attendance}
            studentRoll={studentRoll}
          />
        )}

        {activePage === "profile" && (
          <ProfilePage role={role} student={currentStudent} />
        )}

        {activePage === "settings" && (
          <SettingsPage
            compact={compact}
            notify={notify}
            onToggleCompact={setCompact}
            onToggleNotify={(checked) => {
              setNotify(checked);
              if (checked) {
                setToasts((prev) => [
                  ...prev,
                  { id: `${Date.now()}`, message: "Notifications enabled", type: "success" },
                ]);
              }
            }}
            onResetData={handleResetData}
          />
        )}
      </main>

      <Footer />

      <div id="toast">
        {toasts.map((item) => (
          <div key={item.id} className={`toast ${item.type}`}>
            {item.message}
          </div>
        ))}
      </div>
    </>
  );
}
