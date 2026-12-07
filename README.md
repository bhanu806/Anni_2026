# Anniversary Website (Astro)

A cute, interactive, frontend-only anniversary website built with **Astro**. Every page features a smooth gradual writing (typewriter) animation, glossy cartoon pill buttons, soft pastel heart backgrounds, and a single central config file so you can easily drop in your own stickers, background pictures, passcode, and love letter.

---

## 1. Prerequisites

Make sure you have **Node.js (v18.17.1 or newer)** installed:
- Download from https://nodejs.org (choose the LTS version).
- Verify in your terminal:
  ```bash
  node -v
  npm -v
  ```

---

## 2. How to Run Locally

1. Unzip the project folder and open a terminal inside it:
   ```bash
   cd anniversary-website
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local dev server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in your terminal (usually `http://localhost:4321`).

---

## 3. How to Configure Everything (Passcode, Stickers, Backgrounds, Letter)

All customizable content lives in **one file**: `src/config/siteConfig.ts`.

### A. Set Your Hardcoded Passcode
Open `src/config/siteConfig.ts` and change:
```ts
passcode: '1234',
```
- You can use any number of digits (e.g. `'1402'`, `'0812'`, `'2024'`). The keypad automatically renders the exact number of boxes to match your passcode length.
- Visitors can tap the on-screen keypad (`*` clears, `#` deletes) or type directly on their keyboard.

### B. Add Your Own Stickers
1. Copy your sticker files (`.png`, `.gif`, `.webp`, `.jpg`, etc.) into:
   ```text
   public/images/stickers/
   ```
2. In `src/config/siteConfig.ts`, update the `sticker` path for each page. For example:
   ```ts
   kiss: {
     heading: 'U have to kiss me like this',
     sticker: '/images/stickers/my-kiss-sticker.gif',
     ...
   }
   ```

### C. Add Your Own Background Images or Colors
1. Copy your background images into:
   ```text
   public/images/backgrounds/
   ```
2. In `src/config/siteConfig.ts`, set `backgroundImage` (or tweak `backgroundColor`) on any page—for example on the letter page:
   ```ts
   letter: {
     backgroundColor: '#e9ccd6',
     backgroundImage: '/images/backgrounds/cute-letter-bg.png',
     ...
   }
   ```

### D. Write Your Love Letter
In `src/config/siteConfig.ts`, edit the `pages.letter.paragraphs` array. Each string in the array becomes a line that writes itself out gradually on screen.

### E. Adjust Typing Speed
In `src/config/siteConfig.ts`, adjust `typingSpeed`:
```ts
typingSpeed: {
  heading: 55, // ms per character (lower = faster)
  letter: 28,
}
```
*(Tip: clicking any text while it is typing immediately finishes the animation.)*

---

## 4. Full Page Flow & Route Map

| Route | Page | Next / Branching Behavior |
| :--- | :--- | :--- |
| `/` | Passcode Lock | Correct → `/success` · Wrong → `/wrong-passcode` |
| `/wrong-passcode` | Wrong Passcode | `TRY AGAIN` → `/` |
| `/success` | `"Yeahh u did it"` | `NEXT` → `/special` |
| `/special` | `"I made something special for u. Do u want to see?"` | `YES` → `/good-girl` · `NO` → `/why-no` |
| `/why-no` | `"Why did u say no? Say yess"` | `GO BACK` → `/special` |
| `/good-girl` | `"Good girl"` | `NEXT` → `/conditions` |
| `/conditions` | `"Before moving on I want u to agree on some conditions"` | `PROCEED` → `/kiss` |
| `/kiss` | `"U have to kiss me like this"` | `AGREE` → `/hug` · `DISAGREE` → `/disagree?from=/kiss` |
| `/hug` | `"U should hug me like this"` | `AGREE` → `/stay` · `DISAGREE` → `/disagree?from=/hug` |
| `/stay` | `"Just Stay with me"` | `AGREE` → `/letter` · `DISAGREE` → `/disagree?from=/stay` |
| `/disagree` | `"Why did u disagreee"` | `GO BACK` → returns to whichever condition page you came from |
| `/letter` | Love Letter | `NEXT` → `/anniversary` |
| `/anniversary` | `"Happy anniversary baby"` / `"I love you soo soo much"` | Final page + optional replay link |

---

## 5. Build & Deploy for Free

To create a production build:
```bash
npm run build
```
This outputs a ready-to-host static site inside the `dist/` folder. You can deploy it for free in under 2 minutes on:
- **Netlify**: Drag and drop the `dist/` folder onto https://app.netlify.com/drop (or connect a GitHub repo with build command `npm run build` and publish directory `dist`).
- **Vercel**: Import your GitHub repo at https://vercel.com — Vercel auto-detects Astro.
- **Cloudflare Pages**: Connect your repo with build command `npm run build` and output directory `dist`.
