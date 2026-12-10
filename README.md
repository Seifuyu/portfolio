# For you

This file is only for you, while you edit the site. It is not a page on the website.

The site is a folder on your computer:

`/Users/philipli/Documents/portfolio`

Visitors never open this folder. Later, a copy of the built site goes to a host, and your domain points at that host. You do not need the domain to change the look or the work.

## See it

In Terminal, from this folder:

```bash
npm run dev
```

Open the address it prints, usually [http://localhost:4321](http://localhost:4321). Leave that command running while you edit. Saving a file refreshes the browser.

Stop the command with Control-C.

`npm run check` looks for type errors. `npm run build` makes the finished site in `dist/`.

## Change your name and the home sentence

Open `src/site.ts`.

- `name` is the small name at the top.
- `role` and `intro` are kept for you to rewrite. The home page currently shows the work strip instead of that sentence.
- `formEndpoint` stays empty until you want the contact form to actually send. That is explained at the bottom.



## Change the About text

Open `src/pages/about.astro`. The biography lives inside `<div class="prose">`. Replace the words. Leave the tags around them.

You can use the same layout blocks as on project pages (`beside`, `pair`, `spread`, and so on). The About page is not a markdown file; it is that one `.astro` file.

Pictures beside text (`beside`) are **capped in height** so a tall portrait does not stretch the whole page. By default the max height is `--beside-image-max-height` in `src/styles/global.css` (about `24rem`). Shrink or grow that variable for every `beside` picture on the site.

On one image only:

| Class on `<img>` | Effect |
| --- | --- |
| (none) | Max height from `--beside-image-max-height`, crops slightly to fill the box (`object-fit: cover`) |
| `contain` | Same max height, whole image visible, may show empty bars |
| `full` | No max height; full image height (can be very tall) |

Example in `about.astro`:

```html
<img class="contain" src="/portraits/philip1.jpg" alt="Philip Li." />
```

## Add a project

Each project is one **markdown file** in `src/content/projects/`. The file name becomes the address. `study-01.md` is shown at `/projects/study-01`. Use lowercase words and hyphens, with no spaces.

Putting images in `public/portraits/` does **not** create a project by itself. The site only knows about projects that have a `.md` file.

**Checklist for a new piece**

1. Copy a sample file, e.g. duplicate `film-01.md` to `mans-sojourn.md` (or `wave.md`).
2. Edit the top block: `title`, `summary`, `year`, `order`, `featured: true` if it should be in the home row.
3. Pick **one** picture for the horizontal row (see below). Either rename it to match the file (`mans-sojourn.jpg`) or add `portrait: /portraits/MS3.jpeg` in the top block.
4. Optionally add `stills:` with one or more image paths for the horizontal preview row on the home page and Projects list.
5. Write under the second `---` for the full project page: paragraphs, `![...](...)` pictures, spreads, and so on. Those paths can point at any file in `public/`, including names in `public/portraits/`.
6. Save and refresh. The dev server should pick it up automatically.

**Where pictures can live**

| Folder | Typical use |
| --- | --- |
| `public/portraits/` | Fine as your main image stash. One file per project is used for the **home row** (by naming or `portrait:`). Other files in the same folder are only used if you **link** to them in `stills:` or in the writing. |
| `public/stills/` | Optional extra folder. Preview paths in `stills:` can point here or anywhere under `public/`. |
| `public/video/` | Loops, gifs, posters for `player: loop`. |

Copy one of the sample files and change it. These lines decide how the piece behaves:


| What you type     | What it does                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `contributors`    | Names after the year in the kicker. Separate people with semicolons: `You; Collaborator Name`. |
| `player: loop`    | A video or animated `.gif` at the top of the project page (needs `src`). Gifs show as a picture. Mp4 plays muted. |
| `player: embed`   | A YouTube or Vimeo link at the top. The player starts when someone presses play. |
| no `player` or `src` | No player at the top. Use pictures and gifs only in the writing under the second `---`. |
| `featured: true`  | Included in the home strip and on Projects.                                                    |
| `featured: false` | Hides it from the home page. It still has a page, and it still appears on Projects.            |
| `order`           | A whole number. Smaller numbers appear first.                                                  |
| `cardNote`        | Optional. One short line (or two) under the title on the **home card** only.                   |


`title`, `summary`, and `year` are the words on the page. `year` can be `2026` or `2024–2025`. Keep the quotes around the year.

If there is no writing under the second `---`, the full project page still opens from **See more**, but the main area shows *The content has yet to be updated.* instead of a video or body copy. Add paragraphs and images under `---` when the piece is ready.

### Portrait for the home row

The home page shows one still card per featured project: a tall picture, then the title, an optional short `cardNote`, and the year. Nothing is open until a card is pressed. `cardNote` is only for the card; it does not appear in the preview or on the project page. That picture is not the same as the preview stills under an open project or the images in the writing on the full project page.

**Easiest way:** put a JPEG or PNG in `public/portraits/` and name it like the project file.

| Project file | Portrait file |
| --- | --- |
| `src/content/projects/film-01.md` | `public/portraits/film-01.jpg` |
| `src/content/projects/wave.md` | `public/portraits/wave.jpg` |

Use `.jpg` or `.png`. HEIC from an iPhone will not show in the browser until you export to JPEG.

The project must have `featured: true` in the top block, or it will not appear in the row.

**Custom path:** if the file lives somewhere else or has another name, add one line in the project file:

```md
portrait: /portraits/MS_Main.jpg
```

The path always starts with `/` and points at a file inside `public/`. `public/portraits/MS_Main.jpg` is written as `/portraits/MS_Main.jpg`.

Tall portraits work best. The row crops them to a portrait shape. After you replace the file, refresh the home page.

### A looping piece

1. Put your `.mp4` in `public/video/`. Example: `public/video/wave.mp4`.
2. Create `src/content/projects/wave.md`:

```md
---
title: Wave
summary: A silent loop made for a screen.
year: "2026"
order: 5
featured: true
contributors: Your Name; Collaborator Name
player: loop
src: /video/wave.mp4
---
```

The `src` path starts with `/video/` because files in `public/` are served from the site root. `public/video/wave.mp4` is `/video/wave.mp4`.

Optional: a still image shown before the video loads.

```md
poster: /video/wave.jpg
```

Put `wave.jpg` in `public/video/` too.

Keep loops short and silent. The project page plays one loop. A few seconds is enough. The sample clip is five seconds and lives at `public/video/sample-loop.mp4`. It is the CC0 flower video published by MDN, recompressed without audio. Replace it. It is not your work.

### Preview images (under the row)

After someone presses a card on the home row, or on the Projects list, a **horizontal row** of preview images appears under the title and summary. It drifts sideways on its own. You can still drag or scroll it; it picks up again shortly after. Each image keeps its own width. Only the height is capped. The edges fade. Those pictures are separate from the single **card portrait** above. The home row itself stays still.

List as many paths as you need in the project file:

```md
stills:
  - /portraits/wave-01.jpg
  - /portraits/wave-02.jpg
  - /portraits/wave-wide.jpg
```

Paths can live in `public/portraits/` or anywhere under `public/`. A project with no `stills` list shows the words and See more only.

#### Preview text (home row + Projects list)

The short block under a portrait uses fields from the **top** of the project file, not the writing under `---`.

| Field | Where it appears |
| --- | --- |
| `title` | Preview title and full project page |
| `summary` | First line of description in the preview **and** under the title on the full page |
| `contributors` | Names in the kicker after the year (semicolon-separated) |
| `cardNote` | Optional short blurb under the title on the **home card** only |
| `previewNote` | Optional second paragraph **only** in the preview (home + Projects list). It does not show on the full project page. |

Example:

```md
---
title: Man's Sojourn
summary: Model Exhibit at Unanchored Harbour; Tsuen Wan Town Hall, Hong Kong
previewNote: Mixed media, print, and projection. Shown over three evenings.
year: "02/2025"
order: 3
featured: true
portrait: /portraits/MS_Main.jpg
stills:
  - /portraits/MS1.jpeg
---
```

Longer writing that should appear only on the full page goes **under** the second `---`, not in `previewNote`.

### A longer video

Paste a normal YouTube or Vimeo link. A watch link is fine. The site turns it into a player.

```md
---
title: Night Walk
summary: A longer film. Press play on this page.
year: "2025"
order: 6
featured: true
player: embed
src: https://www.youtube.com/watch?v=your-id
---
```

Vimeo looks like `https://vimeo.com/123456789`.

Film 01 and Film 02 are sample players: Big Buck Bunny and Sintel, both short films from the Blender Foundation. Replace those files with your own links.

### Writing under a project

Anything you write under the second `---` shows on that project page, under the title block (and under the top video, if the project has one). Study 01 has nothing there. Man's Sojourn (`mans-sojourn.md`) has a spread, a normal picture, and paragraphs you can copy from.

A blank line starts a new paragraph. A line like `## A heading` makes a smaller heading.

#### Pictures in the writing

Paths start with `/` and point at files in `public/`.

| What you want | What to paste |
| --- | --- |
| Normal width (left-aligned, capped) | `![Description](/portraits/MS3.jpeg)` |
| Full width between the page margins | `<img class="spread" src="/portraits/MS_Main.jpg" alt="Wide still." />` |
| Smaller picture, still left | `<img class="narrow" src="/portraits/MS3.jpeg" alt="Detail." />` |
| Smaller picture, centered | `<img class="narrow centered" src="/portraits/MS3.jpeg" alt="Detail." />` |

Two pictures in a row (equal columns):

```md
<div class="pair">
  <img src="/portraits/MS1.jpeg" alt="First still." />
  <img src="/portraits/MS2.jpeg" alt="Second still." />
</div>
```

#### Two GLB models side by side (rotate with drag)

Put the files in `public/models/` (e.g. `public/models/scan-1.glb`). In the project markdown, paste a `row row--2` block with Google's `<model-viewer>` tags. The project page loads the viewer script automatically when it sees `model-viewer` in the file.

```md
<p>Drag to rotate each scan.</p>

<div class="row row--2">
  <model-viewer
    src="/models/scan-1.glb"
    alt="3D scan, first piece."
    camera-controls
    touch-action="pan-y"
    shadow-intensity="0.85"
    interaction-prompt="auto"
  ></model-viewer>
  <model-viewer
    src="/models/scan-2.glb"
    alt="3D scan, second piece."
    camera-controls
    touch-action="pan-y"
    shadow-intensity="0.85"
    interaction-prompt="auto"
  ></model-viewer>
</div>
```

- `camera-controls` — drag to orbit, scroll/pinch to zoom (where supported).
- `touch-action="pan-y"` — page still scrolls vertically on phones.
- Viewer height: `--model-viewer-height` in `src/styles/global.css`. Gap between models: `--row-gap`.
- **Background:** default is **white** (`--model-viewer-bg`, matched to `--paper`). For the whole site, change `--model-viewer-bg` in `:root`. For **transparent** on one model, add `class="bg-transparent"` on that `<model-viewer>` (the page white shows through).

Rename `scan-1.glb` / `scan-2.glb` in `src` and filenames to match your files.

Six pictures in a **3×2 grid** (gaps between cells). Man's Sojourn uses this between the spread and Context:

```md
<div class="grid-3x2">
  <img src="/portraits/manssojourn.jpg" alt="Man's Sojourn." />
  <img src="/portraits/MS_b3.jpg" alt="View B3." />
  <img src="/portraits/MS_b4.JPG" alt="View B4." />
  <img src="/portraits/MS_b5.JPG" alt="View B5." />
  <img src="/portraits/MS_b6.JPG" alt="View B6." />
  <img src="/portraits/MS_b7.jpg" alt="View B7." />
</div>
```

Gap size: `--grid-gap` in `src/styles/global.css` (default `1rem`). Every cell uses the same shape (`--grid-cell-aspect`, default `4 / 3`); pictures **cover** the cell (cropped evenly if needed). On a narrow screen the grid becomes two columns.

Five pictures in one horizontal row (equal columns, gaps between). Use `row` on Man's Sojourn as the example:

```md
<div class="row">
  <img src="/portraits/MS1.jpeg" alt="Model still 1." />
  <img src="/portraits/MS2.jpeg" alt="Model still 2." />
  <img src="/portraits/MS3.jpeg" alt="Model still 3." />
  <img src="/portraits/MS4.jpeg" alt="Model still 4." />
  <img src="/portraits/MS5.jpeg" alt="Model still 5." />
</div>
```

Put the block **after** the paragraph it belongs to. Leave a blank line before and after. Gap size is `--row-gap` in `src/styles/global.css` (default `0.75rem`). On a narrow screen the row becomes two columns.

**Column count:** the number in the class must match how many images you put in the row:

| Images | Class |
| --- | --- |
| 2 | `row row--2` |
| 3 | `row row--3` |
| 4 | `row row--4` |
| 5 | `row row--5` |
| 6 | `row row--6` (one line; columns get narrow — often use `grid-3x2` instead) |

`row row--4` only works if CSS defines `.row--4` — plain `row` without `--N` assumes **five** columns, so 2–4 pictures sit on the **left** and look wrong.

#### Row layout cheat sheet

Rows live in `src/styles/global.css` under `.prose .row`. In `:root` you mainly touch:

| Variable | What it does |
| --- | --- |
| `--row-gap` | Space between columns |
| `--row-max-width` | `none` = row spans the full text column (between page side margins). Set e.g. `42rem` to make the row **narrower and centred** |
| `--row-equal-max-height` | **Only** if you use `row--equal` (see below) |

**Mode A — natural height (the five MS stills):** `row row--5` with plain `<img>` tags. Each column is equal width; height follows the file (bottoms align). This is what looked good before.

**Mode B — same height in one row:** add `row--equal` and wrap each image:

```html
<div class="row row--4 row--equal">
  <div class="row-cell"><img src="/video/Gif1.gif" alt="…" /></div>
  <div class="row-cell"><img src="/portraits/MS_b8.JPG" alt="…" /></div>
  ...
</div>
```

Every tile is forced to **`--row-equal-max-height`** with `object-fit: cover`. Too **squashed** → raise that value (try `18rem`, `22rem`). Too **tall** → lower it. To go back to natural heights, remove `row--equal` and the `row-cell` wrappers.

**Full-bleed vs inset:** `spread` images ignore `--media`. Rows use **`max-width: var(--row-max-width)`** — they do not have to hug both margins; narrow with `--row-max-width` and `margin-inline: auto` centres them.

Picture on the left, words on the right:

```md
<div class="beside">
  <img src="/portraits/MS3.jpeg" alt="Still from the show." />
  <p>A sentence or two beside the picture.</p>
</div>
```

Words on the left, picture on the right. Add `flip` to the block:

```md
<div class="beside flip">
  <div>
    <p>First paragraph on the left.</p>
    <p>Second paragraph on the left.</p>
  </div>
  <img src="/portraits/MS3.jpeg" alt="Still from the show." />
</div>
```

Wrap two or more paragraphs (or a heading plus paragraphs) in a `<div>` so the grid still has only two children: text on one side, one image on the other. Do **not** indent lines with four spaces inside the block — Markdown will treat them as a code block (gray box).

On a phone, `pair` and `beside` stack into one column; `row` uses two columns. Leave a blank line before and after each block.

Beside images use `--beside-image-max-height` (see **Change the About text**). Add `contain` or `full` on the `<img>` when you need one picture to behave differently:

| Class on the `<img>` | Effect |
| --- | --- |
| (none) | Max height from `--beside-image-max-height`, crops slightly (`object-fit: cover`) |
| `contain` | Same max height, whole image visible |
| `full` | No max height; full image height |

#### One picture with a custom size

Try `spread`, `narrow`, or `beside` with `contain` / `full` first. When only one image needs its own width or height, give it a **unique class** in the markdown and add a matching rule in `src/styles/global.css`.

In the project file:

```md
<img class="dickclark" src="/portraits/dickclark.jpeg" alt="Dick Clark's House." />
```

In CSS, if the image sits inside `beside`, the selector must include `.beside` and come **after** the general `.prose .beside img` rule (see Man's Sojourn for an example):

```css
.prose .beside img.dickclark {
  width: auto;
  max-width: 20rem;
  max-height: 20rem;
  object-fit: cover;
}
```

#### Words: width and alignment

By default, paragraphs and headings are **left-aligned** and use the `--measure` width from `src/styles/global.css` (about `36rem`).

Center a paragraph:

```md
<p class="center">A short centered note.</p>
```

You cannot nudge one line a few pixels from the markdown file. For that you would edit CSS. For most pages, the classes above and the site-wide widths are enough.

#### Preview row under the home page (not the writing)

The moving preview strip uses the `stills:` list in the top block. Its **height** is controlled by `--preview-height` in `src/styles/global.css`. Each image keeps its own width. To change how tall that row is, edit that one variable. The list paths are the same as for pictures in the writing.

#### Change widths for the whole site

In `src/styles/global.css`, inside `:root`:

| Variable | What it controls |
| --- | --- |
| `--page` | Side margins on the page |
| `--measure` | Default width of paragraphs and headings in project writing |
| `--media` | Default max width of normal pictures and videos |
| `--prose-narrow` | Max width of pictures with `class="narrow"` |
| `--preview-height` | Height of the moving preview strip on the home page and Projects list |
| `--beside-image-max-height` | Max height of pictures in a `beside` block (About page and project writing) |
| `--beside-gap` | Space between text and image in `beside` / `beside flip` (smaller = closer) |
| `--row-gap` | Space between images in a `row` block |
| `--row-max-width` | Max width of a row (`none` = full prose column; e.g. `42rem` = centred band) |
| `--row-equal-max-height` | Tile height when using `row--equal` |
| `--grid-gap` | Space between cells in a `grid-3x2` block |
| `--grid-cell-aspect` | Shared shape of each `grid-3x2` cell (e.g. `1 / 1`, `3 / 4`) |
| `--grid-max-width` | Max width of `grid-3x2--natural` (centred; default `54rem`) |
| `--grid-natural-img-height` | Shared height of photos in a `row-fit` (one line; width stays proportional) |
| `--model-viewer-height` | Height of each `<model-viewer>` in project writing |
| `--model-viewer-bg` | Viewer background (default white; use `transparent` for see-through) |

After you change a variable, save and refresh the browser.

### Remove a project

Delete its markdown file. If nobody else uses its video, delete that file from `public/video/` too.

## Change the look

Colors, spacing, and type sizes live at the top of `src/styles/global.css`, inside `:root`.

- `--paper` is the page color. If you change it, also change the `theme-color` number in `src/layouts/Base.astro` so the mobile browser bar matches.
- `--ink` is the main text.
- `--quiet` is the softer text. Keep it dark enough to read on `--paper`.
- `--line` is the thin rules.
- `--wash` is the empty area behind a video.
- `--page` is the outer margin.
- `--measure` is how wide paragraphs get in project writing.
- `--media` is how wide normal pictures and videos get.
- `--prose-narrow` is how wide `narrow` pictures get.
- `--preview-height` is how tall the moving preview strip is.
- `--beside-image-max-height` is how tall pictures can grow in a `beside` layout.
- `--beside-gap` is the gap between words and the picture in `beside` layouts. Try `0.35rem`–`1rem`.
- `--header` is the height of the top bar. The open menu starts below it.

The comments further down the file name the parts: header and menu, page, project list, video, contact form. Search for the part you want and change that block.

### Type

The site uses PingFang HK (`--font-mincho` in `:root`). It is a system font, so it is not listed in `astro.config.mjs`.

Size carries the rank. Weight is only texture: body is ultralight, eyebrows are a step firmer so wide tracking still holds. Two tracking values: `--track-title` (`0.01em`) and `--track-eyebrow` (`0.14em`).

| Role | Token | Where |
| --- | --- | --- |
| Display | `--text-display` | Open menu links. `h1.display` if you add that class. |
| Page | `--text-page` | Every `h1`: About, Projects, a project, the open piece on the home page. |
| Work | `--text-work` | Project list and preview titles (`h2` in a preview). |
| Section | `--text-section` | Prose `h2`, names on the home filmstrip. |
| Subsection | `--text-sub` | Prose `h3` and `h4`. |
| Body | `--text-body` | Paragraphs, summaries, form text. |
| Eyebrow | `--text-eyebrow` | Kickers, years, Menu, Contact, field labels, the send button. |

Space lives in the same `:root` block (`--space-2` through `--space-contact`). An eyebrow sits `0.5rem` above its title. A summary sits `1rem` under a title. Prose paragraphs are `1rem` apart. A prose `h2` has `3rem` above and `0.75rem` below; an `h3` has `2rem` above and `0.5rem` below. About pulls the first paragraph closer (`--space-title-copy`). The project list starts a full section below the page title (`--space-6`).

The menu, the top bar, and the form are in:

- `src/components/Menu.astro`
- `src/components/ContactForm.astro`
- `src/components/ProjectList.astro`
- `src/components/ProjectPreview.astro`
- `src/components/WorkStrip.astro`

You rarely need those files for a color or type change. Use them when you want to change the words Menu, Home, About, Projects, or Contact.

## Contact form

The same form is at the bottom of About, under the open piece on the home page, and at the bottom of every project page. There is no contact page. The section title is **Contact Me**, then name, email, and message fields with fill-in placeholders.

Right now it does not send anything. The note under the button says so. Sending needs an address from a form service. Formspree is one that works with this form. After you create a form there, it gives you an address like `https://formspree.io/f/abcdwxyz`.

Put that address in `src/site.ts`:

```ts
formEndpoint: 'https://formspree.io/f/abcdwxyz',
```

The address has to start with `https://`. Until it does, the form stays unconnected on purpose.

The service receives three fields named `name`, `email`, and `message`.

After deploy, submit the form once from the live URL and confirm Formspree’s email if they ask. In Formspree → Form → Settings, set a **Redirect** back to your site if you do not want their default thank-you page.

## Publish the site

You do not need a custom domain on day one. You do need a host that serves static files.

### Build locally

From this folder:

```bash
npm run check
npm run build
```

The finished site is the `dist/` folder. Upload **only** `dist/` to the host (not the whole project).

### Netlify (simple)

1. Push the project to GitHub (private is fine).
2. [netlify.com](https://www.netlify.com) → Add new site → Import from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Netlify gives you a URL like `random-name.netlify.app`.
6. Optional: Netlify → Domain settings → add your own domain.

### Vercel

Same idea: import repo, framework **Astro**, build `npm run build`, output `dist`.

### Decisions before you go live

| Choice | Notes |
| --- | --- |
| **Domain** | Custom (e.g. `phi.li`) vs free host URL. DNS points to Netlify/Vercel when ready. |
| **Formspree redirect** | Stay on Formspree thank-you page vs return to `yoursite.com/?sent=1`. |
| **Pending projects** | No writing under `---` → visitors see *The content has yet to be updated.* Add `player` / `src` and body copy when a piece is ready. |
| **Git** | Keep this repo as source; the host rebuilds on each push if you connect Git. |

Nothing in `src/site.ts` or project files needs a special “production” value except Formspree already using `https://`.

## What the samples are

- `public/video/sample-loop.mp4` and `sample-loop.jpg` are a stand-in loop.
- `public/portraits/` holds the stand-in portraits for the home row. They are crops of that same clip. The sample previews reuse those crops as stills.
- Film 01 and Film 02 point at open films on YouTube so the player has something to show.

Delete or replace them when your own work is in.