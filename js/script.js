// =========================================================
// AttendGrade - Simple JavaScript (HTML5, CSS3, Basic JS)
// =========================================================

// Default sample data stored in browser localStorage
let defaultSubjects = [
  { id: 1, name: "Web Development", attended: 18, total: 21, target: 75 },
  { id: 2, name: "Digital Logic Design", attended: 16, total: 20, target: 75 },
  { id: 3, name: "Multivariable Calculus", attended: 14, total: 20, target: 75 },
  { id: 4, name: "Python Programming", attended: 19, total: 22, target: 75 }
];

let defaultHistory = [
  { id: 1, semester: "Semester 1 (Sample)", credits: 18, sgpa: 8.78 }
];

// Load and Save Subjects in localStorage
function getSubjects() {
  let data = localStorage.getItem("ag_subjects");
  if (data === null) {
    localStorage.setItem("ag_subjects", JSON.stringify(defaultSubjects));
    return defaultSubjects;
  }
  return JSON.parse(data);
}

function saveSubjects(subjects) {
  localStorage.setItem("ag_subjects", JSON.stringify(subjects));
}

// Load and Save SGPA History in localStorage
function getHistory() {
  let data = localStorage.getItem("ag_history");
  if (data === null) {
    localStorage.setItem("ag_history", JSON.stringify(defaultHistory));
    return defaultHistory;
  }
  return JSON.parse(data);
}

function saveHistory(historyList) {
  localStorage.setItem("ag_history", JSON.stringify(historyList));
}

// Mobile Menu Toggle
function setupMenu() {
  let menuBtn = document.getElementById("menuBtn");
  let navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("show");
    });
  }
}

// ---------------------------------------------------------
// Core 75% Attendance Formula Function
// ---------------------------------------------------------
function getAttendanceMessage(attended, total, target) {
  let percent = (attended / total) * 100;
  let message = "";
  let isSafe = false;

  if (percent >= target) {
    isSafe = true;
    let canMiss = Math.floor((100 * attended - target * total) / target);
    if (canMiss > 0) {
      message = "Safe: You can miss up to " + canMiss + " more class(es).";
    } else {
      message = "On border: Attend the next class to stay above " + target + "%.";
    }
  } else {
    isSafe = false;
    let classesNeeded = Math.ceil((target * total - 100 * attended) / (100 - target));
    message = "Shortage: Attend the next " + classesNeeded + " class(es) in a row to reach " + target + "%.";
  }

  return {
    percent: percent,
    isSafe: isSafe,
    message: message
  };
}

// ---------------------------------------------------------
// PAGE 1: Home Dashboard
// ---------------------------------------------------------
function loadHomeStats() {
  let overallEl = document.getElementById("homeOverall");
  if (!overallEl) {
    return;
  }

  let subjects = getSubjects();
  let historyList = getHistory();

  let sumAttended = 0;
  let sumTotal = 0;
  let shortageCount = 0;

  for (let i = 0; i < subjects.length; i++) {
    sumAttended = sumAttended + subjects[i].attended;
    sumTotal = sumTotal + subjects[i].total;
    let pct = (subjects[i].attended / subjects[i].total) * 100;
    if (pct < subjects[i].target) {
      shortageCount = shortageCount + 1;
    }
  }

  let overallPercent = 0;
  if (sumTotal > 0) {
    overallPercent = (sumAttended / sumTotal) * 100;
  }

  let totalCredits = 0;
  let weightedSum = 0;
  for (let j = 0; j < historyList.length; j++) {
    totalCredits = totalCredits + historyList[j].credits;
    weightedSum = weightedSum + (historyList[j].credits * historyList[j].sgpa);
  }
  let cgpa = totalCredits > 0 ? (weightedSum / totalCredits) : 0;

  overallEl.textContent = overallPercent.toFixed(1) + "%";
  document.getElementById("homeSubjects").textContent = subjects.length;
  document.getElementById("homeShortage").textContent = shortageCount;
  document.getElementById("homeCgpa").textContent = cgpa.toFixed(2);
}

