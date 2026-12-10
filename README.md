# Rinkal Bhimani — WordPress Developer Portfolio

A responsive, minimal portfolio built with Astro and Tailwind CSS. It includes the projects from the original portfolio plus the additional projects listed in Rinkal's resume. Existing project entries have been retained.

## Run locally

Install Node.js (LTS), open this folder in VS Code, and run:

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:4321).

## Personalize

Portfolio details are in `src/data/site.ts`. The resume PDF is in `public/rinkal-bhimani-resume.pdf` and is linked from the site. Review the contact details and resume before publishing.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in to https://vercel.com/ with GitHub.
3. Select **Add New → Project** and import the repository.
4. Vercel should detect Astro. Use `npm run build` and `dist` if prompted.
5. Deploy and use the free `your-project-name.vercel.app` subdomain. No custom domain purchase is required.

## Update later

```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel can automatically redeploy when changes are pushed to the connected GitHub repository.
