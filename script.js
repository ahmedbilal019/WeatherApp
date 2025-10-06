let search = document.getElementById("SearchBar");

let mykey = "2XCG2WCNCZJMXE6HXQQHU7EJM";
async function searchWeather(city) {
  try {
    let fetchWeather = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/?key=${mykey}`
    );
    let data = await fetchWeather.json();
    console.log(data);
    let cityData = data.currentConditions;
    console.log(cityData);
    let cityname = document.getElementById("cityname");
    let temp = document.getElementById("temprature");
    let weather_Condition = document.getElementById("weatherCondition");
    let humidity = document.getElementById("humidity");
    let windspeed = document.getElementById("windSpeed");
    cityname.innerText = data.address;
    temCelcius = (cityData.temp - 32) * (5 / 9);
    temCelcius = temCelcius.toPrecision(3);
    temp.innerText =
      "Temperature:  " + cityData.temp + "°F / " + temCelcius + "°C";
    weather_Condition.innerText = cityData.conditions;
    humidity.innerText = "Humidity: " + cityData.humidity + "%";
    windspeed.innerText = "Wind Speed:  " + cityData.windspeed + "mph";
  } catch (error) {
    if (city === "") {
      alert("Please Write city name.");
    }
    console.log(error.message);
  }
}

function fun_search() {
  let city = search.value;
  searchWeather(city);
}
