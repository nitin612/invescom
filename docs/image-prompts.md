# Image prompts for the INVESCOM site

The site works without these images: each slot falls back to a blue gradient with an icon.
When an image is ready, save it in `public/images/` as `.webp` and set its path in `src/data/site.js`.

Ground rules for every image:

* No people's faces. Real photos of Mayank and Vinayak are used for them; never generate them with AI.
* No logos, brand names, ticker symbols, readable numbers or fake charts that look like real returns.
* Palette: deep navy (#071425), INVESCOM blue (#22507a), bright blue (#1d6fd6), warm cream (#f8f4ec), a touch of green (#1f9d6b).
* Style: editorial, calm and premium. Soft light, shallow depth of field, plenty of empty space.

## Pillar images (`PILLARS[].image`)

Size: 1600 x 1000 (16:10). Shown at about 400 x 250.

1. **Learn** (`/images/learn.webp`)
   > Editorial still life on a navy desk: an open notebook with handwritten notes, a printed annual report with a pencil resting on it, a cup of chai, warm side light from a window, deep navy and cream tones, shallow depth of field, no readable text, no logos.

2. **Track** (`/images/track.webp`)
   > Close up of a laptop screen at night showing an abstract, unreadable portfolio table with thin blue bars, reflected softly on a dark desk, a cream paper notebook beside it, cinematic blue glow, no numbers, no logos.

3. **Allocate** (`/images/allocate.webp`)
   > Abstract 3D composition: five smooth glass blocks of different heights in navy, blue and soft green arranged on a cream surface, like portions of a whole, soft studio light, long gentle shadows, minimal, premium.

## Optional extras (not wired in yet)

4. **Batch banner** for social posts and the join page, 1920 x 1080:
   > Wide cinematic scene of a quiet study room at dusk, a long wooden table with notebooks and two laptops, a large window with a city skyline in blue hour, navy and cream palette, lots of empty space on the left for text, no people, no logos.

5. **Dashboard texture**, 2400 x 1400, could sit behind the "Inside the membership" section at low opacity:
   > Abstract dark navy background of soft out of focus blue light trails and faint grid lines, like a trading floor at night seen through glass, very subtle, no text, no numbers.
