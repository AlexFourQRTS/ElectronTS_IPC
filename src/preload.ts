import { contextBridge, ipcRenderer } from 'electron';



contextBridge.exposeInMainWorld('electronAPI', {

  sendMessage: (message: string) => ipcRenderer.send('ToastUI', message),

  readFile: (path: string) => ipcRenderer.send('file:read', path),

  // 002 F_IPC
  writeFile: (data: { path: string, content: string }) => ipcRenderer.send('file:write', data),

  deleteFile: (path: string) => ipcRenderer.send('file:delete', path),


  onReply: (callback: (event: any, arg: string) => void) => {
    ipcRenderer.on('ToastUI', callback);
    return () => ipcRenderer.removeListener('ToastUI', callback);
  }
});