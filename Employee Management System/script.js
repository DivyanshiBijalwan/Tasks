// StaffDesk - Employee Management System
// Features: add, view, edit, delete, search, filter, sort, status change, localStorage

var STORAGE_KEY = "staffdesk_team_v2";

var departments = ["Accounts", "Engineering", "HR", "Marketing", "Operations", "Sales"];
var avatarColors = ["#3d6b8f", "#8f5a3d", "#4f8f6a", "#8a4f8f", "#b7791f", "#5a6f8f"];

// sample data so the page is not empty the first time
var sampleEmployees = [
  { id: "e1", name: "Divyanshi", role: "Frontend Developer", email: "divyanshi@example.com", phone: "9876500011", dept: "Engineering", salary: 42000, joined: "2024-07-01", status: "Working", created: 8 },
  { id: "e2", name: "Mayank", role: "Sales Executive", email: "mayank@example.com", phone: "9876500022", dept: "Sales", salary: 32000, joined: "2023-11-12", status: "Working", created: 7 },
  { id: "e3", name: "Anjali", role: "HR Executive", email: "anjali@example.com", phone: "9876500033", dept: "HR", salary: 30000, joined: "2024-02-19", status: "Working", created: 6 },
  { id: "e4", name: "Payal", role: "Accountant", email: "payal@example.com", phone: "9876500044", dept: "Accounts", salary: 28000, joined: "2025-03-03", status: "On leave", created: 5 },
  { id: "e5", name: "Kunal", role: "Operations Lead", email: "kunal@example.com", phone: "9876500055", dept: "Operations", salary: 48000, joined: "2022-08-22", status: "Working", created: 4 },
  { id: "e6", name: "Kartikay", role: "Digital Marketer", email: "kartikay@example.com", phone: "9876500066", dept: "Marketing", salary: 34000, joined: "2024-10-14", status: "Working", created: 3 },
  { id: "e7", name: "Gaurav", role: "Backend Developer", email: "gaurav@example.com", phone: "9876500077", dept: "Engineering", salary: 46000, joined: "2023-05-08", status: "Working", created: 2 },
  { id: "e8", name: "Deepak", role: "Office Manager", email: "deepak@example.com", phone: "9876500088", dept: "Operations", salary: 38000, joined: "2022-01-17", status: "On leave", created: 1 }
];

var employees = loadEmployees();
var deleteId = null;

// ---------- get elements ----------
var grid = document.getElementById("grid");
var deptList = document.getElementById("deptList");
var currentDept = "all";
var emptyBox = document.getElementById("empty");
var countText = document.getElementById("count");
var searchInput = document.getElementById("search");
var statusFilter = document.getElementById("statusFilter");
var sortBy = document.getElementById("sortBy");

var form = document.getElementById("empForm");
var fields = {
  id: document.getElementById("empId"),
  name: document.getElementById("fName"),
  role: document.getElementById("fRole"),
  email: document.getElementById("fEmail"),
  phone: document.getElementById("fPhone"),
  dept: document.getElementById("fDept"),
  salary: document.getElementById("fSalary"),
  joined: document.getElementById("fJoin"),
  status: document.getElementById("fStatus")
};

// ---------- localStorage ----------
function loadEmployees() {
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      var list = JSON.parse(saved);
      if (Array.isArray(list)) return list;
    }
  } catch (e) {
    // storage blocked or broken data, start with the samples
  }
  return sampleEmployees.slice();
}

function saveEmployees() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  } catch (e) {
    showToast("Could not save in this browser");
  }
}

// ---------- small helpers ----------
function makeId() {
  return "e" + Date.now() + "-" + Math.floor(Math.random() * 1000);
}

function initials(name) {
  var parts = name.trim().split(/\s+/);
  var text = parts[0].charAt(0);
  if (parts.length > 1) text += parts[parts.length - 1].charAt(0);
  return text.toUpperCase();
}

