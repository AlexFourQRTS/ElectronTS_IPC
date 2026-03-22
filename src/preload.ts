import { contextBridge, ipcRenderer } from 'electron';


contextBridge.exposeInMainWorld('electronAPI', {

  sendMessage: (message: string) => ipcRenderer.send('message-from-ui', message),

  onReply: (callback: (event: any, arg: string) => void) => {
    ipcRenderer.on('reply-from-main', callback);
    
    return () => ipcRenderer.removeListener('reply-from-main', callback);
  }
  
});