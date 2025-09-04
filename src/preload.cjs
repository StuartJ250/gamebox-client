

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    getSteamGames: (apiKey, steamId) =>
        ipcRenderer.invoke('get-steam-games', apiKey, steamId),

    launchGame: (launchUri) => {
        console.log('[preload] sending URI to main: ', launchUri);
        ipcRenderer.send('launchGame', launchUri);
    }
});