function colorFor(name) {
  var total = 0;
  for (var i = 0; i < name.length; i++) total += name.charCodeAt(i);
  return avatarColors[total % avatarColors.length];
}

function formatMoney(n) {
  return "Rs. " + Number(n).toLocaleString("en-IN");
}

function formatDate(d) {
  if (!d) return "-";
  var parts = d.split("-");
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return parts[2] + " " + months[Number(parts[1]) - 1] + " " + parts[0];
}

// makes text safe before putting it in innerHTML
function safe(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

var toastTimer;
function showToast(message) {
  var t = document.getElementById("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    t.classList.remove("show");
  }, 2200);
}

// ---------- filters ----------
function fillDepartmentOptions() {
  var formHtml = '<option value="">Select department</option>';
  for (var i = 0; i < departments.length; i++) {
    formHtml += "<option>" + departments[i] + "</option>";
  }
  fields.dept.innerHTML = formHtml;
}

function getVisibleEmployees() {
  var text = searchInput.value.trim().toLowerCase();
  var dept = currentDept;
  var status = statusFilter.value;

  var list = employees.filter(function (e) {
    var matchText =
      e.name.toLowerCase().indexOf(text) !== -1 ||
      e.role.toLowerCase().indexOf(text) !== -1 ||
      e.email.toLowerCase().indexOf(text) !== -1;
    var matchDept = dept === "all" || e.dept === dept;
    var matchStatus = status === "all" || e.status === status;
    return matchText && matchDept && matchStatus;
  });

  var how = sortBy.value;
  list.sort(function (a, b) {
    if (how === "name") return a.name.localeCompare(b.name);
    if (how === "salary") return b.salary - a.salary;
    if (how === "joined") return a.joined.localeCompare(b.joined);
    return b.created - a.created; // newest first
  });

  return list;
}

// ---------- draw the page ----------
function render() {
  var list = getVisibleEmployees();
  var html = "";

  for (var i = 0; i < list.length; i++) {
    var e = list[i];
    var dot = e.status === "Working" ? "on" : "off";
    html +=
      '<article class="card">' +
      '<div class="card-top">' +
      '<span class="avatar" style="background:' + colorFor(e.name) + '">' + safe(initials(e.name)) + "</span>" +
      '<button class="state ' + dot + '" data-action="toggle" data-id="' + e.id + '" title="Click to change status">' +
      '<i></i>' + e.status + "</button></div>" +
      "<h3>" + safe(e.name) + "</h3>" +
      '<p class="role">' + safe(e.role) + "</p>" +
      '<p class="chip">' + safe(e.dept) + "</p>" +
      '<div class="meta"><span>' + formatMoney(e.salary) + "/mo</span><span>Since " + formatDate(e.joined) + "</span></div>" +
      '<div class="card-actions">' +
      '<button data-action="view" data-id="' + e.id + '">View</button>' +
      '<button data-action="edit" data-id="' + e.id + '">Edit</button>' +
      '<button class="del" data-action="delete" data-id="' + e.id + '">Delete</button>' +
      "</div></article>";
  }

  grid.innerHTML = html;
  emptyBox.hidden = list.length > 0;
  countText.textContent = list.length + " of " + employees.length + " people";
  updateSummary();
  drawDepartments();
}

// left sidebar list of departments with how many people are in each
function drawDepartments() {
  var html = '<button class="dept' + (currentDept === "all" ? " active" : "") + '" data-dept="all">' +
    "<span>Everyone</span><b>" + employees.length + "</b></button>";
  for (var i = 0; i < departments.length; i++) {
    var d = departments[i];
    var n = 0;
    for (var j = 0; j < employees.length; j++) {
      if (employees[j].dept === d) n++;
    }
    html += '<button class="dept' + (currentDept === d ? " active" : "") + '" data-dept="' + d + '">' +
      "<span>" + d + "</span><b>" + n + "</b></button>";
  }
  deptList.innerHTML = html;
}

