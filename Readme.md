# Electron TypeScript React Vite Desktop App

A professional-grade boilerplate integrating **Electron**, **React**, and **Vite**. This project demonstrates a secure architecture with strict process separation and scalable code standards.

## Technical Architecture

* **Process Communication:** Secure **IPC Bridge** implementation via `contextBridge` and `preload` scripts.
* **State Management:** **Declarative UI** approach using React 19.
* **Type Safety:** **TypeScript** implementation covering Easy, Medium, and Hard complexity levels (Generics, Async handling, and IPC Typing).

## Engineering Principles

The codebase follows industry-standard design patterns to ensure maintainability:
* **OOP**: Class-based structures for main process and window lifecycles.
* **SOLID**: Decoupled modules for single-responsibility logic.
* **Clean Code**: Strict adherence to **DRY**, **KISS**, and **YAGNI** to avoid over-engineering.

---

## How to Run

Launch the application in development mode with Hot Module Replacement (HMR):

```bash
git clone https://github.com/AlexFourQRTS/ElectronTS_IPC.git
```

```bash
npm install
```

```bash
cd back-end
npm i
cd ..
npm i
npm run dev
```

## How to check

 ```bash
npm run lint

```

## How to build 

```bash
cd back-end
npm i
npm run build
cd ..
npm run make

```