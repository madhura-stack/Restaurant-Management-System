import axiosInstance from "./axiosInstance";

export const placeOrder = () =>
  axiosInstance.post("/orders", { paymentMethod: "COD" });

export const getMyOrders = () =>
  axiosInstance.get("/orders/my");
