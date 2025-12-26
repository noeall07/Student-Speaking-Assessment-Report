import axios from "axios";

const BASE_URL = "http://localhost:5000";

export const fetchReport = async () => {
  const response = await axios.get(`${BASE_URL}/api/report`);
  return response.data;
};
