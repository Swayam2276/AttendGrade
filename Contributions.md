# Team Contributions — AttendGrade

**Project Title:** AttendGrade — A Responsive Student Attendance & CGPA Calculator Website  
**Course:** Web Development (`2026FSWD100`)  
**Section:** 57 | **Academic Session:** 2026–2027  
**Institution:** School of Computer Science Engineering and Technology, Bennett University  
**Faculty:** Dr. Himanshu Sharma  

---

## Team Overview

| Member | Enrollment ID | Role | Primary Files Owned |
| :--- | :--- | :--- | :--- |
| **Swayam** *(Leader)* | `S26CSEU3364` | Planning, Home Page, Integration & Report | `index.html`, `js/script.js` *(dashboard & storage helpers)*, Project Report |
| **Rajiv Ranjan** | `S26CSEU3340` | Attendance Tracker Module | `attendance.html`, `js/script.js` *(75% math & attendance CRUD)* |
| **Sourav Balhara** | `S26CSEU3354` | SGPA & CGPA Calculator Module | `cgpa.html`, `js/script.js` *(dynamic rows, SGPA/CGPA logic)* |
| **Abhav Thapar** | `S26CSEU3356` | CSS3 Styling, Scale Page & Testing | `css/style.css`, `scale.html`, `js/script.js` *(history table)* |

---

## Detailed Member Contributions

### 1. Swayam (`S26CSEU3364`) — Team Leader
* Planned the overall 4-page architecture and folder organization (`index.html`, `attendance.html`, `cgpa.html`, `scale.html`, `css/style.css`, `js/script.js`).
* Built `index.html`, including the hero banner, navigation shell, formula guides, and 4 live summary cards.
* Implemented shared `localStorage` helpers (`getSubjects()`, `saveSubjects()`, `getHistory()`, `saveHistory()`), mobile menu toggle (`setupMenu()`), and `loadHomeStats()` in `js/script.js`.
* Handled final ZIP packaging, GitHub repository setup, and compiled the final project report.

### 2. Rajiv Ranjan (`S26CSEU3340`) — Attendance Tracker Module
* Built `attendance.html` with the Add Subject form, subject progress card layout, and Quick One-Time Attendance Check form.
* Implemented the 75% attendance projection math inside `getAttendanceMessage()` (`Math.ceil` for consecutive classes needed and `Math.floor` for safe skips).
* Built `renderSubjects()`, `markAttended()`, `markMissed()`, `deleteSubject()`, and inline form validation inside `setupAttendanceForms()`.

### 3. Sourav Balhara (`S26CSEU3354`) — SGPA & CGPA Calculator Module
* Built `cgpa.html` featuring the Semester SGPA Calculator and Cumulative CGPA Updater.
* Implemented dynamic DOM row creation and removal via `addCourseRow()` and `removeCourseRow()`.
* Developed weighted 10-point grade calculation (`calculateSGPA()`), semester saving (`saveSemesterResult()`), and cumulative CGPA validation inside `setupCgpaPage()`.

### 4. Abhav Thapar (`S26CSEU3356`) — CSS3 Styling, Scale Page & Testing
* Authored `css/style.css` using CSS Box Model, Flexbox navigation/action bars, CSS Grid layouts, color-coded progress bars, and `@media (max-width: 768px)` responsiveness.
* Built `scale.html` containing the Saved Semester History table and standard 10-point university grading scale.
* Implemented `renderHistory()` and `deleteHistory()` in `js/script.js` and verified all desktop and 375 px mobile test cases.

---

## Shared Integration & Quality Review
All four members reviewed the integrated HTML5, CSS3, and JavaScript files in Chrome and Safari, tested mobile responsiveness at 375 px width, verified `localStorage` persistence across page reloads, and prepared individual code walkthroughs for the viva.