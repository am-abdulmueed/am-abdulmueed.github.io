---
title: "PluginStream Games tab — 1,400+ free web games with smart caching and offline support"
description: A look at the Games tab in PluginStream. What it offers, how search and featured games work, how the game list is cached and kept up to date, and how it is optimized behind the scenes.
date: 2026-12-17
tags:
  - pluginstream
  - android
  - games
  - open-source
  - kotlin
redirect_from:
  - /news/pluginstream-games-tab/
draft: false
---

Besides plugins, **PluginStream** has a **Games tab**: a curated collection of web-based games you can play right inside the app. No separate downloads, no account, and the list opens instantly because it is cached on your device. This post covers what the tab does, how it stays up to date, and how it is built.

## What you get

- **A large game library.** The list holds 1,400+ HTML5 games, powered by [Playgama](https://playgama.com).
- **Instant search.** Type in the search bar and the grid filters in real time by game title or genre.
- **Featured games.** Every 5th game appears as a large poster card, so the grid has a clear visual rhythm.
- **Loading skeletons.** A shimmer animation shows while the list loads, instead of a blank screen.
- **Offline support.** Once the list is cached, the tab still works without internet. Games themselves need a connection to play.
- **Fullscreen player.** Tap a game and it opens in an embedded player with fullscreen support and a progress indicator while it loads.

## How a game starts

1. Open the **Games** tab. The cached list appears immediately.
2. Search or scroll, then tap a game.
3. PluginStream opens the game player with that game's URL and title.
4. The game loads in a WebView, in fullscreen if you want it.

## How the game list stays up to date

The game list is a single JSON file hosted in a public GitHub repository, [PluginStream-Games](https://github.com/am-abdulmueed/PluginStream-Games), and delivered through a CDN. The app does not download it every time. It uses a simple cache check instead:

1. **First launch:** the app downloads the list and saves it on the device.
2. **Next launches:** the app asks GitHub for the latest commit hash of the file.
3. **If the hash changed:** the app downloads the new list and updates the cache.
4. **If it did not change:** the app uses the cached list straight away.
5. **If you are offline:** the app uses the cached list, no matter what.

This means the list loads fast, uses very little data and only downloads when the file has actually changed.

## How the game list is optimized

The raw game data from Playgama is large, so it goes through an optimization step before it reaches the app. A set of PowerShell and batch scripts in the games repository does the work:

- **Collect** the game data, including titles, URLs, genres and images.
- **Filter and validate** it: remove duplicates, check URLs and images, and normalize genre names.
- **Trim** it down to only what the app needs.

The final "lite" JSON keeps just four fields per game: `title`, `gameURL`, `genres` and `images` (an icon and a poster). A smaller file means faster loading, quicker parsing and less data use.

## Built with modern Android architecture

The Games tab follows an MVVM structure:

- **View:** the game screen and the player handle the interface and your taps.
- **ViewModel:** holds the game list, the loading state and the search logic.
- **Cache manager:** handles the stored list, the update check and the downloads.

Network calls and caching run in the background with coroutines, so the interface stays smooth. If the network fails, the app falls back to the cached list instead of showing an error.

## What's planned

- Game categories with advanced genre filters
- A favorites list
- Recently played games
- Better background syncing when you are back online

## FAQ

<details>
<summary><strong>Do I need an account to play?</strong></summary>
<p>No. There is no sign-up or login.</p>
</details>

<details>
<summary><strong>Can I play offline?</strong></summary>
<p>You can open the Games tab and browse the cached list offline. Most web games need an internet connection to load and run.</p>
</details>

<details>
<summary><strong>How often does the list update?</strong></summary>
<p>Whenever the game list file changes on GitHub. The app checks on launch and only downloads when something is new.</p>
</details>

<details>
<summary><strong>Is it safe to play games inside the app?</strong></summary>
<p>Games load over secure HTTPS connections inside a WebView, separate from the rest of the app.</p>
</details>

<details>
<summary><strong>My game list looks old. What can I do?</strong></summary>
<p>Connect to the internet and reopen the Games tab so the app can check for a new list. If it still looks wrong, clear the app's cache and try again.</p>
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

Licensed under the [GPL-3.0 license](https://www.gnu.org/licenses/gpl-3.0.html).

Made by [Abdul Mueed](https://am-abdulmueed.github.io/).

\- Abdul Mueed
