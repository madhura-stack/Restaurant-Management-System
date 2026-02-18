import axiosInstance from "./axiosInstance";

// REGISTER
export const registerUser = (data) => {
  return axiosInstance.post("/auth/register", data);
};

// LOGIN
export const loginUser = (data) => {
  return axiosInstance.post("/auth/login", data);
};
