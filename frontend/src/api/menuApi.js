import axiosInstance from "./axiosInstance";

export const getMenu = () => {
  return axiosInstance.get("/menu");
};
