const GIPHY_API_KEY = 'HEBP1mNnIE2wmID7DuVeoi3fMmNCgOq6';
const WEATHER_API_KEY = 'EHPELGWHCUM87YF3C2R4M3HJU';  // <-- Replace with your real key

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  try {
    // Fetch weather data from Visual Crossing
    const weatherRes = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${WEATHER_API_KEY}`);
    if (!weatherRes.ok) throw new Error("City not found");

    const weatherData = await weatherRes.json();
    const temperature = weatherData.currentConditions.temp;
    const humidity = weatherData.currentConditions.humidity;
    const description = weatherData.currentConditions.conditions;
    const location = weatherData.resolvedAddress;

    // Fetch GIF from Giphy
    const giphyRes = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=${GIPHY_API_KEY}&s=${description}`, { mode: "cors" });
    const giphyData = await giphyRes.json();
    const gifUrl = giphyData.data.images.original.url;

    // Update UI
    document.getElementById("cityName").textContent = location;
    document.getElementById("temperature").textContent = temperature + "";
    document.getElementById("humidity").textContent = humidity + "";
    document.getElementById("description").textContent = description;
    document.getElementById("weatherGif").src = gifUrl;

    document.getElementById("weatherResult").classList.remove("hidden");

  } catch (error) {
    alert("Error: " + error.message);
    console.error(error);
  }
}
