{
const S = window.SITE || {}, MODS = window.MODS || [];
const view = document.getElementById('view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => { if (!d) return ''; const [y,m,day] = d.split('-').map(Number); return new Date(y, m-1, day).toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'}); };
const isApp = m => m.kind === 'app', MOD = MODS.filter(m => !isApp(m)), APP = MODS.filter(isApp);
const isSample = m => ['sky-temple-hard-mode','kart-rally-hd-ui','sky-temple-randomizer'].includes(m.id);
const statusChip = s => s ? `<span class="chip s-${esc(String(s).split(' ')[0])}">${esc(s)}</span>` : '';

// Drawn banner used when a mod has no banner image
function banner(m) {
  if (m.banner) return `<img src="${esc(m.banner)}" alt="${esc(m.title)} banner">`;
  const h = Number(m.hue) || 14, words = String(m.title || 'New mod').split(' '), lines = [''];
  for (const w of words) { if ((lines.at(-1) + ' ' + w).trim().length > 16 && lines.at(-1)) lines.push(w); else lines[lines.length-1] = (lines.at(-1) + ' ' + w).trim(); }
  const fs = lines.length > 2 ? 40 : 52, y0 = 200 - (lines.length - 1) * fs * .55;
  return `<svg viewBox="0 0 600 300" role="img" aria-label="${esc(m.title)} banner" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="b${esc(m.id)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 55% 24%)"/><stop offset="1" stop-color="hsl(${h+28} 70% 44%)"/></linearGradient></defs>
    <rect width="600" height="300" fill="url(#b${esc(m.id)})"/>
    <circle cx="500" cy="70" r="150" fill="#fff" opacity=".07"/><circle cx="500" cy="70" r="95" fill="#fff" opacity=".07"/><circle cx="500" cy="70" r="30" fill="#000" opacity=".18"/>
    <rect x="40" y="44" width="${esc(String(m.platform||'').length*11+28)}" height="30" rx="15" fill="#000" opacity=".25"/>
    <text x="54" y="65" fill="#fff" font-family="Inter,sans-serif" font-weight="600" font-size="16">${esc(m.platform)}</text>
    ${lines.map((l,i)=>`<text x="40" y="${y0 + i*fs*1.05}" fill="#fff" font-family="Chakra Petch,sans-serif" font-weight="700" font-size="${fs}">${esc(l)}</text>`).join('')}
    <rect x="40" y="${y0 + (lines.length-1)*fs*1.05 + 22}" width="70" height="6" rx="3" fill="#ff6a3d"/>
  </svg>`;
}

const card = m => `<a class="card" href="#mod-${esc(m.id)}">
  <div class="ban">${m.thumb ? `<img src="${esc(m.thumb)}" alt="${esc(m.title)}" loading="lazy">` : banner(m)}</div>
  <div class="body">
    <div class="chips">${isSample(m) ? '<span class="chip">Sample</span>' : ''}${statusChip(m.status)}<span class="chip">${esc(m.platform)}</span><span class="chip">${esc(m.game)}</span></div>
    <h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
    <div class="meta">${m.version ? 'v' + esc(m.version) + ' · ' : ''}Updated ${esc(fmt(m.updated))}</div>
  </div></a>`;

const sampleNote = () => MODS.some(isSample) ? `<p class="sample">Cards marked Sample only show the layout. Delete them from mods.js when you're ready.</p>` : '';

// Subscribe button: opens the channel with YouTube's own "confirm subscription" box
const subBtn = () => S.youtube ? `<a class="btn yt" href="${esc(S.youtube)}?sub_confirmation=1" target="_blank" rel="noopener"><svg width="24" height="17" viewBox="0 0 24 17" aria-hidden="true"><rect width="24" height="17" rx="4.5" fill="#fff"/><path d="M9.7 4.7v7.6l6.4-3.8z" fill="#c00"/></svg>Subscribe</a>` : '';

