import path from 'path';
import { app, BrowserWindow, dialog } from 'electron';
import { registerIpcHandlers } from './main/ipcHandlers';

if (require('electron-squirrel-startup')) app.quit();

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  // @ts-ignore
  declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
  // @ts-ignore
  declare const MAIN_WINDOW_VITE_NAME: string;

  let mainWindow: BrowserWindow | null = null;


  const backendPath = path.join(process.resourcesPath, 'back-end', 'dist', 'main.js');

  app.whenReady().then(() => {
    registerIpcHandlers();

    if (app.isPackaged) {
      try {
        require(backendPath);
      } catch (err: any) {
        dialog.showErrorBox('Backend Error', `Path: ${backendPath}\n\n${err.message}`);
      }
    } else {
      console.log('--- DEV MODE: Backend should be running in a separate terminal ---');
    }

    const createWindow = () => {
      mainWindow = new BrowserWindow({
        width: 1800,
        height: 900,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js'),
          contextIsolation: true,
          nodeIntegration: false,
        },
      });

      if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
      } else {
        mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
      }
    };

    createWindow();
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}