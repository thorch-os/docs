import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://thorch.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Thorch',
      description:
        'Experimental Arch Linux ARM distribution for the AYN Thor (SM8550 / QCS8550) with dual-screen KDE Plasma 6, Steam Deck Gaming Mode, and signed Btrfs OTA updates.',
      favicon: '/favicon.svg',
      logo: {
        light: './src/assets/thorch-mark-light.svg',
        dark: './src/assets/thorch-mark-dark.svg',
        alt: 'Thorch',
      },
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#13161B' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'Thorch' },
        },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/thorch-os/thorch',
        },
        {
          icon: 'discord',
          label: 'Discord',
          href: 'https://discord.gg/vbmkGaCxdC',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/thorch-os/docs/edit/main/',
      },
      lastUpdated: true,
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', slug: 'getting-started/overview' },
            { label: 'Install on MicroSD', slug: 'getting-started/install' },
            { label: 'OpenABL Bootloader', slug: 'getting-started/openabl' },
            { label: 'Internal Storage (UFS)', slug: 'getting-started/internal-storage' },
          ],
        },
        {
          label: 'Supported Devices',
          items: [{ label: 'AYN Thor (SM8550)', slug: 'devices/ayn-thor' }],
        },
        {
          label: 'Using Thorch',
          items: [
            { label: 'Dual Displays, Deck & Themes', slug: 'guides/dual-screen-and-desktop' },
            { label: 'Gamepad, Mouse & Hotkeys', slug: 'guides/controls-and-hotkeys' },
            { label: 'Power, Thermals, Audio & USB', slug: 'guides/hardware-and-power' },
            { label: 'Steam, FEX, Heroic & Waydroid', slug: 'guides/gaming' },
          ],
        },
        {
          label: 'Updates & Recovery',
          items: [
            { label: 'OTA Updates & Channels', slug: 'system/ota-and-updates' },
            { label: 'Btrfs Snapshots & Rollback', slug: 'system/snapshots-and-rollback' },
            { label: 'Troubleshooting & Recovery', slug: 'system/troubleshooting' },
          ],
        },
        {
          label: 'Development',
          items: [
            { label: 'Building Packages & Images', slug: 'development/building' },
            { label: 'Repository Operations & Keys', slug: 'development/repo-operations' },
            { label: 'Contributing & Security', slug: 'development/contributing' },
          ],
        },
      ],
    }),
  ],
});
