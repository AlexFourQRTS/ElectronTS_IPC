export interface IElectronAPI {
  sendMessage: (message: string) => void;
  Reply: (callback: (event: any, ...args: any[]) => void) => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}