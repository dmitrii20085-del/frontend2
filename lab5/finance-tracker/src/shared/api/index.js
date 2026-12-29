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
