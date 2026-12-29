import { ERROR_TYPES } from './api.js';

const loader = document.getElementById('loader');
const weatherContent = document.getElementById('weatherContent');
const weatherIcon = document.getElementById('weatherIcon');
const weatherDetails = document.getElementById('weatherDetails');
const forecastContainer = document.getElementById('forecast');
const forecastList = document.getElementById('forecastList');

const errorScreen = document.getElementById('errorScreen');
const errorIcon = document.getElementById('errorIcon');
const errorTitle = document.getElementById('errorTitle');
const errorMessage = document.getElementById('errorMessage');
const errorCode = document.getElementById('errorCode');

const suggestions = document.getElementById('suggestions');
const historyList = document.getElementById('historyList');
const cityInput = document.getElementById('cityInput');

const ERROR_ICONS = {
    [ERROR_TYPES.NETWORK]: '📡',
    [ERROR_TYPES.NOT_FOUND]: '🔍',
    [ERROR_TYPES.UNKNOWN]: '⚠️'
};

export const ui = {

    showLoader() {
        if (loader) loader.classList.remove('hidden');
    },

    hideLoader() {
        if (loader) loader.classList.add('hidden');
    },

    renderWeather(data, isFromCache = false) {
        this.clearError();

        if (weatherContent) weatherContent.classList.remove('hidden');

        const iconCode = data.weather[0].icon;
        if (weatherIcon) {
            weatherIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" alt="${data.weather[0].description}">`;
        }

        const cacheBadge = isFromCache
            ? '<span class="cache-badge" title="Данные взяты из кеша сессии">⚡ из кеша</span>'
            : '';

        if (weatherDetails) {
            weatherDetails.innerHTML = `
                <h2>Погода в ${data.name} ${cacheBadge}</h2>
                <p>Температура: <strong>${Math.round(data.main.temp)}°C</strong></p>
                <p>Ощущается как: ${Math.round(data.main.feels_like)}°C</p>
                <p>Влажность: ${data.main.humidity}%</p>
                <p>Описание: ${data.weather[0].description}</p>
                <p>Скорость ветра: ${data.wind.speed} м/с</p>
            `;
        }
    },

    renderForecast(data) {
        if (!forecastList) return;

        if (!data || !Array.isArray(data.list)) {
            if (forecastContainer) forecastContainer.classList.add('hidden');
            return;
        }

        if (forecastContainer) forecastContainer.classList.remove('hidden');

        const dailyData = data.list.filter((_, index) => index % 8 === 0).slice(0, 5);

        forecastList.innerHTML = dailyData.map((item) => `
            <div class="forecast-item">
                <p class="forecast-day">${new Date(item.dt * 1000).toLocaleDateString('ru', { weekday: 'short' })}</p>
                <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="${item.weather[0].description}">
                <p class="forecast-temp">${Math.round(item.main.temp)}°C</p>
            </div>
        `).join('');
    },

    showError({ type, code, title, userMessage }) {
        // Скрываем основной погодный контент
        if (weatherContent) weatherContent.classList.add('hidden');

        if (errorScreen) {
            errorScreen.classList.remove('hidden');

            if (errorIcon) {
                errorIcon.textContent = ERROR_ICONS[type] || '⚠️';
            }
            if (errorTitle) {
                errorTitle.textContent = title || 'Ошибка запроса';
            }
            if (errorMessage) {
                errorMessage.textContent = userMessage || 'Не удалось получить данные.';
            }
            if (errorCode) {
                errorCode.textContent = String(code);
            }
        }
    },

    clearError() {
        if (errorScreen) {
            errorScreen.classList.add('hidden');
        }
    },

    renderSuggestions(cities) {
        if (!suggestions) return;

        if (!cities || cities.length === 0) {
            this.hideSuggestions();
            return;
        }

        suggestions.innerHTML = cities.map((city) => {
            const statePart = city.state ? `, ${city.state}` : '';
            const fullName = `${city.name}${statePart}, ${city.country}`;
            return `<div class="suggestion-item" data-city="${fullName}">${fullName}</div>`;
        }).join('');

        suggestions.classList.remove('hidden');
    },

    hideSuggestions() {
        if (suggestions) {
            suggestions.classList.add('hidden');
            suggestions.innerHTML = '';
        }
    },

    renderHistory(history) {
        if (!historyList) return;
        if (!history || history.length === 0) {
            historyList.innerHTML = '<li class="history-empty">История поиска пуста</li>';
            return;
        }
        historyList.innerHTML = history.map((city) => `
            <li class="history-item" data-city="${city}">${city}</li>
        `).join('');
    },

    getInputValue() {
        return cityInput ? cityInput.value.trim() : '';
    },

    setInputValue(val) {
        if (cityInput) cityInput.value = val;
    }
};
