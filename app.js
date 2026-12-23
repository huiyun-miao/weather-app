const searchInput = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-btn");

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
  console.log(data.currentConditions);
}

getWeather().catch(console.error);

searchBtn.addEventListener("click", () => {
  currentLocation = searchInput.value;
  url = updateUrl(currentLocation, unitGroup);
  getWeather();
});
