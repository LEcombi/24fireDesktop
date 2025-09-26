function ipcGetUserServer() {
    const { ipcMain } = require('electron')

    ipcMain.on('GetUserServer', async (event) => {
        const getUserServer = require('../../api/get_user_server');
        const userServer = await getUserServer();
        event.reply('GetUserServerResponse', userServer);
    });
}

module.exports = ipcGetUserServer;