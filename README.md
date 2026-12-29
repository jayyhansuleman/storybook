# دنیا کی پہلی تتلی | The World's First Butterfly

An interactive, bilingual (Urdu & English) animated storybook for children (ages ~6), built with vanilla HTML5, CSS3, and JavaScript.
Built for CS150 - ICT&AI course at ITU under Professor Sarfraz Raza by BSCS26002 CS-B

- **Urdu Title:** دنیا کی پہلی تتلی
- **English Title:** The World's First Butterfly
- **Original Story Author:** غلام عباس (Ghulam Abbas)
- **Format:** 11-scene landscape (16:9) interactive web book with narration, synced subtitles, page-turn transitions, and lightweight animations
- **Live Demo:** `https://jayyhansuleman.github.io/storybook/`

---

## About the Story

In a time when the world was filled only with flowers and fairies—before people, animals, or birds—one delicate multicolored flower longs to fly up to the sun, moon, and stars. With the help of a kind fairy and the Fairy Queen, it becomes the world’s very first butterfly.

The book offers two independent language paths:
- **English** (left-to-right typography)
- **Urdu** (right-to-left typography with *Noto Nastaliq Urdu*)

---

## Features

- **Language-first flow:** Choose English or Urdu from large card buttons before the title screen.
- **Dual-language audio & subtitles:** Separate title narration and 11 scene narrations per language, with beat-synced static subtitles over the bottom grass area.
- **Interactive controls:**
  - Large **Next** button and tap-advance zone
  - **Back** button (disabled on Scene 1)
  - **Replay narration** button
  - **Home** button to return to language selection
  - Localized **page-number ring** (`1/11` / `۱/۱۱`)
- **Visual audio cue:** The ring around the Next arrow turns **yellow and pulses** when narration ends.
- **Hybrid animation system:**
  - Clean, character-free backgrounds
  - Full-frame fly-in sequence (Scene 5)
  - Dual-frame sky brightness/crossfade animation (Scene 8)
  - Transparent sprites with wing-flap frames for the fairy exit (Scene 9), flower-to-butterfly morph and lift-off (Scene 10), and circling butterfly (Scene 11)
- **Audio mixing:** Gentle looping background music ducked under narration; UI, page-turn, and shimmer/chime SFX
- **End screen:** “Read Again” and “Change Language” actions
- **Mobile-friendly:** Landscape stage lock with a localized “rotate device” overlay in portrait mode on phones/tablets
- **Graceful degradation:** Missing optional images or SFX fall back to painterly CSS placeholders and synthesized Web Audio cues

---

## How to Play

1. Open the site in a browser.
2. Tap **English** or **اردو**.
3. On the title screen, title narration plays automatically; tap the title card to replay it.
4. Press **Start Story / شروع کریں**.
5. Advance scenes by tapping the right side of the stage or the **Next** arrow.
6. Use **Back**, **Replay**, or **Home** as needed.
7. On phones/tablets, keep the device in **landscape orientation**.

---
## Extras

Read the story in urdu or english from story/ict-urdu-story.txt. Original pictures in story/ as well.

---

## Project Structure

```text
.
├── index.html
├── style.css
├── app.js
├── storyData.js
├── assets/
│   ├── images/
│   │   ├── scene01.webp
│   │   ├── scene02.webp
│   │   ├── scene03.webp
│   │   ├── scene0405.webp
│   │   ├── scene06.webp
│   │   ├── scene0709.webp
│   │   ├── scene08a.webp
│   │   ├── scene08b.webp
│   │   └── scene1011.webp
│   ├── audio/
│   │   ├── bgm.mp3
│   │   ├── sfx_page.mp3
│   │   ├── sfx_chime.mp3
│   │   ├── sfx_fairy_chime.mp3
│   │   ├── ur/
│   │   │   ├── scene01.mp3
│   │   │   ├── ...
│   │   │   ├── scene11.mp3
│   │   │   └── titlescreen.mp3
│   │   └── en/
│   │       ├── scene01.mp3
│   │       ├── ...
│   │       ├── scene11.mp3
│   │       └── titlescreen.mp3
│   └── sprites/
│       ├── butterfly_a.webp
│       ├── butterfly_b.webp
│       ├── fairy_a.webp
│       ├── fairy_b.webp
│       ├── flower_a.webp
│       ├── flower_b.webp
│       ├── flower_c.webp
│       ├── queen_a.webp
│       ├── queen_b.webp
│       ├── scene10_a.webp
│       ├── scene10_b.webp
│       └── scene10_c.webp
└── story/
    ├── story-image/
    │   ├── page1.jpg
    │   ├── page2.jpg
    │   ├── page3.jpg
    │   └── page4.jpg
    └── ict-urdu-story.txt
```

## All voice-overs by ME. I do not give permission to record, reproduce or reuse my audio for any case, nor to use it in training data.
