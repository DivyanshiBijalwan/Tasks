// show the clicked section and hide the others
function showSection(name, btn) {
  var sections = document.getElementsByClassName("section");
  for (var i = 0; i < sections.length; i++) {
    sections[i].style.display = "none";
  }
  document.getElementById(name).style.display = "block";

  // highlight the clicked button
  var tabs = document.getElementsByClassName("tab");
  for (var j = 0; j < tabs.length; j++) {
    tabs[j].classList.remove("active");
  }
  btn.classList.add("active");
}

// greeting changes with time
var hour = new Date().getHours();
var message = "Good Evening";

if (hour < 12) {
  message = "Good Morning";
} else if (hour < 17) {
  message = "Good Afternoon";
}

document.getElementById("greeting").innerHTML = message + ", I am";

// copy email button
function copyEmail() {
  navigator.clipboard.writeText("divyanshi.bijalwan@gmail.com");
  document.getElementById("copyBtn").innerHTML = "Copied!";
}