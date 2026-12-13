var input = document.getElementById("cityInput");
var message = document.getElementById("message");
var card = document.getElementById("weatherCard");

// press Enter to search
input.addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    getWeather();
  }
});

// weather code -> text and emoji (WMO codes used by Open-Meteo)
var weatherCodes = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Drizzle", "🌦️"],
  55: ["Heavy drizzle", "🌧️"],
  61: ["Light rain", "🌧️"],
  63: ["Rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  71: ["Light snow", "🌨️"],
  73: ["Snow", "🌨️"],
  75: ["Heavy snow", "❄️"],
  80: ["Rain showers", "🌦️"],
  81: ["Rain showers", "🌦️"],
  82: ["Heavy showers", "⛈️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Thunderstorm with hail", "⛈️"]
};

// find text and emoji for a code (if code is not in list, show a default)
function getCondition(code) {
  if (weatherCodes[code]) {
    return weatherCodes[code];
  }
  return ["Unknown", "🌡️"];
}

async function getWeather() {
  var city = input.value.trim();

  if (city == "") {
    showMessage("Please enter a city name.", true);
    return;
  }

  showMessage("Loading...", false);
  card.style.display = "none";

  try {
    // step 1: city name -> latitude and longitude
    var geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" +
                 encodeURIComponent(city);
    var geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error("Geocoding error: " + geoResponse.status);
    }
    var geoData = await geoResponse.json();

    // city not found
    if (!geoData.results || geoData.results.length == 0) {
      showMessage("City not found. Please check the spelling.", true);
      return;
    }

    var place = geoData.results[0];

    // step 2: latitude and longitude -> weather
    var weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude +
      "&longitude=" + place.longitude +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
      "&timezone=auto&forecast_days=6";

    var weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error("Weather error: " + weatherResponse.status);
    }
    var weather = await weatherResponse.json();

    showMessage("", false);
    showWeather(place, weather);

  } catch (error) {
    console.log("Error:", error);
    showMessage("Something went wrong. Check your internet connection.", true);
  }
}

// show the weather on the page
function showWeather(place, weather) {
  var now = weather.current;
  var condition = getCondition(now.weather_code);

  // city name with country
  var title = place.name;
  if (place.country) {
    title = title + ", " + place.country;
  }

  document.getElementById("cityName").textContent = title;
  document.getElementById("icon").textContent = condition[1];
  document.getElementById("temp").textContent = Math.round(now.temperature_2m);
  document.getElementById("condition").textContent = condition[0];
  document.getElementById("humidity").textContent = now.relative_humidity_2m + " %";
  document.getElementById("feels").textContent = Math.round(now.apparent_temperature) + " °C";
  document.getElementById("wind").textContent = Math.round(now.wind_speed_10m) + " km/h";

  showForecast(weather.daily);
  card.style.display = "block";
}

// show next 5 days (index 0 is today, so we start from 1)
function showForecast(daily) {
  var box = document.getElementById("forecast");
  box.innerHTML = "";

  var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (var i = 1; i < daily.time.length; i++) {
    var date = new Date(daily.time[i] + "T00:00:00");
    var cond = getCondition(daily.weather_code[i]);

    var day = document.createElement("div");
    day.className = "day";
    day.innerHTML =
      "<div>" + dayNames[date.getDay()] + "</div>" +
      "<div class='d-icon'>" + cond[1] + "</div>" +
      "<div class='max'>" + Math.round(daily.temperature_2m_max[i]) + "°</div>" +
      "<div class='min'>" + Math.round(daily.temperature_2m_min[i]) + "°</div>";
    box.appendChild(day);
  }
}

function showMessage(text, isError) {
  message.textContent = text;
  message.className = isError ? "message error" : "message";
}
