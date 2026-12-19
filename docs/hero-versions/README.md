# Hero versions

On 2026-12-19 four hero versions were built and compared. Version 1 (Sliced) is the live hero in `components/home/Hero.tsx`. The other three are kept here so any of them can come back.

All four open the same way: his photos fly in from both sides and stack on top of each other, with the red profile portrait landing last. Then the pile becomes:

1. **Sliced (chosen):** the other photos drop away and the portrait splits into vertical strips with black gaps, each strip at a slightly different height. The name rises on the left.
2. **Grid:** the pile deals into a grid with black gutters. The portrait is the tall cell, with four other photos beside it.
3. **Half and half:** the name fills the left half. The photos stay as a fanned pile on the right; tapping sends the top photo to the back.
4. **Inside the name:** the photos lay out edge to edge, then a black sheet with the name cut through it (mix-blend multiply) closes over them, so the photos show inside the letters. A faint outline keeps the letters readable over dark photos.

## Bringing one back

`HeroLab.tsx.txt` is the full preview component with all four. To view them again:

1. Copy it to `components/home/HeroLab.tsx`.
2. Add `app/hero-lab/page.tsx` that renders `<HeroLab variant={1 | 2 | 3 | 4} />` from `?v=` with `robots: { index: false, follow: false }`.
3. Open `/hero-lab?v=2` and so on.

Use only his own photos. Videos of crowds or events were ruled out because they read as a church event, not as him.
