const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('node:path')

ipcMain.handle('GetUserData', async () => {
  const getUserData = require('./api/get_user_data');
  const userData = await getUserData();
  return userData;
});

function createWindow () {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'public/index/preload.js')
    }
  })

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