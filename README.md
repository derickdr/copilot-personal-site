# personal website

a single-page react and vite site configured for vercel and github pages.

## run locally

```sh
npm install
npm run dev
```

## build

```sh
npm run build
npm run preview
```

to deploy to vercel, import this repository. the build and `dist` output are configured in `vercel.json`.

github pages deploys automatically from pushes to `main` using the workflow in
`.github/workflows/deploy-pages.yml`. set the repository's pages source to
**github actions** under **settings → pages**. the vite base path is set for the
`copilot-personal-site` project path unless a root `CNAME` file is present, in
which case it uses the root path for the custom domain.

the gift of gratitude carousel images are stored in `public/gift-of-gratitude/`. the linkedin headshot is cached in `public/images/linkedin-headshot.jpg`.
