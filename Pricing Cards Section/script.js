// prices for each plan
var monthly = [149, 349, 699];
var yearly = [1490, 3490, 6990];

var type = "monthly";

// change between monthly and yearly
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

  // change the /month text on all cards
  var per = document.getElementsByClassName("per");
  for (var i = 0; i < per.length; i++) {
    per[i].innerHTML = word;
  }

  // highlight the selected button
  document.getElementById("monthlyBtn").classList.remove("active");
  document.getElementById("yearlyBtn").classList.remove("active");
  document.getElementById(type + "Btn").classList.add("active");
}

// show which plan was chosen
function choosePlan(name, priceId) {
  var price = document.getElementById(priceId).innerHTML;
  var word = "per month";

  if (type == "yearly") {
    word = "per year";
  }

  document.getElementById("message").innerHTML =
    "You chose the " + name + " plan: Rs. " + price + " " + word;
}