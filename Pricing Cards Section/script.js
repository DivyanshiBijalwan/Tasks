
var monthly = [149, 349, 699];
var yearly = [1490, 3490, 6990];

var type = "monthly";


function setPlan(selected) {
  type = selected;

  var prices = monthly;
  var word = "/month";

  if (type == "yearly") {
    prices = yearly;
    word = "/year";
  }

  document.getElementById("price1").innerHTML = prices[0];
  document.getElementById("price2").innerHTML = prices[1];
  document.getElementById("price3").innerHTML = prices[2];

  
  var per = document.getElementsByClassName("per");
  for (var i = 0; i < per.length; i++) {
    per[i].innerHTML = word;
  }

  
  document.getElementById("monthlyBtn").classList.remove("active");
  document.getElementById("yearlyBtn").classList.remove("active");
  document.getElementById(type + "Btn").classList.add("active");
}


function choosePlan(name, priceId) {
  var price = document.getElementById(priceId).innerHTML;
  var word = "per month";

  if (type == "yearly") {
    word = "per year";
  }

  document.getElementById("message").innerHTML =
    "You chose the " + name + " plan: Rs. " + price + " " + word;
}