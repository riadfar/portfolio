# Riad Al Farhan — portfolio

Live: https://riad-alfarhan.netlify.app

React 19, TypeScript, Vite and Tailwind CSS v4, hosted on Netlify.

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm test         # vitest
npm run build    # type-check and build to dist/
```

## Deploy

```sh
npx netlify deploy --prod --build
```

## Analytics

Visits and CV downloads are counted with GoatCounter (no cookies):
https://riad-alfarhan.goatcounter.com/

The site code lives in `.env.production` (`VITE_GOATCOUNTER`). The script loads only in production builds.

## Contact form

The Contact section uses Netlify Forms (form name `contact`). Submissions show up under Forms in the Netlify dashboard.
