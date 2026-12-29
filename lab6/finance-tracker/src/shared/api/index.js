import axios from 'axios'
export const client = axios.create({
  baseURL: '/api',
  timeout: 8000,
  headers: { Accept: 'application/json' },
})
client.interceptors.request.use((config) => {
  console.info(config.method?.toUpperCase(), client.getUri(config))
  return config
})
export function parseList(data, valid) {
  if (!Array.isArray(data) || !data.every(valid)) throw new Error('Некорректный ответ сервера')
  return data
}
export function message(error) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data
    if (data && typeof data === 'object' && 'message' in data && typeof data.message === 'string')
      return data.message
    return 'Сервер недоступен. Повторите запрос.'
  }
  return error instanceof Error ? error.message : 'Ошибка запроса'
}