// ---------------------------------------------------------
// PAGE 2: Attendance Tracker
// ---------------------------------------------------------
function renderSubjects() {
  let container = document.getElementById("subjectList");
  if (!container) {
    return;
  }

  let subjects = getSubjects();
  container.innerHTML = "";

  if (subjects.length === 0) {
    container.innerHTML = "<p>No subjects added yet. Use the form above to add a subject.</p>";
    return;
  }

  for (let i = 0; i < subjects.length; i++) {
    let sub = subjects[i];
    let info = getAttendanceMessage(sub.attended, sub.total, sub.target);
    let badgeClass = info.isSafe ? "badge-safe" : "badge-danger";
    let fillClass = info.isSafe ? "safe" : "danger";
    let barWidth = info.percent > 100 ? 100 : info.percent;

    let cardHTML =
      '<article class="subject-card">' +
      '  <div class="subject-header">' +
      '    <h3>' + sub.name + '</h3>' +
      '    <span class="badge ' + badgeClass + '">' + info.percent.toFixed(1) + '%</span>' +
      '  </div>' +
      '  <p>Attended: <strong>' + sub.attended + '</strong> / ' + sub.total + ' (Target: ' + sub.target + '%)</p>' +
      '  <div class="progress-bar"><div class="progress-fill ' + fillClass + '" style="width:' + barWidth + '%"></div></div>' +
      '  <p>' + info.message + '</p>' +
      '  <div class="card-actions">' +
      '    <button type="button" class="btn btn-green" onclick="markAttended(' + sub.id + ')">+ Attended</button>' +
      '    <button type="button" class="btn btn-red" onclick="markMissed(' + sub.id + ')">+ Missed</button>' +
      '    <button type="button" class="btn btn-gray" onclick="deleteSubject(' + sub.id + ')">Delete</button>' +
      '  </div>' +
      '</article>';

    container.innerHTML = container.innerHTML + cardHTML;
  }
}

function markAttended(id) {
  let subjects = getSubjects();
  for (let i = 0; i < subjects.length; i++) {
    if (subjects[i].id === id) {
      subjects[i].attended = subjects[i].attended + 1;
      subjects[i].total = subjects[i].total + 1;
    }
  }
  saveSubjects(subjects);
  renderSubjects();
}

function markMissed(id) {
  let subjects = getSubjects();
  for (let i = 0; i < subjects.length; i++) {
    if (subjects[i].id === id) {
      subjects[i].total = subjects[i].total + 1;
    }
  }
  saveSubjects(subjects);
  renderSubjects();
}

function deleteSubject(id) {
  let subjects = getSubjects();
  let updated = subjects.filter(function (item) {
    return item.id !== id;
  });
  saveSubjects(updated);
  renderSubjects();
}

function setupAttendanceForms() {
  let addForm = document.getElementById("addSubjectForm");
  if (addForm) {
    addForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let name = document.getElementById("subName").value.trim();
      let attended = parseInt(document.getElementById("subAttended").value, 10);
      let total = parseInt(document.getElementById("subTotal").value, 10);
      let target = parseInt(document.getElementById("subTarget").value, 10);
      let errorEl = document.getElementById("attError");

      if (name === "") {
        errorEl.textContent = "Please enter a subject name.";
        return;
      }
      if (isNaN(attended) || isNaN(total) || attended < 0 || total <= 0 || attended > total) {
        errorEl.textContent = "Please enter valid numbers (Attended cannot be greater than Total).";
        return;
      }
      if (isNaN(target) || target < 50 || target > 95) {
        errorEl.textContent = "Target percentage must be between 50 and 95.";
        return;
      }

      errorEl.textContent = "";
      let subjects = getSubjects();
      let newSubject = {
        id: Math.floor(Math.random() * 100000),
        name: name,
        attended: attended,
        total: total,
        target: target
      };
      subjects.push(newSubject);
      saveSubjects(subjects);
      addForm.reset();
      document.getElementById("subTarget").value = 75;
      renderSubjects();
    });
  }

  let quickForm = document.getElementById("quickCheckForm");
  if (quickForm) {
    quickForm.addEventListener("submit", function (event) {
      event.preventDefault();

      let attended = parseInt(document.getElementById("qAttended").value, 10);
      let total = parseInt(document.getElementById("qTotal").value, 10);
      let target = parseInt(document.getElementById("qTarget").value, 10);
      let resultEl = document.getElementById("quickResult");

      if (isNaN(attended) || isNaN(total) || attended < 0 || total <= 0 || attended > total) {
        resultEl.textContent = "Invalid input: Attended classes must be between 0 and Total classes.";
        return;
      }
      if (isNaN(target) || target < 50 || target > 95) {
        target = 75;
      }

      let info = getAttendanceMessage(attended, total, target);
      resultEl.innerHTML = "<strong>Attendance: " + info.percent.toFixed(2) + "%</strong><br>" + info.message;
    });
  }
}

