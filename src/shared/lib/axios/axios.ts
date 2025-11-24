import axios from 'axios';

export const client = (() => {
  const instance = axios.create({
    baseURL: 'http://localhost:3000/',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Request interceptor → attach token
  instance.interceptors.request.use((config) => {
    return config;
  });

  // Response interceptor → handle errors
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const { status, data } = error.response;

        switch (status) {
          case 401:
            //handle unauthorized
            break;

          case 403:
            //handle forbidden
            console.error('Forbidden:', data?.message || 'Access denied');
            break;

          default:
            console.error(
              `Unexpected error (${status}):`,
              data?.message || 'Something went wrong'
            );
        }
      } else if (error.request) {
        console.error('Network error: No response from server');
      } else {
        console.error('Axios error:', error?.response?.data?.message);
      }

      return Promise.reject(error?.response?.data || error?.message);
    }
  );

  return instance;
})();

export default client;
