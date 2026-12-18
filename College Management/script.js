// ---------- sample data ----------
var notices = [
  "Semester exam forms will be available from next week.",
  "Library will remain open till 7 PM during exam days.",
  "Last date for scholarship application is approaching.",
  "Campus placement drive registration is now open."
];

var facilities = [
  { name: "Central Library", icon: "📚", text: "Over 20,000 books and e-journals" },
  { name: "Computer Labs", icon: "💻", text: "High speed internet and latest systems" },
  { name: "Hostel", icon: "🏠", text: "Separate hostels for boys and girls" },
  { name: "Sports Ground", icon: "⚽", text: "Cricket, football and indoor games" },
  { name: "Cafeteria", icon: "☕", text: "Fresh and healthy food at low prices" },
  { name: "Placement Cell", icon: "💼", text: "Training and campus interviews" }
];

var departments = [
  { name: "Computer Applications", icon: "🖥️", color: "#e5eafd", hod: "Dr. Neelam Rawat", students: 640, courses: "BCA, MCA" },
  { name: "Computer Science and Engineering", icon: "⚙️", color: "#e2f6ee", hod: "Dr. Suresh Bhatt", students: 720, courses: "B.Tech CSE" },
  { name: "Electronics and Communication", icon: "📡", color: "#fdf0e0", hod: "Dr. Alok Pant", students: 480, courses: "B.Tech ECE" },
  { name: "Management Studies", icon: "📊", color: "#fbe6ee", hod: "Dr. Kavita Joshi", students: 560, courses: "BBA, MBA" },
  { name: "Mechanical Engineering", icon: "🔧", color: "#e8f0f9", hod: "Dr. Manish Negi", students: 420, courses: "B.Tech Mechanical" },
  { name: "Commerce", icon: "💰", color: "#f1eafb", hod: "Dr. Rekha Kandari", students: 380, courses: "B.Com, M.Com" }
];

var courses = [
  { name: "BCA", dept: "Computer Applications", level: "UG", years: 3, seats: 120 },
  { name: "MCA", dept: "Computer Applications", level: "PG", years: 2, seats: 60 },
  { name: "B.Tech Computer Science", dept: "Computer Science and Engineering", level: "UG", years: 4, seats: 180 },
  { name: "M.Tech Computer Science", dept: "Computer Science and Engineering", level: "PG", years: 2, seats: 24 },
  { name: "B.Tech Electronics", dept: "Electronics and Communication", level: "UG", years: 4, seats: 120 },
  { name: "BBA", dept: "Management Studies", level: "UG", years: 3, seats: 100 },
  { name: "MBA", dept: "Management Studies", level: "PG", years: 2, seats: 90 },
  { name: "B.Tech Mechanical", dept: "Mechanical Engineering", level: "UG", years: 4, seats: 90 },
  { name: "B.Com", dept: "Commerce", level: "UG", years: 3, seats: 150 },
  { name: "M.Com", dept: "Commerce", level: "PG", years: 2, seats: 40 }
];

var faculty = [
  { name: "Dr. Neelam Rawat", dept: "Computer Applications", role: "Professor and HOD", degree: "Ph.D. Computer Science", exp: 18, color: "#1f3a6e" },
  { name: "Prof. Amit Chauhan", dept: "Computer Applications", role: "Associate Professor", degree: "M.Tech, NET", exp: 11, color: "#35b58b" },
  { name: "Dr. Suresh Bhatt", dept: "Computer Science and Engineering", role: "Professor and HOD", degree: "Ph.D. Software Engineering", exp: 20, color: "#f2a04b" },
  { name: "Ms. Priya Semwal", dept: "Computer Science and Engineering", role: "Assistant Professor", degree: "M.Tech", exp: 6, color: "#e5707a" },
  { name: "Dr. Alok Pant", dept: "Electronics and Communication", role: "Professor and HOD", degree: "Ph.D. VLSI Design", exp: 17, color: "#8b6fd1" },
  { name: "Dr. Kavita Joshi", dept: "Management Studies", role: "Professor and HOD", degree: "Ph.D. Management", exp: 15, color: "#5b8def" },
  { name: "Mr. Deepak Bisht", dept: "Mechanical Engineering", role: "Assistant Professor", degree: "M.Tech", exp: 7, color: "#4cae8a" },
  { name: "Dr. Rekha Kandari", dept: "Commerce", role: "Professor and HOD", degree: "Ph.D. Commerce", exp: 16, color: "#d9728f" }
];

