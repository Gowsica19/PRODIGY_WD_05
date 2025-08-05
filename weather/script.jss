const apiKey = "YOUR_API_KEY_HERE";

async function getWeatherByCity() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city name");

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  fetchWeather(url);
}

function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
      fetchWeather(url);
    }, () => {
      alert("Unable to access location");
    });
  } else {
    alert("Geolocation not supported by your browser");
  }
}

async function fetchWeather(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.cod !== 200) {
      document.getElementById("weatherResult").innerHTML = `<p>${data.message}</p>`;
      return;
    }

    displayWeather(data);
  } catch (error) {
    console.error("Error fetching weather:", error);
  }
}

function displayWeather(data) {
  const html = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
    <p><strong>Condition:</strong> ${data.weather[0].main}</p>
    <p><strong>Description:</strong> ${data.weather[0].description}</p>
    <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
  `;
  document.getElementById("weatherResult").innerHTML = html;
}

