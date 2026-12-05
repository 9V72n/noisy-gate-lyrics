# noisy-gate — Bilingual Lyrics Archive & Portfolio (GitHub Pages)

A zero-build, static bilingual (Japanese / English) lyrics portfolio site for **[@noisy-gate](https://www.youtube.com/@noisy-gate)**, featuring all **65 Synthesizer V works** (2024–2026) with stanza-aligned English translations, Japanese originals, philosophical liner notes, and a recurring motif lexicon.

**日本語:** YouTubeチャンネル [@noisy-gate](https://www.youtube.com/@noisy-gate) の全65曲（2024–2026）を収録した、GitHub Pages向け日英バイリンガル歌詞ポートフォリオサイトです。ビルドツール不要の静的HTML/CSS/JS構成で、リポジトリにpushするだけでそのまま公開できます。

## Features / 主な機能

- **Complete 65-Song Bilingual Archive / 全65曲の完全対訳**:
  - 54 Japanese originals with poetic, stanza-aligned English translations
  - 9 English originals with Japanese translations
  - 2 Bilingual originals (*Digital World*, *A Love Song*)
  - Preserves the author's official English translation on `#21 Walking the Tightrope between Absorption and Release`
- **4 Reading Modes / 4種類の歌詞表示切替**:
  - `Parallel (JA | EN)` / `Stacked (交互表示)` / `English` / `Original (原文)`
  - Plus font size scaling, one-click lyrics copy, and `#track/<slug>` direct URL sharing
- **UI Language Switcher (`JA` / `BI` / `EN`)**:
  - Automatically adapts to English or Japanese browsers, with instant manual toggle
- **Philosophical Liner Notes & Motif Lexicon / 解説ノート＆用語集**:
  - Every song includes bilingual commentary unpacking cultural nuances and wordplay (e.g., *社縄社縛*, *ベタ凪*, *随伴現象説*, *トーチカ*, *蒸留無常*)
- **Full-Text Search & Multi-Faceted Filters / 横断検索＆絞り込み**:
  - Search across titles, Japanese/English lyrics, and notes; filter by 6 philosophical themes, vocalist (Kasane Teto, Miyamai Moca, SynthV Mai, Eleanor Forte), release year, and original language; switch between Card Grid and Chronological Index
- **Privacy-Friendly YouTube Integration**:
  - Click-to-load `youtube-nocookie.com` embeds + direct YouTube links
- **Obsidian Dark & Archival Paper Light Themes** + damped sine-wave (`exp(-WILL·t)·sin(2πt)`) oscilloscope canvas

## Project Structure / ファイル構成

```text
noisy-gate-portfolio/
├── index.html                      # Main portfolio page
├── styles.css                      # Dark/Light editorial styles
├── app.js                          # Search, filters, bilingual reader, oscilloscope
├── favicon.svg                     # Waveform favicon
├── data/
│   ├── songs.js                    # Compiled 65-song bilingual dataset (used by browser)
│   └── songs.json                  # Structured JSON export for tooling/reuse
├── .nojekyll                       # Disables Jekyll processing on GitHub Pages
└── .github/workflows/deploy.yml    # GitHub Actions auto-deploy workflow
```

## Local Preview / ローカルでの確認方法

No Node.js or build step required. You can either open `index.html` directly or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages / GitHub Pagesへの公開手順

1. Create a new repository on GitHub (e.g., `noisy-gate-lyrics` or `<username>.github.io`).
2. Push this directory to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: noisy-gate bilingual lyrics portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **GitHub Actions** (uses `.github/workflows/deploy.yml`), **or** choose **Deploy from a branch** → `main` / `/ (root)`.
4. After ~1 minute, your site will be live at `https://<your-username>.github.io/<repo-name>/`!