// Live numbers: downloads come from GitHub, subscribers from YouTube's own button.
// If a number can't be loaded, it stays hidden.
const REPO = 'LitBoiQua/litboiqua.github.io';
const stats = id => `<div class="stats"><span class="dls" data-count="${esc(id || '')}" hidden></span>${S.youtubeChannelId ? `<span class="dls subwrap"><iframe class="subs" src="https://www.youtube.com/subscribe_embed?channelid=${esc(S.youtubeChannelId)}&amp;layout=default&amp;count=default" title="YouTube subscribers" scrolling="no"></iframe> subscribers</span>` : ''}</div>`;
let counts;
function loadCounts() {
  return counts ||= (async () => {
    try { const c = JSON.parse(localStorage.getItem('dlcounts')); if (c && Date.now() - c.at < 6e5) return c.by; } catch {}
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
    if (!r.ok) throw new Error('GitHub ' + r.status);
    const by = {};
    for (const rel of await r.json()) for (const a of rel.assets) { const id = rel.tag_name.replace(/-v[\d.]+$/, ''); by[id] = (by[id] || 0) + a.download_count; }
    try { localStorage.setItem('dlcounts', JSON.stringify({ at: Date.now(), by })); } catch {}
    return by;
  })().catch(() => { counts = null; return null; });
}
function fillStats() {
  loadCounts().then(by => by && view.querySelectorAll('[data-count]').forEach(el => {
    const n = el.dataset.count ? by[el.dataset.count] || 0 : Object.values(by).reduce((a, b) => a + b, 0);
    el.innerHTML = `<b>${n.toLocaleString()}</b> download${n === 1 ? '' : 's'}`; el.hidden = false;
  }));
}

