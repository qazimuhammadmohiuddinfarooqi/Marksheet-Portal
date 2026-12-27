Student Marksheet & Result Management System

A responsive, print-ready Student Marksheet & Result Management System built with HTML, CSS, and vanilla JavaScript. It combines a class-wide result summary dashboard with a live-editable official A4 marksheet generator—no backend or build step required.

🌐 Live Demo

Hosted Application: https://qazimuhammadmohiuddinfarooqi.github.io/Marksheet-Portal/

✨ Features

Class Summary Dashboard

Real-time KPI cards: Total Students, Pass Rate, Class Average, and Class Topper.

Instant search by Student Name or Roll Number.

Filter by status (All Students, Passed Only, Failed / Supply Only, Grade A+ / A Only).

Sort by Roll No (Asc), Percentage (High → Low / Low → High), or Name (A → Z).

15 Pre-loaded Sample Records

Comes ready with 15 realistic student records (including both pass and supply/fail cases) for immediate testing and demonstration.

One-click Reset 15 Sample Records button to restore defaults anytime.

Official A4 Marksheet Preview & Live Editor

Two-panel split workspace: live editor on the left, official bordered A4 transcript on the right (with watermark, corner accents, institutional crest, signatures, and deterministic verification barcode SVG).

Toggle editor visibility for full-width preview.

Prev / Next navigation between student marksheets.

Add or remove subjects dynamically for any student.

Automatic Grading & Calculations

Calculates subject-wise percentage, pass/fail remarks, grand totals, overall aggregate percentage, 4.0 GPA/CGPA, final grade, and supply count.

Configurable minimum passing percentage per subject.

Persistence & Export

All edits automatically save to the browser's localStorage.

Export CSV: Download the full class result summary as a .csv spreadsheet.

Print / Save PDF: Dedicated @media print stylesheet outputs only the clean A4 marksheet.

📁 File Structure

marksheet-system/
├── index.html   # Main application markup (dashboard, editor, A4 preview)
├── style.css    # Custom styling, certificate borders, watermark, and A4 print rules
├── script.js    # 15 sample records, GPA/grade engine, localStorage, CSV export, UI logic
└── README.md    # Project documentation


🚀 Getting Started

Place index.html, style.css, and script.js inside the same folder.

Open index.html in any modern web browser (Chrome, Edge, Firefox, Safari).

Use the top navigation bar to switch between All Students (dashboard) and Marksheet Preview, add new students, or export results to CSV.

Click Print / Save PDF inside the marksheet view to export a clean A4 PDF.

Note: Tailwind CSS, FontAwesome icons, and Google Fonts are loaded via CDN in index.html, so an internet connection is recommended for the best visual appearance.

🛠️ Customization

Institution & Exam Details: Edit directly inside the Marksheet Preview editor panel, or update DEFAULT_SETTINGS in script.js.

Sample Students: Modify the SAMPLE_STUDENTS array in script.js to change default names, roll numbers, or marks.

Grading Scale: Adjust grade thresholds and GPA points inside the getGradeInfo() function in script.js.

Colors & Print Margins: Customize CSS variables (--navy, --gold) and @page rules inside style.css.

🧰 Tech Stack

HTML5

CSS3 + Tailwind CSS (CDN)

Vanilla JavaScript (ES6+)

Browser APIs: localStorage, Blob/Download (CSV), SVG, Print API (window.print())
