const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')
const ipcGetUserData = require('./utils/ipc/ipcGetUserData')
const ipcGetUserServer = require('./utils/ipc/ipcGetUserServer')

function createWindow () {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'public/index/preload.js')
    }
  })
  ipcGetUserData();
  ipcGetUserServer();
  win.loadFile('public/index/index.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})