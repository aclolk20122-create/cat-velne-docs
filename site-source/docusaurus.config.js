const config = {
  title: 'cat-velne Official Documents',
  tagline: 'cat-velne 製品ドキュメント',
  url: 'https://aclolk20122-create.github.io',
  baseUrl: '/cat-velne-docs/',
  organizationName: 'aclolk20122-create',
  projectName: 'cat-velne-docs',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'ja', locales: ['ja']},
  favicon: 'img/favicon.svg',
  presets: [['classic', {docs: {routeBasePath: '/', sidebarPath: './sidebars.js', showLastUpdateTime: false, breadcrumbs: true}, blog: false, theme: {customCss: './src/css/custom.css'}}]],
  themeConfig: {
    colorMode: {defaultMode:'light', respectPrefersColorScheme: true, disableSwitch:false},
    navbar: {
      title: 'cat-velne',
      logo: {alt:'cat-velne', src:'img/favicon.svg'},
      items: [
        {to:'/', label:'ドキュメント', position:'left', exact:true},
        {to:'/hairmotion-manager/',label:'HairMotion Manager', position:'left', activeBasePath:'hairmotion-manager'},
        {href:'https://cat-velne.booth.pm/',label:'BOOTH',position:'right'},
        {type:'search',position:'right'},
      ],
    },
    footer: {style:'light', links:[
      {title:'ドキュメント',items:[{label:'HairMotion Manager',to:'/hairmotion-manager/'},{label:'お問い合わせ',to:'/hairmotion-manager/contact/'}]},
      {title:'リンク',items:[{label:'BOOTH',href:'https://cat-velne.booth.pm/'},{label:'X / @xmnro',href:'https://x.com/xmnro'}]}
    ],copyright:'© 2026 cat-velne.'},
    metadata:[{name:'description',content:'cat-velneが制作するVRChat向けUnity拡張ツールの公式マニュアル。'}],
  },
  clientModules: [require.resolve('./src/legacyRedirect.js')],
};
module.exports = config;
