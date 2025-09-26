function ipcGetUserData() {
  const { ipcMain } = require('electron')

    ipcMain.on('GetUserData', async (event) => {
  const getUserData = require('../../api/get_user_data');
      const userData = await getUserData();
      event.reply('GetUserDataResponse', userData);
    });
    
}

module.exports = ipcGetUserData;