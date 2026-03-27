import { ipcMain, dialog, BrowserWindow, app } from 'electron';
import Store from 'electron-store';
import { fork, ChildProcess } from 'child_process';
import path from 'path';

let backendProcess: ChildProcess | null = null;

type StoreSchema = {
  dbPath: string;
}

const store = new Store<StoreSchema>({
  defaults: {
    dbPath: ''
  }
});

export function registerIpcHandlers() {
  const startBackend = () => {
    if (backendProcess) return;

    const defaultPath = path.join(app.getPath('userData'), 'database.sqlite');
    const currentDbPath = store.get('dbPath') || defaultPath;

    const serverPath = app.isPackaged
      ? path.join(process.resourcesPath, 'dist', 'main.js')
      : path.resolve(process.cwd(), 'back-end', 'dist', 'main.js');

    backendProcess = fork(serverPath, [], {
      env: {
        PORT: '4242',
        DATABASE_URL: currentDbPath,
        NODE_ENV: app.isPackaged ? 'production' : 'development'
      }
    });

    backendProcess.on('error', () => {
      backendProcess = null;
    });
  };

  if (app.isPackaged) {
    startBackend();
  }

  ipcMain.handle('select-file', async () => {
    const focusedWindow = BrowserWindow.getFocusedWindow();
    const result = await dialog.showOpenDialog(focusedWindow!, {
      properties: ['openFile'],
      filters: [{ name: 'Databases', extensions: ['db', 'sqlite'] }]
    });

    return result.canceled ? null : result.filePaths[0];
  });

  ipcMain.on('save-db-path', (_, newPath: string) => {
    store.set('dbPath', newPath);
    
    if (app.isPackaged && backendProcess) {
      backendProcess.kill();
      backendProcess = null;
      startBackend();
    }
  });

  ipcMain.handle('get-db-path', () => {
    return store.get('dbPath') || path.join(app.getPath('userData'), 'database.sqlite');
  });

  ipcMain.on('ToastUI', (event, arg: string) => {
    event.reply('ToastUI', `IPC Toast: ${arg}`);
  });
}

app.on('window-all-closed', () => {
  if (backendProcess) backendProcess.kill();
});