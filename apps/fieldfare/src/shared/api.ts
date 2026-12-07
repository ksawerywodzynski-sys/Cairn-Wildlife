/**
 * The only functions the app window can call outside itself. Each one is added on
 * purpose in src/preload/index.ts and handled in src/main/index.ts.
 */
export interface AppInfo {
  name: string;
  version: string;
  platform: string;
}

export interface CairnApi {
  app: {
    /** The app's name and version, and the operating system it runs on. */
    info(): Promise<AppInfo>;
  };
}

/** Names of the messages between the window and the main process. */
export const channels = {
  appInfo: 'app:info',
} as const;
