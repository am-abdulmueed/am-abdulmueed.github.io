---
title: "How to install extensions on PluginStream — step-by-step guide"
description: PluginStream shows nothing without plugins. Learn what extensions and repositories are, how to install them with one tap, and how to add a repository manually on Android.
date: 2026-12-13
tags:
  - pluginstream
  - android
  - extensions
  - plugins
  - guide
redirect_from:
  - /news/how-to-install-extensions-on-pluginstream/
draft: false
---

<div style="border-left:4px solid #d9534f;background:#fdf2f2;color:#4a1414;padding:14px 18px;margin:0 0 24px;border-radius:6px;font-weight:700;line-height:1.6">
⚠️ Note — PluginStream does not host any content of any kind. It is only a player and interface — all content comes from third-party plugins and repositories that you add yourself.
</div>

**PluginStream** is the app. **Plugins** are what you use inside it.

## Plugins overview

Without plugins, PluginStream shows nothing — it only discovers and installs them. A **repository** is an index (`repo.json`) that lists plugins; add one and its plugins appear automatically. PluginStream hosts no content.

## One-tap install

On Android with PluginStream installed, tap **Install** and confirm in the app, or tap **Copy link** and paste it in *Add Repository*.

<table>
  <thead>
    <tr><th align="left">Repository</th><th align="left">One-tap install</th><th align="left">Copy link</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>PluginStream</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Official repository — Dailymotion, Invidious (YouTube), Twitch and more.</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/recloudstream/extensions/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/recloudstream/extensions/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Aniyomi Compat Extension</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Aniyomi compatibility extensions</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/CranberrySoup/AniyomiCompatExtension/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/CranberrySoup/AniyomiCompatExtension/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Italian Provider</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Italian providers (Altadefinizione, GuardaSerie)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Gian-Fr/ItalianProvider/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Gian-Fr/ItalianProvider/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>UK Extensions</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Ukrainian providers repository</span></td>
      <td><a href="cloudstreamrepo://codeberg.org/CakesTwix/cloudstream-extensions-uk/raw/branch/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://codeberg.org/CakesTwix/cloudstream-extensions-uk/raw/branch/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>SkillShare Repo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Educational content and courses</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/techtanic/SkillShare-Repo/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/techtanic/SkillShare-Repo/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CSX</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Hindi &amp; English content (Bollyflix, CineStream, Moviesmod, VegaMovies etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/SaurabhKaperwan/CSX/builds/CS.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/SaurabhKaperwan/CSX/builds/CS.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>FStream</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Streaming extensions repository</span></td>
      <td><a href="cloudstreamrepo://git.disroot.org/ayza/FStream/raw/branch/main/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://git.disroot.org/ayza/FStream/raw/branch/main/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Phisher Repo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Huge Indian/Hindi + English repository (AllMovieLand, HiAnime, YTS, MovieBox, etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/phisher98/cloudstream-extensions-phisher/refs/heads/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/phisher98/cloudstream-extensions-phisher/refs/heads/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Luna712 Master</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Dailymotion + Internet Archive</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Luna712/Luna712-CloudStream-Extensions/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Luna712/Luna712-CloudStream-Extensions/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Redowan</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Bangladeshi / BDix repositories</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/redowan99/Redowan-CloudStream/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/redowan99/Redowan-CloudStream/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>3arabi</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Arabic repository (CimaClub, Akwam, Mycima, Shahid, Anime etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Abodabodd/re-3arabi/refs/heads/main/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Abodabodd/re-3arabi/refs/heads/main/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>doGior</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Italian repository (StreamingCommunity, AnimeWorld, CalcioStreaming etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/doGior/doGiorsHadEnough/refs/heads/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/doGior/doGiorsHadEnough/refs/heads/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Italia In Streaming (GitHub)</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Italian streaming extensions</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/DieGon7771/ItaliaInStreaming/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/DieGon7771/ItaliaInStreaming/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Vietnamese</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Vietnamese repository</span></td>
      <td><a href="cloudstreamrepo://gitlab.com/tearrs/cloudstream-vietnamese/-/raw/main/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://gitlab.com/tearrs/cloudstream-vietnamese/-/raw/main/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CuxPlug</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">International (AnimeLuxe, AnimeSama, FrenchStream, Watch32 etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/ycngmn/CuxPlug/refs/heads/main/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/ycngmn/CuxPlug/refs/heads/main/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>German Providers</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">German providers repository</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Bnyro/GermanProviders/refs/heads/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Bnyro/GermanProviders/refs/heads/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Pitipitii</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Turkish and international providers</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/sarapcanagii/Pitipitii/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/sarapcanagii/Pitipitii/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>IndoStream</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Indonesian repository (Anoboy, Kuronime, Samehadaku, NontonAnime etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/TeKuma25/IndoStream/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/TeKuma25/IndoStream/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Saimuel Repo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Portuguese/Spanish (PobreFlix, AnimesCloud, Doramas etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/saimuelbr/saimuelrepo/refs/heads/main/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/saimuelbr/saimuelrepo/refs/heads/main/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CS Kraptor</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Movies and media extensions</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Kraptor123/cs-kraptor/refs/heads/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Kraptor123/cs-kraptor/refs/heads/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CS Karma</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Multi content (Sports, Anime, Movies, Cricket etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Kraptor123/cs-Karma/refs/heads/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Kraptor123/cs-Karma/refs/heads/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Storm Extensions</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Streaming providers repository</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/redblacker8/storm-ext/refs/heads/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/redblacker8/storm-ext/refs/heads/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Cinephile</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Movie and series streaming plugins</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/rockhero1234/cinephile/refs/heads/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/rockhero1234/cinephile/refs/heads/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Cartoony Repo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Cartoons and animated content</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/med1245/cartoonyrepo/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/med1245/cartoonyrepo/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Reflex Repo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Streaming extensions repository</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Reflex755/ReflexRepo/refs/heads/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Reflex755/ReflexRepo/refs/heads/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CloudX</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Indonesian repository (LayarKaca, Samehadaku, Pencurimovie etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Asm0d3usX/CloudX/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Asm0d3usX/CloudX/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>CNC Verse</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Multi-language (Tamil, Hindi, English) — DoFlix, Tamilian, MovieBox etc.</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/NivinCNC/CNCVerse-Cloud-Stream-Extension/refs/heads/builds/CNC.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/NivinCNC/CNCVerse-Cloud-Stream-Extension/refs/heads/builds/CNC.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Italia In Streaming (Pastebin)</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Italian repository (AnimeSaturn, StreamingCommunity, CB01 etc.)</span></td>
      <td><a href="cloudstreamrepo://pastebin.com/raw/qndZtL6D" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://pastebin.com/raw/qndZtL6D');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>Luna712 Commit Build</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Dailymotion + Internet Archive (specific version)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Luna712/Luna712-CloudStream-Extensions/28885d17ceb7f24782b732b6056085c14c1fd027/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Luna712/Luna712-CloudStream-Extensions/28885d17ceb7f24782b732b6056085c14c1fd027/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>LietRepo</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Brazilian/Portuguese (AnimeFire, Goyabu, PobreFlix etc.)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/lawlietbr/lietrepo/refs/heads/main/builds/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/lawlietbr/lietrepo/refs/heads/main/builds/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>KingLucius Xtream</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Xtream IPTV plugin (requires Xtream codes)</span></td>
      <td><a href="cloudstreamrepo://pastebin.com/raw/Cd2g2tfz" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://pastebin.com/raw/Cd2g2tfz');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>UK Extensions (Alternative Direct)</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Ukrainian providers repository (GitHub raw direct link)</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/CakesTwix/cloudstream-extensions-uk/master/repo.json" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/CakesTwix/cloudstream-extensions-uk/master/repo.json');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
    <tr>
      <td><strong>3arabi (Branch Repo)</strong><br><span style="font-weight:400;font-size:.85em;opacity:.75">Arabic repository direct route</span></td>
      <td><a href="cloudstreamrepo://raw.githubusercontent.com/Abodabodd/re-3arabi/refs/heads/main/repo" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#7c5cff;color:#fff">Install</a></td>
      <td><button type="button" style="display:inline-block;padding:7px 16px;border-radius:8px;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;border:0;background:#eee;color:#222" onclick="navigator.clipboard.writeText('https://raw.githubusercontent.com/Abodabodd/re-3arabi/refs/heads/main/repo');var b=this;b.textContent='Copied!';setTimeout(function(){b.textContent='Copy link'},1500)">Copy link</button></td>
    </tr>
  </tbody>
</table>

## Add a repository and install a plugin

1. Open **Settings** (⚙️) and select the **Extensions** tab.
2. Tap **+ Add Repository** in the bottom-right corner.
3. Enter the repository URL or shortcode in the *"Repository URL or Shortcode"* field.
4. Tap **Add repository**, then tap it again on the confirmation popup.
5. Wait for the toast notification. The repository appears in your list.
6. Tap the repository card to expand it, then tap **Download (⬇️)** next to a plugin. A checkmark means it is installed.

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