const pages = {
  home() {
    const star = MODS.find(m => m.id === S.heroMod);
    return `<section class="hero"><div class="wrap">
      ${metalTitle(S.name)}
      <div class="stage">
        ${S.heroImage ? `<a class="figure${S.heroCutout ? ' cut' : ''}" href="${star ? '#mod-' + esc(star.id) : '#mods'}"><img src="${esc(S.heroImage)}" alt="${esc(star ? star.title : S.name)}"></a>` : ''}
        <div class="side">
          <div class="emblem">${document.getElementById('emblem').innerHTML}</div>
          <p>${esc(S.tagline)}</p>
          <div class="row">${star ? `<a class="btn hot" href="#mod-${esc(star.id)}">Get ${esc(star.title)}</a>` : ''}<a class="btn ghost" href="#mods">Mods</a><a class="btn ghost" href="#apps">Apps</a>${subBtn()}</div>
          ${stats()}
        </div>
      </div>
    </div></section>
    <section class="welcome"><div class="wrap"><h2>Welcome</h2><p>Take a look around and grab a mod or an app.</p></div></section>
    ${[['Mods', '#mods', MOD], ['Apps', '#apps', APP]].filter(x => x[2].length).map(([name, url, list]) => `<section class="band"><div class="wrap">
      <div class="head"><h2>${name}</h2>${list.length > 6 ? `<a href="${url}">See all ${list.length}</a>` : ''}</div>
      <div class="grid">${list.slice(0, 6).map(card).join('')}</div>
    </div></section>`).join('')}
    ${giveBand()}`;
  },
  mods() {
    const games = [...new Set(MOD.map(m => m.game))].sort();
    return `<section class="band"><div class="wrap">
      <div class="head"><h2>Mods</h2></div>
      <div class="filters">
        <input id="q" type="search" placeholder="Search mods" aria-label="Search mods">
        <select id="fgame" aria-label="Game"><option value="">Every game</option>${games.map(g=>`<option>${esc(g)}</option>`).join('')}</select>
        <select id="fplat" aria-label="Console"><option value="">Every platform</option>${[...new Set(MOD.map(m => m.platform))].sort().map(p=>`<option>${esc(p)}</option>`).join('')}</select>
      </div>
      ${sampleNote()}
      <div class="grid" id="list"></div>
    </div></section>`;
  },
  apps() {
    return `<section class="band"><div class="wrap">
      <div class="head"><h2>Apps</h2></div>
      ${APP.length ? `<div class="grid">${APP.map(card).join('')}</div>` : `<div class="empty">No apps posted yet. Check back soon.</div>`}
    </div></section>`;
  },
  install() {
    return `<section class="band"><div class="wrap" style="max-width:900px">
      <h1>Guides</h1>
      <p>${guide === 'converter' ? 'How to use LitBoiQua Music Converter on Windows.' : guide === 'voice' ? 'How to use LitBoiQua Voice Converter on Windows.' : 'These guides are for my Twilight Princess Dusklight mods.'}</p>
      <div class="tabs">${[['dusk','PC mod'],['android','Android mod'],['converter','Music Converter'],['voice','Voice Converter']].map(([g,l]) => `<a href="#install" class="${guide===g?'on':''}" data-g="${g}">${l}</a>`).join('')}</div>
      ${guide === 'converter' ? `
      <p>Unzip the whole folder and keep the files together. Then open <b>LitBoiQua Music Converter</b>.</p>
      <h2>Twilight Princess</h2>
      <ol class="steps">
        <li>Click the <b>Twilight Princess</b> tab. The game's songs are in one list, starting with the title screen.</li>
        <li>Press <b>Play</b> to hear a song from the game. The app looks for the disc file you use in Dusklight. If it can't find it, it asks you.</li>
        <li>Under the song, press <b>Replace with your music</b> and pick your song, or drop it there.</li>
        <li>Pick <b>Loops</b> to keep repeating, or <b>Plays once</b> for short tunes, like opening a chest. <b>Loop start</b> and <b>Loop end</b> are where it repeats. Press <b>Hear loop</b> to check it.</li>
        <li>Save it as a <code>.dusk</code> file. <b>Export just one</b> makes a file with only one song. <b>Replace all</b> makes one file with every song you replaced.</li>
        <li>Put the <code>.dusk</code> in Dusklight's <code>mods</code> folder, start the game and turn it on under <b>Mods</b>.</li>
      </ol>
      <p>You can use more than one of these files together. If two of them replace the same song, only one is heard. Each minute of music makes the file about 7 MB bigger. The app remembers your songs, so leave your music files where they are.</p>
      <h2>Ocarina of Time and Majora's Mask</h2>
      <ol class="steps">
        <li>Click the first tab and drop your music in. Whole folders work too.</li>
        <li>Check each name. That's what you'll see in the game. Pick <b>Loops</b> for area and battle music, or <b>Plays once</b> for short jingles, like opening a chest.</li>
        <li><b>Loop start</b> is where the song jumps back to, and <b>Loop end</b> is when it jumps back. Press <b>Hear loop</b> to check that it sounds smooth.</li>
        <li>Press <b>Make O2R</b> and save it.</li>
        <li>Put the <code>.o2r</code> in the game's <code>mods</code> folder. The same file works in both games.</li>
        <li>Start the game, open the menu (Esc), find the <b>Audio Editor</b> and pick your song for any area.</li>
      </ol>` : guide === 'voice' ? `
      <h2>Using the Voice Converter</h2>
      <ol class="steps">
        <li>Unzip the whole folder and keep the files together. Then open <b>LitBoiQua Voice Converter</b>. If it asks, pick <code>oot.o2r</code> or <code>mm.o2r</code> from your game folder. For Twilight Princess, it needs the GameCube disc file you use with Dusklight. If that file is compressed (like <code>.rvz</code>), it also asks where <code>dusklight.exe</code> is.</li>
        <li>Pick the tab for your game, then pick which list of clips you want.</li>
        <li>On the left, press <b>Play</b> to hear Link's clip.</li>
        <li>On the right, on the same number, press <b>Record</b> and say your line, then press <b>Stop</b>. Or drop a sound file on it. Clips can be up to 10 seconds.</li>
        <li>Press <b>Play</b> on the right to hear yours. <b>Redo</b> records it again. <b>Remove</b> goes back to Link's own voice.</li>
        <li>Press <b>Make O2R</b> (Ocarina and Majora) or <b>Make DUSK</b> (Twilight Princess) and save it.</li>
        <li>Put the file in that game's <code>mods</code> folder and turn it on. Turn off any other Link voice mod so they don't mix.</li>
      </ol>
      <p>Your clips are saved by themselves in the <b>My voices</b> folder, so you can close the app and finish later. In Majora's Mask, Deku Link and Goron Link use Young Link's clips too, just higher or deeper.</p>
      <h2>Twilight Princess with other mods</h2>
      <p>Only one mod can change the game's sound effects at a time. If you use another mod that changes them, press <b>Use with another sound mod</b> and pick that mod before you make your file. Then both work together. Keep both turned on. Make your file again if you update the other mod.</p>` : guide === 'android' ? `
      <h2>Installing on Android</h2>
      <ol class="steps">
        <li>Set up Twilight Princess Dusklight on your phone or tablet, using game files from a copy you own.</li>
        <li>Download the <b>Android</b> version of the mod. Open the <code>.zip</code> in your Files app and extract it to get the <code>.dusk</code> file. Don't unzip the <code>.dusk</code> file itself.</li>
        <li>In Dusklight, open <b>Settings</b>, then <b>Interface</b>, then <b>Open Data Folder</b>.</li>
        <li>Put the <code>.dusk</code> file in the <code>mods</code> folder there. If there isn't one, make a folder named <code>mods</code>.</li>
        <li>Restart Dusklight and make sure the mod is turned on in its mod manager.</li>
        <li>To update, replace the old <code>.dusk</code> file with the new one. To remove the mod, delete it from the folder.</li>
      </ol>` : `
      <h2>Installing a .dusk mod</h2>
      <ol class="steps">
        <li>Set up Twilight Princess Dusklight, using game files from a copy you own.</li>
        <li>Download the mod. If it comes as a <code>.zip</code>, unzip it to get the <code>.dusk</code> file inside. Don't unzip the <code>.dusk</code> file itself — the game reads it as it is.</li>
        <li>Put the <code>.dusk</code> file in the <code>mods</code> folder next to <code>dusklight.exe</code>.</li>
        <li>Start the game. If the mod lists anything it needs (another mod, for example), add that to the <code>mods</code> folder too.</li>
        <li>To update, replace the old <code>.dusk</code> file with the new one. To remove the mod, delete it from the folder.</li>
      </ol>`}
    </div></section>`;
  },
  about() {
    const socials = (S.socials||[]).filter(s=>s.url);
    return `<section class="band"><div class="wrap" style="max-width:900px">
      <h1>About</h1><p style="font-size:18px">${esc(S.about)}</p>
      ${socials.length ? `<h2>Find me</h2><div class="row" style="display:flex;gap:10px;flex-wrap:wrap">${socials.map(s=>`<a class="btn ghost" href="${esc(s.url)}">${esc(s.label)}</a>`).join('')}</div>` : ''}
      ${S.contact ? `<p>Contact: <b>${esc(S.contact)}</b></p>` : ''}
    </div></section>${giveBand()}`;
  }
};

