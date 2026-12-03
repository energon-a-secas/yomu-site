# Naninani support and privacy pages

Published and verified on 17 October 2026:

- [Support](https://yomu.neorgon.com/naninani/)
- [Privacy policy](https://yomu.neorgon.com/naninani/privacy/)

The support page opens with a link to the App Store
(`https://apps.apple.com/app/id6823867428`, the app's own id, so each visitor
lands in their own storefront). The reader's empty page and footer link to it
too (`js/strings-app.js`), except in an embed.

Both URLs returned HTTP 200 with content matching the reviewed local files.
GitHub Pages published the release work through `03a0f4d`; the iPhone build
1.0.2 (4) bundles that same shared engine and audio revision. Later page-only
maintenance does not change the bundled analyzer or recordings.

These pages describe the native iPhone app separately from Yomu's website
accounts and analytics. On 18 October 2026, the owner changed the address to `support@neorgon.org` for public
support/privacy. Delivery and replies still need a mailbox test; no test
message was sent by the agent. Apple's private App Review phone is not public
page content.

The pages reuse the existing fleet header/footer styles and Yomu CSS. They
load no application, authentication or analytics JavaScript. Chromium and
WebKit checks covered 320, 390 and 1440 pixels and keyboard-operated FAQ
controls. The native app links here from More > About.

The versioned listing, screenshots, privacy/age evidence and current release
checks live in the sibling iOS repository at `docs/app-store/1.1.3/` and
`docs/SOFT-LAUNCH-REVIEW.md`. Publishing a policy page does not publish Apple's
App Privacy label or submit the app for review.
