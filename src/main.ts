import 'reflect-metadata';
import path from 'path';
import { app, BrowserWindow, dialog } from 'electron';
import { registerIpcHandlers } from './main/ipcHandlers';

if (require('electron-squirrel-startup')) {
  app.quit();
  process.exit(0);
}

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
  process.exit(0);
} else {
  declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
  declare const MAIN_WINDOW_VITE_NAME: string;

  let mainWindow: BrowserWindow | null = null;

  const createWindow = (): void => {
    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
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

    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  };


  const backendPath = app.isPackaged
    ? path.join(process.resourcesPath, 'dist', 'main.js')
    : path.join(__dirname, '../../back-end/dist/main.js');

  app.whenReady().then(async () => {
    registerIpcHandlers();
    
    try {

      require(backendPath);
      
      if (app.isPackaged) {
        console.log('Backend loaded from:', backendPath);
      }
    } catch (err: any) {
а
      dialog.showErrorBox('Ошибка запуска бэкенда', `Путь: ${backendPath}\n\n${err.stack || err}`);
    }
    
    createWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});