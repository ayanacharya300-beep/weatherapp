const apiKey = '222d37d6e683910b3fdf6896bf57be7a';

//matching your exact html ids and classes
const cityInput = document.getElementById('loc');
const searchBtn = document.getElementById('button');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temperature');
const descEl = document.getElementById('description');
const bottomDiv = document.querySelector('.bottomdiv');

async function getWeather(city){
    if(!city){
        return;
    }

    try{
        //1. fetch current weather for your .weather-display div
        const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=222d37d6e683910b3fdf6896bf57be7a`;
        const currentRes = await fetch(currentUrl);

        if(!currentRes.ok){
            throw new Error('City not found! Please check the spelling.');
        }

        const currentData = await currentRes.json();
        console.log(currentData);

        //update your middke div elements

        cityNameEl.textContent = currentData.name;
        tempEl.textContent=`Temperature: ${currentData.main.temp}c`;
        descEl.textContent=currentData.weather[0].description;

    } catch(error){
        alert(error.message);
    }
}

searchBtn.addEventListener('click', () => {
  getWeather(cityInput.value.trim());
});

getWeather("kolkata");