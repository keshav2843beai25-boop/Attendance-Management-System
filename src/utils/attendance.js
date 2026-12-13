export const STORAGE_KEY = "ams_data_v4";

export const DEFAULT_DATA = {
  students: [
    { roll: "2510992893", name: "Bharat", course: "CSE Ai & Ml", email: "bharat@example.com" },
    { roll: "2510993153", name: "Harshit Thakur", course: "CSE Ai & Ml", email: "harshit@example.com" },
    { roll: "2510993154", name: "Mokshika", course: "CSE Ai & Ml", email: "mokshika@example.com" },
    { roll: "2510993155", name: "Antra Thakur", course: "CSE Ai & Ml", email: "antra@example.com" },
    { roll: "2510993157", name: "Dhanesh", course: "CSE Ai & Ml", email: "dhanesh@example.com" },
    { roll: "2510993244", name: "Prikshit Rana", course: "CSE Ai & Ml", email: "prikshit@example.com" },
  ],
  subjects: [
    { code: "java123", name: "Java Programming" },
    { code: "web123", name: "Web Development" },
    { code: "dbms123", name: "Database Management" },
  ],
  attendance: {},
};

export function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

export function loadEduData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return cloneData(DEFAULT_DATA);
    const parsed = JSON.parse(stored);
    if (
      !parsed ||
      !Array.isArray(parsed.students) ||
      !Array.isArray(parsed.subjects) ||
      !parsed.attendance ||
      typeof parsed.attendance !== "object"
    ) {
      return cloneData(DEFAULT_DATA);
    }
    return parsed;
  } catch {
    return cloneData(DEFAULT_DATA);
  }
}

export function saveEduData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatAttendanceDate(value = localDate()) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function attendanceKey(subjectCode, roll, date) {
  return `${date}_${subjectCode}_${roll}`;
}

export function calculateAttendance(attendanceMap, roll, subjectCode = "") {
  let present = 0;
  let absent = 0;

  Object.entries(attendanceMap).forEach(([recordKey, status]) => {
    const parts = recordKey.split("_");
    const recordRoll = parts.pop();
    const recordSubject = parts.slice(1).join("_");
    if (recordRoll !== String(roll)) return;
    if (subjectCode && recordSubject !== subjectCode) return;
    if (status === "present") present += 1;
    if (status === "absent") absent += 1;
  });

  const total = present + absent;
  return {
    present,
    absent,
    total,
    pct: total ? Math.round((present / total) * 100) : 0,
  };
}

export function csvEscape(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}
