let apiKey = "3dc687e06fe5d0e1ab5b4e2a09d73330";
let apiurl =
  "https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}";

// let longlatapi = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`;

// type in the city name
// clicking the button
// getting the response
// get longitude and latitude
// get  wether conditions
const button = document.querySelector(".search-side button");
button.addEventListener("click", handleSubmit);

function handleSubmit() {
  const searchinput = document.querySelector(".search-side input");
  let city = searchinput.value;
  console.log("click");
  if (!city || city === "") {
    document.querySelector(".error-message ").classList.remove("hidden");
    return;
  }
  let trimmedCity = city.trim();
  getLongLatt(trimmedCity);

  savelastcity(trimmedCity);
}
async function getLongLatt(city) {
  let country = city;
  try {
    const response = await fetch(
      `http://api.openweathermap.org/data/2.5/weather?&units=metric&q=${country}&limit=5&appid=${apiKey}`
    );
    console.log("response object from orderpizza2", response);
    const data = await response.json();
    console.log("data", data);
    document.getElementById("humidity").textContent = data.main.humidity + "%";
    document.getElementById("temperature").textContent = data.main.temp + "°C";

    document.getElementById("wind-speed").textContent =
      data.wind.speed + "km/h";
    // const firstData = data[0];

    // getWeather(firstData);
    // console.log("first data", firstData);
  } catch (error) {
    console.log("catch block for orderpizza2", error);
  } finally {
    console.log("service called");
  }
}

async function getweather(data) {
  let datas = data;
  try {
    const response = await fetch(
      `http://api.openweathermap.org/geo/1.0/direct?q=city}&zlimit=5&appid=${apiKey}`
    );
    console.log("response object from orderpizza2", response);

    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("catchblock for orderpizza2", error);
  } finally {
    console.log("service called");
  }
}

// searchBtn.addEventListener("click", function () {
//   const city = cityInput.value.trim().toLowerCase();

//   if (city === "lagos") {
//     errorMessage.style.display = "block";
//   } else {
//     errorMessage.style.display = "none";

//     if (city !== "") {
//       cityName.textContent = city;
//     }
//   }
// });

// cityInput.addEventListener("keypress", function (event) {
//   if (event.key === "Enter") {
//     const city = cityInput.value.trim().toLowerCase();

//     if (city === "lagos") {
//       errorMessage.style.display = "block";
//     } else {
//       errorMessage.style.display = "none";

//       if (city !== "") {
//         cityName.textContent = city;
//       }
//     }
//   }
// });

// the whole local storage stuff

function savelastcity(city) {
  localStorage.setItem("last city", city);
}

window.addEventListener("DOMContentLoaded", function () {
  const lastcity = localStorage.getItem("last city");
  if (lastcity) {
    const searchInput = document.querySelector(".search-side input");
    if (searchInput) {
      searchInput.value = lastcity;
      getLongLatt(lastcity);
    }
  }
});

const searchInput = document.querySelector(".search-side input");

if (searchInput) {
  let trimmedCity = searchInput.value.trim();

  if (trimmedCity) {
    savelastcity(trimmedCity);
    getLongLatt(trimmedCity);
  }
}
