document.getElementById('getWeatherBtn').addEventListener('click', fetchWeatherData);

function fetchWeatherData() {
  const city = document.getElementById('cityInput').value.trim();
  const country = document.getElementById('countryInput').value.trim();
  
  if (city === '') {
    displayMessage('Please enter a city name.');
    return;
  }

  // Combine city and country for more accurate searches
  const query = country ? `${city},${country}` : city;

  const apiKey = 'YOUR_API_KEY'; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&exclude={part}&appid={API key}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === 200) {
        displayWeather(data);
      } else {
        displayMessage('City or country not found.');
      }
    })
    .catch(() => displayMessage('Error fetching weather data.'));
}

function displayWeather(data) {
  const resultDiv = document.getElementById('weatherResult');
  resultDiv.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Weather: ${data.weather[0].description}</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind Speed: ${data.wind.speed} m/s</p>
  `;
}

function displayMessage(message) {
  document.getElementById('weatherResult').innerHTML = `<p>${message}</p>`;
}
