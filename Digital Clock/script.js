
var format = 12;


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

  
  var greeting = "";
  if (hours < 12) {
    greeting = "Good Morning";
  } else if (hours < 17) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }

  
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

  
  document.getElementById("hours").innerHTML = addZero(hours);
  document.getElementById("minutes").innerHTML = addZero(minutes);
  document.getElementById("seconds").innerHTML = addZero(seconds);
  document.getElementById("ampm").innerHTML = ampm;
  document.getElementById("greeting").innerHTML = greeting;

  
  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];

  var dateText = days[now.getDay()] + ", " + now.getDate() + " " +
                 months[now.getMonth()] + " " + now.getFullYear();
  document.getElementById("date").innerHTML = dateText;
}


function setFormat(f) {
  format = f;

  document.getElementById("btn12").classList.remove("active");
  document.getElementById("btn24").classList.remove("active");
  document.getElementById("btn" + f).classList.add("active");

  updateClock();
}


updateClock();
setInterval(updateClock, 1000);
