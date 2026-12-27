/* ==========================================================================
   Student Marksheet & Result Management System - Application Logic
   ========================================================================== */

const STORAGE_KEY = "marksheet_rms_v2_data";

const DEFAULT_SETTINGS = {
  institution: "Pakistan Institute of Technology & Sciences",
  address: "Office of the Controller of Examinations • Main Campus, Karachi",
  examDate: "June 2026",
  passPercent: 40
};

const SUBJECT_TEMPLATE = [
  { code: "MATH-201", name: "Mathematics" },
  { code: "PHY-202", name: "Physics" },
  { code: "ENG-203", name: "English Communication" },
  { code: "CS-204", name: "Computer Programming" },
  { code: "DB-205", name: "Database Systems" },
  { code: "WEB-206", name: "Web Development" }
];

function buildSubjects(marksArray) {
  return SUBJECT_TEMPLATE.map((t, i) => ({
    code: t.code,
    name: t.name,
    max: 100,
    obtained: marksArray[i]
  }));
}

/**
 * 15 Realistic Pre-loaded Student Records
 */
const SAMPLE_STUDENTS = [
  { id: 1, rollNo: "2026-CS-101", regNo: "REG-25-1001", name: "Muhammad Ali", fatherName: "Tariq Mehmood", program: "BS Computer Science", session: "2025-2026", dob: "14 Mar 2005", attendance: 96, subjects: buildSubjects([92, 88, 86, 95, 91, 94]) },
  { id: 2, rollNo: "2026-CS-102", regNo: "REG-25-1002", name: "Ayesha Khan", fatherName: "Kamran Khan", program: "BS Computer Science", session: "2025-2026", dob: "22 Jul 2005", attendance: 94, subjects: buildSubjects([86, 84, 90, 88, 85, 89]) },
  { id: 3, rollNo: "2026-CS-103", regNo: "REG-25-1003", name: "Hamza Raza", fatherName: "Raza Hussain", program: "BS Computer Science", session: "2025-2026", dob: "03 Nov 2004", attendance: 88, subjects: buildSubjects([78, 72, 76, 81, 79, 82]) },
  { id: 4, rollNo: "2026-CS-104", regNo: "REG-25-1004", name: "Fatima Noor", fatherName: "Noorul Ain", program: "BS Computer Science", session: "2025-2026", dob: "19 Jan 2006", attendance: 92, subjects: buildSubjects([89, 82, 88, 84, 87, 90]) },
  { id: 5, rollNo: "2026-CS-105", regNo: "REG-25-1005", name: "Usman Tariq", fatherName: "Tariq Saeed", program: "BS Computer Science", session: "2025-2026", dob: "27 Sep 2004", attendance: 81, subjects: buildSubjects([66, 62, 68, 71, 69, 73]) },
  { id: 6, rollNo: "2026-CS-106", regNo: "REG-25-1006", name: "Zainab Malik", fatherName: "Aslam Malik", program: "BS Computer Science", session: "2025-2026", dob: "08 May 2005", attendance: 91, subjects: buildSubjects([79, 75, 82, 77, 80, 84]) },
  { id: 7, rollNo: "2026-CS-107", regNo: "REG-25-1007", name: "Bilal Ahmed", fatherName: "Nisar Ahmed", program: "BS Computer Science", session: "2025-2026", dob: "11 Dec 2004", attendance: 74, subjects: buildSubjects([56, 34, 60, 58, 62, 65]) }, // Supply in Physics
  { id: 8, rollNo: "2026-CS-108", regNo: "REG-25-1008", name: "Sara Siddiqui", fatherName: "Javed Siddiqui", program: "BS Computer Science", session: "2025-2026", dob: "30 Apr 2005", attendance: 95, subjects: buildSubjects([90, 87, 92, 86, 88, 91]) },
  { id: 9, rollNo: "2026-CS-109", regNo: "REG-25-1009", name: "Saad Qureshi", fatherName: "Farhan Qureshi", program: "BS Computer Science", session: "2025-2026", dob: "05 Aug 2004", attendance: 79, subjects: buildSubjects([58, 54, 61, 63, 57, 60]) },
  { id: 10, rollNo: "2026-CS-110", regNo: "REG-25-1010", name: "Hina Javed", fatherName: "Javed Iqbal", program: "BS Computer Science", session: "2025-2026", dob: "16 Feb 2005", attendance: 89, subjects: buildSubjects([72, 68, 75, 74, 71, 76]) },
  { id: 11, rollNo: "2026-CS-111", regNo: "REG-25-1011", name: "Daniyal Sheikh", fatherName: "Salman Sheikh", program: "BS Computer Science", session: "2025-2026", dob: "21 Oct 2004", attendance: 72, subjects: buildSubjects([32, 46, 52, 35, 50, 55]) }, // Supply in Math & Programming
  { id: 12, rollNo: "2026-CS-112", regNo: "REG-25-1012", name: "Maryam Farooq", fatherName: "Umar Farooq", program: "BS Computer Science", session: "2025-2026", dob: "09 Jun 2005", attendance: 93, subjects: buildSubjects([81, 77, 84, 79, 82, 85]) },
  { id: 13, rollNo: "2026-CS-113", regNo: "REG-25-1013", name: "Umar Hayat", fatherName: "Sikandar Hayat", program: "BS Computer Science", session: "2025-2026", dob: "12 Jan 2005", attendance: 83, subjects: buildSubjects([49, 45, 54, 51, 48, 52]) },
  { id: 14, rollNo: "2026-CS-114", regNo: "REG-25-1014", name: "Sanaullah Baig", fatherName: "Mirza Baig", program: "BS Computer Science", session: "2025-2026", dob: "25 Jul 2004", attendance: 86, subjects: buildSubjects([68, 65, 70, 72, 67, 71]) },
  { id: 15, rollNo: "2026-CS-115", regNo: "REG-25-1015", name: "Rabia Bashir", fatherName: "Bashir Ahmed", program: "BS Computer Science", session: "2025-2026", dob: "18 Nov 2005", attendance: 90, subjects: buildSubjects([76, 71, 80, 78, 74, 81]) }
];