function updateSummary() {
  var working = 0, payroll = 0;
  for (var i = 0; i < employees.length; i++) {
    if (employees[i].status === "Working") working++;
    payroll += Number(employees[i].salary);
  }
  document.getElementById("summary").textContent =
    working + " working, " + (employees.length - working) + " on leave. Monthly payroll " + formatMoney(payroll) + ".";
}

// ---------- modals ----------
function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

function clearErrors() {
  var errs = document.querySelectorAll(".err");
  for (var i = 0; i < errs.length; i++) errs[i].textContent = "";
  var bad = document.querySelectorAll(".bad");
  for (var j = 0; j < bad.length; j++) bad[j].classList.remove("bad");
}

function openAddForm() {
  form.reset();
  clearErrors();
  fields.id.value = "";
  fields.status.value = "Working";
  document.getElementById("formTitle").textContent = "Add employee";
  document.getElementById("saveBtn").textContent = "Save employee";
  openModal("formModal");
  fields.name.focus();
}

function openEditForm(id) {
  var e = findById(id);
  if (!e) return;
  clearErrors();
  fields.id.value = e.id;
  fields.name.value = e.name;
  fields.role.value = e.role;
  fields.email.value = e.email;
  fields.phone.value = e.phone;
  fields.dept.value = e.dept;
  fields.salary.value = e.salary;
  fields.joined.value = e.joined;
  fields.status.value = e.status;
  document.getElementById("formTitle").textContent = "Edit employee";
  document.getElementById("saveBtn").textContent = "Update employee";
  openModal("formModal");
}

function openView(id) {
  var e = findById(id);
  if (!e) return;
  document.getElementById("viewBody").innerHTML =
    '<div class="detail-top">' +
    '<span class="avatar" style="background:' + colorFor(e.name) + '">' + safe(initials(e.name)) + "</span>" +
    "<div><h3>" + safe(e.name) + "</h3><p>" + safe(e.role) + "</p></div></div>" +
    '<div class="detail-list">' +
    "<div><small>Department</small><b>" + safe(e.dept) + "</b></div>" +
    "<div><small>Status</small><b>" + e.status + "</b></div>" +
    "<div><small>Email</small><b>" + safe(e.email) + "</b></div>" +
    "<div><small>Phone</small><b>" + safe(e.phone) + "</b></div>" +
    "<div><small>Monthly salary</small><b>" + formatMoney(e.salary) + "</b></div>" +
    "<div><small>Joined on</small><b>" + formatDate(e.joined) + "</b></div>" +
    "</div>";
  openModal("viewModal");
}

function findById(id) {
  for (var i = 0; i < employees.length; i++) {
    if (employees[i].id === id) return employees[i];
  }
  return null;
}

// ---------- form validation ----------
function setError(field, errId, message) {
  document.getElementById(errId).textContent = message;
  field.classList.add("bad");
}

function validateForm() {
  clearErrors();
  var ok = true;
  var today = new Date().toISOString().slice(0, 10);

  var name = fields.name.value.trim();
  if (name.length < 3) {
    setError(fields.name, "eName", "Enter the full name (at least 3 letters)");
    ok = false;
  } else if (!/^[A-Za-z .'-]+$/.test(name)) {
    setError(fields.name, "eName", "Name can only have letters and spaces");
    ok = false;
  }

  if (fields.role.value.trim().length < 2) {
    setError(fields.role, "eRole", "Enter the job role");
    ok = false;
  }

  var email = fields.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    setError(fields.email, "eEmail", "Enter a valid email address");
    ok = false;
  } else {
    // same email should not be used twice
    var editingId = fields.id.value;
    for (var i = 0; i < employees.length; i++) {
      if (employees[i].email.toLowerCase() === email.toLowerCase() && employees[i].id !== editingId) {
        setError(fields.email, "eEmail", "This email is already used");
        ok = false;
        break;
      }
    }
  }

  if (!/^[6-9][0-9]{9}$/.test(fields.phone.value.trim())) {
    setError(fields.phone, "ePhone", "Enter a 10 digit number starting with 6-9");
    ok = false;
  }

  if (!fields.dept.value) {
    setError(fields.dept, "eDept", "Choose a department");
    ok = false;
  }

  var salary = Number(fields.salary.value);
  if (!fields.salary.value || salary <= 0) {
    setError(fields.salary, "eSalary", "Enter a salary greater than 0");
    ok = false;
  }

  if (!fields.joined.value) {
    setError(fields.joined, "eJoin", "Choose the joining date");
    ok = false;
  } else if (fields.joined.value > today) {
    setError(fields.joined, "eJoin", "Joining date cannot be in the future");
    ok = false;
  }

  return ok;
}

