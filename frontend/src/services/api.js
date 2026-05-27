import axios from 'axios'


const baseUrl = import.meta.env.VITE_API_URL

const api = axios.create ({
    baseURL: baseUrl,
    headers: {
        'Content-Type': 'application/json'
    },

    timeout: 10000

})

api.interceptors.request.use(
    function (config) {

        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
)

api.interceptors.response.use(
    function (response) {
        return response;
    },
    function (error) {
        return Promise.reject(error);
    }
);

export default api;