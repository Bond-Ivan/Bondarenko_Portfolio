import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const formEndpoint = 'https://formspree.io/f/mjywdkqe';
const policy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-src 'none'",
  `connect-src 'self' ${formEndpoint}`,
  `form-action ${formEndpoint}`,
].join('; ');

export default defineConfig({
  base: '/Bondarenko_Portfolio/',
  define: { __FORM_ENDPOINT__: JSON.stringify(formEndpoint) },
  plugins: [
    react(),
    {
      name: 'portfolio-content-policy',
      apply: 'build',
      transformIndexHtml() {
        return [{
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
          injectTo: 'head-prepend',
        }];
      },
    },
  ],
});
