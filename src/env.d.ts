export interface IElectronAPI {
  sendMessage: (message: string) => void;
  onReply: (callback: (event: any, arg: string) => void) => () => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
  }
}