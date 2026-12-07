import { contextBridge, ipcRenderer } from 'electron';
import { type AppInfo, type CairnApi, channels } from '../shared/api';

// The window runs in a sandbox with no access to Node.js or files. This is the whole
// list of things it may ask the main process for.
const api: CairnApi = {
  app: {
    info: () => ipcRenderer.invoke(channels.appInfo) as Promise<AppInfo>,
  },
};

contextBridge.exposeInMainWorld('cairn', api);