let appData = {
  settings: { ...DEFAULT_SETTINGS },
  students: JSON.parse(JSON.stringify(SAMPLE_STUDENTS))
};

let selectedStudentId = 1;
let currentView = "dashboard";
let editorVisible = true;

/* ------------------------------------------------------------------ */
/* Persistence & Utilities                                             */
/* ------------------------------------------------------------------ */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.students) && parsed.students.length > 0) {
        appData = {
          settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
          students: parsed.students
        };
        selectedStudentId = appData.students[0].id;
      }
    }
  } catch (e) {
    console.warn("Could not load from localStorage:", e);
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("opacity-0", "pointer-events-none", "translate-y-2");
  el.classList.add("opacity-100", "translate-y-0");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("opacity-0", "pointer-events-none", "translate-y-2");
    el.classList.remove("opacity-100", "translate-y-0");
  }, 2200);
}

/* ------------------------------------------------------------------ */
/* Accurate Grading & GPA Logic                                        */
/* ------------------------------------------------------------------ */
function getGradeInfo(pct, passPct) {
  if (pct < passPct) return { grade: "F", gpa: 0.0, remark: "Fail" };
  if (pct >= 85) return { grade: "A+", gpa: 4.0, remark: "Outstanding" };
  if (pct >= 75) return { grade: "A", gpa: 3.7, remark: "Excellent" };
  if (pct >= 65) return { grade: "B", gpa: 3.2, remark: "Very Good" };
  if (pct >= 55) return { grade: "C", gpa: 2.7, remark: "Good" };
  if (pct >= 45) return { grade: "D", gpa: 2.0, remark: "Satisfactory" };
  return { grade: "E", gpa: 1.5, remark: "Pass" };
}

