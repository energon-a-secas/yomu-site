// The strings that point a visitor to Naninani, Yomu's iPhone app: the line
// under the examples on the empty page (render.js appNode) and the footer's
// link to its help page. The App Store address is the app's own id, so it
// opens the visitor's own storefront.

export const APP_STORE_URL = 'https://apps.apple.com/app/id6823867428';

export const APP_STRINGS = Object.freeze({
  appTitle: { en: 'Also on iPhone', es: 'También en iPhone' },
  appLead: {
    en: 'Naninani is this reader as an iPhone app, with kana practice and games, short stories to read aloud and kanji cards.',
    es: 'Naninani es este lector como app para iPhone, con práctica y juegos de kana, historias cortas para leer en voz alta y tarjetas de kanji.',
  },
  appStore: { en: 'Get it on the App Store', es: 'Descárgala en el App Store' },
  appHelp: { en: 'Help and privacy', es: 'Ayuda y privacidad' },
  footerApp: { en: 'Naninani for iPhone', es: 'Naninani para iPhone' },
});
