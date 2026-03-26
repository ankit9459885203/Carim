import React from 'react';
import axios from 'axios'; 

// stores backend  url
export const BASE_URL = process.env.REACT_APP_BASE_URL;


// axios instance , creating custom axios object
const axiosInstance = axios.create({
  baseURL: BASE_URL,
});


// request interceptor  checks before login do we have token or not
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// response interceptor , give  response of above one
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem('token');
        window.location.replace('/');
      }
    }
    return Promise.reject(error);
  }
);



// react component , userd for debugging
const Config = () => {
  return (
    <>
      <p>Base URL: {BASE_URL}</p>
    </>
  );
};

export { Config, axiosInstance };
