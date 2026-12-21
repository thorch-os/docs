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
        'Turn your AYN Thor into a dual-screen Linux handheld and mini laptop with KDE Plasma, Steam Deck Gaming Mode, FEX, Proton, and safe one-click updates.',
      favicon: '/favicon.svg',
      logo: {
        light: './src/assets/thorch-mark-light.svg',
        dark: './src/assets/thorch-mark-dark.svg',
        alt: 'Thorch',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        Hero: './src/components/Hero.astro',
      },
      head: [
        {
          tag: 'meta',
          attrs: { name: 'theme-color', content: '#111113' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'Thorch' },
        },
      ],
      social: [
        {
          icon: 'discord',
          label: 'Discord',
          href: 'https://discord.gg/vbmkGaCxdC',
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/thorch-os/thorch',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/thorch-os/docs/edit/main/',
      },
      lastUpdated: true,
      sidebar: [
        { label: 'Home', link: '/' },
        {
          label: 'Getting Started',
          items: [
            { label: 'What is Thorch?', slug: 'getting-started/overview' },
            { label: 'Install on MicroSD', slug: 'getting-started/install' },
            { label: 'OpenABL Setup', slug: 'getting-started/openabl' },
            { label: 'Install to Internal Storage', slug: 'getting-started/internal-storage' },
          ],
        },
        {
          label: 'Using Thorch',
          items: [
            { label: 'Dual Screens, Deck & Themes', slug: 'guides/dual-screen-and-desktop' },
            { label: 'Controls, Mouse & Hotkeys', slug: 'guides/controls-and-hotkeys' },
            { label: 'Steam, Games & Apps', slug: 'guides/gaming' },
            { label: 'Performance, Battery & Hardware', slug: 'guides/hardware-and-power' },
            { label: 'Joystick RGB & Effects', slug: 'guides/rgb-lighting' },
          ],
        },
        {
          label: 'Updates & Help',
          items: [
            { label: 'System Updates', slug: 'system/ota-and-updates' },
            { label: 'Snapshots & Rollback', slug: 'system/snapshots-and-rollback' },
            { label: 'Troubleshooting & FAQ', slug: 'system/troubleshooting' },
          ],
        },
        {
          label: 'Hardware',
          items: [{ label: 'AYN Thor Status', slug: 'devices/ayn-thor' }],
        },
        {
          label: 'Development',
          collapsed: true,
          items: [
            { label: 'Building from Source', slug: 'development/building' },
            { label: 'Repository & Key Operations', slug: 'development/repo-operations' },
            { label: 'Contributing & Security', slug: 'development/contributing' },
          ],
        },
      ],
    }),
  ],
});
