import axios from "axios";
import { API_BASE_URL, authHeader } from "./api";

export const getNavigation = async () => {
  const response = await axios.get(
    `${API_BASE_URL}/navigation`,
    authHeader()
  );
  return response.data;
};
