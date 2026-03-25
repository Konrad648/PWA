const cityName = document.querySelector('p.city');
const input = document.querySelector('.search_input');
const temperature = document.querySelector('p.temp');
const date = document.querySelector('p.date');
const description = document.querySelector('p.description');
const feelsLike = document.querySelector('p.feels_like');
const windSpeed = document.querySelector('p.wind_speed');
const pressure = document.querySelector('p.pressure');
const humidity = document.querySelector('p.humidity');
const clouds = document.querySelector('p.clouds');
const visibility = document.querySelector('p.visibility');
const rain = document.querySelector('p.rain');

const apiInfo = {
    link: "https://api.openweathermap.org/data/2.5/weather?q=",
    key: "&appid=f00a4ce9f18cf629e98590518d6817da",
    units: "&units=metric",
    lang: "&lang=pl"
};

async function getWeather() {
    const apiCity = input.value;
    if (apiCity === "") return;

    const apiURL = `${apiInfo.link}${apiCity}${apiInfo.key}${apiInfo.units}${apiInfo.lang}`;

    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        cityName.textContent = data.name;
        temperature.textContent = data.main.temp + "°C";
        date.textContent = new Date().toLocaleDateString("pl-PL");
        description.textContent = data.weather[0].description;
        feelsLike.textContent = "Odczuwalna: " + data.main.feels_like + "°C";
        windSpeed.textContent = data.wind.speed + " km/h";
        pressure.textContent = data.main.pressure + " hPa";
        humidity.textContent = data.main.humidity + "%";
        clouds.textContent = data.clouds.all + "%";
        visibility.textContent = data.visibility + " m";
        rain.textContent = data.rain ? data.rain["1h"] + " mm" : "0 mm";

    } catch (error) {
        alert("Nie znaleziono miasta!");
    }
}

// POBIERANIE PO ENTER
input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        getWeather();
    }
});