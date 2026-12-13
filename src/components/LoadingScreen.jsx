import { useEffect } from "react";

export default function LoadingScreen({ onFinish }) {
  useEffect(() => {
    const timer = window.setTimeout(onFinish, 2200);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="loading-body">
      <div className="loading-card">
        <div className="loading-logo">🎓</div>
        <div className="loading-brand">EduAttend</div>
        <p>Attendance Management System</p>
        <div className="spinner" />
        <div className="loading-text">
          Preparing your dashboard<span className="dots" />
        </div>
        <div className="loading-bar">
          <i />
        </div>
      </div>
    </div>
  );
}
