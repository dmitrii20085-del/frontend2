const API_KEY = 'ad4f1b2ea912d251e1c2be19d322baf0';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const loader = document.getElementById('loader');
const weatherResult = document.getElementById('weatherResult');
const historyList = document.getElementById('historyList');
const forecastList = document.getElementById('forecastList');

let lastFetchTime = 0;
let currentCity = '';

function updateHistory(city) {
    let history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    history = history.filter(item => item !== city);
    history.unshift(city);
    if (history.length > 5) history.pop();
    localStorage.setItem('weatherHistory', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    historyList.innerHTML = history.map(city => `<li>${city}</li>`).join('');
}

async function fetchForecast(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&APPID=${API_KEY}&units=metric&lang=ru`);
        const data = await response.json();
        if (data.cod !== "200") return;
        
        const dailyData = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
        
        forecastList.innerHTML = dailyData.map(item => `
            <div class="forecast-item">
                <p>${new Date(item.dt * 1000).toLocaleDateString('ru', { weekday: 'short' })}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="icon">
                <p>${Math.round(item.main.temp)}°C</p>
            </div>
        `).join('');
    } catch (e) {
        console.error('Ошибка прогноза:', e);
    }
}

async function fetchWeather(city) {
    if (!city) return;
    loader.classList.remove('hidden');
    try {
        const response = await fetch(`${BASE_URL}?q=${city}&APPID=${API_KEY}&units=metric&lang=ru`);
        if (!response.ok) throw new Error('Город не найден');
        const data = await response.json();
        displayWeather(data);
        await fetchForecast(city);
        lastFetchTime = Date.now();
        currentCity = city;
        updateHistory(city);
    } catch (error) {
        alert(error.message);
    } finally {
        loader.classList.add('hidden');
    }
}

const weatherIcon = document.getElementById('weatherIcon');
const weatherDetails = document.getElementById('weatherDetails');

function displayWeather(data) {
    const iconCode = data.weather[0].icon;
    weatherIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="Weather Icon">`;
    weatherDetails.innerHTML = `
        <h2>Погода в ${data.name}</h2>
        <p>Температура: ${data.main.temp}°C</p>
        <p>Ощущается как: ${data.main.feels_like}°C</p>
        <p>Влажность: ${data.main.humidity}%</p>
        <p>Описание: ${data.weather[0].description}</p>
        <p>Скорость ветра: ${data.wind.speed} м/с</p>
    `;
}

searchBtn.addEventListener('click', () => fetchWeather(cityInput.value));

const suggestions = document.getElementById('suggestions');

async function getSuggestions(query) {
    if (query.length < 3) {
        suggestions.classList.add('hidden');
        return;
    }
    try {
        const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`);
        const data = await response.json();
        if (data && data.length > 0) {
            suggestions.innerHTML = data.map(city => `<div onmousedown="selectCity('${city.name}, ${city.country}')">${city.name}, ${city.country}</div>`).join('');
            suggestions.classList.remove('hidden');
        } else {
            suggestions.classList.add('hidden');
        }
    } catch (e) {
        console.error(e);
    }
}

function selectCity(name) {
    cityInput.value = name;
    suggestions.classList.add('hidden');
    suggestions.innerHTML = '';
    fetchWeather(name);
}

cityInput.addEventListener('input', (e) => getSuggestions(e.target.value));

window.addEventListener('click', (e) => {
    if (!suggestions.contains(e.target) && e.target !== cityInput) {
        suggestions.classList.add('hidden');
    }
});

refreshBtn.addEventListener('click', () => {
    if (!currentCity) return;
    fetchWeather(currentCity).then(() => {
        console.log('Погода успешно обновлена!');
    });
});

setInterval(() => {
    if (currentCity && Date.now() - lastFetchTime > 300000) {
        fetchWeather(currentCity).then(() => {
            console.log('Погода обновлена автоматически');
        });
    }
}, 60000);

historyList.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        fetchWeather(e.target.textContent);
    }
});

renderHistory();

window.addEventListener('load', () => {
    const history = JSON.parse(localStorage.getItem('weatherHistory') || '[]');
    if (history.length > 0) {
        fetchWeather(history[0]);
    }
});
