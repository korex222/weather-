let apiKey = "3e300be3558d50948cd69d2514d50a1a";
let apiURL =
  "https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}"; // to get the city weather
let longLatAPI =
  "http://api.openweathermap.org/geo/1.0/direct?q={city}&limit=5&appid={API key}"; // get longitude and lattitude

// type in the city name
// clicking the button
// getting the response (viewing their weather details)

//  - Get longitude and lattitude from the citty entered
//  - Get weather conditions with the longitude and lattitude

const button = document.querySelector(".search button");

button.addEventListener("click", handleSubmit);

function handleSubmit() {
  const searchInput = document.querySelector(".search input");
  let city = searchInput.value;
  console.log("click");
  if (!city || city === "") {
    document.querySelector(".error").classList.remove("hidden");
    return;
  }
  let trimmedCity = city.trim();
  getLongLatt(trimmedCity);
}

async function getLongLatt(city) {
  try {
    // const apiUrl =
    //   "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

    const response = await fetch(
      `http://api.openweathermap.org/data/2.5/weather?&units=metric&q=${city}&limit=5&appid=${apiKey}`,
    );
    console.log("Response object from orderPizza2", response);

    // to get the data await for the response to reac
    const data = await response.json();
    console.log(data);
    const firstData = data[0];

    //passing first data in the response array so we can use the first one
    getWeather(firstData);
    console.log("first data", firstData);
  } catch (error) {
    console.error("Catch block for orderPizza2", error);
  } finally {
    console.log("Service called"); // Either success or failure response has been retrived
  }
}

async function getWeather(data) {
  let datas = data;
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/4.0/onecall/current?lat=${datas.lat}&lon=${datas.lon}&appid=${apiKey}`,
    );
    console.log("Response object from orderPizza2", response);

    // to get the data await for the response to reac
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Catch block for orderPizza2", error);
  } finally {
    console.log("Service called"); // Either success or failure response has been retrived
  }
}
