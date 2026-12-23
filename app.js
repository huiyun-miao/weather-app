const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

const address = document.querySelector("#address");
const conditions = document.querySelector("#conditions");
const temp = document.querySelector("#temp");
const feelslike = document.querySelector("#feelslike");
const humidity = document.querySelector("#humidity");
const windspeed = document.querySelector("#windspeed");

let currentLocation = "Helsinki";
let unitGroup = "metric";

function updateUrl(currentLocation, unitGroup) {
  return (
    "https://weather.visualcrossing.com/" +
    "VisualCrossingWebServices/rest/services/timeline/" +
    `${currentLocation}?unitGroup=${unitGroup}&include=current`
  );
}

let url = updateUrl(currentLocation, unitGroup);

async function getWeather() {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();
  console.log(data);
  console.log(data.currentConditions);
  address.textContent = data.resolvedAddress.toUpperCase();
  conditions.textContent = data.currentConditions.conditions.toUpperCase();
  temp.textContent = data.currentConditions.temp + "℃";
  feelslike.textContent = `FEELS LIKE: ${data.currentConditions.feelslike}℃`;
  humidity.textContent = `HUMIDITY: ${data.currentConditions.humidity}%`;
  windspeed.textContent = `WIND: ${data.currentConditions.windspeed} km/h`;
}

getWeather().catch(console.error);

searchBtn.addEventListener("click", () => {
  currentLocation = searchInput.value;
  url = updateUrl(currentLocation, unitGroup);
  getWeather();
});
