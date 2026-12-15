// ---------- data (sample) ----------
var services = [
  { name: "General Checkup", icon: "🩺", text: "Regular health checkups and treatment for common illness." },
  { name: "Cardiology", icon: "❤️", text: "Heart care, ECG and blood pressure management." },
  { name: "Pediatrics", icon: "👶", text: "Gentle healthcare and vaccinations for children." },
  { name: "Orthopedics", icon: "🦴", text: "Treatment for bones, joints and sports injuries." },
  { name: "Dental Care", icon: "🦷", text: "Dental cleaning, filling and teeth treatment." },
  { name: "Dermatology", icon: "🧴", text: "Skin, hair and allergy related treatment." }
];

// days: 0 = Sunday, 1 = Monday ... 6 = Saturday
var doctors = [
  { id: 1, name: "Dr. Rohit Verma", dept: "General Checkup", exp: 12, time: "10 AM - 5 PM", days: [1, 2, 3, 4, 5, 6], color: "#19a7a0" },
  { id: 2, name: "Dr. Ananya Sharma", dept: "Cardiology", exp: 15, time: "10 AM - 4 PM", days: [1, 3, 5], color: "#e5707a" },
  { id: 3, name: "Dr. Meera Nair", dept: "Pediatrics", exp: 9, time: "10 AM - 5 PM", days: [1, 2, 3, 4, 5], color: "#f0a04b" },
  { id: 4, name: "Dr. Karan Mehta", dept: "Orthopedics", exp: 11, time: "11 AM - 5 PM", days: [2, 4, 6], color: "#5b8def" },
  { id: 5, name: "Dr. Sana Khan", dept: "Dental Care", exp: 8, time: "10 AM - 5 PM", days: [1, 2, 3, 4, 5, 6], color: "#8b6fd1" },
  { id: 6, name: "Dr. Vikram Rao", dept: "Dermatology", exp: 10, time: "10 AM - 4 PM", days: [2, 3, 5], color: "#4cae8a" }
];