function calculateStudentSummary(student) {
  const passPct = Math.min(100, Math.max(1, Number(appData.settings.passPercent) || 40));
  let totalMax = 0;
  let totalPass = 0;
  let totalObt = 0;
  let gpaSum = 0;
  let failedCount = 0;

  const subjects = student.subjects || [];
  subjects.forEach((s) => {
    const max = Math.max(1, Number(s.max) || 100);
    const obt = Math.min(max, Math.max(0, Number(s.obtained) || 0));
    const pct = (obt / max) * 100;
    const info = getGradeInfo(pct, passPct);

    totalMax += max;
    totalPass += Math.ceil((max * passPct) / 100);
    totalObt += obt;
    gpaSum += info.gpa;
    if (pct < passPct) failedCount++;
  });

  const pct = totalMax > 0 ? (totalObt / totalMax) * 100 : 0;
  const gpa = subjects.length > 0 ? gpaSum / subjects.length : 0;
  const isPass = subjects.length > 0 && failedCount === 0;
  const overallInfo = isPass ? getGradeInfo(pct, passPct) : { grade: "F", gpa: 0.0, remark: "Fail" };

  return {
    totalMax,
    totalPass,
    totalObt,
    pct,
    gpa,
    failedCount,
    isPass,
    grade: overallInfo.grade,
    statusText: isPass ? "PASS" : `FAIL / SUPPLY (${failedCount})`
  };
}

/* ------------------------------------------------------------------ */
/* View Switching                                                      */
/* ------------------------------------------------------------------ */
function switchView(view) {
  currentView = view;
  const dash = document.getElementById("view-dashboard");
  const ms = document.getElementById("view-marksheet");
  const btnDash = document.getElementById("btn-nav-dashboard");
  const btnMs = document.getElementById("btn-nav-marksheet");

  if (view === "dashboard") {
    dash.classList.remove("hidden");
    ms.classList.add("hidden");
    btnDash.className = "px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white/15 text-white border border-white/20 hover:bg-white/25 transition flex items-center gap-1.5";
    btnMs.className = "px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-200 hover:bg-white/15 transition flex items-center gap-1.5";
    renderDashboard();
  } else {
    dash.classList.add("hidden");
    ms.classList.remove("hidden");
    btnMs.className = "px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-white/15 text-white border border-white/20 hover:bg-white/25 transition flex items-center gap-1.5";
    btnDash.className = "px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-200 hover:bg-white/15 transition flex items-center gap-1.5";
    syncEditorFromSelected();
    renderMarksheetPreview();
  }
}

