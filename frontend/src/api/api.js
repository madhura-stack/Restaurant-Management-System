const API_BASE_URL = "http://localhost:5000/api";

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem("token");
};

// Common headers
export const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`
  }
});