var students = [
  { roll: "BCA2401", name: "Aarti Negi", course: "BCA", year: 3, cgpa: 9.1 },
  { roll: "BCA2415", name: "Rohit Panwar", course: "BCA", year: 3, cgpa: 8.2 },
  { roll: "MCA2601", name: "Divya Rawat", course: "MCA", year: 1, cgpa: 8.8 },
  { roll: "MCA2507", name: "Sandeep Kumar", course: "MCA", year: 2, cgpa: 7.6 },
  { roll: "CSE2403", name: "Kunal Mehra", course: "B.Tech Computer Science", year: 3, cgpa: 8.5 },
  { roll: "CSE2518", name: "Ishita Bhatt", course: "B.Tech Computer Science", year: 2, cgpa: 9.3 },
  { roll: "ECE2506", name: "Varun Thakur", course: "B.Tech Electronics", year: 2, cgpa: 7.1 },
  { roll: "BBA2609", name: "Simran Kaur", course: "BBA", year: 1, cgpa: 8.0 },
  { roll: "MBA2512", name: "Harsh Vardhan", course: "MBA", year: 2, cgpa: 8.4 },
  { roll: "ME2421", name: "Pankaj Joshi", course: "B.Tech Mechanical", year: 3, cgpa: 6.9 },
  { roll: "BCM2610", name: "Neha Gusain", course: "B.Com", year: 1, cgpa: 8.7 },
  { roll: "BCA2602", name: "Mohit Saini", course: "BCA", year: 1, cgpa: 7.4 }
];

// daysFromToday: negative = already happened, positive = coming soon
// (dates are calculated from today so "Upcoming" always works)
var events = [
  { name: "Annual Tech Fest", place: "Main Auditorium", daysFromToday: 12, text: "Coding contest, project expo and robotics." },
  { name: "Campus Placement Drive", place: "Placement Cell", daysFromToday: 5, text: "Companies visit for final year students." },
  { name: "Cultural Night", place: "Open Air Theatre", daysFromToday: 25, text: "Music, dance and drama performances." },
  { name: "Inter-College Sports Meet", place: "Sports Ground", daysFromToday: 40, text: "Cricket, football, volleyball and athletics." },
  { name: "Freshers Welcome", place: "Seminar Hall", daysFromToday: -20, text: "Welcome party for the new batch." },
  { name: "Blood Donation Camp", place: "College Gate Hall", daysFromToday: -45, text: "Organised with the NSS unit." }
];

var months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

// ---------- small helpers ----------
function getInitials(name) {
  var parts = name.replace("Dr. ", "").replace("Prof. ", "").replace("Ms. ", "").replace("Mr. ", "").split(" ");
  return parts[0][0] + parts[1][0];
}

// ---------- mobile menu ----------
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// close menu after clicking a link (mobile)
var navAnchors = document.querySelectorAll("#navLinks a");
for (var i = 0; i < navAnchors.length; i++) {
  navAnchors[i].onclick = function () {
    document.getElementById("navLinks").classList.remove("open");
  };
}

// ---------- notice bar (changes every 4 seconds) ----------
var noticeIndex = 0;
function changeNotice() {
  document.getElementById("noticeText").textContent = notices[noticeIndex];
  noticeIndex = (noticeIndex + 1) % notices.length;
}

// ---------- animated numbers ----------
function countUp(element) {
  var target = Number(element.getAttribute("data-target"));
  var current = 0;
  var step = Math.ceil(target / 50);

  var timer = setInterval(function () {
    current = current + step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = current.toLocaleString("en-IN") + (target >= 100 ? "+" : "");
  }, 30);
}

function startCounters() {
  var numbers = document.querySelectorAll(".stat b");
  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        countUp(entries[i].target);
        observer.unobserve(entries[i].target);
      }
    }
  });
  for (var i = 0; i < numbers.length; i++) {
    observer.observe(numbers[i]);
  }
}

// ---------- facilities ----------
function showFacilities() {
  var box = document.getElementById("facilities");
  for (var i = 0; i < facilities.length; i++) {
    var f = facilities[i];
    box.innerHTML +=
      "<div class='facility'>" +
        "<div class='icon'>" + f.icon + "</div>" +
        "<div><h4>" + f.name + "</h4><p>" + f.text + "</p></div>" +
      "</div>";
  }
}

