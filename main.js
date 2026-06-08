const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 700,
    height: 800,

    resizable: true,      // allow resizing
    maximizable: true,    // allow maximize

    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
      
    }
  });
  win.setMaximizable(true);

  win.loadFile(path.join(__dirname, "index.html"));
}


app.whenReady().then(createWindow);