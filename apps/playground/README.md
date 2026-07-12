# AmbientKit Demo

Interactive web gallery of all AmbientKit components.

**Live:** [ambient-kit-demo.vercel.app](https://ambient-kit-demo.vercel.app)

## Local development

```bash
# From repo root
pnpm playground      # Expo dev server (iOS / Android / web)
pnpm playground:ios  # iOS simulator
```

## Web build

```bash
pnpm build:demo
# Output: apps/playground/dist/
```

## Vercel deployment

The demo is deployed from this directory. Vercel config is in `vercel.json`.

```bash
cd apps/playground
vercel build --prod --yes
vercel deploy --prebuilt --prod --yes
```

For GitHub Actions auto-deploy, add these repository secrets:

| Secret              | Description                             |
| ------------------- | --------------------------------------- |
| `VERCEL_TOKEN`      | Vercel API token                        |
| `VERCEL_ORG_ID`     | Team/org ID from `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Project ID from `.vercel/project.json`  |

Ensure **SSO deployment protection** is disabled for public access:

```bash
vercel project protection disable ambient-kit-demo --sso
```
