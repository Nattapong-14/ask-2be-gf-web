# A Little Love Story

An interactive, smartphone-first romantic storytelling website designed to ask someone special: **"Will you be my girlfriend?"**

## Opening & Running in VS Code

1. Download or extract this project folder onto your computer.
2. Open **VS Code**, click **File → Open Folder...**, and select this folder.
3. Open the VS Code terminal (`Ctrl + \`` or `Cmd + \``) and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in your terminal (for example `http://localhost:3000`). To test on your phone over the same Wi-Fi network, run `npm run dev -- --host` and open the **Network** URL on your smartphone.

## Personalizing Your Story

All text, story scenes, photos, music, and cat memes live in one file:

- **`src/config/storyConfig.ts`** — Edit her name, your name, the love letter, all 4 story scenes, the song details, and the final celebration messages.
- **`public/audio/`** — Drop your `.mp3` file here (e.g. `our-song.mp3`) and set `mp3Url: '/audio/our-song.mp3'` inside `src/config/storyConfig.ts`. You can also upload an MP3 directly in the player UI.
- **`public/images/`** — Drop personal memory photos, an album cover, or custom Scuba Cat / celebration GIFs here and reference them as `'/images/your-file.jpg'` in `src/config/storyConfig.ts`.

## Building for Hosting

```bash
npm run build
```

This outputs the production site to `dist/`, ready for Vercel, Netlify, GitHub Pages, or Cloudflare Pages.
