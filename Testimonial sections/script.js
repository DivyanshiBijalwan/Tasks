// list of testimonials (sample data)
var reviews = [
  { name: "Divyanshi", job: "Teacher", rating: 5, text: "Very easy to use and the support team replied really fast. I am happy with the service." },
  { name: "Anjali Naudiyal", job: "Shop Owner", rating: 4, text: "Good quality work. It helped my small business get more customers online." },
  { name: "Payal Pal", job: "Student", rating: 5, text: "The design looks clean and works well on my phone also. Loved it!" },
  { name: "Mayank", job: "Engineer", rating: 3, text: "Overall it was fine. Some things can be improved but the basic features work well." },
  { name: "Deepak Negi", job: "Designer", rating: 5, text: "Nice colors and a simple layout. Everything was delivered on time." },
  { name: "Kartikay", job: "Freelancer", rating: 4, text: "Value for money. I would recommend it to my friends and colleagues." }
];

var cardsDiv = document.getElementById("cards");

// show the cards on the page
function showCards(list) {
  cardsDiv.innerHTML = "";

  if (list.length == 0) {
    cardsDiv.innerHTML = "<p>No reviews found.</p>";
    return;
  }

  for (var i = 0; i < list.length; i++) {
    var r = list[i];

    // make star text
    var stars = "";
    for (var s = 0; s < 5; s++) {
      if (s < r.rating) {
        stars += "★";
      } else {
        stars += "☆";
      }
    }

    var card = document.createElement("div");
    card.className = "card color" + (i % 4);
    card.innerHTML =
      "<div class='stars'>" + stars + "</div>" +
      "<p>" + r.text + "</p>" +
      "<h3>" + r.name + "</h3>" +
      "<span>" + r.job + "</span>";

    cardsDiv.appendChild(card);
  }
}

// filter by rating (0 means all)
function filterCards(rating, btn) {
  var allButtons = document.querySelectorAll(".buttons button");
  for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].classList.remove("active");
  }
  btn.classList.add("active");

  if (rating == 0) {
    showCards(reviews);
  } else {
    var result = reviews.filter(function (r) {
      return r.rating == rating;
    });
    showCards(result);
  }
}

// add a new review from the form
function addReview() {
  var name = document.getElementById("name").value.trim();
  var job = document.getElementById("job").value.trim();
  var rating = document.getElementById("rating").value;
  var message = document.getElementById("message").value.trim();

  if (name == "" || message == "") {
    alert("Please enter your name and feedback.");
    return;
  }

  if (job == "") {
    job = "Customer";
  }

  reviews.push({ name: name, job: job, rating: Number(rating), text: message });
  showCards(reviews);

  // clear the form
  document.getElementById("name").value = "";
  document.getElementById("job").value = "";
  document.getElementById("message").value = "";
}

// show all cards when page opens
showCards(reviews);
