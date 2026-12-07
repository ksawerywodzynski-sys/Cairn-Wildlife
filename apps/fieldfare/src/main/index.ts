import { join } from 'node:path';
import { defaultTheme, themes } from '@cairn/ui';
import { app, BrowserWindow, ipcMain, shell } from 'electron';
import { type AppInfo, channels } from '../shared/api';

const appTitle = 'Fieldfare Lab';

function createWindow(): BrowserWindow {
  const window = new BrowserWindow({
    title: appTitle,
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 640,
    show: false,
    // The default theme's background, so the window doesn't flash white while it loads.
    backgroundColor: themes[defaultTheme].tokens.background,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      // Security: the window can't reach Node.js or files except through the preload API.
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  });

  window.once('ready-to-show', () => window.show());

  // No remote content in app windows: links open in the user's browser, and the
  // window never navigates away from the app.
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  window.webContents.on('will-navigate', (event) => event.preventDefault());

  const devServerUrl = process.env.ELECTRON_RENDERER_URL;
  if (!app.isPackaged && devServerUrl) {
    void window.loadURL(devServerUrl);
  } else {
    void window.loadFile(join(__dirname, '../renderer/index.html'));
  }
  return window;
}

ipcMain.handle(
  channels.appInfo,
  (): AppInfo => ({ name: appTitle, version: app.getVersion(), platform: process.platform }),
);

app.whenReady().then(() => {
  app.setName(appTitle);
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
