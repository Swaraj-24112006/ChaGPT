// socket.js
import { io } from "socket.io-client";

const BACKEND_URL = import.meta.env.VITE_API_URL || "https://chagpt-k6jd.onrender.com";

export const socket = io(BACKEND_URL, {
  withCredentials: true
});
