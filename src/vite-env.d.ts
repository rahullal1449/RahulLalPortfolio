/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_API_URL?: string;
  readonly VITE_ANALYTICS_ID?: string;
  readonly VITE_TAILOR_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
