const apiKey = "93d63e0b89a84debb17194606252201";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");

const fetchWeather = async (city) => {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    document.getElementById("location").innerText = `${data.location.name}, ${data.location.country}`;
    document.getElementById("description").innerText = data.current.condition.text;
    document.getElementById("temperature").innerText = data.current.temp_c;
    document.getElementById("humidity").innerText = data.current.humidity;
    document.getElementById("windSpeed").innerText = data.current.wind_kph;
  } catch (error) {
    alert(error.message);
  }
};

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    alert("Please enter a city name");
  }
});
