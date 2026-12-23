{
const S = window.SITE || {}, MODS = window.MODS || [];
const view = document.getElementById('view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = d => { if (!d) return ''; const [y,m,day] = d.split('-').map(Number); return new Date(y, m-1, day).toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'}); };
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

const pages = {
  home() {
    const latest = MODS.slice(0, 6);
    const star = MODS.find(m => m.id === S.heroMod);
    return `<section class="hero"><div class="wrap">
      ${metalTitle(S.name)}
      <div class="stage">
        ${S.heroImage ? `<a class="figure${S.heroCutout ? ' cut' : ''}" href="${star ? '#mod-' + esc(star.id) : '#mods'}"><img src="${esc(S.heroImage)}" alt="${esc(star ? star.title : S.name)}"></a>` : ''}
        <div class="side">
          <div class="emblem">${document.getElementById('emblem').innerHTML}</div>
          <p>${esc(S.tagline)}</p>
          <div class="row">${star ? `<a class="btn hot" href="#mod-${esc(star.id)}">Get ${esc(star.title)}</a>` : ''}<a class="btn ghost" href="#mods">Browse the mods</a>${subBtn()}</div>
        </div>
      </div>
    </div></section>
    <section class="welcome"><div class="wrap"><h2>Welcome</h2><p>Take a look around and grab a mod.</p></div></section>
    <section class="band"><div class="wrap">
      <div class="head"><h2>Latest releases</h2><a href="#mods">${MODS.length === 1 ? 'See it on the mods page' : `All ${MODS.length} mods`}</a></div>
      ${sampleNote()}
      ${latest.length ? `<div class="grid">${latest.map(card).join('')}</div>` : `<div class="empty">No mods posted yet. Use <a href="#post">Post a mod</a> to add your first one.</div>`}
    </div></section>
    ${giveBand()}`;
  },
  mods() {
    const games = [...new Set(MODS.map(m => m.game))].sort();
    return `<section class="band"><div class="wrap">
      <div class="head"><h2>All mods</h2></div>
      <div class="filters">
        <input id="q" type="search" placeholder="Search mods" aria-label="Search mods">
        <select id="fgame" aria-label="Game"><option value="">Every game</option>${games.map(g=>`<option>${esc(g)}</option>`).join('')}</select>
        <select id="fplat" aria-label="Console"><option value="">Every platform</option>${[...new Set(MODS.map(m => m.platform))].sort().map(p=>`<option>${esc(p)}</option>`).join('')}</select>
      </div>
      ${sampleNote()}
      <div class="grid" id="list"></div>
    </div></section>`;
  },
  install() {
    return `<section class="band"><div class="wrap" style="max-width:900px">
      <h1>Install guides</h1>
      <p>These guides are for my Twilight Princess Dusklight mods.</p>
      <div class="tabs"><a href="#install" class="${guide==='android'?'':'on'}" data-g="dusk">PC</a><a href="#install" class="${guide==='android'?'on':''}" data-g="android">Android</a></div>
      ${guide === 'android' ? `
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
  },
  post() {
    const f = (id, label, ph='', type='text', hint='') => `<label for="${id}">${label}${hint?` <small>${hint}</small>`:''}<input id="${id}" type="${type}" placeholder="${esc(ph)}"></label>`;
    const t = (id, label, ph, hint='') => `<label class="full" for="${id}">${label}${hint?` <small>${hint}</small>`:''}<textarea id="${id}" placeholder="${esc(ph)}"></textarea></label>`;
    return `<section class="band"><div class="wrap">
      <h1>Post a mod</h1>
      <p style="max-width:70ch">Fill this in, press <b>Copy entry</b>, then paste it at the top of the list in <code>mods.js</code> (right after <code>window.MODS = [</code>) and re-upload your site. Your draft is kept in this browser while you work.</p>
      <div class="cols">
        <form class="form" id="pf">
          ${f('f-title','Mod name','Ultra Rebalance')}${f('f-game','Game','Twilight Princess')}
          <label for="f-platform">Platform<select id="f-platform"><option>PC (Dusklight)</option><option>Android (Dusklight)</option><option>Other</option></select></label>
          ${f('f-region','Region / version','Dusklight')}
          ${f('f-version','Mod version','1.0')}
          <label for="f-status">Status<select id="f-status"><option>Released</option><option>Beta</option><option>In progress</option></select></label>
          ${f('f-url','Download link','https://drive.google.com/…','url','Google Drive, MediaFire, GitHub…')}${f('f-size','File size','25 MB')}
          <label for="f-hue">Banner color <small>if you have no banner image</small><input id="f-hue" type="range" min="0" max="359" value="14"></label>
          ${f('f-banner','Banner image file','images/my-banner.png','text','optional, 2:1 shape')}${f('f-video','Video link','https://youtube.com/…','url','optional')}
          ${t('f-summary','One-line summary','Enemies hit harder and shielding is manual.')}
          ${t('f-desc','Description','What the mod is, how long it took, what it plays like…')}
          ${t('f-changes',"What's changed",'Manual shielding: Shield is back on R.\nTougher enemies: Double damage.','one per line, “Title: details”')}
          ${t('f-notes','Notes before you install','Keep Twilight HD HUD off.','one per line')}
          ${t('f-bugs','Known bugs','Camera can lock after a cutscene.','one per line')}
          ${t('f-log','What\'s new in this version','Fixed a softlock\nRebalanced the final boss','one per line, goes in the changelog')}
          ${t('f-credits','Credits','Your name - Design and testing\nA friend - Code','one per line, “Name - role”')}
          ${t('f-shots','Screenshot files','images/shot-1.png\nimages/shot-2.png','one per line, optional')}
          <div class="full" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" type="button" id="f-clear">Clear form</button></div>
        </form>
        <div>
          <h3>Card preview</h3><div id="pv" style="max-width:380px;margin-bottom:24px"></div>
          <div class="head" style="margin-bottom:10px"><h3 style="margin:0">Entry for mods.js</h3><button class="btn hot" type="button" id="copy">Copy entry</button></div>
          <pre id="code"></pre>
        </div>
      </div>
    </div></section>`;
  }
};

