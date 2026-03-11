/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly WP_API_URL: string;
  readonly PUBLIC_SHOPIFY_STORE: string;
  readonly PUBLIC_SHOPIFY_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
