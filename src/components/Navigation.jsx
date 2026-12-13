import { useEffect, useState } from "react";
import { formatAttendanceDate } from "../utils/attendance";

export function Topbar({ userName, onToggleSidebar, onOpenSettings }) {
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setClock(new Date().toLocaleTimeString("en-GB", { hour12: false }));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="topbar">
      <button type="button" className="menu-btn" onClick={onToggleSidebar}>
        ☰
      </button>
      <div className="title-area">
        <h1>Attendance Management System</h1>
        <div>{formatAttendanceDate()}</div>
      </div>
      <div className="header-right">
        <span>{clock}</span>
        <button type="button" className="settings-btn" onClick={onOpenSettings}>
          ⚙
        </button>
        <div className="user-chip">
          <span>👤</span>
          <b>{userName}</b>
        </div>
      </div>
    </header>
  );
}

export function Sidebar({ role, activePage, open, onNavigate, onLogout }) {
  const navItems = [
    { id: "dashboard", label: "▣ Dashboard", section: "MAIN", show: true },
    { id: "attendance", label: "✓ Mark Attendance", section: "MAIN", show: role === "teacher" },
    { id: "students", label: "👥 Students", section: "MAIN", show: role === "teacher" },
    { id: "subjects", label: "📚 Subjects", section: "MAIN", show: role === "teacher" },
    { id: "reports", label: "▤ Reports", section: "MAIN", show: true },
    { id: "studentView", label: "🎓 My Attendance", section: "ACCOUNT", show: role === "student" },
    { id: "profile", label: "◉ Profile", section: "ACCOUNT", show: true },
    { id: "settings", label: "⚙ Settings", section: "ACCOUNT", show: true },
  ];

  const mainItems = navItems.filter((item) => item.section === "MAIN" && item.show);
  const accountItems = navItems.filter((item) => item.section === "ACCOUNT" && item.show);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="side-logo">
        🎓 <b>EduAttend</b>
        <small>Attendance Portal</small>
      </div>

      <div className="side-section">MAIN</div>
      {mainItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`side-link ${activePage === item.id ? "active" : ""}`}
          onClick={() => onNavigate(item.id)}
        >
          {item.label}
        </button>
      ))}

      <div className="side-section">ACCOUNT</div>
      {accountItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`side-link ${activePage === item.id ? "active" : ""}`}
          onClick={() => onNavigate(item.id)}
        >
          {item.label}
        </button>
      ))}

      <button type="button" className="logout" onClick={onLogout}>
        ↪ Logout
      </button>
    </aside>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <b>EduAttend</b> — Attendance Management System
      </div>
      <div>© 2026 EduAttend • Secure • Simple • Smart</div>
      <div>Help &nbsp;•&nbsp; Privacy &nbsp;•&nbsp; Support</div>
    </footer>
  );
}