var timeSlots = ["10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// saved appointments (kept in localStorage)
var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
var selectedSlot = "";

// ---------- small helper functions ----------
function saveAppointments() {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function findDoctor(id) {
  for (var i = 0; i < doctors.length; i++) {
    if (doctors[i].id == id) {
      return doctors[i];
    }
  }
}

// first letters of the doctor name (ignoring "Dr.")
function getInitials(name) {
  var parts = name.replace("Dr. ", "").split(" ");
  return parts[0][0] + parts[1][0];
}

// today's date as yyyy-mm-dd (local time)
function todayString() {
  var d = new Date();
  var month = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}

// make "2026-12-20" look like "20 Dec 2026"
function prettyDate(dateText) {
  var parts = dateText.split("-");
  var d = new Date(parts[0], parts[1] - 1, parts[2]);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

// ---------- services ----------
function showServices() {
  var box = document.getElementById("services-list");
  for (var i = 0; i < services.length; i++) {
    var s = services[i];
    box.innerHTML +=
      "<div class='service'>" +
        "<div class='icon'>" + s.icon + "</div>" +
        "<h3>" + s.name + "</h3>" +
        "<p>" + s.text + "</p>" +
      "</div>";
  }
}

// ---------- doctors ----------
function showFilters() {
  var box = document.getElementById("filters");
  box.innerHTML = "<button class='active' onclick=\"filterDoctors('All', this)\">All</button>";

  for (var i = 0; i < services.length; i++) {
    box.innerHTML +=
      "<button onclick=\"filterDoctors('" + services[i].name + "', this)\">" + services[i].name + "</button>";
  }
}

function filterDoctors(dept, btn) {
  var buttons = document.querySelectorAll("#filters button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");

  showDoctors(dept);
}

function showDoctors(dept) {
  var box = document.getElementById("doctors-list");
  box.innerHTML = "";

  for (var i = 0; i < doctors.length; i++) {
    var d = doctors[i];

    if (dept != "All" && d.dept != dept) {
      continue;
    }

    // make day list like "Mon, Wed, Fri"
    var days = d.days.map(function (n) {
      return dayNames[n].substring(0, 3);
    }).join(", ");

    box.innerHTML +=
      "<div class='doctor'>" +
        "<div class='avatar' style='background-color:" + d.color + "'>" + getInitials(d.name) + "</div>" +
        "<h3>" + d.name + "</h3>" +
        "<span class='dept'>" + d.dept + "</span>" +
        "<p class='info'>" + d.exp + " years experience</p>" +
        "<p class='info'>" + days + " | " + d.time + "</p>" +
        "<button onclick='chooseDoctor(" + d.id + ")'>Book Appointment</button>" +
      "</div>";
  }
}

// when "Book Appointment" is clicked on a doctor card
function chooseDoctor(id) {
  document.getElementById("doctor").value = id;
  showSlots();
  document.getElementById("book").scrollIntoView();
}

// ---------- booking form ----------
function fillDoctorList() {
  var select = document.getElementById("doctor");
  select.innerHTML = "<option value=''>Select a doctor</option>";

  for (var i = 0; i < doctors.length; i++) {
    select.innerHTML +=
      "<option value='" + doctors[i].id + "'>" + doctors[i].name + " - " + doctors[i].dept + "</option>";
  }
}

// is this slot already booked for this doctor and date?
function isBooked(doctorId, date, time) {
  for (var i = 0; i < appointments.length; i++) {
    var a = appointments[i];
    if (a.doctorId == doctorId && a.date == date && a.time == time) {
      return true;
    }
  }
  return false;
}

// show the time slot buttons
function showSlots() {
  var box = document.getElementById("slots");
  var doctorId = document.getElementById("doctor").value;
  var date = document.getElementById("date").value;
  selectedSlot = "";

  if (doctorId == "" || date == "") {
    box.innerHTML = "<p class='hint'>Select a doctor and date to see time slots.</p>";
    return;
  }

  // check if the doctor works on that day
  var doctor = findDoctor(doctorId);
  var parts = date.split("-");
  var weekday = new Date(parts[0], parts[1] - 1, parts[2]).getDay();

  if (doctor.days.indexOf(weekday) == -1) {
    box.innerHTML = "<p class='hint warn'>" + doctor.name + " is not available on " +
      dayNames[weekday] + "s. Please choose another date.</p>";
    return;
  }

  box.innerHTML = "";
  for (var i = 0; i < timeSlots.length; i++) {
    var time = timeSlots[i];
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot";
    btn.textContent = time;

    if (isBooked(doctorId, date, time)) {
      btn.disabled = true;
      btn.title = "Already booked";
    } else {
      btn.onclick = function () {
        selectSlot(this);
      };
    }
    box.appendChild(btn);
  }
}

function selectSlot(btn) {
  var all = document.querySelectorAll(".slot");
  for (var i = 0; i < all.length; i++) {
    all[i].classList.remove("selected");
  }
  btn.classList.add("selected");
  selectedSlot = btn.textContent;
}

// ---------- book the appointment ----------
function bookAppointment(event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var doctorId = document.getElementById("doctor").value;
  var date = document.getElementById("date").value;
  var reason = document.getElementById("reason").value.trim();
  var error = document.getElementById("error");

  // check the inputs
  if (name == "") {
    error.textContent = "Please enter your name.";
    return;
  }
  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    error.textContent = "Please enter a valid 10 digit phone number.";
    return;
  }
  if (doctorId == "") {
    error.textContent = "Please select a doctor.";
    return;
  }
  if (date == "") {
    error.textContent = "Please select a date.";
    return;
  }
  if (selectedSlot == "") {
    error.textContent = "Please select a time slot.";
    return;
  }

  error.textContent = "";

  appointments.push({
    id: Date.now() + "-" + Math.floor(Math.random() * 100000),
    name: name,
    phone: phone,
    doctorId: Number(doctorId),
    date: date,
    time: selectedSlot,
    reason: reason
  });
  saveAppointments();

  // show confirmation message
  var doctor = findDoctor(doctorId);
  var success = document.getElementById("success");
  success.textContent = "✅ Appointment confirmed! " + name + ", your appointment with " +
    doctor.name + " is booked on " + prettyDate(date) + " at " + selectedSlot + ".";
  success.style.display = "block";

  // clear the form
  document.getElementById("bookForm").reset();
  selectedSlot = "";
  showSlots();
  showAppointments();
}

// ---------- my appointments ----------
function showAppointments() {
  var box = document.getElementById("appointments-list");
  box.innerHTML = "";

  if (appointments.length == 0) {
    box.innerHTML = "<p class='empty'>No appointments yet. Book your first one above!</p>";
    return;
  }

  for (var i = 0; i < appointments.length; i++) {
    var a = appointments[i];
    var doctor = findDoctor(a.doctorId);

    var card = document.createElement("div");
    card.className = "appt";

    // user text is added with textContent so it is safe
    var info = document.createElement("div");
    var title = document.createElement("b");
    title.textContent = doctor.name + " (" + doctor.dept + ")";
    var line1 = document.createElement("span");
    line1.textContent = "📅 " + prettyDate(a.date) + " at " + a.time;
    var line2 = document.createElement("span");
    line2.textContent = "👤 " + a.name + " | 📞 " + a.phone;
    info.appendChild(title);
    info.appendChild(line1);
    info.appendChild(line2);

    var cancel = document.createElement("button");
    cancel.textContent = "Cancel";
    cancel.setAttribute("data-id", a.id);
    cancel.onclick = function () {
      cancelAppointment(this.getAttribute("data-id"));
    };

    card.appendChild(info);
    card.appendChild(cancel);
    box.appendChild(card);
  }
}

function cancelAppointment(id) {
  if (!confirm("Do you want to cancel this appointment?")) {
    return;
  }

  appointments = appointments.filter(function (a) {
    return a.id != id;
  });
  saveAppointments();
  showAppointments();
  showSlots();
  document.getElementById("success").style.display = "none";
}

// ---------- run when page opens ----------
document.getElementById("date").min = todayString();
showServices();
showFilters();
showDoctors("All");
fillDoctorList();
showAppointments();
