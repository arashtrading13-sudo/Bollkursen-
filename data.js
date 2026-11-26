/* Schemat för Volleyboll4567, v47 till v9. Tider i formatet "10.35". */
const COURSE = { title: 'Bollkursen', group: 'Volleyboll4567' };

const DAYS = {
  tis: { name: 'Tisdag',  short: 'Tis', time: '14.10–16.05', off: 1 },
  tor: { name: 'Torsdag', short: 'Tor', time: '10.30–11.30', off: 3 },
  fre: { name: 'Fredag',  short: 'Fre', time: '13.55–14.55', off: 4 },
};

/* k = typ: gym, hall eller other. fig = bild (annars samma som nyckeln). */
const EX = {
  warm:       { n: 'Uppvärmning', k: 'other', fig: 'jog',  how: 'Lätt jogg, rörlighet för höfter och axlar och några korta hopp.' },
  warmstretch:{ n: 'Uppvärmning och stretch', k: 'other', fig: 'jog', how: 'Lätt jogg och stretch för ben, höfter och axlar.' },
  coolgym:    { n: 'Avsluta lektionen', k: 'other', fig: 'stretch', how: 'Stretcha, plocka undan och duscha.' },
  coolhall:   { n: 'Avsluta lektionen', k: 'other', fig: 'stretch', how: 'Plocka undan, varva ner och duscha.' },
  rast:       { n: 'Rast', k: 'other', fig: 'rast', how: 'Drick vatten och vila.', nocheck: true },
  byte:       { n: 'Byte till A-hall', k: 'other', fig: 'byte', how: 'Gå till A-hallen och ställ i ordning nät och bollar.', nocheck: true },

  deadlift:   { n: 'Marklyft', k: 'gym', how: 'Rak rygg och spänd mage. Tryck genom hälarna och för höfterna fram i toppen.' },
  rdl:        { n: 'Rumänsk marklyft', k: 'gym', how: 'Lätt böjda knän. Skjut höfterna bakåt med rak rygg och dra tillbaka upp.' },
  box:        { n: 'Box jumps', k: 'gym', how: 'Hoppa upp med båda fötterna och landa mjukt. Kliv ner, hoppa inte.' },
  legpress:   { n: 'Benpress', k: 'gym', how: 'Tryck med hela foten. Lås inte knäna i toppen.' },
  squatjump:  { n: 'Squat jumps', k: 'gym', how: 'Gå ner i knäböj och hoppa explosivt. Landa mjukt med böjda knän.' },
  squat:      { n: 'Knäböj', k: 'gym', how: 'Knäna över tårna och rak rygg. Gå ner tills låren är vågräta.' },
  tuck:       { n: 'Tuck jumps', k: 'gym', how: 'Hoppa och dra upp knäna mot bröstet. Landa mjukt.' },
  lunge:      { n: 'Utfallssteg med hantlar', k: 'gym', how: 'Kliv fram, sänk bakre knät mot golvet och tryck tillbaka med främre foten.' },
  pushup:     { n: 'Armhävningar', k: 'gym', how: 'Kroppen rak som en planka. Sänk bröstet mot golvet och pressa upp.' },
  plank:      { n: 'Planka', k: 'gym', how: 'Armbågar under axlarna och spänd mage. Ingen svank.' },
  sideplank:  { n: 'Sidoplanka', k: 'gym', how: 'Höfterna uppe och kroppen i en rak linje. Byt sida efter tiden.' },
  dbpress:    { n: 'Hantelpress stående', k: 'gym', how: 'Pressa hantlarna rakt upp över huvudet med spänd mage.' },
  ytw:        { n: 'Y-T-W-lyft', k: 'gym', how: 'Luta överkroppen framåt och lyft armarna till ett Y, ett T och ett W med lätta hantlar.' },

  fingerslag: { n: 'Fingerslag', k: 'hall', how: 'Händerna formar en triangel över pannan. Sträck armar och ben när bollen kommer.' },
  bagger:     { n: 'Bagger', k: 'hall', how: 'Armarna raka och ihop. Möt bollen med underarmarna och böj knäna.' },
  serve:      { n: 'Serve mot zon', k: 'hall', how: 'Kasta bollen rakt upp och slå med öppen hand. Sikta på en zon.' },
  mottagning: { n: 'Servemottagning med bagger', k: 'hall', fig: 'bagger', how: 'Ta ställning tidigt, möt bollen med raka armar och styr den mot uppspelaren.' },
  smash:      { n: 'Smash', k: 'hall', how: 'Anlopp, hoppa upp med båda benen och slå bollen högt framför kroppen.' },
  smashdry:   { n: 'Smash utan boll', k: 'hall', fig: 'smash', how: 'Öva anlopp, upphopp och armsving utan boll.' },
  uppspel:    { n: 'Uppspel med fingerslag', k: 'hall', fig: 'fingerslag', how: 'Spela bollen högt och jämnt till nätet med fingerslag.' },
  block:      { n: 'Block vid nät', k: 'hall', how: 'Hoppa med raka armar över nätet och tryck bollen ner på andra sidan.' },
  rotation:   { n: 'Rotation och positioner', k: 'hall', how: 'Rotera ett steg medsols efter varje poäng och håll er position.' },
  match:      { n: 'Match', k: 'hall', how: 'Spela matcher på flera nät.' },
};

