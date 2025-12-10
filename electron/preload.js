// electron/preload.js
const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("electronEnv", {
  API_URL: process.env.API_URL || "http://localhost:5000/api",
  NODE_ENV: process.env.NODE_ENV || "production",
});