// ---------------------------------------------------------
// PAGE 3: SGPA & CGPA Calculator
// ---------------------------------------------------------
function addCourseRow(courseName, credits, gradeValue) {
  let rowsDiv = document.getElementById("courseRows");
  if (!rowsDiv) {
    return;
  }

  let row = document.createElement("div");
  row.className = "course-row";
  row.innerHTML =
    '<input type="text" class="course-name" placeholder="Course Name" value="' + courseName + '">' +
    '<input type="number" class="course-credits" min="1" max="10" value="' + credits + '">' +
    '<select class="course-grade">' +
    '  <option value="10">O (10)</option>' +
    '  <option value="9">A+ (9)</option>' +
    '  <option value="8">A (8)</option>' +
    '  <option value="7">B+ (7)</option>' +
    '  <option value="6">B (6)</option>' +
    '  <option value="5">C (5)</option>' +
    '  <option value="4">P (4)</option>' +
    '  <option value="0">F (0)</option>' +
    '</select>' +
    '<button type="button" class="btn btn-red" onclick="removeCourseRow(this)">Remove</button>';

  rowsDiv.appendChild(row);
  let selectBox = row.querySelector(".course-grade");
  selectBox.value = String(gradeValue);
}

function removeCourseRow(button) {
  let rowsDiv = document.getElementById("courseRows");
  if (rowsDiv.children.length > 1) {
    button.parentElement.remove();
  } else {
    alert("At least one course row is required.");
  }
}

let calculatedSgpa = 0;
let calculatedCredits = 0;

function calculateSGPA() {
  let creditInputs = document.querySelectorAll(".course-credits");
  let gradeInputs = document.querySelectorAll(".course-grade");
  let resultBox = document.getElementById("sgpaResult");

  let totalCredits = 0;
  let totalPoints = 0;

  for (let i = 0; i < creditInputs.length; i++) {
    let credits = parseFloat(creditInputs[i].value);
    let grade = parseFloat(gradeInputs[i].value);
    if (!isNaN(credits) && credits > 0) {
      totalCredits = totalCredits + credits;
      totalPoints = totalPoints + (credits * grade);
    }
  }

  if (totalCredits === 0) {
    resultBox.textContent = "Please enter valid credits greater than 0.";
    return;
  }

  calculatedSgpa = totalPoints / totalCredits;
  calculatedCredits = totalCredits;
  let approxPercent = calculatedSgpa * 9.5;

  resultBox.innerHTML =
    "<strong>Your SGPA: " + calculatedSgpa.toFixed(2) + " / 10.00</strong><br>" +
    "Total Credits: " + totalCredits + " | Approximate Percentage: " + approxPercent.toFixed(1) + "%";
}

