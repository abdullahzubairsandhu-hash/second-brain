// electron/main.js
const { app, BrowserWindow, dialog } = require("electron");
const path = require("path");
const { fork } = require("child_process");

let mainWindow = null;
let serverProcess = null;

const isDev = process.env.ELECTRON_DEV === "1" || process.env.ELECTRON_DEV === "true";

function startServer() {
  if (serverProcess) return;

  // Path to your server entry
  const serverPath = path.join(__dirname, "..", "server", "index.js");

  // fork a child Node process that runs your Express server
  serverProcess = fork(serverPath, {
    env: {
      ...process.env,
      NODE_ENV: isDev ? "development" : "production",
      // Ensure server uses a port 5000 (you can override via .env)
      PORT: process.env.PORT || "5000",
    },
    stdio: "inherit",
  });

  serverProcess.on("error", (err) => {
    console.error("Server process error:", err);
  });

  serverProcess.on("exit", (code, sig) => {
    console.log(`Server process exited (code=${code}, sig=${sig})`);
    serverProcess = null;
  });
}

function stopServer() {
  if (!serverProcess) return;
  try {
    serverProcess.kill();
  } catch (e) {
    console.warn("Failed to kill server process:", e);
  }
  serverProcess = null;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (isDev) {
    // In dev we expect Vite dev server at 5173
    const devUrl = process.env.ELECTRON_START_URL || "http://localhost:5173";
    mainWindow.loadURL(devUrl);
    mainWindow.webContents.openDevTools();
  } else {
    // In production load the built client from dist
    const indexHtml = path.join(__dirname, "..", "client", "dist", "index.html");
    mainWindow.loadFile(indexHtml);
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady()
  .then(() => {
    startServer();
    createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  })
  .catch((err) => {
    console.error("Failed to start app:", err);
  });

// Ensure server is killed when app quits
app.on("before-quit", (e) => {
  stopServer();
});

app.on("window-all-closed", () => {
  // On Windows, quit when all windows closed
  if (process.platform !== "darwin") {
    stopServer();
    app.quit();
  }
});