// ---------- departments ----------
function showDepartments() {
  var box = document.getElementById("departments-list");
  for (var i = 0; i < departments.length; i++) {
    var d = departments[i];
    box.innerHTML +=
      "<div class='dept' onclick=\"openDepartment('" + d.name + "')\">" +
        "<div class='icon' style='background-color:" + d.color + "'>" + d.icon + "</div>" +
        "<h3>" + d.name + "</h3>" +
        "<p>HOD: " + d.hod + "</p>" +
        "<p>Programs: " + d.courses + "</p>" +
        "<p>Students: " + d.students + "</p>" +
        "<span class='link'>View courses →</span>" +
      "</div>";
  }
}

// when a department card is clicked: filter the courses and scroll there
function openDepartment(name) {
  document.getElementById("courseSearch").value = "";
  document.getElementById("courseLevel").value = "All";
  document.getElementById("courseDept").value = name;
  showCourses();
  document.getElementById("courses").scrollIntoView();
}

// fill a <select> with "All" + department names
function fillDepartmentSelect(id, allText) {
  var select = document.getElementById(id);
  select.innerHTML = "<option value='All'>" + allText + "</option>";
  for (var i = 0; i < departments.length; i++) {
    select.innerHTML += "<option value='" + departments[i].name + "'>" + departments[i].name + "</option>";
  }
}

// ---------- courses ----------
function showCourses() {
  var search = document.getElementById("courseSearch").value.trim().toLowerCase();
  var dept = document.getElementById("courseDept").value;
  var level = document.getElementById("courseLevel").value;
  var box = document.getElementById("courses-list");
  box.innerHTML = "";
  var count = 0;

  for (var i = 0; i < courses.length; i++) {
    var c = courses[i];

    if (dept != "All" && c.dept != dept) continue;
    if (level != "All" && c.level != level) continue;
    if (search != "" && c.name.toLowerCase().indexOf(search) == -1) continue;

    count++;
    var levelClass = c.level == "PG" ? "level pg" : "level";
    var levelText = c.level == "PG" ? "Postgraduate" : "Undergraduate";

    box.innerHTML +=
      "<div class='course'>" +
        "<span class='" + levelClass + "'>" + levelText + "</span>" +
        "<h3>" + c.name + "</h3>" +
        "<p class='dept-name'>" + c.dept + "</p>" +
        "<div class='meta'>" +
          "<div><span>Duration</span>" + c.years + " Years</div>" +
          "<div><span>Seats</span>" + c.seats + "</div>" +
        "</div>" +
      "</div>";
  }

  if (count == 0) {
    box.innerHTML = "<p class='empty'>No courses found.</p>";
  }
  document.getElementById("courseCount").textContent = "Showing " + count + " of " + courses.length + " courses";
}

// ---------- faculty ----------
function showFaculty() {
  var dept = document.getElementById("facultyDept").value;
  var box = document.getElementById("faculty-list");
  box.innerHTML = "";
  var count = 0;

  for (var i = 0; i < faculty.length; i++) {
    var f = faculty[i];
    if (dept != "All" && f.dept != dept) continue;
    count++;

    box.innerHTML +=
      "<div class='teacher'>" +
        "<div class='avatar' style='background-color:" + f.color + "'>" + getInitials(f.name) + "</div>" +
        "<h3>" + f.name + "</h3>" +
        "<div class='role'>" + f.role + "</div>" +
        "<p>" + f.dept + "</p>" +
        "<p>" + f.degree + "</p>" +
        "<p>" + f.exp + " years experience</p>" +
      "</div>";
  }

  if (count == 0) {
    box.innerHTML = "<p class='empty'>No faculty found in this department.</p>";
  }
}

// ---------- students (search + sort) ----------
var sortKey = "roll";
var sortAscending = true;

function fillStudentCourses() {
  var select = document.getElementById("studentCourse");
  select.innerHTML = "<option value='All'>All Courses</option>";
  var added = [];

  for (var i = 0; i < students.length; i++) {
    if (added.indexOf(students[i].course) == -1) {
      added.push(students[i].course);
      select.innerHTML += "<option value='" + students[i].course + "'>" + students[i].course + "</option>";
    }
  }
}

function sortStudents(key) {
  // click the same heading again = reverse the order
  if (sortKey == key) {
    sortAscending = !sortAscending;
  } else {
    sortKey = key;
    sortAscending = true;
  }
  showStudents();
}