// ---------- save (add or update) ----------
form.addEventListener("submit", function (ev) {
  ev.preventDefault();
  if (!validateForm()) return;

  var data = {
    name: fields.name.value.trim(),
    role: fields.role.value.trim(),
    email: fields.email.value.trim(),
    phone: fields.phone.value.trim(),
    dept: fields.dept.value,
    salary: Number(fields.salary.value),
    joined: fields.joined.value,
    status: fields.status.value
  };

  var editingId = fields.id.value;
  if (editingId) {
    var e = findById(editingId);
    e.name = data.name;
    e.role = data.role;
    e.email = data.email;
    e.phone = data.phone;
    e.dept = data.dept;
    e.salary = data.salary;
    e.joined = data.joined;
    e.status = data.status;
    showToast("Employee updated");
  } else {
    data.id = makeId();
    data.created = Date.now();
    employees.push(data);
    showToast("Employee added");
  }

  saveEmployees();
  closeModal("formModal");
  render();
});

// ---------- delete ----------
function askDelete(id) {
  var e = findById(id);
  if (!e) return;
  deleteId = id;
  document.getElementById("delText").textContent = "This will remove " + e.name + " from the list.";
  openModal("delModal");
}

document.getElementById("delYes").addEventListener("click", function () {
  employees = employees.filter(function (e) {
    return e.id !== deleteId;
  });
  saveEmployees();
  closeModal("delModal");
  render();
  showToast("Employee deleted");
});

// ---------- clicks ----------
grid.addEventListener("click", function (ev) {
  var btn = ev.target.closest("button");
  if (!btn) return;
  var id = btn.getAttribute("data-id");
  var action = btn.getAttribute("data-action");

  if (action === "view") openView(id);
  if (action === "edit") openEditForm(id);
  if (action === "delete") askDelete(id);
  if (action === "toggle") {
    var e = findById(id);
    e.status = e.status === "Working" ? "On leave" : "Working";
    saveEmployees();
    render();
    showToast(e.name + " is now " + e.status);
  }
});

document.getElementById("addBtn").addEventListener("click", openAddForm);

// every close button and click on the dark background
document.addEventListener("click", function (ev) {
  var closeId = ev.target.getAttribute("data-close");
  if (closeId) closeModal(closeId);
  if (ev.target.classList.contains("overlay")) ev.target.hidden = true;
});

document.addEventListener("keydown", function (ev) {
  if (ev.key === "Escape") {
    closeModal("formModal");
    closeModal("viewModal");
    closeModal("delModal");
  }
});

// only digits in phone box
fields.phone.addEventListener("input", function () {
  fields.phone.value = fields.phone.value.replace(/[^0-9]/g, "");
});

searchInput.addEventListener("input", render);
deptList.addEventListener("click", function (ev) {
  var btn = ev.target.closest("button");
  if (!btn) return;
  currentDept = btn.getAttribute("data-dept");
  document.getElementById("deptTitle").textContent = currentDept === "all" ? "Our team" : currentDept;
  render();
});
statusFilter.addEventListener("change", render);
sortBy.addEventListener("change", render);

// ---------- start ----------
fillDepartmentOptions();
render();