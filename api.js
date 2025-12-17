import axios from "axios";

const api = axios.create({
  baseURL: `http://${window.location.hostname}:5000/api`
});

// REQUEST → Token attach
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicm9sZSI6IkFkbWluIiwiaWF0IjoxNzY1OTU5MDc2LCJleHAiOjE3NjU5ODc4NzZ9.ZX2r_pfEFWGnnV4JUbxiY-k-zRASsvG_DeFL1Hl20y0`;
  }
  return config;
});

// RESPONSE → 401 handle
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      console.log("Token expired or invalid. Logging out...");
      localStorage.clear();
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default api;
