/* Övningsbilder: gubbfigurer i sidovy med två eller tre lägen.
   Koordinater i en ruta på 100 × 106 (golvet ligger på y = 95).
   S = axel, H = höft. Huvudet placeras automatiskt längs ryggen. */
(function () {
  const P = a => a.map(p => p.join(',')).join(' ');
  const ball = (x, y, r = 5.5) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--ball)" stroke="var(--ink)" stroke-width="1.4"/>` +
    `<path d="M${x - r} ${y} q${r} ${-r * 0.8} ${2 * r} 0" fill="none" stroke="var(--ink)" stroke-width="1"/>`;
  const plate = (x, y, r = 9) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--court)"/><circle cx="${x}" cy="${y}" r="2.2" fill="var(--card)"/>`;
  const db = (x, y) => `<circle cx="${x}" cy="${y}" r="4.8" fill="var(--court)"/>`;
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="var(--court)" opacity=".9"/>`;
  const net = x =>
    `<line x1="${x}" y1="26" x2="${x}" y2="95" stroke="var(--ink)" stroke-width="5" opacity=".18" stroke-dasharray="1.6 2.6"/>` +
    `<line x1="${x}" y1="26" x2="${x}" y2="95" stroke="var(--ink)" stroke-width="1.4"/>` +
    `<rect x="${x - 5}" y="25" width="10" height="3.4" rx="1" fill="var(--ink)"/>`;
  const line = (x1, y1, x2, y2, w = 3.5, c = 'var(--court)', o = 1) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;

  /* Vanliga ben och kroppar */
  const LEG = [[50, 56], [50, 75], [53, 94]];
  const LEGF = [[50, 56], [48, 75], [49, 94]];
  const stand = (extra = {}) => Object.assign({ S: [50, 32], H: [50, 56], legs: [LEG], farLegs: [LEGF] }, extra);
  const squatBottom = { S: [52, 46], H: [40, 74], legs: [[[40, 74], [64, 78], [56, 94]]], farLegs: [[[40, 74], [66, 79], [58, 94]]], arms: [[[52, 46], [68, 48]]] };

  const FIGS = {
    deadlift: { cap: ['Start', 'Topp'], frames: [
      { S: [58, 46], H: [36, 60], legs: [[[36, 60], [50, 76], [47, 94]]], farLegs: [[[36, 60], [53, 77], [52, 94]]], arms: [[[58, 46], [51, 82]]], p: plate(51, 84) },
      stand({ arms: [[[50, 32], [52, 58]]], p: plate(52, 62, 8) }),
    ] },
    rdl: { cap: ['Start', 'Bakåtlutad'], frames: [
      stand({ arms: [[[50, 32], [52, 58]]], p: db(52, 61) }),
      { S: [64, 46], H: [32, 52], legs: [[[32, 52], [40, 73], [42, 94]]], farLegs: [[[32, 52], [36, 73], [38, 94]]], arms: [[[64, 46], [60, 72]]], p: db(60, 75) },
    ] },
    box: { cap: ['Sätt', 'Uppe'], frames: [
      { S: [40, 50], H: [30, 70], legs: [[[30, 70], [44, 80], [34, 94]]], farLegs: [[[30, 70], [46, 81], [37, 94]]], arms: [[[40, 50], [28, 62], [20, 60]]], b: box(58, 80, 34, 15) },
      { S: [75, 24], H: [75, 46], legs: [[[75, 46], [78, 64], [76, 80]]], farLegs: [[[75, 46], [74, 64], [72, 80]]], arms: [[[75, 24], [84, 30], [92, 26]]], b: box(58, 80, 34, 15) },
    ] },
    legpress: { cap: ['Böjd', 'Sträckt'], frames: [
      { S: [14, 54], H: [30, 74], legs: [[[30, 74], [48, 58], [60, 72]]], farLegs: [[[30, 74], [50, 60], [61, 74]]], arms: [[[14, 54], [26, 62]]],
        b: line(6, 52, 30, 84, 3, 'var(--court)', .3) + line(64, 56, 64, 88, 4.5) },
      { S: [14, 54], H: [30, 74], legs: [[[30, 74], [55, 57], [80, 40]]], farLegs: [[[30, 74], [56, 58], [80, 42]]], arms: [[[14, 54], [26, 62]]],
        b: line(6, 52, 30, 84, 3, 'var(--court)', .3) + line(73, 30, 87, 50, 4.5) },
    ] },
    squat: { cap: ['Stå', 'Ner'], frames: [
      stand({ arms: [[[50, 32], [66, 34]]] }),
      squatBottom,
    ] },
    squatjump: { cap: ['Ner', 'Hopp'], frames: [
      squatBottom,
      { S: [50, 24], H: [50, 48], legs: [[[50, 48], [51, 66], [50, 84]]], farLegs: [[[50, 48], [49, 66], [47, 84]]], arms: [[[50, 24], [57, 9]]] },
    ] },
    tuck: { cap: ['Ner', 'Knän upp'], frames: [
      squatBottom,
      { S: [52, 26], H: [50, 46], legs: [[[50, 46], [64, 50], [56, 66]]], farLegs: [[[50, 46], [66, 52], [58, 68]]], arms: [[[52, 26], [66, 40]]] },
    ] },
    lunge: { cap: ['Start', 'Utfall'], frames: [
      stand({ arms: [[[50, 32], [52, 58]]], p: db(52, 61) }),
      { S: [50, 36], H: [50, 60], legs: [[[50, 60], [68, 72], [66, 94]]], farLegs: [[[50, 60], [38, 82], [22, 92]]], arms: [[[50, 36], [52, 62]]], p: db(52, 65) },
    ] },
    pushup: { cap: ['Uppe', 'Nere'], frames: [
      { S: [72, 66], H: [40, 76], legs: [[[40, 76], [14, 88]]], arms: [[[72, 66], [72, 90]]] },
      { S: [72, 80], H: [40, 86], legs: [[[40, 86], [14, 92]]], arms: [[[72, 80], [62, 86], [72, 92]]] },
    ] },
    plank: { cap: ['Håll'], frames: [
      { S: [66, 66], H: [40, 78], legs: [[[40, 78], [12, 90]]], arms: [[[66, 66], [66, 90], [78, 90]]] },
    ] },
    sideplank: { cap: ['Håll'], frames: [
      { S: [30, 68], H: [58, 80], legs: [[[58, 80], [86, 90]]], arms: [[[30, 68], [30, 90], [42, 90]], [[30, 68], [34, 44]]] },
    ] },
    dbpress: { cap: ['Axlar', 'Upp'], frames: [
      stand({ S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [46, 46], [54, 30]]], p: db(54, 27) }),
      stand({ S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [54, 20], [56, 8]]], p: db(56, 5) }),
    ] },
    ytw: { cap: ['Y', 'T', 'W'], frames: [
      { S: [50, 26], H: [50, 56], legs: [[[50, 56], [44, 94]], [[50, 56], [56, 94]]], arms: [[[50, 26], [33, 9]], [[50, 26], [67, 9]]], p: db(32, 7) + db(68, 7) },
      { S: [50, 26], H: [50, 56], legs: [[[50, 56], [44, 94]], [[50, 56], [56, 94]]], arms: [[[50, 26], [18, 26]], [[50, 26], [82, 26]]], p: db(15, 26) + db(85, 26) },
      { S: [50, 26], H: [50, 56], legs: [[[50, 56], [44, 94]], [[50, 56], [56, 94]]], arms: [[[50, 26], [30, 44], [22, 24]], [[50, 26], [70, 44], [78, 24]]], p: db(21, 21) + db(79, 21) },
    ] },

    fingerslag: { cap: ['Redo', 'Slag'], frames: [
      { S: [50, 34], H: [46, 58], legs: [[[46, 58], [54, 76], [50, 94]]], farLegs: [[[46, 58], [56, 77], [53, 94]]], arms: [[[50, 34], [62, 30], [58, 16]]], farArms: [[[50, 34], [58, 28], [54, 15]]], p: ball(58, 6) },
      stand({ S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [58, 22], [60, 10]]], p: ball(61, -1) }),
    ] },
    bagger: { cap: ['Redo', 'Kontakt'], frames: [
      { S: [54, 40], H: [44, 62], legs: [[[44, 62], [58, 78], [52, 94]]], farLegs: [[[44, 62], [60, 79], [55, 94]]], arms: [[[54, 40], [72, 58]]], p: ball(82, 46) },
      { S: [54, 40], H: [44, 62], legs: [[[44, 62], [58, 78], [52, 94]]], farLegs: [[[44, 62], [60, 79], [55, 94]]], arms: [[[54, 40], [72, 58]]], p: ball(77, 24) },
    ] },
    serve: { cap: ['Kast', 'Slag'], frames: [
      stand({ S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [60, 22], [62, 9]]], farArms: [[[50, 34], [42, 26], [44, 14]]], p: ball(63, 0, 5) }),
      stand({ S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [56, 18], [62, 4]]], farArms: [[[50, 34], [44, 46], [40, 56]]], p: ball(68, -2, 5) }),
    ] },
    smash: { cap: ['Anlopp', 'Slag'], frames: [
      { S: [48, 32], H: [48, 56], legs: [[[48, 56], [44, 72], [36, 84]]], farLegs: [[[48, 56], [50, 72], [44, 86]]], arms: [[[48, 32], [38, 26], [40, 12]]], farArms: [[[48, 32], [60, 26], [66, 14]]], b: net(92), p: ball(72, 4) },
      { S: [48, 32], H: [48, 56], legs: [[[48, 56], [44, 72], [36, 84]]], farLegs: [[[48, 56], [50, 72], [44, 86]]], arms: [[[48, 32], [60, 18], [70, 6]]], farArms: [[[48, 32], [56, 40], [60, 48]]], b: net(92), p: ball(77, 0) },
    ] },
    block: { cap: ['Redo', 'Hopp'], frames: [
      { S: [52, 34], H: [52, 58], legs: [[[52, 58], [52, 76], [55, 94]]], farLegs: [[[52, 58], [50, 76], [51, 94]]], arms: [[[52, 34], [60, 22], [62, 10]]], b: net(76) },
      { S: [52, 26], H: [52, 50], legs: [[[52, 50], [52, 68], [52, 84]]], farLegs: [[[52, 50], [50, 68], [49, 84]]], arms: [[[52, 26], [66, 0]]], farArms: [[[52, 26], [63, 0]]], b: net(76) },
    ] },
    rotation: { cap: ['Före', 'Efter ett steg'], frames: [
      { nofig: true, nofloor: true, p: court(['A', 'B', 'C', 'F', 'E', 'D']) },
      { nofig: true, nofloor: true, p: court(['F', 'A', 'B', 'E', 'D', 'C']) },
    ] },
    match: { cap: ['Spel över nät'], frames: [
      { nofig: true, b: net(50), p: `<path d="M18 30 Q50 -4 82 30" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 3"/>` + ball(20, 28, 6) + `<path d="M76 24 l7 5 l-9 2" fill="none" stroke="var(--ink)" stroke-width="1.6"/>` },
    ] },

    jog: { cap: ['', ''], frames: [
      { S: [50, 34], H: [48, 58], legs: [[[48, 58], [62, 68], [60, 88]], [[48, 58], [38, 74], [26, 80]]], arms: [[[50, 34], [60, 46], [70, 42]], [[50, 34], [40, 46], [32, 54]]] },
      { S: [50, 34], H: [48, 58], legs: [[[48, 58], [38, 74], [26, 80]], [[48, 58], [62, 68], [60, 88]]], arms: [[[50, 34], [40, 46], [32, 54]], [[50, 34], [60, 46], [70, 42]]] },
    ] },
    stretch: { cap: [''], frames: [
      { S: [50, 34], H: [50, 58], legs: [[[50, 58], [50, 76], [53, 94]]], farLegs: [[[50, 58], [48, 76], [49, 94]]], arms: [[[50, 34], [56, 16], [54, -2]]], farArms: [[[50, 34], [46, 16], [48, -2]]] },
    ] },
    rast: { cap: [''], frames: [{ nofig: true, nofloor: true, p:
      `<rect x="38" y="18" width="24" height="68" rx="9" fill="var(--card)" stroke="var(--court)" stroke-width="4"/>` +
      `<rect x="41" y="48" width="18" height="35" rx="6" fill="var(--court)" opacity=".4"/>` +
      `<rect x="43" y="8" width="14" height="9" rx="2.5" fill="var(--ink)"/>` }] },
    byte: { cap: [''], frames: [{ nofig: true, nofloor: true, p:
      `<path d="M16 53 H80 M60 33 L82 53 L60 73" fill="none" stroke="var(--ink)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` }] },
    book: { cap: [''], frames: [{ nofig: true, nofloor: true, p:
      `<path d="M50 22 C38 14 24 14 14 18 V80 C24 76 38 76 50 84 C62 76 76 76 86 80 V18 C76 14 62 14 50 22 Z" fill="var(--card)" stroke="var(--court)" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M50 22 V84" stroke="var(--court)" stroke-width="3"/>` +
      `<path d="M24 32 q12 -2 20 3 M24 44 q12 -2 20 3 M24 56 q12 -2 20 3 M76 32 q-12 -2 -20 3 M76 44 q-12 -2 -20 3" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" opacity=".5"/>` }] },
    clip: { cap: [''], frames: [{ nofig: true, nofloor: true, p:
      `<rect x="22" y="16" width="56" height="72" rx="6" fill="var(--card)" stroke="var(--court)" stroke-width="4"/>` +
      `<rect x="38" y="8" width="24" height="14" rx="4" fill="var(--ink)"/>` +
      `<path d="M32 40 l5 5 l9 -10 M32 62 l5 5 l9 -10" fill="none" stroke="var(--done)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M54 42 h14 M54 64 h14" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" opacity=".5"/>` }] },
  };

  /* Bana sedd uppifrån: sex positioner, bokstäver visar vem som står var */
  function court(names) {
    const pos = [[24, 34], [50, 34], [76, 34], [24, 70], [50, 70], [76, 70]];
    let s = `<rect x="10" y="18" width="80" height="68" rx="3" fill="none" stroke="var(--ink)" stroke-width="2.2"/>` +
      `<line x1="10" y1="52" x2="90" y2="52" stroke="var(--ink)" stroke-width="1.4" opacity=".4"/>` +
      `<rect x="10" y="14" width="80" height="5" rx="2" fill="var(--ink)"/>`;
    names.forEach((n, i) => {
      const [x, y] = pos[i];
      s += `<circle cx="${x}" cy="${y}" r="9" fill="${n === 'A' ? 'var(--ball)' : 'var(--court)'}"/>` +
        `<text x="${x}" y="${y + 4.6}" text-anchor="middle" font-family="var(--display)" font-weight="800" font-size="13" fill="${n === 'A' ? 'var(--ink)' : '#fff'}">${n}</text>`;
    });
    return s;
  }

  function frameSVG(f, label) {
    let s = `<svg class="fig" viewBox="0 -8 100 106" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
    if (!f.nofloor) s += `<line class="floor" x1="6" y1="95.5" x2="94" y2="95.5"/>`;
    s += f.b || '';
    if (!f.nofig) {
      const dx = f.S[0] - f.H[0], dy = f.S[1] - f.H[1], L = Math.hypot(dx, dy) || 1;
      const hx = f.S[0] + dx / L * 11, hy = f.S[1] + dy / L * 11;
      const pl = l => `<polyline points="${P(l)}"/>`;
      s += `<g class="far">${(f.farArms || []).concat(f.farLegs || []).map(pl).join('')}</g>`;
      s += `<g class="near">${pl([f.S, f.H])}${(f.legs || []).map(pl).join('')}${(f.arms || []).map(pl).join('')}` +
        `<circle class="hd" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="6.5"/></g>`;
    }
    return s + (f.p || '') + '</svg>';
  }

  /* big = stor bild med bildtexter, annars miniatyr */
  window.figHTML = function (key, name, big) {
    const d = FIGS[key]; if (!d) return '';
    const caps = d.cap || [];
    const cells = d.frames.map((f, i) =>
      `<figure>${frameSVG(f, `${name}, läge ${i + 1}`)}${big && caps[i] ? `<figcaption>${caps[i]}</figcaption>` : ''}</figure>`).join('');
    return `<div class="figs n${d.frames.length}">${cells}</div>`;
  };
  window.FIGS = FIGS;
})();
