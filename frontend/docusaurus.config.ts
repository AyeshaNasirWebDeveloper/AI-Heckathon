// @ts-check
import githubTheme from 'prism-react-renderer/themes/github';
import draculaTheme from 'prism-react-renderer/themes/dracula';
import type { Config } from '@docusaurus/types';

const config: Config = {
  title: 'AI Heckathon',
  tagline: 'AI Physical & Robotics Practice Book',
  favicon: 'img/favicon.ico',

  url: 'https://ayeshanasirwebdeveloper.github.io',
  baseUrl: '/AI-Heckathon/',

  organizationName: 'AyeshaNasirWebDeveloper',
  projectName: 'AI-Heckathon',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/AyeshaNasirWebDeveloper/AI-Heckathon/tree/main/frontend/',
        },
        blog: false, // 🔥 disable blog (safe & clean)
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/robot-1.jpg',

    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Physical AI & Robotics',
      logo: {
              alt: "AI Robotics Logo",
              src: "img/logo.png",
            },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Book',
        },
        {
          href: 'https://github.com/AyeshaNasirWebDeveloper/AI-Heckathon',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/AyeshaNasirWebDeveloper/AI-Heckathon',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AI Heckathon`,
    },

    prism: {
      theme: githubTheme,
      darkTheme: draculaTheme,
    },
  },
};

export default config;
