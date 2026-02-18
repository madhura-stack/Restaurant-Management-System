import axiosInstance from "./axiosInstance";

export const updateProfile = (formData) =>
  axiosInstance.put("/users/update-profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const changePassword = (data) =>
  axiosInstance.put("/users/change-password", data);

export const deleteAccount = () =>
  axiosInstance.delete("/users/delete-account");
