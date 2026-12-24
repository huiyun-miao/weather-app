const searchBar = document.querySelector("#search-bar");
const errorMessage = document.querySelector("#error-message");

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

function handleError(error) {
  switch (error.message) {
    case "BAD_REQUEST":
      return "Invalid location. Please try another one.";
    case "NOT_FOUND":
      return "Invalid API request. Please try again later";
    case "TOO_MANY_REQUESTS":
      return "Too many requests. Please try again later.";
    case "INTERNAL_SERVER_ERROR":
      return "The weather service is temporarily unavailable.";
    default:
      return "An unexpected error occurred. Please try again.";
  }
}

async function getWeather() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      switch (response.status) {
        case 400:
          throw new Error("BAD_REQUEST");
        case 404:
          throw new Error("NOT_FOUND");
        case 429:
          throw new Error("TOO_MANY_REQUESTS");
        case 500:
          throw new Error("INTERNAL_SERVER_ERROR");
        default:
          throw new Error("UNKNOWN_ERROR");
      }
    }

    const data = await response.json();

    address.textContent = data.resolvedAddress.toUpperCase();
    conditions.textContent = data.currentConditions.conditions.toUpperCase();
    temp.textContent = data.currentConditions.temp + "℃";
    feelslike.textContent = `FEELS LIKE: ${data.currentConditions.feelslike}℃`;
    humidity.textContent = `HUMIDITY: ${data.currentConditions.humidity}%`;
    windspeed.textContent = `WIND: ${data.currentConditions.windspeed} km/h`;
  } catch (error) {
    errorMessage.textContent = handleError(error);
  }
}

getWeather();

searchBar.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    errorMessage.textContent = "";
    currentLocation = searchBar.value;
    searchBar.value = "";
    url = updateUrl(currentLocation, unitGroup);
    getWeather();
  }
});
