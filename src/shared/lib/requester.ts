import { BASE_URL } from '@shared/constants/consts';
import axios from 'axios';
import type { AxiosInstance } from 'axios';

const createApi = (): AxiosInstance => axios.create({ baseURL: BASE_URL + '/api/' });

const $mainApi: AxiosInstance = createApi();

$mainApi.interceptors.request.use((config) => {
  return config;
});

export { $mainApi };
