import {app, BrowserWindow, ipcMain, shell } from 'electron';
import path from 'path';
import {pathToFileURL, fileURLToPath} from 'url';
import fetch from 'node-fetch';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;

console.log('🚀 main.js is running');

ipcMain.on('launchGame', (_, uri) => {
    console.log('[LAUNCH-GAME]', uri);
    const result = shell.openExternal(uri);
    console.log('[shell.openExternal result]', result);

    if (typeof uri === 'string' && uri.startsWith('steam://')) {
        shell.openExternal(uri);
    }else{
        console.warn('invalid uri: ', uri)
    }
});

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false,
            preload: path.join(__dirname, 'src', 'preload.cjs')
        },
    });

    // Checking environment
    if (isDev) {
        win.loadURL('http://localhost:5173');
    }
    else {
        win.loadFile(path.join(__dirname, 'dist',  'index.html'));
    }
}

app.whenReady().then(() => {
    createWindow();
});
/*    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });*/

ipcMain.handle('get-steam-games', async (_, apiKey, steamId) => {
    try {
        const url = `https://api.steampowered.com/IPlayerService/GetOwnedGames/v1/?key=${apiKey}&steamid=${steamId}&include_appinfo=true`;
        console.log('Steam API URL: ', url);

        const response = await fetch(url);

        const contentType = response.headers.get('content-type');

        if (!response.ok || !contentType.includes('application/json')) {
            const rawText = await response.text();
            console.error('Steam API returned HTML instead of JSON', rawText.slice(0, 200));
            return[];
        }

        const data = await response.json();

        if (!data.response || !data.response.games) {
            console.warn('No games found in response:', data);
            return [];
        }

        return data.response.games.map(game => ({
            id: game.appid,
            title: game.name,
            platform: 'Steam',
            executablePath: `steam://run/${game.appid}`,
            coverImage: `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appid}/header.jpg`,
        }));
    } catch (error) {
        console.error('Failed to fetch Steam games:', error);
        return [];
    }
});


app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});