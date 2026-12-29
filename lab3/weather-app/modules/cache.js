const PREFIX = 'weather_session_cache_';
const memoryFallback = new Map();

function isSessionStorageAvailable() {
    try {
        const testKey = '__test_storage__';
        sessionStorage.setItem(testKey, '1');
        sessionStorage.removeItem(testKey);
        return true;
    } catch {
        return false;
    }
}

const hasSessionStorage = isSessionStorageAvailable();

export const cache = {
    get(key) {
        const normalizedKey = PREFIX + key.trim().toLowerCase();

        try {
            let record = null;
            if (hasSessionStorage) {
                const item = sessionStorage.getItem(normalizedKey);
                if (item) {
                    record = JSON.parse(item);
                }
            } else if (memoryFallback.has(normalizedKey)) {
                record = memoryFallback.get(normalizedKey);
            }

            if (!record) return null;

            if (record.expiresAt && Date.now() > record.expiresAt) {
                this.remove(key);
                return null;
            }

            return record.data;
        } catch (error) {
            console.warn('[Cache] Ошибка при чтении из кеша:', error);
            return null;
        }
    },

    set(key, data, ttlMs = 10 * 60 * 1000) {
        const normalizedKey = PREFIX + key.trim().toLowerCase();
        const record = {
            data,
            timestamp: Date.now(),
            expiresAt: ttlMs ? Date.now() + ttlMs : null
        };

        try {
            if (hasSessionStorage) {
                sessionStorage.setItem(normalizedKey, JSON.stringify(record));
            } else {
                memoryFallback.set(normalizedKey, record);
            }
        } catch (error) {
            console.warn('[Cache] Ошибка при сохранении в кеш:', error);
            memoryFallback.set(normalizedKey, record);
        }
    },

    has(key) {
        return this.get(key) !== null;
    },

    remove(key) {
        const normalizedKey = PREFIX + key.trim().toLowerCase();
        try {
            if (hasSessionStorage) {
                sessionStorage.removeItem(normalizedKey);
            }
            memoryFallback.delete(normalizedKey);
        } catch (error) {
            console.warn('[Cache] Ошибка при удалении из кеша:', error);
        }
    },

    clear() {
        try {
            if (hasSessionStorage) {
                const keysToRemove = [];
                for (let i = 0; i < sessionStorage.length; i++) {
                    const k = sessionStorage.key(i);
                    if (k && k.startsWith(PREFIX)) {
                        keysToRemove.push(k);
                    }
                }
                keysToRemove.forEach((k) => sessionStorage.removeItem(k));
            }
            memoryFallback.clear();
        } catch (error) {
            console.warn('[Cache] Ошибка при полной очистке кеша:', error);
        }
    }
};
