var input = document.getElementById("searchInput");
var message = document.getElementById("message");
var card = document.getElementById("countryCard");
var others = document.getElementById("others");

// free API (no key needed)
var API_URL = "https://countries.dev/name/";

// press Enter to search
input.addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    searchCountry();
  }
});

// get the country name (some APIs give a text, some give an object)
function getName(country) {
  if (typeof country.name == "string") {
    return country.name;
  }
  return country.name.common;
}

// search country from the API
async function searchCountry() {
  var name = input.value.trim();

  if (name == "") {
    showMessage("Please enter a country name.", true);
    return;
  }

  showMessage("Loading...", false);
  card.style.display = "none";
  others.innerHTML = "";

  try {
    var response = await fetch(API_URL + encodeURIComponent(name));

    // country not found
    if (response.status == 404) {
      showMessage("Country not found. Please check the spelling.", true);
      return;
    }

    if (!response.ok) {
      throw new Error("Server error: " + response.status);
    }

    var data = await response.json();
    if (!Array.isArray(data)) {
      data = [data];
    }
    showMessage("", false);
    showResults(data, name);

  } catch (error) {
    // API did not work, so we search in our saved list
    console.log("API error:", error);
    var saved = backupCountries.filter(function (c) {
      return c.name.toLowerCase().indexOf(name.toLowerCase()) != -1;
    });

    if (saved.length > 0) {
      showMessage("Internet/API problem. Showing saved data.", false);
      showResults(saved, name);
    } else {
      showMessage("Something went wrong. Check your internet connection.", true);
    }
  }
}

// pick the best match and show it
function showResults(data, name) {
  var best = data[0];
  for (var i = 0; i < data.length; i++) {
    if (getName(data[i]).toLowerCase() == name.toLowerCase()) {
      best = data[i];
    }
  }

  showCountry(best);
  showOtherMatches(data, best);
}

// show details of one country
function showCountry(country) {
  // capital can be missing, or can be a list
  var capital = "N/A";
  if (Array.isArray(country.capital)) {
    capital = country.capital.join(", ");
  } else if (country.capital) {
    capital = country.capital;
  }

  // currencies are a list of objects, so we collect the names
  var currency = "N/A";
  if (country.currencies) {
    var list = [];
    for (var key in country.currencies) {
      var c = country.currencies[key];
      list.push(c.name + " (" + (c.symbol || c.code || key) + ")");
    }
    if (list.length > 0) {
      currency = list.join(", ");
    }
  }

  var population = "N/A";
  if (country.population) {
    population = country.population.toLocaleString("en-IN");
  }

  card.innerHTML = "";

  // flag image (if no image link, show the emoji flag)
  var flagLink = getFlagLink(country);
  if (flagLink) {
    var flag = document.createElement("img");
    flag.src = flagLink;
    flag.alt = "Flag of " + getName(country);
    card.appendChild(flag);
  } else if (country.flag) {
    var emoji = document.createElement("div");
    emoji.className = "emoji-flag";
    emoji.textContent = country.flag;
    card.appendChild(emoji);
  }

  var details = document.createElement("div");
  details.className = "details";

  var title = document.createElement("h2");
  title.textContent = getName(country);
  details.appendChild(title);

  details.appendChild(makeRow("Capital", capital));
  details.appendChild(makeRow("Population", population));
  details.appendChild(makeRow("Region", country.region || "N/A"));
  details.appendChild(makeRow("Currency", currency));

  card.appendChild(details);
  card.style.display = "block";
}

// find the flag image link
function getFlagLink(country) {
  if (country.flags && (country.flags.svg || country.flags.png)) {
    return country.flags.svg || country.flags.png;
  }
  if (typeof country.flag == "string" && country.flag.indexOf("http") == 0) {
    return country.flag;
  }
  return null;
}

// make one row (label + value)
function makeRow(label, value) {
  var row = document.createElement("div");
  row.className = "row";

  var left = document.createElement("span");
  left.className = "label";
  left.textContent = label;

  var right = document.createElement("span");
  right.className = "value";
  right.textContent = value;

  row.appendChild(left);
  row.appendChild(right);
  return row;
}

// if more than one country matches, show buttons for the others
function showOtherMatches(data, best) {
  if (data.length <= 1) {
    return;
  }

  var text = document.createElement("p");
  text.textContent = "Other matches:";
  others.appendChild(text);

  for (var i = 0; i < data.length && i < 10; i++) {
    if (data[i] != best) {
      var btn = document.createElement("button");
      btn.textContent = getName(data[i]);
      btn.onclick = (function (country) {
        return function () {
          showCountry(country);
          window.scrollTo(0, 0);
        };
      })(data[i]);
      others.appendChild(btn);
    }
  }
}

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? "message error" : "message";
}

// saved list (used only when the API does not work)
// population values are approximate
var backupCountries = [
  { name: "India", capital: "New Delhi", population: 1417000000, region: "Asia", flag: "🇮🇳", currencies: [{ code: "INR", name: "Indian rupee", symbol: "₹" }] },
  { name: "United States", capital: "Washington, D.C.", population: 335000000, region: "Americas", flag: "🇺🇸", currencies: [{ code: "USD", name: "United States dollar", symbol: "$" }] },
  { name: "United Kingdom", capital: "London", population: 67000000, region: "Europe", flag: "🇬🇧", currencies: [{ code: "GBP", name: "British pound", symbol: "£" }] },
  { name: "Japan", capital: "Tokyo", population: 124000000, region: "Asia", flag: "🇯🇵", currencies: [{ code: "JPY", name: "Japanese yen", symbol: "¥" }] },
  { name: "France", capital: "Paris", population: 68000000, region: "Europe", flag: "🇫🇷", currencies: [{ code: "EUR", name: "Euro", symbol: "€" }] },
  { name: "Germany", capital: "Berlin", population: 84000000, region: "Europe", flag: "🇩🇪", currencies: [{ code: "EUR", name: "Euro", symbol: "€" }] },
  { name: "Australia", capital: "Canberra", population: 26000000, region: "Oceania", flag: "🇦🇺", currencies: [{ code: "AUD", name: "Australian dollar", symbol: "$" }] },
  { name: "Canada", capital: "Ottawa", population: 40000000, region: "Americas", flag: "🇨🇦", currencies: [{ code: "CAD", name: "Canadian dollar", symbol: "$" }] },
  { name: "Brazil", capital: "Brasília", population: 216000000, region: "Americas", flag: "🇧🇷", currencies: [{ code: "BRL", name: "Brazilian real", symbol: "R$" }] },
  { name: "China", capital: "Beijing", population: 1410000000, region: "Asia", flag: "🇨🇳", currencies: [{ code: "CNY", name: "Chinese yuan", symbol: "¥" }] }
];