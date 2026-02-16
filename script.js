async function getWeather() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    // Weather data
    const weatherUrl =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    // Reverse geocoding (city name)
    const geoUrl =
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    try {
      const weatherRes = await fetch(weatherUrl);
      const weatherData = await weatherRes.json();

      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      const city =
        geoData.address.city ||
        geoData.address.town ||
        geoData.address.village ||
        "Your Location";

      document.getElementById("location").innerText = `📍 ${city}`;
      document.getElementById("temp").innerText =
        weatherData.current_weather.temperature + "°C";

      document.getElementById("wind").innerText =
        weatherData.current_weather.windspeed;

      const code = weatherData.current_weather.weathercode;
      setWeatherIcon(code);

    } catch (err) {
      alert("Failed to load weather");
      console.error(err);
    }
  }, () => {
    alert("Please allow location access");
  });
}

function setWeatherIcon(code) {
  let icon = "☀️";
  let text = "Clear";

  if (code >= 1 && code <= 3) {
    icon = "⛅";
    text = "Cloudy";
  } else if (code >= 45 && code <= 48) {
    icon = "🌫";
    text = "Fog";
  } else if (code >= 51 && code <= 67) {
    icon = "🌧";
    text = "Rain";
  } else if (code >= 71 && code <= 77) {
    icon = "❄️";
    text = "Snow";
  } else if (code >= 95) {
    icon = "⛈";
    text = "Storm";
  }

  document.getElementById("condition").innerText = text;
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/10d@2x.png`;
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

getWeather();
