// src/FileManager.ts
import { ipcMain, IpcMainEvent } from 'electron';
import fs from 'fs';
import path from 'path';

export class FileManager {
    constructor() {
        this.initListeners();
    }

    private initListeners() {
        ipcMain.on('file:read', (event: IpcMainEvent, filePath: string) => {
            this.Read(event, filePath);
        });

        // 004 F_IPC
        ipcMain.on('file:write', (event: IpcMainEvent, payload: { path: string, content: string }) => {
            this.Write(event, payload);
        });
    }

    private Read(event: IpcMainEvent, filePath: string) {
        try {

            const fullPath = path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath);
            const data = fs.readFileSync(fullPath, 'utf-8');
            event.reply('ToastUI', `READ_SUCCESS: ${data}`);
        } catch (err: any) {
            event.reply('ToastUI', `READ_ERROR: ${err.message}`);
        }
    }

    private Write(event: IpcMainEvent, { path: filePath, content }: { path: string, content: string }) {
        try {

            if (!filePath) throw new Error("Путь к файлу не указан");

            let fullPath = path.isAbsolute(filePath)
                ? filePath
                : path.join(process.cwd(), filePath);

            if (fs.existsSync(fullPath) && fs.lstatSync(fullPath).isDirectory()) {
                fullPath = path.join(fullPath, 'output.txt');
            }

            fs.writeFileSync(fullPath, content, 'utf-8');
            // 005.1 F_IPC
            event.reply('ToastUI', `Записано в ${path.basename(fullPath)}`);

        } catch (err: any) {
            // 005.2 F_IPC
            event.reply('ToastUI', `WRITE_ERROR: ${err.message}`);
        }
    }
}