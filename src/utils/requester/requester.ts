import axios from 'axios'

//TODO: заменить на реальный URL после подключения API
export const requester = axios.create({
  baseURL: '',
})

requester.interceptors.request.use((config) => {
  config.headers['Accept-Language'] = localStorage.getItem('i18nextLng')
  return config
})
