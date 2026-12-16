# Derek's Dough

Sourdough recipes and bake photos from a home oven. React, TypeScript and Vite, hosted on Firebase.

## Run it

```bash
npm install
npm run dev
```

`npm run lint` and `npm run build` should both pass before a deploy.

## Edit content

- Recipes: `src/data/recipes.ts`
- Bake timeline on the About page: `src/data/journey.ts`
- Social links: `src/data/site.ts`
- Photos: `src/assets/photos` (webp, 4:5 crops)

## Deploy

```bash
npm run build
firebase deploy
```

Deploys to the `dereksdough-b01a1` Firebase project.
