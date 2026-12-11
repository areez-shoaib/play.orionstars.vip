# Orion Stars frontend

React and CSS recreation of the supplied login screen, with a responsive neon panel and a game lobby.

```sh
npm install
npm run dev
```

Run `npm run build` for a production build. The login accepts any nonempty account and password and opens the demo lobby. No backend or real authentication is connected. Remember me stores only the account name locally; passwords are never saved. Lobby search, favorites, tabs, and logout work locally. The post-login lobby uses all 89 unique game thumbnails from the supplied Orion Stars reference, with five original banners, logo, badges, jackpot artwork, and category background stored locally in public/assets/orion. The login frame uses CSS and SVG. Artwork sources are recorded in public/assets/orion/SOURCE.md.
