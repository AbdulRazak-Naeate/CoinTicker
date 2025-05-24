import { default as axios } from "axios";

const platformAPIClient = axios.create({
  baseURL: process.env.PLATFORM_API_URL,
  timeout: 20000,
  headers: { 'Authorization': `Key ${process.env.PI_API_KEY}` }
});

const platformAPIWidrawClient = axios.create({
  baseURL: process.env.PLATFORM_API_URL,
  timeout: 30000,
  headers: { 'Authorization': `Key ${process.env.PI_API_KEY}` }
});

const _platformAPIClient = platformAPIClient;
const _platformAPIWidrawClient = platformAPIWidrawClient;

_platformAPIClient.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    console.error('Error in API call:', error);
    return Promise.reject(error);
  }
);
_platformAPIWidrawClient.interceptors.response.use(
  response => {
    return response.data;
  },
  error => {
    console.error('Error in API call:', error);
    return Promise.reject(error);
  }
);
_platformAPIClient.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    console.error('Error in API call:', error);
    return Promise.reject(error);
  }
);
export { _platformAPIClient as platformAPIClient, _platformAPIWidrawClient as platformAPIWidrawClient };