/* Block: tid från, tid till, övning, tillval. */
const b = (a, z, key, o = {}) => Object.assign({ a, z, key }, o);

/* Styrkepass. Varje variant har fyra övningar. */
const GYM = {
  A: [['deadlift', '2 × 10', '1× kroppsvikt'], ['box', '2 × 20'], ['legpress', '3 × 10', '1,5× kroppsvikt'],
      [['pushup', '2 × 10'], ['plank', '2 × 45 sek']]],
  B: [['deadlift', '2 × 10', '1× kroppsvikt'], ['squatjump', '2 × 20'], ['squat', '2 × 12', '1× kroppsvikt'],
      [['ytw', '2 × 10', 'lätta hantlar'], ['plank', '2 × 45 sek']]],
  C: [['rdl', '2 × 10', '1× kroppsvikt'], ['box', '2 × 20'], ['lunge', '2 × 12 per ben'],
      [['dbpress', '2 × 10'], ['sideplank', '2 × 30 sek per sida']]],
  D: [['deadlift', '2 × 10', '1× kroppsvikt'], ['tuck', '2 × 15'], ['legpress', '3 × 10', '1,5× kroppsvikt'],
      [['pushup', '2 × 10'], ['ytw', '2 × 10', 'lätta hantlar']]],
};
const SLOT = {
  tor: ['10.30', '10.35', '10.45', '10.55', '11.05', '11.15'],
  fre: ['13.55', '14.00', '14.10', '14.20', '14.30', '14.40'],
  tis: ['14.10', '14.15', '14.25', '14.35', '14.45', '14.55'],
};
function gym(variant, slots, end) {
  const [w, e1, e2, e3, e4, f] = slots, s = GYM[variant], out = [];
  out.push(b(w, e1, 'warm'));
  [[e1, e2, s[0]], [e2, e3, s[1]], [e3, e4, s[2]]].forEach(([a, z, x]) => out.push(b(a, z, x[0], { sets: x[1], load: x[2] })));
  s[3].forEach((x, i) => out.push(b(e4, f, x[0], { sets: x[1], load: x[2], same: i > 0 })));
  if (end) out.push(b(f, end, 'coolgym'));
  return out;
}

/* Hallpass */
const HALL = {
  fingerFre: [
    b('13.55', '14.00', 'warm'),
    b('14.00', '14.10', 'fingerslag', { sets: '2 och 2' }),
    b('14.10', '14.20', 'bagger', { sets: '2 och 2' }),
    b('14.20', '14.45', 'match', { sets: '4–6 per nät' }),
    b('14.45', '14.55', 'coolhall'),
  ],
  serveFre: [
    b('13.55', '14.00', 'warm'),
    b('14.00', '14.10', 'serve'),
    b('14.10', '14.20', 'mottagning', { sets: '3 och 3' }),
    b('14.20', '14.45', 'match', { sets: '4–6 per nät', note: 'Fokus på serve' }),
    b('14.45', '14.55', 'coolhall'),
  ],
  smashTor: [
    b('10.30', '10.35', 'warm'),
    b('10.35', '10.45', 'uppspel'),
    b('10.45', '11.00', 'smash', { note: 'Efter uppspel, med anlopp och upphopp' }),
    b('11.00', '11.20', 'match', { sets: '4–6 per nät', note: 'Fokus på smash' }),
    b('11.20', '11.30', 'coolhall'),
  ],
  blockTor: [
    b('10.30', '10.35', 'warm'),
    b('10.35', '10.45', 'block', { sets: '1 och 2 mot smash' }),
    b('10.45', '10.50', 'rotation'),
    b('10.50', '11.20', 'match', { sets: '6 mot 6', note: 'Med regler, inför matchen i v6' }),
    b('11.20', '11.30', 'coolhall'),
  ],
  fullTis: [
    b('14.10', '14.15', 'warmstretch'),
    b('14.15', '14.30', 'fingerslag', { title: 'Fingerslag och bagger', sets: '2 och 2' }),
    b('14.30', '14.45', 'serve', { title: 'Serve och smash' }),
    b('14.45', '14.50', 'rast'),
    b('14.50', '15.10', 'serve', { title: 'Serve och smash' }),
    b('15.10', '15.55', 'match', { sets: '4–6 per nät' }),
    b('15.55', '16.05', 'coolhall'),
  ],
  smashTis: [
    b('14.10', '14.15', 'warmstretch'),
    b('14.15', '14.25', 'fingerslag', { title: 'Fingerslag och bagger', sets: '2 och 2' }),
    b('14.25', '14.40', 'uppspel'),
    b('14.40', '14.50', 'smashdry', { note: 'Anlopp och upphopp' }),
    b('14.50', '14.55', 'rast'),
    b('14.55', '15.15', 'smash', { note: 'Efter uppspel' }),
    b('15.15', '15.55', 'match', { sets: '4–6 per nät', note: 'Fokus på smash' }),
    b('15.55', '16.05', 'coolhall'),
  ],
  afterGymServe: [
    b('15.00', '15.05', 'warm'),
    b('15.05', '15.15', 'serve'),
    b('15.15', '15.30', 'mottagning', { sets: '3 och 3' }),
    b('15.30', '15.50', 'match', { sets: '4–6 per nät', note: 'Fokus på serve' }),
    b('15.50', '16.05', 'coolhall'),
  ],
  afterGymBlock: [
    b('15.00', '15.05', 'warm'),
    b('15.05', '15.15', 'block', { sets: '1 och 2 mot smash' }),
    b('15.15', '15.25', 'rotation', { sets: '6 mot 6' }),
    b('15.25', '15.50', 'match', { sets: '6 mot 6', note: 'Med regler och domare' }),
    b('15.50', '16.05', 'coolhall'),
  ],
};

