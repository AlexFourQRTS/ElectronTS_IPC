export interface IElectronAPI {
  sendMessage: (message: string) => void;
  handleReply: (callback: (event: any, ...args: any[]) => void) => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}