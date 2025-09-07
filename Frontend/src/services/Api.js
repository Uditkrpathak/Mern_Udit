import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", 
});

export const registerUser = (formData) =>
  API.post("/users", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });