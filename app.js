/* Bollkursen: vecka -> dag -> pass. Bockningar sparas i webbläsaren. */
(function () {
  const KEY = 'bollkursen-v1';
  const MON = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const ORDER = ['tis', 'tor', 'fre'];
  const app = document.getElementById('app');

  let store = {}, cacheKey = KEY;
  // Lokal kopia: { d: bockar, p: true om något inte hunnit sparas på kontot }
  function readLocal(k) {
    try {
      const x = JSON.parse(localStorage.getItem(k) || 'null');
      if (!x) return null;
      return x.d && typeof x.d === 'object' ? x : { d: x, p: false };
    } catch (e) { return null; }
  }
  const saveLocal = pending => { try { localStorage.setItem(cacheKey, JSON.stringify({ d: store, p: !!pending })); } catch (e) { /* sparas inte */ } };
  let queueSync = () => {}, pendingFlag = () => false;
  const save = () => { saveLocal(true); queueSync(); };
  { const x = readLocal(KEY); if (x) store = x.d; }

  /* ---------- Datum ---------- */
  const yearOf = v => (v >= 40 ? 2026 : 2027);
  function monday(v) {
    const j4 = new Date(Date.UTC(yearOf(v), 0, 4));
    const m = new Date(j4);
    m.setUTCDate(j4.getUTCDate() - ((j4.getUTCDay() + 6) % 7) + (v - 1) * 7);
    return m;
  }
  const dayDate = (v, d) => { const m = monday(v); m.setUTCDate(m.getUTCDate() + DAYS[d].off); return m; };
  const dm = dt => `${dt.getUTCDate()} ${MON[dt.getUTCMonth()]}`;
  const key = dt => `${dt.getUTCFullYear()}-${dt.getUTCMonth()}-${dt.getUTCDate()}`;
  const now = new Date();
  const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  function weekRange(v) {
    const a = monday(v), z = new Date(a); z.setUTCDate(a.getUTCDate() + 4);
    return a.getUTCMonth() === z.getUTCMonth() ? `${a.getUTCDate()}–${z.getUTCDate()} ${MON[a.getUTCMonth()]}` : `${dm(a)}–${dm(z)}`;
  }
  const weekHasToday = v => { const a = monday(v); for (let i = 0; i < 7; i++) { const t = new Date(a); t.setUTCDate(a.getUTCDate() + i); if (key(t) === todayKey) return true; } return false; };

  /* ---------- Hjälpare ---------- */
  const mins = t => { const [h, m] = t.split('.').map(Number); return h * 60 + m; };
  const dur = b => mins(b.z) - mins(b.a);
  const checkable = b => b.key && !EX[b.key].nocheck;
  const idOf = (v, d, i) => `${v}-${d}-${i}`;
  const dayOf = (v, d) => WEEKS.find(w => w.v === v)[d];

  function items(v, d) {
    const x = dayOf(v, d);
    if (x.kind === 'train') return x.blocks.map((b, i) => checkable(b) ? idOf(v, d, i) : null).filter(Boolean);
    if (x.kind === 'info') return [idOf(v, d, 'x')];
    return [];
  }
  function counts(v, d) { const ids = items(v, d); return { done: ids.filter(i => store[i]).length, total: ids.length }; }
  function dayKinds(x) {
    const ks = new Set(x.blocks.filter(b => b.key).map(b => EX[b.key].k));
    return { gym: ks.has('gym'), hall: ks.has('hall') };
  }
  function tileLabel(x) {
    if (x.kind !== 'train') return x.title;
    const k = dayKinds(x);
    return k.gym && k.hall ? 'Gym + hall' : k.gym ? 'Gym' : 'Hall';
  }
  function tileType(x) {
    if (x.kind !== 'train') return 't-' + x.kind;
    const k = dayKinds(x);
    return k.gym && k.hall ? 't-mix' : k.gym ? 't-gym' : 't-hall';
  }
  const flat = [];
  WEEKS.forEach(w => ORDER.forEach(d => flat.push([w.v, d])));
  const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5 8.5 15 16 5.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>';

  /* ---------- Veckovyn ---------- */
  function home() {
    let total = 0, done = 0;
    WEEKS.forEach(w => ORDER.forEach(d => { const c = counts(w.v, d); total += c.total; done += c.done; }));
    const pct = total ? Math.round(done / total * 100) : 0;
    const rows = WEEKS.map(w => {
      const tiles = ORDER.map(d => {
        const x = w[d], c = counts(w.v, d), dt = dayDate(w.v, d), isToday = key(dt) === todayKey;
        const full = c.total && c.done === c.total;
        const prog = c.total
          ? `<div class="p">${full ? 'Klar' : c.done + ' av ' + c.total}<div class="pb"><i style="width:${c.done / c.total * 100}%"></i></div></div>` : '';
        return `<a class="tile ${tileType(x)}${isToday ? ' today' : ''}${full ? ' complete' : ''}" href="#v${w.v}-${d}">` +
          `<span class="d">${DAYS[d].short}${isToday ? '<span class="td">Idag</span>' : ''}</span>` +
          `<span class="l">${tileLabel(x)}</span>${prog}</a>`;
      }).join('');
      const cur = weekHasToday(w.v);
      return `<li class="wk${cur ? ' now' : ''}"><div class="wno">${cur ? '<i class="ballmark"></i>' : ''}<b>${w.v}</b><span>${weekRange(w.v)}</span></div>` +
        `<div class="days">${tiles}</div></li>`;
    }).join('');
    app.innerHTML =
      `<header class="top">${acctRow()}<h1>${COURSE.title}</h1><p class="sub">${COURSE.group}, vecka 47 till 9</p><p class="sync" id="sync"></p>` +
      `<div class="meter"><div class="track"><div class="fill" style="width:${pct}%"></div></div><b>${done} av ${total}</b></div>` +
      `<div class="legend"><span><i style="background:var(--court)"></i>Gym</span><span><i style="background:var(--ball)"></i>Hall</span>` +
      `<span><i style="background:var(--mute)"></i>Teori och test</span><span><i style="background:var(--red)"></i>Ingen träning</span></div></header>` +
      `<ol class="weeks">${rows}</ol>`;
    document.title = `${COURSE.title} träningsplan`;
    updateSync();
  }

  /* ---------- Dagvyn ---------- */
  function box(id, name) {
    return `<button class="chk" type="button" data-id="${id}" aria-pressed="${!!store[id]}" aria-label="Markera ${name} som klar"><span class="box">${CHECK}</span></button>`;
  }
  function block(v, d, b, i) {
    const e = EX[b.key], title = b.title || e.n, id = idOf(v, d, i), ck = checkable(b);
    const figKey = e.fig || b.key;
    const meta = [b.sets, b.load].filter(Boolean).map(t => `<span>${t}</span>`).join('');
    return `<li class="blk${b.same ? ' same' : ''}${store[id] ? ' done' : ''}" data-id="${id}">` +
      `<div class="when"><b>${b.a}</b><span>${dur(b)} min</span></div>` +
      `<div class="card k-${e.k}${ck ? '' : ' nochk'}">` +
        `<button class="main" type="button" aria-expanded="false"><div class="thumb">${figHTML(figKey, title, false)}</div>` +
          `<div class="txt"><h3>${title}</h3>${meta ? `<div class="meta">${meta}</div>` : ''}${b.note ? `<p class="note">${b.note}</p>` : ''}</div></button>` +
        (ck ? box(id, title) : '') +
        `<div class="more">${figHTML(figKey, title, true)}<p>${e.how}</p></div>` +
      `</div></li>`;
  }
  function hero(v, d, x) {
    const id = idOf(v, d, 'x');
    const pic = x.fig ? `<div class="thumb">${figHTML(x.fig, x.title, false)}</div>` : '<div></div>';
    const chk = x.kind === 'info'
      ? `<div class="chk-row">${box(id, x.title)}<span>Markera som klar</span></div>` : '';
    return `<li class="hero t-${x.kind}${store[id] ? ' done' : ''}" data-id="${id}">${x.fig ? pic : ''}` +
      `<div class="txt" style="${x.fig ? '' : 'grid-column:1/-1'}"><h3>${x.title}</h3>${x.text && x.text.replace(/\.$/, '') !== x.title ? `<p>${x.text}</p>` : ''}</div>${chk}</li>`;
  }
  function day(v, d) {
    const x = dayOf(v, d), dt = dayDate(v, d), D = DAYS[d];
    const c = counts(v, d), pct = c.total ? c.done / c.total * 100 : 0;
    const k = x.kind === 'train' ? dayKinds(x) : {};
    const chips = x.kind === 'train'
      ? [k.gym ? '<span class="chip gym">Gym</span>' : '', k.hall ? '<span class="chip hall">Hall</span>' : '', `<span class="chip">${x.focus}</span>`].join('')
      : '';
    const w = WEEKS.find(z => z.v === v);
    const body = x.kind === 'train'
      ? `<ol class="tl">${x.blocks.map((b, i) => b.heading ? `<li class="hd">${b.heading}</li>` : block(v, d, b, i)).join('')}</ol>`
      : `<ol class="tl" style="display:block">${hero(v, d, x)}</ol>`;
    const idx = flat.findIndex(z => z[0] === v && z[1] === d), p = flat[idx - 1], n = flat[idx + 1];
    const nav = t => t ? `<a href="#v${t[0]}-${t[1]}"><small>${t === p ? 'Föregående' : 'Nästa'}</small><b>${DAYS[t[1]].name} ${dm(dayDate(t[0], t[1]))}</b></a>` : '<a class="gap"><small>.</small><b>.</b></a>';
    app.innerHTML =
      `<a class="back" href="#">‹ Alla veckor</a>` +
      `<header class="dh"><h2>${D.name} ${dm(dt)}</h2><p class="when-d">Vecka ${v}, ${D.time}${w.note && d === 'tis' ? '. ' + w.note : ''}</p>` +
      `${chips ? `<div class="chips">${chips}</div>` : ''}</header>` +
      (c.total ? `<div class="prog${c.done === c.total ? ' all' : ''}" id="prog"><div class="track"><div class="fill" style="width:${pct}%"></div></div><b>${c.done === c.total ? 'Dagen är klar' : c.done + ' av ' + c.total + ' klara'}</b></div>` : '') +
      body + `<nav class="dn" aria-label="Byt dag">${nav(p)}${nav(n)}</nav>`;
    document.title = `${D.name} ${dm(dt)}, vecka ${v}`;
  }

  /* ---------- Routing ---------- */
  let homeY = 0;
  const parse = () => {
    const m = /^#v(\d+)-(tis|tor|fre)$/.exec(location.hash);
    return m && WEEKS.some(w => w.v === +m[1]) ? [+m[1], m[2]] : null;
  };
  function render() { if (sb && !uid) return; const p = parse(); if (p) day(p[0], p[1]); else home(); }
  function route() {
    if (sb && !uid) return;
    const p = parse();
    if (p) { if (!app.querySelector('.back')) homeY = window.scrollY; day(p[0], p[1]); window.scrollTo(0, 0); }
    else { home(); window.scrollTo(0, homeY); }
  }
  window.addEventListener('hashchange', route);

  /* ---------- Klick ---------- */
  function refreshProg(li) {
    const m = /^(\d+)-(tis|tor|fre)-/.exec(li.dataset.id); if (!m) return;
    const c = counts(+m[1], m[2]), el = document.getElementById('prog'); if (!el) return;
    el.classList.toggle('all', c.done === c.total);
    el.querySelector('.fill').style.width = c.done / c.total * 100 + '%';
    el.querySelector('b').textContent = c.done === c.total ? 'Dagen är klar' : `${c.done} av ${c.total} klara`;
  }
  app.addEventListener('click', e => {
    const alt = e.target.closest('.alt');
    if (alt) { const em = document.getElementById('em'); login(alt.dataset.mode, '', em ? em.value : ''); return; }
    if (e.target.closest('[data-act="out"]')) { signOut(); return; }
    const chk = e.target.closest('.chk');
    if (chk) {
      const li = chk.closest('[data-id]'), id = chk.dataset.id, on = !store[id];
      if (on) store[id] = 1; else delete store[id];
      save(); li.classList.toggle('done', on); chk.setAttribute('aria-pressed', on); refreshProg(li);
      return;
    }
    const main = e.target.closest('.main');
    if (main) { const li = main.closest('.blk'); const open = li.classList.toggle('open'); main.setAttribute('aria-expanded', open); }
  });

  /* ---------- Konto (Supabase: mejl + lösenord, bockar per person) ---------- */
  const CFG = window.BOLL_CONFIG || {};
  const sb = CFG.url && CFG.key && window.supabase ? window.supabase.createClient(CFG.url, CFG.key) : null;
  let uid = null, email = '', mode = 'in', syncState = sb ? 'cloud' : 'local';
  let got = false, writing = false, dirty = false, timer = null;
  const SYNC_TEXT = {
    local: 'Sparas bara på den här enheten.',
    cloud: 'Sparat på ditt konto.',
    err: 'Ingen kontakt. Bockarna sparas på enheten och skickas när det går.'
  };
  const timeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('network timeout')), ms))]);
  function cachedUser() {                       // senast inloggade, om servern inte svarar
    try {
      const k = 'sb-' + new URL(CFG.url).hostname.split('.')[0] + '-auth-token';
      const x = JSON.parse(localStorage.getItem(k) || 'null');
      const u = x && (x.user || (x.currentSession && x.currentSession.user));
      return u && u.id ? u : null;
    } catch (e) { return null; }
  }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function acctRow() {
    return sb && uid ? `<div class="acct"><span>${esc(email)}</span><button type="button" data-act="out">Logga ut</button></div>` : '';
  }
  function updateSync() {
    const el = document.getElementById('sync'); if (!el) return;
    el.textContent = SYNC_TEXT[syncState]; el.className = 'sync ' + syncState;
  }
  function setState(x) { if (syncState !== x) { syncState = x; updateSync(); } }
  function rerender() { const y = window.scrollY; render(); window.scrollTo(0, y); }

  function errText(e) {
    const m = ((e && e.message) || '').toLowerCase();
    if (m.includes('invalid login')) return 'Fel mejl eller lösenord.';
    if (m.includes('already registered')) return 'Det finns redan ett konto med den mejlen. Logga in istället.';
    if (m.includes('not confirmed')) return 'Bekräfta mejlen först. Kolla din skolmejl.';
    if (m.includes('rate limit')) return 'För många försök. Vänta en stund och prova igen.';
    if (m.includes('password')) return 'Lösenordet måste vara minst 6 tecken.';
    if (m.includes('email') && m.includes('invalid')) return 'Skriv din skolmejl, till exempel exx000@edu.sollentuna.se.';
    if (m.includes('fetch') || m.includes('network')) return 'Ingen kontakt. Kolla nätet och prova igen.';
    return 'Något gick fel. Prova igen.';
  }

  function login(m, note, prefill) {
    mode = m; const up = m === 'up';
    app.innerHTML =
      `<section class="auth"><h1>${COURSE.title}</h1><p class="sub">${COURSE.group}</p>` +
      `<form id="authf" novalidate><h2>${up ? 'Skapa konto' : 'Logga in'}</h2>` +
      `<label for="em">Skolmejl</label>` +
      `<input id="em" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="exx000@edu.sollentuna.se" value="${esc(prefill || '')}">` +
      `<label for="pw">Lösenord</label>` +
      `<input id="pw" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"${up ? ' placeholder="Minst 6 tecken"' : ''}>` +
      `<p class="err" id="aerr" role="alert">${esc(note || '')}</p>` +
      `<button class="go" type="submit">${up ? 'Skapa konto' : 'Logga in'}</button>` +
      `<button class="alt" type="button" data-mode="${up ? 'in' : 'up'}">${up ? 'Har du redan konto? Logga in' : 'Ny här? Skapa konto'}</button>` +
      `</form></section>`;
    document.title = `${COURSE.title}, logga in`;
  }

  app.addEventListener('submit', async e => {
    if (e.target.id !== 'authf') return;
    e.preventDefault();
    const em = document.getElementById('em').value.trim().toLowerCase(), pw = document.getElementById('pw').value;
    const err = document.getElementById('aerr'), btn = e.target.querySelector('.go');
    if (!/^\S+@\S+\.\S+$/.test(em)) { err.textContent = 'Skriv din skolmejl, till exempel exx000@edu.sollentuna.se.'; return; }
    if (!pw) { err.textContent = 'Skriv ett lösenord.'; return; }
    if (mode === 'up' && pw.length < 6) { err.textContent = 'Lösenordet måste vara minst 6 tecken.'; return; }
    err.textContent = ''; btn.disabled = true; const label = btn.textContent; btn.textContent = 'Vänta…';
    try {
      const r = mode === 'up' ? await sb.auth.signUp({ email: em, password: pw }) : await sb.auth.signInWithPassword({ email: em, password: pw });
      if (r.error) throw r.error;
      if (!r.data.session) login('in', 'Vi har mejlat en länk till din skolmejl. Klicka på den och logga sedan in.', em);
    } catch (x) { err.textContent = errText(x); btn.disabled = false; btn.textContent = label; }
  });

  async function flush() {
    if (!uid || writing || !dirty) return;
    writing = true; dirty = false;
    try {
      const { error } = await timeout(sb.from('progress').upsert({ user_id: uid, done: Object.assign({}, store), updated_at: new Date().toISOString() }), 10000);
      if (error) throw error;
      setState('cloud');
    } catch (e) {
      dirty = true; writing = false; saveLocal(true); setState('err');
      clearTimeout(timer); timer = setTimeout(flush, 15000);
      return;
    }
    writing = false;
    if (dirty) return flush();
    saveLocal(false);
  }
  queueSync = () => { if (!uid) return; dirty = true; clearTimeout(timer); timer = setTimeout(flush, 500); };

  async function pull() {
    if (!uid || writing || dirty) return;
    try {
      const { data, error } = await timeout(sb.from('progress').select('done').eq('user_id', uid).maybeSingle(), 10000);
      if (error) throw error;
      const remote = (data && data.done) || {};
      const before = JSON.stringify(store);
      if (!got && pendingFlag()) {            // osparade bockar från den här enheten läggs ihop med kontot
        store = Object.assign({}, remote, store); dirty = true; saveLocal(true); flush();
      } else { store = Object.assign({}, remote); saveLocal(false); }
      got = true;
      setState('cloud');
      if (JSON.stringify(store) !== before) rerender();
    } catch (e) { setState('err'); }
  }

  function enter(s) {
    uid = s.user.id; email = s.user.email || ''; got = false; dirty = false; writing = false;
    cacheKey = KEY + ':' + uid;
    let x = readLocal(cacheKey), p = x ? x.p : false;
    if (!x) {                                  // bockar gjorda innan inloggningen flyttas till kontot
      const old = readLocal(KEY);
      if (old && Object.keys(old.d).length) { x = old; p = true; try { localStorage.removeItem(KEY); } catch (e) { /* ok */ } }
    }
    store = x ? x.d : {};
    pendingFlag = () => p;
    syncState = 'cloud';
    route();
    pull();
  }
  function leave() {
    uid = null; email = ''; store = {}; got = false; dirty = false; writing = false; clearTimeout(timer);
    login('in');
  }
  async function signOut() {
    if (dirty) await flush();
    try { await sb.auth.signOut(); } catch (e) { /* ok */ }
    if (uid) leave();
  }
  const resync = () => { if (!uid) return; if (dirty) flush(); else pull(); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') resync(); });
  window.addEventListener('online', resync);

  async function boot() {
    if (!sb) { route(); return; }
    app.innerHTML = '<p class="loading">Laddar…</p>';
    sb.auth.onAuthStateChange((ev, s) => {
      if (ev === 'SIGNED_OUT') { if (uid) leave(); }
      else if (ev === 'SIGNED_IN' && s && s.user.id !== uid) setTimeout(() => enter(s), 0);
    });
    try {
      const { data } = await timeout(sb.auth.getSession(), 6000);
      if (data.session) { if (data.session.user.id !== uid) enter(data.session); } else if (!uid) login('in');
    } catch (e) {
      const u = cachedUser();
      if (u && !uid) enter({ user: u });
      else if (!uid) login('in', 'Ingen kontakt med servern. Prova igen om en stund.');
    }
  }

  boot();
})();