/* Dagar */
const train = (blocks, focus) => ({ kind: 'train', blocks, focus });
const info  = (title, text, fig) => ({ kind: 'info', title, text, fig });
const off   = (title, text) => ({ kind: 'off', title, text: text || 'Ingen träning inplanerad.' });
const hd    = h => ({ heading: h });

const gymHall = (v, hall, focus) => train([
  hd('Styrka, 50 min'), ...gym(v, SLOT.tis, null),
  b('14.55', '15.00', 'byte'),
  hd('A-hall, 50 min'), ...HALL[hall],
], focus);

const WEEKS = [
  { v: 47, tis: info('Planering', 'Gå igenom kursen och planera träningen.', 'clip'),
           tor: info('Planering', 'Gå igenom kursen och planera träningen.', 'clip'),
           fre: info('Planering', 'Gå igenom kursen och planera träningen.', 'clip') },
  { v: 48, note: 'Fokus på teknik.',
           tis: train(HALL.fullTis, 'Fingerslag, bagger, serve och smash'),
           tor: train(gym('A', SLOT.tor, '11.30'), 'Styrka'),
           fre: train(HALL.fingerFre, 'Fingerslag och bagger') },
  { v: 49, tis: info('Teori', 'Teori med mwr om skador.', 'book'),
           tor: train(gym('A', SLOT.tor, '11.30'), 'Styrka'),
           fre: train(HALL.fingerFre, 'Fingerslag och bagger') },
  { v: 50, tis: gymHall('B', 'afterGymServe', 'Styrka och serve'),
           tor: off('S-dag'),
           fre: train(HALL.serveFre, 'Serve och mottagning') },
  { v: 51, tis: gymHall('B', 'afterGymServe', 'Styrka och serve'),
           tor: train(gym('B', SLOT.tor, '11.30'), 'Styrka'),
           fre: off('Avslutning', 'Avslutning före jullovet.') },
  { v: 2,  tis: off('Jullov'),
           tor: train(HALL.smashTor, 'Uppspel och smash'),
           fre: info('Kostföreläsning', 'Kostföreläsning.', 'book') },
  { v: 3,  tis: train(HALL.smashTis, 'Uppspel och smash'),
           tor: train(HALL.smashTor, 'Uppspel och smash'),
           fre: train(gym('C', SLOT.fre, '14.55'), 'Styrka') },
  { v: 4,  tis: info('Teori', 'Teori med mwr om värdegrund.', 'book'),
           tor: off('Z-dag'),
           fre: train(gym('C', SLOT.fre, '14.55'), 'Styrka') },
  { v: 5,  tis: gymHall('D', 'afterGymBlock', 'Styrka, block och rotation'),
           tor: train(HALL.blockTor, 'Block och rotation'),
           fre: train(gym('D', SLOT.fre, '14.55'), 'Styrka') },
  { v: 6,  tis: info('Match', 'Match i volleyboll.', 'match'),
           tor: info('Match', 'Match i fotboll.', 'match'),
           fre: info('Yoyo-test', 'Fystest: Yoyo.', 'jog') },
  { v: 7,  tis: info('Fystest', 'Fystest: styrka och power.', 'jog'),
           tor: info('Träningsdagbok', 'Sammanställ din träningsdagbok.', 'clip'),
           fre: info('Prov', 'Prov och utvärdering av din träning.', 'clip') },
  { v: 8,  tis: info('Avslutning', 'Avslutning av kursen.', 'clip'),
           tor: off('Period 3', 'Kursen är slut. Period 3 börjar.'),
           fre: off('Period 3', 'Kursen är slut. Period 3 börjar.') },
  { v: 9,  tis: off('Sportlov', 'Sportlov.'), tor: off('Sportlov', 'Sportlov.'), fre: off('Sportlov', 'Sportlov.') },
];
