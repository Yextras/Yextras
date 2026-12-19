# Yextras

Community hub for the Yextras YouTube channel, the Nobel SMP Minecraft server (`nobelsmpscripted.mcsh.gg`), the Yextras Discord and NoClip Horror.

Live at https://yextras.github.io/Yextras/

## Run it locally

There is no build step. Serve the folder with any static server and open it:

```sh
npx serve .
# or
python -m http.server 5173
```

Opening `index.html` straight from disk won't work, because browsers block ES modules on `file://`.

## Shipping a change

GitHub Pages tells browsers to cache files for 10 minutes. When you change `portal.js` or anything in `styles/`, bump the `?v=` number on their links in `index.html` (for example `?v=2` to `?v=3`). Otherwise a visitor can get the new page with an old cached script, which looks broken until the cache expires.

## Layout

```
index.html          page shell, fonts, stylesheets, theme set before first paint
portal.js           entry: boots the app and exposes window.YextrasPortal
src/
  config.js         URLs, server address, invites, routes
  supabase.js       lazy Supabase client
  account.js        session, sign in / sign up, profile, ban state
  admin.js          staff moderation table and actions
  router.js         hash routes (#/home, #/minecraft, #/social, #/noclip, #/settings)
  errors.js         turns Supabase errors into plain messages
  ui.js             notices, toasts, busy buttons, copy IP, ban dialog
  theme.js          dark / light theme
  pixel.js          pixel icons and the block wordmark
  motion/           intro loader, block wipe, reticle, wordmark, 3D block, embers
  views/            markup for each page
styles/
  tokens.css        colours, fonts, spacing (dark, light and NoClip palettes)
  base.css          reset, header, navigation, type
  components.css    buttons, inputs, cards, notices, dialog
  pages.css         page-specific layout
  responsive.css    tablet and phone
  motion.css        animation, with prefers-reduced-motion respected
```
