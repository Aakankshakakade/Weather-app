# WeatherNow — Weather App

A responsive weather application built with **HTML, CSS and JavaScript**. Search for a city to view current weather conditions and a five-day forecast.

## Features

- Search weather by city name
- Current temperature and feels-like temperature
- Weather condition and icon
- Humidity, wind speed and precipitation
- Five-day forecast with daily high and low temperatures
- Responsive layout for desktop and mobile
- Friendly loading and error messages

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+, Fetch API)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)

No API key is required for the Open-Meteo endpoints used in this demo.

## Run Locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.
4. Search for a city, such as Pune, Mumbai, London or Tokyo.

> An internet connection is required because the app retrieves live weather data from Open-Meteo.

## Project Structure

```text
Weather-App/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## GitHub

```bash
git init
git add .
git commit -m "Initial commit - Weather App"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Future Improvements

- Add a temperature unit toggle (°C / °F)
- Add current-location weather
- Add hourly forecast
- Add saved favourite cities

## Data Attribution

Weather data is provided by [Open-Meteo](https://open-meteo.com/).
