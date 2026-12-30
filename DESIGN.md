# Design

The feeling is a good watch or an old Porsche: quiet, exact, and still right in fifty years.

## Rules
- **Silver ground, near-black type, one blue.** Blue marks what moves or what matters, and nothing else.
- **Some pages, and the radar's opening, are dark slate.** The blue gets lighter there (`--bluelit`) so it stays readable.
- **One typeface, Ysabeau.** Headings are light and large, body text is regular, and numbers are lining figures.
- **Hairlines divide things.** No cards, pills, glass, glow, particles or typewriter effects.
- **Every figure is the work itself:** a real curve, a real cut, a real measurement. No decoration.
- **One moving moment a page at most,** and none for visitors who ask for reduced motion.

## Where things are
- Colors, spacing and type: the top of `src/app/globals.css`.
- The watch around the photo: `src/components/Watch.tsx`.
- Page parts (`Lede`, `Facts`, `Part`, `Statement`, `Table`): `src/components/page.tsx`.
- Figures: `src/components/figures/`. `still.tsx` holds the ones that never move. Wide ones have a second drawing for phones.

## Checked at
360, 390, 820, 1440 and 1920 wide, and on short laptop screens (1366 × 650), where the home page still shows every fact and the résumé button.
