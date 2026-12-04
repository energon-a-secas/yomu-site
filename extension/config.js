// Where the reader lives. The panel frames this page in its embed mode
// (docs/EMBED.md) and nothing else: every reading, voice and saved kanji is
// the site's own. scripts/pack.sh checks this is the production origin.
export const YOMU = 'https://yomu.neorgon.com/';

// docs/EMBED.md: yomu:load takes at most this many characters.
export const MAX_TEXT = 2000;
