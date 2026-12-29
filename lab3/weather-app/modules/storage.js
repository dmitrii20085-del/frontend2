const HISTORY_KEY = 'weatherHistory';
const MAX_HISTORY_ITEMS = 5;

export const historyStorage = {
    get() {
        try {
            return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
        } catch (e) {
            console.warn('[History] Ошибка чтения истории:', e);
            return [];
        }
    },

    add(city) {
        if (!city || !city.trim()) return this.get();
        const trimmedCity = city.trim();
        let history = this.get();
        history = history.filter((item) => item.toLowerCase() !== trimmedCity.toLowerCase());
        history.unshift(trimmedCity);
        if (history.length > MAX_HISTORY_ITEMS) {
            history.pop();
        }
        try {
            localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
        } catch (e) {
            console.warn('[History] Ошибка записи истории:', e);
        }
        return history;
    },

    clear() {
        try {
            localStorage.removeItem(HISTORY_KEY);
        } catch (e) {
            console.warn('[History] Ошибка очистки истории:', e);
        }
    }
};
