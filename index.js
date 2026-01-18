const userCity = document.getElementById("userCity");
const mySubmit = document.getElementById("mySubmit");
const cityName = document.getElementById("cityName");
const degree = document.getElementById("deg");
const weatherImage = document.getElementById("weatherImage");

userCity.addEventListener("keydown", (event) => {
  if (event.key == "Enter") {
    mySubmit.click();
  }
});

mySubmit.addEventListener("click", async () => {
  try {
    const API_KEY = "bc0816a1a1fbf2ced22de70d41dc5536";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${userCity.value}&units=metric&appid=${API_KEY}`;

    if (userCity.value.trim() === "") {
      cityName.innerHTML = "Please, enter the city";
      degree.innerHTML = "";
      weatherImage.src = "";
      return;
    }

    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City is not found");
      } else {
        throw new Error("Something went wrong");
      }
    }
    const data = await response.json();

    localStorage.setItem("lastCity", userCity.value);

    cityName.innerHTML = `In ${
      userCity.value.charAt(0).toUpperCase() + userCity.value.slice(1)
    } is:`;
    cityName.style.color = "black";
    degree.innerHTML = `${data.main.temp.toFixed(1  )} &deg;C`;

    switch (true) {
      case data.main.temp <= 0:
        weatherImage.src = "images/snow.png";
        break;
      case data.main.temp > 0 && data.main.temp <= 10:
        weatherImage.src = "images/drizzle.png";
        break;
      case data.main.temp > 10 && data.main.temp <= 15:
        weatherImage.src = "images/clouds.png";
        break;
      case data.main.temp > 15:
        weatherImage.src = "images/clear.png";
        break;
      default:
        document.body.innerHTML = "No data";
    }
  } catch (error) {
    displayError(error.message);
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const savedCity = localStorage.getItem("lastCity");
  if (savedCity) {
    userCity.value = localStorage.getItem("lastCity");
    mySubmit.click();
  }
});

function displayError(error) {
  cityName.innerHTML = error;
  cityName.style.color = "red";
  degree.innerHTML = "";
  weatherImage.src = "";
}
