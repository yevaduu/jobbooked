/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Active client configuration key: "northstar" | "ridgeline" | "base". */
  readonly VITE_CLIENT?: string;
  /** Absolute production site URL used for canonical/sitemap/OG. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
