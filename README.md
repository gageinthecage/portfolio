# Gage Boyd, portfolio

Next.js 16, React 19, TypeScript and plain CSS.

    npm install
    npm run dev

## Change the words
- Home, Experience and About: `src/content/site.ts`
- The rows on Projects and Research: `src/content/work.ts`
- The full pages: `src/content/pages/`, one file each
- The photo: add a square picture to `public/` under a new name, then point `portrait` in `site.ts` at it (reusing a name can keep showing the old one)
- The résumé: `public/Gage-Boyd-Resume.pdf`

## Pages that aren't public yet
They live in `held/`, which git ignores, so they never reach GitHub or the live site. If the folder is there, `npm run dev` shows them, along with notes in dashed boxes.

To publish one, move its page into `src/content/pages/` with the figures it uses, add it to `index.ts` there, and add its row to `work.ts`.
