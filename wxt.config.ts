import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
    manifest: {
    name: 'Speedy Tab Counter',
    description: 'An ultra-fast, lightweight tab counter. Built for zero lag and seamless performance even with 500+ tabs.',
    version: '1.0.0',
    permissions: [
      'tabs',
    ],
    action: {
      default_icon: 'icon/128.png',
    },
    icons: {
      16: 'icon/16.png',
      32: 'icon/32.png',
      48: 'icon/48.png',
      128: 'icon/128.png',
    },
  },
});