/* ------------------------------------------------------------------ */
/* Dashboard Rendering (KPIs + Search/Filter/Sort Table)               */
/* ------------------------------------------------------------------ */
function renderDashboard() {
  const students = appData.students;
  const summaries = students.map((s) => ({ student: s, sum: calculateStudentSummary(s) }));

  const total = summaries.length;
  const passed = summaries.filter((x) => x.sum.isPass).length;
  const failed = total - passed;
  const passRate = total > 0 ? (passed / total) * 100 : 0;
  const avgPct = total > 0 ? summaries.reduce((acc, x) => acc + x.sum.pct, 0) / total : 0;

  let topper = null;
  summaries.forEach((x) => {
    if (!topper || x.sum.pct > topper.sum.pct) topper = x;
  });

  document.getElementById("kpi-total").textContent = total;
  document.getElementById("kpi-pass-rate").textContent = passRate.toFixed(1) + "%";
  document.getElementById("kpi-pass-count").textContent = `${passed} Passed • ${failed} Supply`;
  document.getElementById("kpi-avg").textContent = avgPct.toFixed(1) + "%";
  document.getElementById("kpi-topper-name").textContent = topper ? topper.student.name : "—";
  document.getElementById("kpi-topper-score").textContent = topper
    ? `${topper.sum.pct.toFixed(2)}% (${topper.sum.grade}) • ${topper.student.rollNo}`
    : "—";

  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const filter = document.getElementById("filter-select").value;
  const sort = document.getElementById("sort-select").value;

  const rows = summaries.filter(({ student, sum }) => {
    const matchQuery =
      !query ||
      student.name.toLowerCase().includes(query) ||
      student.rollNo.toLowerCase().includes(query);
    if (!matchQuery) return false;

    if (filter === "pass") return sum.isPass;
    if (filter === "fail") return !sum.isPass;
    if (filter === "top") return sum.grade === "A+" || sum.grade === "A";
    return true;
  });

  rows.sort((a, b) => {
    if (sort === "pct-desc") return b.sum.pct - a.sum.pct;
    if (sort === "pct-asc") return a.sum.pct - b.sum.pct;
    if (sort === "name-asc") return a.student.name.localeCompare(b.student.name);
    return a.student.rollNo.localeCompare(b.student.rollNo);
  });

  const tbody = document.getElementById("directory-tbody");
  const empty = document.getElementById("directory-empty");
  tbody.innerHTML = "";

  if (rows.length === 0) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  rows.forEach(({ student, sum }) => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50 transition";
    tr.innerHTML = `
      <td class="px-4 py-3 font-mono font-semibold text-[#0f2942] whitespace-nowrap">${escapeHtml(student.rollNo)}</td>
      <td class="px-4 py-3 font-semibold text-slate-900 whitespace-nowrap">${escapeHtml(student.name)}</td>
      <td class="px-4 py-3 text-slate-600 hidden md:table-cell whitespace-nowrap">${escapeHtml(student.program)}</td>
      <td class="px-4 py-3 text-center font-mono text-slate-700 whitespace-nowrap">${sum.totalObt} / ${sum.totalMax}</td>
      <td class="px-4 py-3 text-center font-mono font-semibold text-slate-900 whitespace-nowrap">${sum.pct.toFixed(1)}%</td>
      <td class="px-4 py-3 text-center font-bold ${sum.isPass ? "text-[#0f2942]" : "text-rose-700"}">${sum.grade}</td>
      <td class="px-4 py-3 text-center font-mono text-slate-700">${sum.gpa.toFixed(2)}</td>
      <td class="px-4 py-3 text-center whitespace-nowrap">
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
          sum.isPass
            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
            : "bg-rose-50 text-rose-700 border border-rose-200"
        }">
          ${sum.isPass ? "PASS" : `SUPPLY (${sum.failedCount})`}
        </span>
      </td>
      <td class="px-4 py-3 text-right whitespace-nowrap">
        <div class="inline-flex items-center gap-1.5">
          <button type="button" data-action="view" data-id="${student.id}" class="px-2.5 py-1 text-xs font-semibold rounded-md bg-blue-50 text-[#0f2942] hover:bg-blue-100 transition" title="View Marksheet">
            <i class="fa-solid fa-eye mr-1"></i>View
          </button>
          <button type="button" data-action="edit" data-id="${student.id}" class="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-50 text-amber-800 hover:bg-amber-100 transition" title="Edit Student">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button type="button" data-action="delete" data-id="${student.id}" class="px-2.5 py-1 text-xs font-semibold rounded-md bg-rose-50 text-rose-700 hover:bg-rose-100 transition" title="Delete Student">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/* ------------------------------------------------------------------ */
/* Marksheet Editor & Live A4 Preview                                  */
/* ------------------------------------------------------------------ */
function getSelectedStudent() {
  let s = appData.students.find((x) => x.id === selectedStudentId);
  if (!s && appData.students.length > 0) {
    s = appData.students[0];
    selectedStudentId = s.id;
  }
  return s;
}

function syncEditorFromSelected() {
  const s = getSelectedStudent();
  if (!s) return;

  document.getElementById("ed-institution").value = appData.settings.institution;
  document.getElementById("ed-address").value = appData.settings.address;
  document.getElementById("ed-exam-date").value = appData.settings.examDate;
  document.getElementById("ed-pass-marks").value = appData.settings.passPercent;

  document.getElementById("ed-name").value = s.name;
  document.getElementById("ed-father").value = s.fatherName;
  document.getElementById("ed-roll").value = s.rollNo;
  document.getElementById("ed-reg").value = s.regNo;
  document.getElementById("ed-program").value = s.program;
  document.getElementById("ed-session").value = s.session;
  document.getElementById("ed-dob").value = s.dob;
  document.getElementById("ed-attendance").value = s.attendance;

  renderEditorSubjects(s);
}

function renderEditorSubjects(student) {
  const container = document.getElementById("ed-subjects-list");
  container.innerHTML = "";

  student.subjects.forEach((subj, idx) => {
    const row = document.createElement("div");
    row.className = "grid grid-cols-12 gap-1.5 items-center";
    row.innerHTML = `
      <input type="text" data-sidx="${idx}" data-sfield="code" value="${escapeHtml(subj.code)}" class="col-span-2 px-1.5 py-1 text-[11px] font-mono rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#0f2942]" />
      <input type="text" data-sidx="${idx}" data-sfield="name" value="${escapeHtml(subj.name)}" class="col-span-5 px-2 py-1 text-xs rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#0f2942]" />
      <input type="number" min="1" data-sidx="${idx}" data-sfield="max" value="${subj.max}" class="col-span-2 px-1 py-1 text-xs text-center rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#0f2942]" />
      <input type="number" min="0" data-sidx="${idx}" data-sfield="obtained" value="${subj.obtained}" class="col-span-2 px-1 py-1 text-xs text-center rounded border border-slate-300 focus:outline-none focus:ring-1 focus:ring-[#0f2942]" />
      <button type="button" data-sremove="${idx}" class="col-span-1 text-slate-400 hover:text-rose-600 transition text-center" title="Remove">
        <i class="fa-solid fa-xmark pointer-events-none"></i>
      </button>
    `;
    container.appendChild(row);
  });
}

function renderBarcodeSVG(seedStr) {
  const svg = document.getElementById("pv-barcode");
  if (!svg) return;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 100000;
  }
  let bars = "";
  let x = 2;
  while (x < 176) {
    hash = (hash * 17 + 7) % 97;
    const w = (hash % 3) + 1;
    if (hash % 2 === 0 || x < 10 || x > 165) {
      bars += `<rect x="${x}" y="0" width="${w}" height="28" fill="#0f2942"/>`;
    }
    x += w + (hash % 2) + 1;
  }
  svg.innerHTML = bars;
}

function renderMarksheetPreview() {
  const s = getSelectedStudent();
  if (!s) return;

  const idx = appData.students.findIndex((x) => x.id === s.id);
  document.getElementById("student-counter").textContent = `Student ${idx + 1} of ${appData.students.length}`;

  const passPct = Math.min(100, Math.max(1, Number(appData.settings.passPercent) || 40));
  const sum = calculateStudentSummary(s);

  document.getElementById("pv-institution").textContent = appData.settings.institution || "Institution Name";
  document.getElementById("pv-address").textContent = appData.settings.address || "";
  document.getElementById("pv-exam-date").textContent = appData.settings.examDate || "—";
  document.getElementById("pv-serial").textContent = `SR-${s.rollNo}`;
  document.getElementById("pv-pass-pct-label").textContent = passPct;

  document.getElementById("pv-name").textContent = s.name || "—";
  document.getElementById("pv-father").textContent = s.fatherName || "—";
  document.getElementById("pv-roll").textContent = s.rollNo || "—";
  document.getElementById("pv-reg").textContent = s.regNo || "—";
  document.getElementById("pv-program").textContent = s.program || "—";
  document.getElementById("pv-session").textContent = s.session || "—";
  document.getElementById("pv-dob").textContent = s.dob || "—";
  document.getElementById("pv-attendance").textContent = (s.attendance ?? 0) + "%";

  const tbody = document.getElementById("pv-marks-tbody");
  tbody.innerHTML = "";
  s.subjects.forEach((subj, i) => {
    const max = Math.max(1, Number(subj.max) || 100);
    const passMark = Math.ceil((max * passPct) / 100);
    const obt = Math.min(max, Math.max(0, Number(subj.obtained) || 0));
    const pct = (obt / max) * 100;
    const info = getGradeInfo(pct, passPct);
    const passed = pct >= passPct;

    const tr = document.createElement("tr");
    tr.className = i % 2 === 1 ? "bg-slate-50/70" : "bg-white";
    tr.innerHTML = `
      <td class="border border-slate-300 px-2 py-1.5 text-center font-mono text-[11px] text-slate-600">${escapeHtml(subj.code)}</td>
      <td class="border border-slate-300 px-2.5 py-1.5 font-medium text-slate-900">${escapeHtml(subj.name)}</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center font-mono text-slate-700">${max}</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center font-mono text-slate-600">${passMark}</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center font-mono font-bold ${passed ? "text-slate-900" : "text-rose-700"}">${obt}</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center font-mono text-slate-700">${pct.toFixed(1)}%</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center font-bold ${passed ? "text-[#0f2942]" : "text-rose-700"}">${info.grade}</td>
      <td class="border border-slate-300 px-2 py-1.5 text-center">
        <span class="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
          passed ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
        }">
          ${passed ? info.remark : "Fail"}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("pv-tot-max").textContent = sum.totalMax;
  document.getElementById("pv-tot-pass").textContent = sum.totalPass;
  document.getElementById("pv-tot-obt").textContent = sum.totalObt;
  document.getElementById("pv-tot-pct").textContent = sum.pct.toFixed(1) + "%";
  document.getElementById("pv-tot-grade").textContent = sum.grade;
  document.getElementById("pv-tot-status").innerHTML = `<span class="text-[11px] font-extrabold ${sum.isPass ? "text-emerald-700" : "text-rose-700"}">${sum.isPass ? "PASS" : "FAIL"}</span>`;

  document.getElementById("pv-sum-pct").textContent = sum.pct.toFixed(2) + "%";
  document.getElementById("pv-sum-gpa").textContent = sum.gpa.toFixed(2);
  document.getElementById("pv-sum-grade").textContent = sum.grade;

  const statusBox = document.getElementById("pv-sum-status-box");
  const statusText = document.getElementById("pv-sum-status");
  if (sum.isPass) {
    statusBox.className = "col-span-2 border border-emerald-300 rounded p-2 text-center bg-emerald-50 flex flex-col justify-center";
    statusText.className = "text-sm sm:text-base font-black text-emerald-700 tracking-wide";
  } else {
    statusBox.className = "col-span-2 border border-rose-300 rounded p-2 text-center bg-rose-50 flex flex-col justify-center";
    statusText.className = "text-xs sm:text-sm font-black text-rose-700 tracking-wide";
  }
  statusText.textContent = sum.statusText;

  const codeStr = `VER-${s.rollNo}-${sum.totalObt}`;
  const barcodeText = document.getElementById("pv-barcode-text");
  if (barcodeText) barcodeText.textContent = codeStr;
  renderBarcodeSVG(codeStr);
}