function saveSemesterResult() {
  calculateSGPA();
  if (calculatedCredits === 0) {
    return;
  }

  let labelInput = document.getElementById("semesterName");
  let label = labelInput.value.trim();
  if (label === "") {
    label = "Semester " + (getHistory().length + 1);
  }

  let historyList = getHistory();
  historyList.push({
    id: Math.floor(Math.random() * 100000),
    semester: label,
    credits: calculatedCredits,
    sgpa: Number(calculatedSgpa.toFixed(2))
  });
  saveHistory(historyList);
  labelInput.value = "";
  alert("Saved " + label + " (SGPA: " + calculatedSgpa.toFixed(2) + ") to Scale & History page!");
}

function setupCgpaPage() {
  let rowsDiv = document.getElementById("courseRows");
  if (!rowsDiv) {
    return;
  }

  // Load 5 default first-year courses
  addCourseRow("Web Development", 4, 9);
  addCourseRow("Python Programming", 4, 9);
  addCourseRow("Digital Logic Design", 4, 8);
  addCourseRow("Multivariable Calculus", 4, 8);
  addCourseRow("Engineering Physics Lab", 2, 10);

  let addBtn = document.getElementById("addRowBtn");
  addBtn.addEventListener("click", function () {
    addCourseRow("", 3, 8);
  });

  let calcBtn = document.getElementById("calcSgpaBtn");
  calcBtn.addEventListener("click", calculateSGPA);

  let saveBtn = document.getElementById("saveSemBtn");
  saveBtn.addEventListener("click", saveSemesterResult);

  let cgpaForm = document.getElementById("cgpaForm");
  cgpaForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let prevCgpa = parseFloat(document.getElementById("prevCgpa").value);
    let prevCred = parseFloat(document.getElementById("prevCred").value);
    let currSgpa = parseFloat(document.getElementById("currSgpa").value);
    let currCred = parseFloat(document.getElementById("currCred").value);
    let out = document.getElementById("cgpaResult");

    if (isNaN(prevCgpa) || isNaN(prevCred) || isNaN(currSgpa) || isNaN(currCred)) {
      out.textContent = "Please fill in all four numeric fields.";
      return;
    }
    if (prevCgpa < 0 || prevCgpa > 10 || currSgpa < 0 || currSgpa > 10 || prevCred < 0 || currCred <= 0) {
      out.textContent = "CGPA/SGPA must be between 0 and 10, and credits must be valid.";
      return;
    }

    let finalCgpa = ((prevCgpa * prevCred) + (currSgpa * currCred)) / (prevCred + currCred);
    out.innerHTML =
      "<strong>Updated CGPA: " + finalCgpa.toFixed(2) + " / 10.00</strong> (Total Credits: " + (prevCred + currCred) + ")";
  });
}

// ---------------------------------------------------------
// PAGE 4: Scale & Saved History
// ---------------------------------------------------------
function renderHistory() {
  let tbody = document.getElementById("historyBody");
  if (!tbody) {
    return;
  }

  let historyList = getHistory();
  tbody.innerHTML = "";

  if (historyList.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">No saved semesters yet. Save a result on the SGPA &amp; CGPA page.</td></tr>';
    return;
  }

  for (let i = 0; i < historyList.length; i++) {
    let item = historyList[i];
    let rowHTML =
      "<tr>" +
      "  <td>" + item.semester + "</td>" +
      "  <td>" + item.credits + "</td>" +
      "  <td><strong>" + item.sgpa.toFixed(2) + "</strong></td>" +
      '  <td><button type="button" class="btn btn-red" onclick="deleteHistory(' + item.id + ')">Delete</button></td>' +
      "</tr>";
    tbody.innerHTML = tbody.innerHTML + rowHTML;
  }
}

function deleteHistory(id) {
  let historyList = getHistory();
  let updated = historyList.filter(function (item) {
    return item.id !== id;
  });
  saveHistory(updated);
  renderHistory();
}

// Run setup when page finishes loading
document.addEventListener("DOMContentLoaded", function () {
  setupMenu();
  loadHomeStats();
  renderSubjects();
  setupAttendanceForms();
  setupCgpaPage();
  renderHistory();
});
