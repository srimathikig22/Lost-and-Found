import axios from "axios";

const API = axios.create({
  baseURL: "https://lost-and-found-6irr.onrender.com/api/auth",
});

export default API;
