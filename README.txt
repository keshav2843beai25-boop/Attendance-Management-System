EDUATTEND - DATE SELECTABLE ATTENDANCE SYSTEM
===============================================

Overview
--------
EduAttend is a front-end attendance management application that lets teachers
mark and review attendance for any calendar date. This version runs on the
front end and stores demo data and attendance records in browser localStorage.

Key Features
------------
- Select any past, present, or future date from the Attendance Date calendar.
- Automatic date header updates and per-date attendance record loading.
- Independent attendance records saved per date.
- Demo login support for both Teacher and Student roles.

How It Works (Mark Attendance)
------------------------------
1. Login as Teacher.
2. Open Mark Attendance.
3. Use the "Attendance Date" calendar at the top-right.
4. Select any past, present, or future date.
5. The date shown under Mark Attendance changes automatically.
6. The attendance table loads the records saved for that date.
7. Mark Present/Absent and click Save Attendance.
8. Each date has its own separate attendance record.

Getting Started (Local Development)
-----------------------------------
1. Install dependencies:
   npm install
2. Start the development server:
   npm run dev
3. Build for production:
   npm run build

Demo Credentials
----------------
Demo Teacher:
  ID: T001
  Password: teacher123

Demo Student:
  ID: 2510992893
  Email: bharat@example.com

Notes
-----
- Because data is stored in browser localStorage, clearing site/browser data
  will reset saved attendance records.
- See EduAttend_React_Documentation.docx in the repository for additional
  project documentation.
