// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '顾惠栋的技术笔记',
  tagline: '软件测试 · ISTQB · AI 协作实践',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://galahad-2001.github.io',
  baseUrl: '/',

  organizationName: 'galahad-2001',
  projectName: 'galahad-2001.github.io',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/galahad-2001/galahad-2001.github.io/tree/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/galahad-2001/galahad-2001.github.io/tree/main/',
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'warn',
          postsPerPage: 10,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: '全部文章',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: 'filename',
        language: ['en', 'zh'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarPosition: 'right',
        searchBarShortcut: true,
        searchBarShortcutHint: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      metadata: [
        {
          name: 'keywords',
          content:
            '顾惠栋,软件测试,ISTQB,CTFL,AI测试,Pytest,Allure,Jenkins,自动化测试,技术博客',
        },
        {name: 'author', content: '顾惠栋'},
      ],
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: '顾惠栋的技术笔记',
        hideOnScroll: true,
        logo: {
          alt: '顾惠栋的技术笔记',
          src: 'img/logo.svg',
          srcDark: 'img/logo.svg',
          href: '/',
          target: '_self',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '知识库',
          },
          {to: '/blog', label: '博客', position: 'left'},
          {to: '/about', label: '关于', position: 'left'},
          {
            type: 'search',
            position: 'right',
          },
          {
            href: 'https://github.com/galahad-2001',
            label: 'GitHub',
            position: 'right',
            className: 'header-github-link',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '内容',
            items: [
              {label: '知识库', to: '/docs/intro'},
              {label: '全部文章', to: '/blog'},
              {label: '文章归档', to: '/blog/archive'},
            ],
          },
          {
            title: '主题',
            items: [
              {label: '软件测试', to: '/docs/software-testing'},
              {label: 'ISTQB 大纲', to: '/docs/istqb'},
              {label: '自动化工具链', to: '/docs/automation'},
            ],
          },
          {
            title: '关于',
            items: [
              {label: 'GitHub', href: 'https://github.com/galahad-2001'},
              {
                label: '知乎',
                href: 'https://www.zhihu.com/people/galahad47',
              },
              {label: '关于我', to: '/about'},
              {
                label: 'RSS',
                href: 'https://galahad-2001.github.io/blog/rss.xml',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} 顾惠栋. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'powershell', 'yaml'],
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
    }),
};

export default config;
