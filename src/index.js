// =============================================
// Display current date and time WEEK 4
// =============================================
let now = new Date();

console.log(now.getDay());
console.log(now.getHours());
console.log(now.getMinutes());

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let currentDay = days[now.getDay()];
let hours = String(now.getHours()).padStart(2, "0");
let minutes = String(now.getMinutes()).padStart(2, "0");

let formattedDate = `${currentDay} ${hours}:${minutes}`;
console.log(formattedDate);

let dateElement = document.querySelector("#current-date");
dateElement.innerHTML = formattedDate;
// =============================================
// DOM ELEMENT SELECTORS
// WEEK4 + WEEK5
// =============================================

let searchForm = document.querySelector("#search-form");

let cityInput = document.querySelector("#city-input");

let cityName = document.querySelector("#city-name");

// WEEK 5 - Display current temperature

let temperatureElement = document.querySelector("#temperature-value");
let weatherIcon = document.querySelector("#weather-icon");

// =============================================
// FUNCTIONS
// =============================================

function displayTemperature(response) {
  console.log(response.data);
  let temperature = response.data.temperature.current;
  temperatureElement.innerHTML = Math.round(temperature);
  weatherIcon.src = response.data.condition.icon_url.replace(
    "http://",
    "https://",
  );

  console.log("Icon URL:", weatherIcon.src);
}

function handleSearchedCity(event) {
  event.preventDefault();

  let searchedCity = cityInput.value;

  // WEEK 5 API KEY (ADD-ON)
  let apiKey = "c083f49obftb45b0b6a902f79adaf8bb";

  cityName.innerHTML = searchedCity;

  // WEEK 5 NEW API CODE PLACEMENT GOES HERE (ADD-ON)
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${searchedCity}&key=${apiKey}&units=metric`;

  axios.get(apiUrl).then(displayTemperature);
}

// =============================================
// EVENT LISTENERS
// =============================================
searchForm.addEventListener("submit", handleSearchedCity);
