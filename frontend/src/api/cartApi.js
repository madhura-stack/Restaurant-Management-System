import axiosInstance from "./axiosInstance";

export const addToCart = (data) => {
  return axiosInstance.post("/cart/add", data);
};

export const getCart = () => {
  return axiosInstance.get("/cart");
};

export const placeOrder = () => {
  return axiosInstance.post("/orders/place", {
    paymentMethod: "COD"
  });
};