/* ------------------------------------------------------------------ */
/* CSV Export                                                          */
/* ------------------------------------------------------------------ */
function exportCSV() {
  const headers = [
    "Roll No", "Registration No", "Student Name", "Father Name", "Program",
    "Session", "Attendance %", "Total Max", "Total Obtained", "Percentage",
    "Grade", "GPA", "Status"
  ];
  const rows = appData.students.map((s) => {
    const sum = calculateStudentSummary(s);
    return [
      s.rollNo, s.regNo, s.name, s.fatherName, s.program, s.session, s.attendance,
      sum.totalMax, sum.totalObt, sum.pct.toFixed(2), sum.grade, sum.gpa.toFixed(2), sum.statusText
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "class_marksheet_summary_2026.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Exported class result to CSV.");
}

/* ------------------------------------------------------------------ */
/* Event Bindings                                                      */
/* ------------------------------------------------------------------ */
function bindEvents() {
  document.getElementById("nav-brand").addEventListener("click", () => switchView("dashboard"));
  document.getElementById("btn-nav-dashboard").addEventListener("click", () => switchView("dashboard"));
  document.getElementById("btn-nav-marksheet").addEventListener("click", () => switchView("marksheet"));

  document.getElementById("btn-add-student").addEventListener("click", () => {
    const nextId = appData.students.reduce((m, s) => Math.max(m, s.id), 0) + 1;
    const num = 100 + nextId;
    const newStudent = {
      id: nextId,
      rollNo: `2026-CS-${num}`,
      regNo: `REG-25-${1000 + nextId}`,
      name: "New Student",
      fatherName: "Guardian Name",
      program: "BS Computer Science",
      session: "2025-2026",
      dob: "01 Jan 2005",
      attendance: 85,
      subjects: buildSubjects([70, 70, 70, 70, 70, 70])
    };
    appData.students.push(newStudent);
    selectedStudentId = nextId;
    saveToStorage();
    switchView("marksheet");
    showToast("New student created. Edit details on the left.");
  });

  document.getElementById("btn-export-csv").addEventListener("click", exportCSV);

  document.getElementById("search-input").addEventListener("input", renderDashboard);
  document.getElementById("filter-select").addEventListener("change", renderDashboard);
  document.getElementById("sort-select").addEventListener("change", renderDashboard);

  document.getElementById("btn-reset-data").addEventListener("click", () => {
    appData = {
      settings: { ...DEFAULT_SETTINGS },
      students: JSON.parse(JSON.stringify(SAMPLE_STUDENTS))
    };
    selectedStudentId = appData.students[0].id;
    saveToStorage();
    renderDashboard();
    showToast("15 sample student records restored.");
  });

  document.getElementById("directory-tbody").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === "view" || action === "edit") {
      selectedStudentId = id;
      editorVisible = true;
      document.getElementById("editor-column").classList.remove("hidden");
      document.getElementById("preview-column").classList.add("lg:col-span-7");
      document.getElementById("preview-column").classList.remove("lg:col-span-12");
      document.getElementById("toggle-editor-label").textContent = "Hide Editor";
      switchView("marksheet");
    } else if (action === "delete") {
      if (appData.students.length <= 1) {
        showToast("At least one student must remain.");
        return;
      }
      appData.students = appData.students.filter((s) => s.id !== id);
      if (selectedStudentId === id) selectedStudentId = appData.students[0].id;
      saveToStorage();
      renderDashboard();
      showToast("Student deleted.");
    }
  });

  document.getElementById("btn-prev-student").addEventListener("click", () => {
    const idx = appData.students.findIndex((s) => s.id === selectedStudentId);
    if (idx > 0) {
      selectedStudentId = appData.students[idx - 1].id;
      syncEditorFromSelected();
      renderMarksheetPreview();
    }
  });

  document.getElementById("btn-next-student").addEventListener("click", () => {
    const idx = appData.students.findIndex((s) => s.id === selectedStudentId);
    if (idx < appData.students.length - 1) {
      selectedStudentId = appData.students[idx + 1].id;
      syncEditorFromSelected();
      renderMarksheetPreview();
    }
  });

  document.getElementById("btn-toggle-editor").addEventListener("click", () => {
    editorVisible = !editorVisible;
    const ed = document.getElementById("editor-column");
    const pv = document.getElementById("preview-column");
    const lbl = document.getElementById("toggle-editor-label");
    if (editorVisible) {
      ed.classList.remove("hidden");
      pv.classList.add("lg:col-span-7");
      pv.classList.remove("lg:col-span-12");
      lbl.textContent = "Hide Editor";
    } else {
      ed.classList.add("hidden");
      pv.classList.remove("lg:col-span-7");
      pv.classList.add("lg:col-span-12");
      lbl.textContent = "Show Editor";
    }
  });

  document.getElementById("btn-print-marksheet").addEventListener("click", () => window.print());

  const settingFields = {
    "ed-institution": "institution",
    "ed-address": "address",
    "ed-exam-date": "examDate",
    "ed-pass-marks": "passPercent"
  };
  Object.entries(settingFields).forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      appData.settings[key] = e.target.value;
      saveToStorage();
      renderMarksheetPreview();
    });
  });

  const studentFields = {
    "ed-name": "name",
    "ed-father": "fatherName",
    "ed-roll": "rollNo",
    "ed-reg": "regNo",
    "ed-program": "program",
    "ed-session": "session",
    "ed-dob": "dob",
    "ed-attendance": "attendance"
  };
  Object.entries(studentFields).forEach(([id, key]) => {
    document.getElementById(id).addEventListener("input", (e) => {
      const s = getSelectedStudent();
      if (!s) return;
      s[key] = e.target.value;
      saveToStorage();
      renderMarksheetPreview();
    });
  });

  document.getElementById("ed-subjects-list").addEventListener("input", (e) => {
    const s = getSelectedStudent();
    const idx = e.target.dataset.sidx;
    const field = e.target.dataset.sfield;
    if (!s || idx === undefined || !field) return;
    s.subjects[idx][field] = e.target.value;
    saveToStorage();
    renderMarksheetPreview();
  });

  document.getElementById("ed-subjects-list").addEventListener("click", (e) => {
    const s = getSelectedStudent();
    const rem = e.target.dataset.sremove;
    if (!s || rem === undefined) return;
    s.subjects.splice(Number(rem), 1);
    saveToStorage();
    renderEditorSubjects(s);
    renderMarksheetPreview();
  });

  document.getElementById("btn-add-subject").addEventListener("click", () => {
    const s = getSelectedStudent();
    if (!s) return;
    s.subjects.push({ code: "NEW-101", name: "New Subject", max: 100, obtained: 0 });
    saveToStorage();
    renderEditorSubjects(s);
    renderMarksheetPreview();
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadFromStorage();
  bindEvents();
  switchView("dashboard");
});