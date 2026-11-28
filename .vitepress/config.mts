import { defineConfig } from 'vitepress'
import sidebarZh from './book-sidebar.json'
import sidebarEn from './book-sidebar.en.json'
import settings from './book-settings.json'
import { common, readingTheme } from './site-shared.mts'

export default defineConfig({
  ...common,
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: settings.title,
      link: '/zh/',
      themeConfig: {
        ...readingTheme({ '/zh/': sidebarZh }, true),
        nav: [
          { text: '首页', link: '/' },
          { text: '中文版目录', link: '/zh/' },
          { text: 'English Edition', link: '/en/' },
        ],
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      title: settings.enTitle,
      link: '/en/',
      themeConfig: {
        ...readingTheme({ '/en/': sidebarEn }, false),
        nav: [
          { text: 'Home', link: '/' },
          { text: '中文版', link: '/zh/' },
          { text: 'Contents', link: '/en/' },
        ],
      },
    },
  },
})
