# framegrab.app

The website for [FrameGrab](https://framegrab.app), a Mac app that pulls the best stills, GIFs and cut-outs out of your own videos. Astro + Tailwind, deployed on Netlify.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run og       # re-render public/og.png from og/og.html
```

## Switches

Everything that changes at launch lives in `src/config.ts`:

- `launched`: while `false`, Download and Buy both show "Coming soon".
- `downloadLink`: the notarized DMG on downloads.framegrab.app.
- `checkoutLink`: the Polar checkout.
- `price`, `launchPrice`, `launchDiscountActive`, `launchCode`, `launchEnds`: launch pricing. It hides itself after `launchEnds`, at build time and in the browser.
- `supportEmail`, `customerPortalUrl`, `fathomSite` (empty keeps analytics off).

## Images

Real captures go in `src/assets/shots/` (`app-main.png`, `app-loupe.png`, `app-gif.png`, `app-cutout.png`, `app-player.png`, `still-*.png`, `lgtm.gif`). Any file not there yet falls back to its stand-in in `src/assets/shots-temp/` (see `src/lib/shots.ts`). Delete `shots-temp/` once every real file is in. The pencil marks on each screen are placed in `src/pages/index.astro`; check them after swapping a screenshot.
