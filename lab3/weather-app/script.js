import { debounce } from './modules/debounce.js';
import { cache } from './modules/cache.js';
import {
    fetchCurrentWeather,
    fetchForecast,
    fetchCitySuggestions,
    WeatherApiError,
    ERROR_TYPES
} from './modules/api.js';
import { historyStorage } from './modules/storage.js';
import { ui } from './modules/ui.js';

let currentCity = '';
let lastRequestedCity = '';
let lastFetchTime = 0;

const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const cityInput = document.getElementById('cityInput');
const suggestionsContainer = document.getElementById('suggestions');
const historyList = document.getElementById('historyList');
const retryBtn = document.getElementById('retryBtn');

async function loadWeather(city, forceRefresh = false) {
    if (!city || !city.trim()) return;

    const trimmedCity = city.trim();
    lastRequestedCity = trimmedCity;
    const cacheKey = `weather:${trimmedCity}`;

    if (!forceRefresh) {
        const cachedData = cache.get(cacheKey);
        if (cachedData) {
            console.log(`[Cache] Данные для "${trimmedCity}" загружены из кеша сессии`);
            ui.renderWeather(cachedData.weather, true);
            ui.renderForecast(cachedData.forecast);
            currentCity = trimmedCity;
            lastFetchTime = cachedData.timestamp || Date.now();
            historyStorage.add(trimmedCity);
            ui.renderHistory(historyStorage.get());
            return;
        }
    }

    ui.showLoader();
    try {
        console.log(`[API] Запрос свежих данных для "${trimmedCity}"`);
        const [weatherData, forecastData] = await Promise.all([
            fetchCurrentWeather(trimmedCity),
            fetchForecast(trimmedCity)
        ]);

        cache.set(cacheKey, {
            weather: weatherData,
            forecast: forecastData,
            timestamp: Date.now()
        }, 10 * 60 * 1000);

        ui.renderWeather(weatherData, false);
        ui.renderForecast(forecastData);

        currentCity = trimmedCity;
        lastFetchTime = Date.now();

        historyStorage.add(trimmedCity);
        ui.renderHistory(historyStorage.get());
    } catch (error) {
        console.error('[Weather] Ошибка при загрузке погоды:', error);

        if (error instanceof WeatherApiError) {
            ui.showError({
                type: error.type,
                code: error.code,
                title: error.title,
                userMessage: error.userMessage
            });
        } else {
            ui.showError({
                type: ERROR_TYPES.UNKNOWN,
                code: 'UNKNOWN_ERROR',
                title: 'Что-то пошло не так',
                userMessage: error.message || 'Произошла неизвестная ошибка при обработке данных.'
            });
        }
    } finally {
        ui.hideLoader();
    }
}

async function handleSuggestions(query) {
    if (!query || query.length < 3) {
        ui.hideSuggestions();
        return;
    }

    const suggestCacheKey = `suggestions:${query}`;
    const cachedSuggestions = cache.get(suggestCacheKey);

    if (cachedSuggestions) {
        ui.renderSuggestions(cachedSuggestions);
        return;
    }

    const list = await fetchCitySuggestions(query);
    if (list && list.length > 0) {
        cache.set(suggestCacheKey, list, 5 * 60 * 1000);
        ui.renderSuggestions(list);
    } else {
        ui.hideSuggestions();
    }
}

const debouncedGetSuggestions = debounce((val) => {
    handleSuggestions(val);
}, 350);

cityInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val.length < 3) {
        debouncedGetSuggestions.cancel();
        ui.hideSuggestions();
        return;
    }
    debouncedGetSuggestions(val);
});

cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        debouncedGetSuggestions.cancel();
        ui.hideSuggestions();
        loadWeather(ui.getInputValue());
    }
});

searchBtn.addEventListener('click', () => {
    debouncedGetSuggestions.cancel();
    ui.hideSuggestions();
    loadWeather(ui.getInputValue());
});

refreshBtn.addEventListener('click', () => {
    if (!currentCity) return;
    loadWeather(currentCity, true).then(() => {
        console.log('Погода успешно обновлена с сервера!');
    });
});

if (retryBtn) {
    retryBtn.addEventListener('click', () => {
        if (lastRequestedCity) {
            loadWeather(lastRequestedCity, true);
        }
    });
}

if (suggestionsContainer) {
    suggestionsContainer.addEventListener('click', (e) => {
        const item = e.target.closest('.suggestion-item');
        if (item && item.dataset.city) {
            const cityName = item.dataset.city;
            ui.setInputValue(cityName);
            ui.hideSuggestions();
            loadWeather(cityName);
        }
    });
}

window.addEventListener('click', (e) => {
    if (suggestionsContainer && !suggestionsContainer.contains(e.target) && e.target !== cityInput) {
        ui.hideSuggestions();
    }
});

if (historyList) {
    historyList.addEventListener('click', (e) => {
        const item = e.target.closest('.history-item');
        if (item && item.dataset.city) {
            const cityName = item.dataset.city;
            ui.setInputValue(cityName);
            loadWeather(cityName);
        }
    });
}

setInterval(() => {
    if (currentCity && Date.now() - lastFetchTime > 300000) {
        loadWeather(currentCity, true).then(() => {
            console.log('Погода обновлена автоматически');
        });
    }
}, 60000);

window.addEventListener('DOMContentLoaded', () => {
    const history = historyStorage.get();
    ui.renderHistory(history);
    if (history.length > 0) {
        loadWeather(history[0]);
    }
});
