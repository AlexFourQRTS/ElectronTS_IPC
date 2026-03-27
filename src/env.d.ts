export interface IElectronAPI {

  sendMessage: (message: string) => void;


  readFile: (path: string) => void;


  writeFile: (payload: { path: string | null; content: string }) => void;


  deleteFile: (path: string) => void;


  onReply: (callback: (event: any, arg: string) => void) => () => void;
}

declare global {
  interface Window {
    electronAPI: IElectronAPI;
    dbConfig: {
      getPath: () => Promise<string>;
      savePath: (path: string) => void;
      selectFile: () => Promise<string | null>;
    };
  }
}