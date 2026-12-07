import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

export async function register(username, email, password) {
  try {
    const response = await api.post("/auth/register", {
      username: username,
      email: email,
      password: password,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function login(username, password) {
  try {
    const response = await api.post("/auth/login", {
      username: username,
      password: password,
    });

    return response.data;
  } catch (error) {
    throw error;
  }
}
