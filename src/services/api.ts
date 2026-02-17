// import AsyncStorage from '@react-native-async-storage/async-storage';
import { ApiUrl } from '@/config/apiConfig';
import axios from "axios";
import * as SecureStore from 'expo-secure-store';

const api = axios.create({
  baseURL: ApiUrl,
  timeout: 50000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Add token dynamically before each request
api.interceptors.request.use(async(config) => {
  const token = await SecureStore.getItemAsync("roste_token");
  // console.log(token)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;