function modPage(m) {
  const yt = (String(m.video || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const dl = m.download && m.download.url;
  const li = a => (a||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  return `<section class="mtop${m.banner ? ' wide' : ''}"><div class="wrap">
    ${m.banner ? `<img class="wideban" src="${esc(m.banner)}" alt="${esc(m.title)} banner">` : ''}
    <div><a class="back" href="#${isApp(m) ? 'apps' : 'mods'}">← All ${isApp(m) ? 'apps' : 'mods'}</a>
      <div class="chips" style="margin-bottom:12px">${statusChip(m.status)}<span class="chip">${esc(m.platform)}</span><span class="chip">${esc(m.game)}</span>${m.version?`<span class="chip">v${esc(m.version)}</span>`:''}</div>
      <h1>${esc(m.title)}</h1><p>${esc(m.summary)}</p>
      <div class="row">
        ${dl ? `<a class="btn hot" data-dl href="${esc(m.download.url)}">${esc(m.download.label || 'Download')}</a>` : `<span class="btn hot" aria-disabled="true">No download yet</span>`}
        <a class="btn ghost" href="#install" data-g="${esc(m.install||'patch')}">${m.kind === 'app' ? 'How to use it' : 'Installation guide'}</a>
        ${m.alt ? `<a class="btn ghost" href="#mod-${esc(m.alt.id)}">${esc(m.alt.label)}</a>` : ''}
        ${m.video ? `<a class="btn ghost" href="${esc(m.video)}" target="_blank" rel="noopener">Watch the trailer</a>` : ''}
        ${subBtn()}
      </div>
      <div class="size">${[m.download?.size, m.region, m.updated && 'Updated ' + fmt(m.updated)].filter(Boolean).map(esc).join(' · ')}</div>
      ${stats(m.id)}
    </div>
    ${m.banner ? '' : `<div class="ban">${banner(m)}</div>`}
  </div></section>
  <section class="band"><div class="wrap cols">
    <div>
      ${isSample(m) ? `<p class="sample">Sample mod, shown to demonstrate the page layout.</p>` : ''}
      ${yt ? `<div class="sec trailer"><h2>Trailer</h2><iframe src="https://www.youtube-nocookie.com/embed/${yt}" title="${esc(m.title)} trailer" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ''}
      <div class="sec"><h2>About this ${m.kind === 'app' ? 'app' : 'mod'}</h2><p>${esc(m.description)}</p></div>
      ${m.changes?.length ? `<div class="sec"><h2>What's changed</h2><div class="changes">${m.changes.map(c=>`<div><b>${esc(c.title)}</b><span>${esc(c.text)}</span></div>`).join('')}</div></div>` : ''}
      ${m.screenshots?.length ? `<div class="sec"><h2>Screenshots</h2><div class="shots">${m.screenshots.map((s,i)=>`<img src="${esc(s)}" alt="${esc(m.title)} screenshot ${i+1}" loading="lazy">`).join('')}</div></div>` : ''}
      ${m.changelog?.length ? `<div class="sec"><h2>Changelog</h2><ol class="log">${m.changelog.map(c=>`<li><b>v${esc(c.version)}</b><time>${esc(fmt(c.date))}</time><ul>${li(c.items)}</ul></li>`).join('')}</ol></div>` : ''}
    </div>
    <aside>
      ${m.notes?.length ? `<div class="box note"><h3>Before you install</h3><ul>${li(m.notes)}</ul></div>` : ''}
      ${m.bugs?.length ? `<div class="box bug"><h3>Known bugs</h3><ul>${li(m.bugs)}</ul><p style="margin:8px 0 0;font-size:14px">I'll patch these when I can.</p></div>` : ''}
      ${m.credits?.length ? `<h3 style="margin-top:24px">Credits</h3><ul class="credits">${m.credits.map(c=>`<li><b>${c.url?`<a href="${esc(c.url)}">${esc(c.name)}</a>`:esc(c.name)}</b><span>${esc(c.role)}</span></li>`).join('')}</ul>` : ''}
    </aside>
  </div></section>${giveBand()}`;
}

function giveBand() {
  if (!S.donate) return '';
  return `<section class="giveband band"><div class="wrap"><div><h2>Enjoying the mods and apps?</h2><p>If you'd like to support my work, you can donate on Cash App.</p></div><a class="btn" href="${esc(S.donate)}">Donate</a></div></section>`;
}

// ---------- mods list filtering ----------
function drawList() {
  const q = (document.getElementById('q')?.value || '').toLowerCase(), g = document.getElementById('fgame')?.value, p = document.getElementById('fplat')?.value;
  const rows = MOD.filter(m => (!g || m.game === g) && (!p || m.platform === p) && (!q || [m.title,m.game,m.summary].join(' ').toLowerCase().includes(q)));
  document.getElementById('list').innerHTML = rows.length ? rows.map(card).join('') : `<div class="empty">Nothing matches that search.</div>`;
}

// ---------- router ----------
let guide = 'dusk';
function route() {
  const h = location.hash.slice(1) || 'home';
  let html, key = h;
  if (h.startsWith('mod-')) { const m = MODS.find(x => 'mod-' + x.id === h); html = m ? modPage(m) : `<p class="wrap band">That mod wasn't found. <a href="#mods">See all mods</a>.</p>`; key = m && isApp(m) ? 'apps' : 'mods'; }
  else html = (pages[h] || pages.home)();
  view.innerHTML = html;
  fillStats();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + key));
  if (h === 'mods') { ['q','fgame','fplat'].forEach(id => document.getElementById(id).addEventListener('input', drawList)); drawList(); }
  document.title = (h.startsWith('mod-') && MODS.find(x => 'mod-' + x.id === h)?.title) || S.name || "LitBoiQua Mods and Apps";
  window.scrollTo({ top: 0, behavior: 'instant' });
  enterPage(view);
}
view.addEventListener('click', e => { const a = e.target.closest('[data-g]'); if (!a) return; guide = a.dataset.g; if (location.hash === '#install') { e.preventDefault(); route(); } });

// Thank-you box shown when a download starts. The download itself is never held back.
const thanks = document.getElementById('thanks');
document.getElementById('thanksub').innerHTML = subBtn();
view.addEventListener('click', e => { if (S.youtube && e.target.closest('[data-dl]') && !thanks.open) thanks.showModal(); });
thanks.addEventListener('click', e => { if (e.target === thanks || e.target.closest('[data-close]')) thanks.close(); });

function start() {
  document.getElementById('sitename').textContent = S.name || "LitBoiQua Mods and Apps";
  document.getElementById('footname').textContent = S.name || "LitBoiQua Mods and Apps";
  const give = document.getElementById('navgive');
  if (S.donate) give.href = S.donate; else give.remove();
  document.getElementById('footlinks').innerHTML = [['#mods','Mods'],['#apps','Apps'],['#install','Guides'],['#about','About'], ...(S.socials||[]).filter(s=>s.url).map(s=>[s.url,s.label])].map(([u,l])=>`<a href="${esc(u)}">${esc(l)}</a>`).join('');
  addEventListener('hashchange', () => changePage(route));
  route();
}
start();
}