function showStudents() {
  var search = document.getElementById("studentSearch").value.trim().toLowerCase();
  var course = document.getElementById("studentCourse").value;

  // filter
  var list = students.filter(function (s) {
    var matchCourse = (course == "All" || s.course == course);
    var matchSearch = (s.name.toLowerCase().indexOf(search) != -1 || s.roll.toLowerCase().indexOf(search) != -1);
    return matchCourse && matchSearch;
  });

  // sort
  list.sort(function (a, b) {
    var x = a[sortKey];
    var y = b[sortKey];
    if (x < y) return sortAscending ? -1 : 1;
    if (x > y) return sortAscending ? 1 : -1;
    return 0;
  });

  // show rows
  var body = document.getElementById("students-list");
  body.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var s = list[i];
    var grade = "mid";
    if (s.cgpa >= 8.5) grade = "high";
    if (s.cgpa < 7.5) grade = "low";

    body.innerHTML +=
      "<tr>" +
        "<td>" + s.roll + "</td>" +
        "<td>" + s.name + "</td>" +
        "<td>" + s.course + "</td>" +
        "<td>Year " + s.year + "</td>" +
        "<td><span class='cgpa " + grade + "'>" + s.cgpa.toFixed(1) + "</span></td>" +
      "</tr>";
  }

  if (list.length == 0) {
    body.innerHTML = "<tr><td colspan='5' style='text-align:center;color:#7b8199'>No students found.</td></tr>";
  }

  // sort arrows
  var keys = ["roll", "name", "course", "year", "cgpa"];
  for (var k = 0; k < keys.length; k++) {
    document.getElementById("arrow-" + keys[k]).textContent = "";
  }
  document.getElementById("arrow-" + sortKey).textContent = sortAscending ? "▲" : "▼";

  document.getElementById("studentCount").textContent = "Showing " + list.length + " of " + students.length + " students";
}

// ---------- events ----------
function filterEvents(type, btn) {
  var buttons = document.querySelectorAll("#eventFilters button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");
  showEvents(type);
}

function showEvents(type) {
  var box = document.getElementById("events-list");
  box.innerHTML = "";
  var count = 0;

  // sort: nearest date first
  var sorted = events.slice().sort(function (a, b) {
    return a.daysFromToday - b.daysFromToday;
  });

  for (var i = 0; i < sorted.length; i++) {
    var e = sorted[i];
    var isUpcoming = e.daysFromToday >= 0;

    if (type == "Upcoming" && !isUpcoming) continue;
    if (type == "Completed" && isUpcoming) continue;
    count++;

    // calculate the date from today
    var date = new Date();
    date.setDate(date.getDate() + e.daysFromToday);

    box.innerHTML +=
      "<div class='event'>" +
        "<div class='date-box " + (isUpcoming ? "" : "done") + "'>" +
          "<b>" + date.getDate() + "</b><span>" + months[date.getMonth()] + "</span>" +
        "</div>" +
        "<div>" +
          "<h3>" + e.name + "</h3>" +
          "<p>📍 " + e.place + "</p>" +
          "<p>" + e.text + "</p>" +
          "<span class='badge " + (isUpcoming ? "up" : "past") + "'>" + (isUpcoming ? "Upcoming" : "Completed") + "</span>" +
        "</div>" +
      "</div>";
  }

  if (count == 0) {
    box.innerHTML = "<p class='empty'>No events found.</p>";
  }
}

// ---------- enquiry form ----------
function fillEnquiryCourses() {
  var select = document.getElementById("enqCourse");
  select.innerHTML = "<option value=''>Course you are interested in</option>";
  for (var i = 0; i < courses.length; i++) {
    select.innerHTML += "<option value='" + courses[i].name + "'>" + courses[i].name + "</option>";
  }
}

function sendEnquiry(event) {
  event.preventDefault();

  var name = document.getElementById("enqName").value.trim();
  var email = document.getElementById("enqEmail").value.trim();
  var course = document.getElementById("enqCourse").value;
  var error = document.getElementById("enqError");
  var thanks = document.getElementById("enqThanks");

  thanks.style.display = "none";

  if (name == "") {
    error.textContent = "Please enter your name.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return;
  }
  if (course == "") {
    error.textContent = "Please select a course.";
    return;
  }

  error.textContent = "";
  thanks.textContent = "✅ Thank you, " + name + "! We have received your enquiry about " + course + ".";
  thanks.style.display = "block";
  event.target.reset();
}

// ---------- run when page opens ----------
changeNotice();
setInterval(changeNotice, 4000);
startCounters();
showFacilities();
showDepartments();
fillDepartmentSelect("courseDept", "All Departments");
fillDepartmentSelect("facultyDept", "All Departments");
fillStudentCourses();
fillEnquiryCourses();
showCourses();
showFaculty();
showStudents();
showEvents("All");
