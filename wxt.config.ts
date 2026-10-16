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
      default_icon: 'icon.svg',
    },
    icons: {
      16: 'icon.svg',
      32: 'icon.svg',
      48: 'icon.svg',
      128: 'icon.svg',
    },
  },
});
