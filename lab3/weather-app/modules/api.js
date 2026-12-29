const API_KEY = 'ad4f1b2ea912d251e1c2be19d322baf0';
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';

export const ERROR_TYPES = {
    NETWORK: 'NETWORK',
    NOT_FOUND: 'NOT_FOUND',
    UNKNOWN: 'UNKNOWN'
};

export class WeatherApiError extends Error {
    constructor(type, code, userMessage, title = 'Ошибка', details = null) {
        super(userMessage);
        this.name = 'WeatherApiError';
        this.type = type;
        this.code = code;
        this.userMessage = userMessage;
        this.title = title;
        this.details = details;
    }
}

async function fetchJson(url) {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
        throw new WeatherApiError(
            ERROR_TYPES.NETWORK,
            'ERR_NETWORK',
            'Отсутствует интернет-соединение. Пожалуйста, проверьте подключение к сети.',
            'Нет подключения к сети'
        );
    }

    let response;
    try {
        response = await fetch(url);
    } catch (networkErr) {
        throw new WeatherApiError(
            ERROR_TYPES.NETWORK,
            'ERR_NETWORK',
            'Не удалось связаться с сервером погоды. Проверьте интернет-соединение.',
            'Нет подключения к сети',
            networkErr
        );
    }

    let data;
    try {
        data = await response.json();
    } catch (parseErr) {
        throw new WeatherApiError(
            ERROR_TYPES.UNKNOWN,
            response.status || 500,
            'Ошибка при обработке данных от сервера погоды.',
            'Что-то пошло не так',
            parseErr
        );
    }

    const statusCode = response.status;
    const weatherCod = data && data.cod ? String(data.cod) : null;

    if (!response.ok || (weatherCod && weatherCod !== '200')) {
        const effectiveCode = (statusCode !== 200 && statusCode) || weatherCod || 'UNKNOWN';

        if (statusCode === 404 || weatherCod === '404') {
            throw new WeatherApiError(
                ERROR_TYPES.NOT_FOUND,
                404,
                'По вашему запросу ничего не найдено. Проверьте правильность написания названия города.',
                'Ничего не найдено',
                data
            );
        }

        let message = 'Произошла непредвиденная ошибка при запросе к сервису погоды.';
        if (effectiveCode === 401 || effectiveCode === '401') {
            message = 'Ошибка авторизации API: неверный или неактивный ключ доступа.';
        } else if (effectiveCode === 429 || effectiveCode === '429') {
            message = 'Превышен лимит запросов к погодному сервису. Попробуйте чуть позже.';
        } else if (Number(effectiveCode) >= 500) {
            message = 'Сервер погодной службы временно недоступен. Попробуйте позже.';
        }

        throw new WeatherApiError(
            ERROR_TYPES.UNKNOWN,
            effectiveCode,
            message,
            'Что-то пошло не так',
            data
        );
    }

    return data;
}

export async function fetchCurrentWeather(city) {
    const encodedCity = encodeURIComponent(city.trim());
    return await fetchJson(`${WEATHER_URL}?q=${encodedCity}&APPID=${API_KEY}&units=metric&lang=ru`);
}

export async function fetchForecast(city) {
    const encodedCity = encodeURIComponent(city.trim());
    return await fetchJson(`${FORECAST_URL}?q=${encodedCity}&APPID=${API_KEY}&units=metric&lang=ru`);
}

export async function fetchCitySuggestions(query) {
    if (!query || query.length < 3) return [];
    const encoded = encodeURIComponent(query.trim());
    try {
        const data = await fetchJson(`${GEO_URL}?q=${encoded}&limit=5&appid=${API_KEY}`);
        return Array.isArray(data) ? data : [];
    } catch (e) {
        console.warn('[Suggestions] Ошибка получения подсказок:', e);
        return [];
    }
}
