const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getData: (callback) => {
    ipcRenderer.once('GetUserDataResponse', (event, data) => {
      callback(data);
    });
    ipcRenderer.send('GetUserData');
  },
  
  getServerData: (callback) => {
    ipcRenderer.once('GetUserServerResponse', (event, data) => {
      callback(data);
    });
    ipcRenderer.send('GetUserServer');
  }
});