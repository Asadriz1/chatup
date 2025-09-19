import axios from "axios";

// Use Vercel environment variable if available, otherwise use development URL
const BASE_URL = import.meta.env.VITE_API_URL || 
  (import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api");

// Create axios instance with configuration
export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // send cookies with the request
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  timeout: 10000 // 10 seconds
});

// Add request interceptor to handle errors
axiosInstance.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors here (e.g., 401 Unauthorized)
    if (error.response?.status === 401) {
      // Handle unauthorized access (e.g., redirect to login)
      console.error("Unauthorized access - please log in");
      // You can add redirect logic here if needed
    }
    return Promise.reject(error);
  }
);
