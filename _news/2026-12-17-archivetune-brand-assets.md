---
title: "New icons for ArchiveTune — 29 community icons, badges and banners in one open brand pack"
description: I designed a new brand asset pack for ArchiveTune. 29 community icons, plus badges, tiles and banners in light, dark and animated SVG, licensed CC BY-SA 4.0. Here is what is inside and how to use it.
date: 2026-12-17
tags:
  - archivetune
  - icons
  - svg
  - brand-assets
  - open-source
redirect_from:
  - /news/archivetune-brand-assets/
draft: false
---

I made a new icon and brand pack for **ArchiveTune**, the music app. It is called **ArchiveTune Brand Assets**, and it is open for everyone to use. It holds 29 community icons plus ready-to-use badges, tiles and banners, all as clean, scalable SVG.

<img alt="ArchiveTune icon pack" src="https://raw.githubusercontent.com/am-abdulmueed/archivetune-brand/main/ArchiveTune-icons-sheet.png" width="100%">

## What's inside

- **29 icons** from **10 authors**, as static SVG, animated SVG and 512 px PNG.
- **Badges:** pill buttons, split info chips and tiles, in light, dark and animated versions.
- **Banners:** README and social banners.
- **A manifest:** `manifest.json` indexes every SVG.
- **A generator:** the tooling that builds all of it from one set of source SVGs.
- **A gallery:** open `index.html` to see every badge, tile, banner and icon in one place.

Every asset comes in **light** and **dark**, and most also have an **animated** version.

<img alt="ArchiveTune social banner" src="https://raw.githubusercontent.com/am-abdulmueed/archivetune-brand/main/v1/banners/archivetune-social-dark.svg" width="100%">

## Why a brand pack

Icons should be easy to find, easy to use and easy to credit. This pack puts everything in one repository, with one consistent style, so you can drop an ArchiveTune badge in a README, pick an icon for your setup, or share a banner without hunting for files.

## How to use it

Use the raw asset URLs so the assets render anywhere on GitHub.

**A badge**

```markdown
<a href="https://github.com/koiverse"><img alt="Get ArchiveTune" src="https://raw.githubusercontent.com/am-abdulmueed/archivetune-brand/main/v1/badges/pill/get-app-light.svg" height="32"></a>
```

**An icon**

```markdown
<img src="https://raw.githubusercontent.com/am-abdulmueed/archivetune-brand/main/v1/icons/aurora_am_abdulmueed.svg" alt="Aurora by am-abdulmueed" width="128">
```

**A banner**

```markdown
<img src="https://raw.githubusercontent.com/am-abdulmueed/archivetune-brand/main/v1/banners/archivetune-social-dark.svg" width="100%">
```

Swap `-light` for `-dark` to change the theme. Add `-animated` before the file extension (for example `archivetune-light-animated.svg`) to use the animated version.

## License and credit

The pack is licensed **CC BY-SA 4.0**. Every icon belongs to its contributor, and the authors are listed in `originals/metadata.json`. When you share an icon, or a modified version of one, credit the author like this:

```
"[ICON NAME]" by [AUTHOR], from ArchiveTune Icon Pack,
licensed under CC BY-SA 4.0. Changes: [DESCRIPTION OR "none"].
```

The bundled Poppins font is under the SIL Open Font License.

## Add your own icon

Want to submit an icon? The steps are short:

1. Add your SVG to `originals/svg/`.
2. Add its entry to `originals/metadata.json`.
3. Run the generator: `sh tools/setup.sh && python tools/build.py`.
4. Open a pull request. The contributing guide has the details.

## FAQ

<details>
<summary><strong>Is the pack free to use?</strong></summary>
<p>Yes. It is licensed CC BY-SA 4.0, so you can use and share it as long as you credit the author and share changes under the same license.</p>
</details>

<details>
<summary><strong>Which formats are included?</strong></summary>
<p>SVG for everything, and 512 px PNG exports for the icons.</p>
</details>

<details>
<summary><strong>Is there a dark version?</strong></summary>
<p>Yes. Every asset has light and dark themes, and most also have animated versions.</p>
</details>

<details>
<summary><strong>How do I see every asset at once?</strong></summary>
<p>Open <code>index.html</code> in the repository, or visit the <a href="https://am-abdulmueed.github.io/archivetune-brand">published gallery</a>.</p>
</details>

<details>
<summary><strong>Can I submit my own icon?</strong></summary>
<p>Yes. Follow the steps above or read the contributing guide in the repository.</p>
</details>

## Where to find it

- **Play Store** — [View on Google Play](https://play.google.com/store/apps/details?id=com.betapix.nexgama)
- **Official downloads** — [GitHub Releases](https://github.com/am-abdulmueed/pluginstream/releases)
- **Official website** — [pluginstream.pages.dev](https://pluginstream.pages.dev/)
- **Source code** — [github.com/am-abdulmueed/pluginstream](https://github.com/am-abdulmueed/pluginstream)
- **Telegram** — [t.me/pluginstreamofficial](https://t.me/pluginstreamofficial)
- **Instagram** — [instagram.com/am.abdulmueed.me](https://instagram.com/am.abdulmueed.me)
- **Email** — [am.abdulmueed3@gmail.com](mailto:am.abdulmueed3@gmail.com)
- **Developer** — [am-abdulmueed.me](https://am-abdulmueed.me)

Licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Designed by [Abdul Mueed](https://am-abdulmueed.github.io/).

\- Abdul Mueed