function modPage(m) {
  const dl = m.download && m.download.url;
  const li = a => (a||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  return `<section class="mtop${m.banner ? ' wide' : ''}"><div class="wrap">
    ${m.banner ? `<img class="wideban" src="${esc(m.banner)}" alt="${esc(m.title)} banner">` : ''}
    <div><a class="back" href="#mods">← All mods</a>
      <div class="chips" style="margin-bottom:12px">${statusChip(m.status)}<span class="chip">${esc(m.platform)}</span><span class="chip">${esc(m.game)}</span>${m.version?`<span class="chip">v${esc(m.version)}</span>`:''}</div>
      <h1>${esc(m.title)}</h1><p>${esc(m.summary)}</p>
      <div class="row">
        ${dl ? `<a class="btn hot" data-dl href="${esc(m.download.url)}">${esc(m.download.label || 'Download')}</a>` : `<span class="btn hot" aria-disabled="true">No download yet</span>`}
        <a class="btn ghost" href="#install" data-g="${esc(m.install||'patch')}">Installation guide</a>
        ${m.alt ? `<a class="btn ghost" href="#mod-${esc(m.alt.id)}">${esc(m.alt.label)}</a>` : ''}
        ${m.video ? `<a class="btn ghost" href="${esc(m.video)}">Watch the trailer</a>` : ''}
        ${subBtn()}
      </div>
      <div class="size">${[m.download?.size, m.region, m.updated && 'Updated ' + fmt(m.updated)].filter(Boolean).map(esc).join(' · ')}</div>
    </div>
    ${m.banner ? '' : `<div class="ban">${banner(m)}</div>`}
  </div></section>
  <section class="band"><div class="wrap cols">
    <div>
      ${isSample(m) ? `<p class="sample">Sample mod, shown to demonstrate the page layout.</p>` : ''}
      <div class="sec"><h2>About this mod</h2><p>${esc(m.description)}</p></div>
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
  return `<section class="giveband band"><div class="wrap"><div><h2>Enjoying the mods?</h2><p>If you'd like to support my work, you can donate on Cash App.</p></div><a class="btn" href="${esc(S.donate)}">Donate</a></div></section>`;
}

// ---------- mods list filtering ----------
function drawList() {
  const q = (document.getElementById('q')?.value || '').toLowerCase(), g = document.getElementById('fgame')?.value, p = document.getElementById('fplat')?.value;
  const rows = MODS.filter(m => (!g || m.game === g) && (!p || m.platform === p) && (!q || [m.title,m.game,m.summary].join(' ').toLowerCase().includes(q)));
  document.getElementById('list').innerHTML = rows.length ? rows.map(card).join('') : `<div class="empty">No mods match that search.</div>`;
}

// ---------- post a mod ----------
const FIELDS = ['f-title','f-game','f-platform','f-region','f-version','f-status','f-url','f-size','f-install','f-hue','f-banner','f-video','f-summary','f-desc','f-changes','f-notes','f-bugs','f-log','f-credits','f-shots'];
let draft = {};
const lines = s => String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const slug = s => String(s||'new-mod').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'new-mod';
function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function buildEntry() {
  const d = draft, ver = d['f-version'] || '';
  return {
    id: slug(d['f-title']), title: d['f-title'] || 'New mod', game: d['f-game'] || '', platform: d['f-platform'] || 'PC (Dusklight)',
    region: d['f-region'] || '', version: ver, updated: today(), status: d['f-status'] || 'Released', hue: Number(d['f-hue'] ?? 14),
    banner: d['f-banner'] || '', summary: d['f-summary'] || '', description: d['f-desc'] || '',
    download: { url: d['f-url'] || '', label: d['f-url'] ? `Download${ver ? ' v' + ver : ''}` : '', size: d['f-size'] || '' },
    install: d['f-install'] || 'dusk',
    notes: lines(d['f-notes']), bugs: lines(d['f-bugs']),
    changes: lines(d['f-changes']).map(l => { const i = l.indexOf(':'); return i > 0 ? { title: l.slice(0,i).trim(), text: l.slice(i+1).trim() } : { title: l, text: '' }; }),
    screenshots: lines(d['f-shots']), video: d['f-video'] || '',
    changelog: lines(d['f-log']).length ? [{ version: ver || '1.0', date: today(), items: lines(d['f-log']) }] : [],
    credits: lines(d['f-credits']).map(l => { const [n, ...r] = l.split(' - '); return { name: n.trim(), role: r.join(' - ').trim() }; })
  };
}
function updatePost(save) {
  for (const id of FIELDS) { const e = document.getElementById(id); if (e) draft[id] = e.value; }
  const m = buildEntry();
  document.getElementById('pv').innerHTML = card(m);
  document.getElementById('code').textContent = JSON.stringify(m, null, 2) + ',';
  if (save) { try { localStorage.setItem('modsite-draft', JSON.stringify(draft)); } catch (e) {} }
}
function bindPost() {
  for (const id of FIELDS) { const e = document.getElementById(id); if (e && draft[id] != null) e.value = draft[id]; }
  document.getElementById('pf').addEventListener('input', () => updatePost(true));
  document.getElementById('pf').addEventListener('submit', e => e.preventDefault());
  document.getElementById('f-clear').addEventListener('click', () => { draft = {}; document.getElementById('pf').reset(); updatePost(true); });
  document.getElementById('copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(document.getElementById('code').textContent); b.textContent = 'Copied!'; }
    catch (err) { const r = document.createRange(); r.selectNodeContents(document.getElementById('code')); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Selected — press Ctrl+C'; }
    setTimeout(() => b.textContent = 'Copy entry', 2000);
  });
  updatePost(false);
}

// ---------- router ----------
let guide = 'dusk';
function route() {
  const h = location.hash.slice(1) || 'home';
  let html, key = h;
  if (h.startsWith('mod-')) { const m = MODS.find(x => 'mod-' + x.id === h); html = m ? modPage(m) : `<p class="wrap band">That mod wasn't found. <a href="#mods">See all mods</a>.</p>`; key = 'mods'; }
  else html = (pages[h] || pages.home)();
  view.innerHTML = html;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + key));
  if (h === 'mods') { ['q','fgame','fplat'].forEach(id => document.getElementById(id).addEventListener('input', drawList)); drawList(); }
  if (h === 'post') bindPost();
  document.title = (h.startsWith('mod-') && MODS.find(x => 'mod-' + x.id === h)?.title) || S.name || "LitBoiQua's Mods";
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
  try { draft = JSON.parse(localStorage.getItem('modsite-draft') || '{}'); } catch (e) { draft = {}; }
  document.getElementById('sitename').textContent = S.name || "LitBoiQua's Mods";
  document.getElementById('footname').textContent = S.name || "LitBoiQua's Mods";
  const give = document.getElementById('navgive');
  if (S.donate) give.href = S.donate; else give.remove();
  document.getElementById('footlinks').innerHTML = [['#mods','Mods'],['#install','Install guides'],['#about','About'], ...(S.socials||[]).filter(s=>s.url).map(s=>[s.url,s.label])].map(([u,l])=>`<a href="${esc(u)}">${esc(l)}</a>`).join('');
  addEventListener('hashchange', () => changePage(route));
  route();
}
start();
}
