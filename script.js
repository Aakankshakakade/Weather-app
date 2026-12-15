const form = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusText = document.querySelector("#status");

const weatherDescriptions = {
  0: ["Clear sky", "☀️"], 1: ["Mainly clear", "🌤️"], 2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"], 45: ["Fog", "🌫️"], 48: ["Depositing rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"], 53: ["Moderate drizzle", "🌦️"], 55: ["Dense drizzle", "🌧️"],
  56: ["Freezing drizzle", "🌧️"], 57: ["Dense freezing drizzle", "🌧️"],
  61: ["Slight rain", "🌦️"], 63: ["Moderate rain", "🌧️"], 65: ["Heavy rain", "🌧️"],
  66: ["Freezing rain", "🌧️"], 67: ["Heavy freezing rain", "🌧️"],
  71: ["Slight snow", "🌨️"], 73: ["Moderate snow", "🌨️"], 75: ["Heavy snow", "❄️"],
  77: ["Snow grains", "🌨️"], 80: ["Rain showers", "🌦️"], 81: ["Moderate showers", "🌧️"],
  82: ["Violent rain showers", "⛈️"], 85: ["Snow showers", "🌨️"], 86: ["Heavy snow showers", "❄️"],
  из: ["Thunderstorm", "⛈️"], 95: ["Thunderstorm", "⛈️"], 96: ["Thunderstorm with hail", "⛈️"],
  99: ["Thunderstorm with heavy hail", "⛈️"]
};

function weatherInfo(code) {
  return weatherDescriptions[code] || ["Weather conditions", "🌤️"];
}

function formatDay(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString("en", { weekday: "short" });
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#ff9a9a" : "";
}

async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not search for that city. Please try again.");
  const data = await response.json();
  if (!data.results?.length) throw new Error("City not found. Check the spelling and try again.");
  return data.results[0];
}

async function getWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude, longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    forecast_days: "5",
    timezone: "auto"
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!response.ok) throw new Error("Weather data is temporarily unavailable. Please try again.");
  return response.json();
}

function renderForecast(daily) {
  const grid = document.querySelector("#forecast-grid");
  grid.innerHTML = daily.time.map((date, index) => {
    const [description, icon] = weatherInfo(daily.weather_code[index]);
    return `<article class="forecast-day">
      <p>${index === 0 ? "Today" : formatDay(date)}</p>
      <span class="forecast-icon" title="${description}">${icon}</span>
      <strong>${Math.round(daily.temperature_2m_max[index])}° <span style="color:#9baac0;font-weight:400">${Math.round(daily.temperature_2m_min[index])}°</span></strong>
      <small>${description}</small>
    </article>`;
  }).join("");
}

function renderWeather(place, data) {
  const current = data.current;
  const [description, icon] = weatherInfo(current.weather_code);
  document.querySelector("#city-name").textContent = `${place.name}, ${place.country || place.admin1 || ""}`.replace(/, $/, "");
  document.querySelector("#local-date").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  document.querySelector("#condition").textContent = description;
  document.querySelector("#weather-icon").textContent = icon;
  document.querySelector("#temperature").textContent = Math.round(current.temperature_2m);
  document.querySelector("#feels-like").textContent = `${Math.round(current.apparent_temperature)}°C`;
  document.querySelector("#humidity").textContent = `${current.relative_humidity_2m}%`;
  document.querySelector("#wind").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  document.querySelector("#precipitation").textContent = `${current.precipitation} mm`;
  renderForecast(data.daily);
}

async function searchCity(city) {
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
  setStatus(`Finding weather for ${city}...`);
  try {
    const place = await getCoordinates(city);
    const data = await getWeather(place.latitude, place.longitude);
    renderWeather(place, data);
    setStatus(`Weather updated for ${place.name}.`);
  } catch (error) {
    setStatus(error.message || "Something went wrong. Please try again.", true);
  } finally {
    searchButton.disabled = false;
    searchButton.innerHTML = 'Search <span aria-hidden="true">→</span>';
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (city) searchCity(city);
});

searchCity("Pune");
