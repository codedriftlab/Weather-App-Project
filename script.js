
const apikey = "4067bb3455aa1db03b51cb6892286491";
const url = "api.openweathermap.org/data/2.5/forecast?";

    const input = document.querySelector(".inpt");
    const searchBtn = document.querySelector(".srch");

    const cityEl = document.querySelector(".city");
    const tempEl = document.querySelector(".temp");
    const descEl = document.querySelector(".desc");
    const humidityEl = document.querySelector(".humidity");
    const windEl = document.querySelector(".wind");
    const feelsEl = document.querySelector(".feels");
    const forecastEl = document.querySelector(".forecast");

    searchBtn.addEventListener("click", () => {
      const city = input.value.trim();
      if (city) getWeather(city);
    });

    async function getWeather(city) {
      try {
        const res = await fetch(`https://${url}q=${city}&units=metric&appid=${apikey}`);
        const data = await res.json();

        if (data.cod !== "200") {
          alert("City not found!");
          return;
        }

        updateCurrentWeather(data);
        updateForecast(data);

      } catch (error) {
        alert("Error fetching weather data");
        console.error(error);
      }
    }

    function updateCurrentWeather(data) {
      const current = data.list[0];

      cityEl.textContent = data.city.name;
      tempEl.textContent = `${Math.round(current.main.temp)}°C`;
      descEl.textContent = current.weather[0].description;
      humidityEl.textContent = `${current.main.humidity}%`;
      windEl.textContent = `${current.wind.speed} km/h`;
      feelsEl.textContent = `${Math.round(current.main.feels_like)}°C`;
    }

    function updateForecast(data) {
      forecastEl.innerHTML = "";

      const dailyForecast = data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
      );

      dailyForecast.slice(0, 5).forEach(day => {
        const date = new Date(day.dt_txt);
        const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        const temp = Math.round(day.main.temp);
        const icon = getWeatherIcon(day.weather[0].main);

        forecastEl.innerHTML += `
          <div class="bg-blue-50 w-[95px] p-2 text-center rounded-md">
            <p class="text-sm">${dayName}</p>
            <p class="text-xl">${icon}</p>
            <p class="font-semibold">${temp}°</p>
          </div>
        `;
      });
    }

    function getWeatherIcon(weather) {
      switch (weather) {
        case "Clear": return "☀️";
        case "Clouds": return "☁️";
        case "Rain": return "🌧";
        case "Snow": return "❄️";
        case "Thunderstorm": return "⛈";
        default: return "🌥";
      }
    }
 