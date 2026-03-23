module.exports = {
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar'],
    localeConfigs: {
      ar: {
        label: 'العربية',
        direction: 'rtl',
        htmlLang: 'ar',
      },
    },
  },
  title: 'صالون نسائي مغربي',
  tagline: 'جمال بأصالة مغربية — تصفيف، عناية، وإطلالة تليق بكِ.',
  url: 'https://example.com',
  baseUrl: '/',
  favicon: 'img/salon-mark.svg',
  organizationName: 'moroccan-salon',
  projectName: 'salon-website',
  customFields: {
    heroTitle: 'صالون نسائي مغربي',
    heroSubTitle:
      'نرحّب بكِ في فضاء مخصّص للنساء: عناية بالشعر والبشرة، مكياج، وأجواء دافئة مستوحاة من التراث المغربي.',
  },
  themeConfig: {
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      hideOnScroll: false,
      title: 'صالون مغربي',
      logo: {
        alt: 'شعار الصالون',
        src: 'img/salon-mark.svg',
        srcDark: 'img/salon-mark.svg',
      },
      items: [
        {
          to: '/',
          label: 'الرئيسية',
          position: 'right',
        },
        {
          href: '/#services',
          label: 'الخدمات',
          position: 'right',
        },
        {
          href: '/#about',
          label: 'من نحن',
          position: 'right',
        },
        {
          href: '/#contact',
          label: 'اتصل بنا',
          position: 'right',
        },
      ],
    },
    prism: {
      theme: require('prism-react-renderer/themes/github'),
      darkTheme: require('prism-react-renderer/themes/dracula'),
      additionalLanguages: ['powershell', 'yaml'],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'الصفحات',
          items: [
            {
              label: 'الرئيسية',
              to: '/',
            },
            {
              label: 'سياسة الخصوصية',
              to: '/privacy-policy',
            },
          ],
        },
        {
          title: 'تواصل',
          items: [
            {
              label: 'الهاتف',
              href: 'tel:+212600000000',
            },
            {
              label: 'واتساب',
              href: 'https://wa.me/212600000000',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} صالون نسائي مغربي. جميع الحقوق محفوظة.`,
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: undefined,
        },
        blog: {
          blogSidebarTitle: 'المدونة',
          blogSidebarCount: 'ALL',
          postsPerPage: 5,
          showReadingTime: true,
          editUrl: undefined,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap',
  ],
};
