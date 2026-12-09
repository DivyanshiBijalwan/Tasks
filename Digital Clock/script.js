// 12 or 24 hour format (default is 12)
var format = 12;

// add a zero in front if number is less than 10
function addZero(num) {
  if (num < 10) {
    return "0" + num;
  }
  return num;
}

function updateClock() {
  var now = new Date();

  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();
  var ampm = "AM";

  // greeting based on time
  var greeting = "";
  if (hours < 12) {
    greeting = "Good Morning";
  } else if (hours < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  // convert to 12 hour if needed
  if (format == 12) {
    if (hours >= 12) {
      ampm = "PM";
    }
    hours = hours % 12;
    if (hours == 0) {
      hours = 12;
    }
    document.getElementById("ampm").style.display = "inline";
  } else {
    document.getElementById("ampm").style.display = "none";
  }

  // show time on page
  document.getElementById("hours").innerHTML = addZero(hours);
  document.getElementById("minutes").innerHTML = addZero(minutes);
  document.getElementById("seconds").innerHTML = addZero(seconds);
  document.getElementById("ampm").innerHTML = ampm;
  document.getElementById("greeting").innerHTML = greeting;

  // show date
  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];

  var dateText = days[now.getDay()] + ", " + now.getDate() + " " +
                 months[now.getMonth()] + " " + now.getFullYear();
  document.getElementById("date").innerHTML = dateText;
}

// change between 12 and 24 hour
function setFormat(f) {
  format = f;

  document.getElementById("btn12").classList.remove("active");
  document.getElementById("btn24").classList.remove("active");
  document.getElementById("btn" + f).classList.add("active");

  updateClock();
}

// run once, then every 1 second
updateClock();
setInterval(updateClock, 1000);
