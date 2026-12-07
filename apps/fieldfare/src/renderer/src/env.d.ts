/// <reference types="vite/client" />
import type { CairnApi } from '../../shared/api';

declare global {
  interface Window {
    /** The functions added on purpose in src/preload/index.ts. */
    cairn: CairnApi;
  }
}
