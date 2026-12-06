// Generates assets/js/data.js – deterministic mock data for the demo.
// Run: node tools/generate-data.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let seed = 20261206;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const chance = (p) => rnd() < p;
const takeUnique = (pool, used) => {
  for (let i = 0; i < 500; i++) {
    const v = pick(pool);
    if (!used.has(v)) { used.add(v); return v; }
  }
  throw new Error('pool exhausted');
};

// [vyras, žmona, dukra]
const SURNAMES = [
  ['Kazlauskas', 'Kazlauskienė', 'Kazlauskaitė'],
  ['Jankauskas', 'Jankauskienė', 'Jankauskaitė'],
  ['Petrauskas', 'Petrauskienė', 'Petrauskaitė'],
  ['Stankevičius', 'Stankevičienė', 'Stankevičiūtė'],
  ['Vasiliauskas', 'Vasiliauskienė', 'Vasiliauskaitė'],
  ['Žukauskas', 'Žukauskienė', 'Žukauskaitė'],
  ['Butkus', 'Butkienė', 'Butkutė'],
  ['Paulauskas', 'Paulauskienė', 'Paulauskaitė'],
  ['Urbonas', 'Urbonienė', 'Urbonaitė'],
  ['Kavaliauskas', 'Kavaliauskienė', 'Kavaliauskaitė'],
  ['Baranauskas', 'Baranauskienė', 'Baranauskaitė'],
  ['Sakalauskas', 'Sakalauskienė', 'Sakalauskaitė'],
  ['Ramanauskas', 'Ramanauskienė', 'Ramanauskaitė'],
  ['Mockus', 'Mockienė', 'Mockutė'],
  ['Valaitis', 'Valaitienė', 'Valaitytė'],
  ['Šimkus', 'Šimkienė', 'Šimkutė'],
  ['Žemaitis', 'Žemaitienė', 'Žemaitytė'],
  ['Adomaitis', 'Adomaitienė', 'Adomaitytė'],
  ['Lukoševičius', 'Lukoševičienė', 'Lukoševičiūtė'],
  ['Kairys', 'Kairienė', 'Kairytė'],
  ['Balčiūnas', 'Balčiūnienė', 'Balčiūnaitė'],
  ['Tamošiūnas', 'Tamošiūnienė', 'Tamošiūnaitė'],
  ['Grigas', 'Grigienė', 'Grigaitė'],
  ['Juknevičius', 'Juknevičienė', 'Juknevičiūtė'],
  ['Marcinkevičius', 'Marcinkevičienė', 'Marcinkevičiūtė'],
  ['Šukys', 'Šukienė', 'Šukytė'],
  ['Kriaučiūnas', 'Kriaučiūnienė', 'Kriaučiūnaitė'],
  ['Morkūnas', 'Morkūnienė', 'Morkūnaitė'],
  ['Jasiulis', 'Jasiulienė', 'Jasiulytė'],
  ['Gudaitis', 'Gudaitienė', 'Gudaitytė'],
  ['Laurinavičius', 'Laurinavičienė', 'Laurinavičiūtė'],
  ['Bružas', 'Bružienė', 'Bružaitė'],
  ['Vaitkus', 'Vaitkienė', 'Vaitkutė'],
  ['Dambrauskas', 'Dambrauskienė', 'Dambrauskaitė'],
  ['Sinkevičius', 'Sinkevičienė', 'Sinkevičiūtė'],
  ['Čepulis', 'Čepulienė', 'Čepulytė'],
  ['Rutkauskas', 'Rutkauskienė', 'Rutkauskaitė'],
  ['Norkus', 'Norkienė', 'Norkutė'],
  ['Kubilius', 'Kubilienė', 'Kubiliūtė'],
  ['Ališauskas', 'Ališauskienė', 'Ališauskaitė'],
  ['Pakalnis', 'Pakalnienė', 'Pakalnytė'],
  ['Zabiela', 'Zabielienė', 'Zabielaitė'],
  ['Milašius', 'Milašienė', 'Milašiūtė'],
  ['Survila', 'Survilienė', 'Survilaitė'],
  ['Barkauskas', 'Barkauskienė', 'Barkauskaitė'],
  ['Matulis', 'Matulienė', 'Matulytė'],
];

const BOYS = ['Matas', 'Jokūbas', 'Lukas', 'Benas', 'Nojus', 'Kajus', 'Joris', 'Adomas', 'Augustas', 'Rokas',
  'Domantas', 'Emilis', 'Pijus', 'Tajus', 'Gabrielius', 'Dovas', 'Ignas', 'Leonardas', 'Markas', 'Elijus',
  'Arnas', 'Vakaris', 'Faustas', 'Kristupas', 'Titas', 'Jonas', 'Martynas', 'Danielius', 'Majus', 'Aleksas'];
const GIRLS = ['Ugnė', 'Lėja', 'Emilija', 'Gabija', 'Liepa', 'Saulė', 'Kamilė', 'Amelija', 'Lukrecija', 'Elzė',
  'Patricija', 'Ema', 'Olivija', 'Vilė', 'Smiltė', 'Rugilė', 'Barbora', 'Urtė', 'Luknė', 'Agota',
  'Nėja', 'Ieva', 'Miglė', 'Eva', 'Kotryna', 'Rusnė', 'Marija', 'Augustė', 'Elžbieta', 'Sofija'];
const MOMS = ['Jurgita', 'Rasa', 'Ieva', 'Indrė', 'Aistė', 'Agnė', 'Kristina', 'Vaida', 'Simona', 'Eglė',
  'Rūta', 'Laura', 'Gintarė', 'Monika', 'Inga', 'Jolanta', 'Neringa', 'Viktorija', 'Dovilė', 'Greta',
  'Lina', 'Asta', 'Ingrida', 'Giedrė', 'Evelina', 'Justina', 'Milda', 'Raminta'];
const DADS = ['Tomas', 'Mindaugas', 'Andrius', 'Darius', 'Paulius', 'Vaidas', 'Marius', 'Giedrius', 'Justinas',
  'Laurynas', 'Žygimantas', 'Deividas', 'Evaldas', 'Arūnas', 'Kęstutis', 'Ramūnas', 'Saulius', 'Vytautas',
  'Edgaras', 'Mantas', 'Aurimas', 'Tadas', 'Donatas', 'Linas', 'Karolis'];
const GRANDMAS = ['Danutė', 'Aldona', 'Regina', 'Irena', 'Birutė', 'Janina', 'Genovaitė', 'Zita'];

const ALLERGIES = ['Riešutai', 'Laktozė', 'Citrusiniai vaisiai', 'Kiaušiniai', 'Braškės', 'Medus'];
const NOTES = [
  'Kairiarankis – sodinti prie stalo kairėje pusėje.',
  'Lanko logopedą, namuose mokosi tarti „r“.',
  'Iš pradžių drovus, reikia daugiau padrąsinimo.',
  'Labai mėgsta piešti ir lipdyti.',
  'Turi jaunesnį broliuką – kartais atvyksta kartu.',
  'Šeima kalba ir angliškai.',
  'Greitai pavargsta – po pertraukėlės vėl įsitraukia.',
  'Mėgsta skaičiuoti, jau pažįsta beveik visas raides.',
];

const TRANSLIT = { ą: 'a', č: 'c', ę: 'e', ė: 'e', į: 'i', š: 's', ų: 'u', ū: 'u', ž: 'z' };
const ascii = (s) => s.toLowerCase().replace(/[ąčęėįšųūž]/g, (c) => TRANSLIT[c]);

const usedPhones = new Set();
const phone = () => {
  for (;;) {
    const p = `+370 6${int(0, 9)}${int(0, 9)} ${String(int(10000, 99999))}`;
    if (!usedPhones.has(p)) { usedPhones.add(p); return p; }
  }
};
const email = (first, last) => {
  const f = ascii(first), l = ascii(last);
  return pick([
    `${f}.${l}@gmail.com`, `${f}.${l}@gmail.com`, `${f}${l}@inbox.lt`,
    `${f}.${l}${int(1, 99)}@gmail.com`, `${f[0]}.${l}@yahoo.com`,
  ]);
};
const date = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const daysIn = (y, m) => new Date(y, m, 0).getDate();

// Surnames reserved for the mock applications so they don't collide with enrolled families.
const reservedForApplications = new Set(['Rimkus', 'Navickas', 'Bielskis', 'Mažeika', 'Pocius']);
const surnamePool = SURNAMES.filter((s) => !reservedForApplications.has(s[0]));

const groups = [
  {
    id: 'boruzeles', name: 'Boružėlės', type: 'Penkiamečių grupė', short: 'Penkiamečiai', icon: 'ladybug', color: 'red',
    days: 'Pirmadieniais ir trečiadieniais', time: '16.30–17.45',
    years: {
      '2026-2027': { birthYear: 2021, capacity: 14 },
      '2027-2028': { birthYear: 2022, capacity: 14, reserved: 5, reservedNote: '5 vietos jau užimtos išankstinės registracijos metu' },
    },
  },
  {
    id: 'saulutes', name: 'Saulutės', type: 'Priešmokyklinukų grupė', short: 'Priešmokyklinukai', icon: 'sun', color: 'yellow',
    days: 'Pirmadieniais ir trečiadieniais', time: '18.00–19.15',
    years: {
      '2026-2027': { birthYear: 2020, capacity: 16 },
      '2027-2028': { birthYear: 2021, capacity: 16, reserved: 13, reservedNote: '11 vietų užima tęsiantys Boružėlių vaikučiai, dar 2 – išankstinė registracija' },
    },
  },
  {
    id: 'drugeliai', name: 'Drugeliai', type: 'Priešmokyklinukų grupė', short: 'Priešmokyklinukai', icon: 'butterfly', color: 'blue',
    days: 'Antradieniais ir ketvirtadieniais', time: '17.00–18.15',
    years: {
      '2026-2027': { birthYear: 2020, capacity: 16 },
      '2027-2028': { birthYear: 2021, capacity: 16, reserved: 4, reservedNote: '4 vietos jau užimtos išankstinės registracijos metu' },
    },
  },
];

const enrolledCount = { boruzeles: 13, saulutes: 16, drugeliai: 15 };
const novemberSessions = { boruzeles: 9, saulutes: 9, drugeliai: 8 };
const unpaidTarget = new Set();
while (unpaidTarget.size < 6) unpaidTarget.add(int(0, 43));

const usedChildNames = new Set();
const usedSurnames = new Set();
const children = [];
let n = 0;
for (const g of groups) {
  const birthYear = g.years['2026-2027'].birthYear;
  for (let i = 0; i < enrolledCount[g.id]; i++) {
    const girl = i % 2 === (g.id === 'saulutes' ? 0 : 1);
    const sur = takeUnique(surnamePool, usedSurnames);
    const first = takeUnique(girl ? GIRLS : BOYS, usedChildNames);
    const last = girl ? sur[2] : sur[0];
    const m = int(1, 12);
    const birthDate = date(birthYear, m, int(1, daysIn(birthYear, m)));

    const momFirst = pick(MOMS), dadFirst = pick(DADS);
    const mom = { name: `${momFirst} ${sur[1]}`, relation: 'Mama', phone: phone(), email: email(momFirst, sur[1]) };
    const dad = { name: `${dadFirst} ${sur[0]}`, relation: 'Tėtis', phone: phone(), email: chance(0.6) ? email(dadFirst, sur[0]) : '' };
    let parents;
    const r = rnd();
    if (r < 0.1) parents = [mom];
    else if (r < 0.2) {
      const gm = pick(GRANDMAS);
      parents = [mom, { name: `${gm} ${sur[1]}`, relation: 'Močiutė', phone: phone(), email: '' }];
    } else if (r < 0.33) parents = [dad, mom];
    else parents = [mom, dad];

    const pickup = parents.map((p) => p.relation === 'Močiutė' ? `Močiutė ${p.name.split(' ')[0]}` : p.relation);
    if (chance(0.25) && !pickup.some((p) => p.startsWith('Močiutė'))) pickup.push(`Močiutė ${pick(GRANDMAS)}`);
    if (chance(0.1)) pickup.push(`Teta ${pick(MOMS)}`);

    let since = '2026-09-07';
    if (g.id !== 'boruzeles' && chance(0.6)) since = '2025-09-08';
    if (chance(0.06)) since = '2026-10-05';
    if (g.id === 'boruzeles' && i === enrolledCount[g.id] - 1) since = '2026-11-03';

    const total = novemberSessions[g.id];
    const missed = since === '2026-11-03' ? 1 : pick([0, 0, 0, 0, 1, 1, 2, 3]);

    children.push({
      id: `v${String(++n).padStart(2, '0')}`,
      firstName: first,
      lastName: last,
      gender: girl ? 'f' : 'm',
      birthDate,
      groupId: g.id,
      since,
      parents,
      pickup,
      allergies: chance(0.16) ? pick(ALLERGIES) : '',
      notes: chance(0.3) ? pick(NOTES) : '',
      photoConsent: !chance(0.12),
      paid: !unpaidTarget.has(n - 1),
      attendance: { attended: total - missed, total },
    });
  }
}

const applications = [
  {
    id: 'p1', created: '2026-12-04T19:42', year: '2027-2028', groupId: 'boruzeles', status: 'nauja',
    child: { firstName: 'Kotryna', lastName: 'Rimkutė', birthDate: '2022-03-14' },
    parent: { name: 'Indrė Rimkienė', phone: '+370 655 21874', email: 'indre.rimkiene@gmail.com' },
    comment: 'Laba diena! Ar būtų galima prieš registruojant atvykti susipažinti su studija?',
  },
  {
    id: 'p2', created: '2026-12-02T08:15', year: '2026-2027', groupId: 'boruzeles', status: 'nauja',
    child: { firstName: 'Herkus', lastName: 'Navickas', birthDate: '2021-07-30' },
    parent: { name: 'Tomas Navickas', phone: '+370 618 40392', email: 'tomas.navickas@inbox.lt' },
    comment: 'Neseniai persikėlėme gyventi į Ukmergę. Norėtume pradėti lankyti nuo sausio.',
  },
  {
    id: 'p3', created: '2026-11-27T21:03', year: '2026-2027', groupId: 'saulutes', status: 'laukia',
    child: { firstName: 'Elzė', lastName: 'Bielskytė', birthDate: '2020-11-02' },
    parent: { name: 'Aistė Bielskienė', phone: '+370 687 13355', email: 'aiste.bielskiene@gmail.com' },
    comment: 'Jei atsirastų vieta Saulučių grupėje – labai norėtume! Antradieniai mums netinka.',
  },
  {
    id: 'p4', created: '2026-11-20T12:30', year: '2027-2028', groupId: 'boruzeles', status: 'susisiekta',
    child: { firstName: 'Joris', lastName: 'Mažeika', birthDate: '2022-01-09' },
    parent: { name: 'Eglė Mažeikienė', phone: '+370 640 77219', email: '' },
    comment: '',
  },
  {
    id: 'p5', created: '2026-11-09T17:48', year: '2027-2028', groupId: 'drugeliai', status: 'susisiekta',
    child: { firstName: 'Smiltė', lastName: 'Pociūtė', birthDate: '2021-06-21' },
    parent: { name: 'Rūta Pocienė', phone: '+370 699 05128', email: 'ruta.pociene@gmail.com' },
    comment: 'Vyresnioji dukra lankė „Zuikutį“ prieš dvejus metus – buvo labai smagu!',
  },
];

const messages = [
  {
    id: 'z6', sent: '2026-12-01T18:05', to: { type: 'all' }, channels: ['sms', 'email'],
    text: 'Mieli tėveliai, gruodžio 18 d. (penktadienį) 17.00 val. kviečiame į Kalėdinį rytmetį! 🎄 Vaikučiai ruošia dainas ir eilėraščius, o gal užsuks ir Kalėdų Senelis… Lauksime jūsų ir senelių! Zuikutis 🐰',
  },
  {
    id: 'z5', sent: '2026-11-23T09:12', to: { type: 'all' }, channels: ['sms'],
    text: 'Šią savaitę – sveikos gyvensenos savaitė! 🍎 Trečiadienį studijoje lankysis Zuikių gydytoja. Jei galite, įdėkite vaikučiui dantų šepetėlį. Ačiū!',
  },
  {
    id: 'z4', sent: '2026-11-10T14:40', to: { type: 'group', groupId: 'drugeliai' }, channels: ['sms'],
    text: 'Laba diena! Ketvirtadienio (lapkričio 12 d.) Drugelių užsiėmimas perkeliamas į penktadienį, lapkričio 13 d., 17.00 val. Atsiprašome už nepatogumus!',
  },
  {
    id: 'z3', sent: '2026-11-03T10:00', to: { type: 'unpaid' }, toLabel: 'Neapmokėję už lapkritį', channels: ['email'],
    text: 'Laba diena, primename apie lapkričio mėnesio mokestį. Jei jau sumokėjote – ačiū ir nekreipkite dėmesio! 😊',
    countOverride: 5,
  },
  {
    id: 'z2', sent: '2026-10-26T19:20', to: { type: 'all' }, channels: ['sms', 'email'],
    text: 'Primename: trečiadienį (spalio 28 d.) – Rudenėlio šventė „Morkadienis“! 🥕 Vaikučiai gali pasipuošti oranžiniais ar žaliais drabužėliais. Tėvelius ir senelius kviečiame kartu!',
  },
  {
    id: 'z1', sent: '2026-09-02T12:00', to: { type: 'all' }, channels: ['sms', 'email'],
    text: 'Mieli tėveliai, mokytis pradėsime rugsėjo 7 dieną! 🙂 Tvarkaraštį ir grupių sąrašus rasite el. laiške. Iki greito susitikimo!',
  },
];

const events = [
  { date: '2026-12-18', time: '17.00', title: 'Kalėdinis rytmetys', who: 'Visos grupės · kviečiami tėveliai ir seneliai' },
  { date: '2027-02-12', time: '17.00', title: 'Vasario 16-osios rytmetis', who: 'Visos grupės' },
  { date: '2027-03-03', time: '16.30', title: 'Kaziuko mugė studijoje', who: 'Visos grupės · tėveliai kviečiami' },
  { date: '2027-04-30', time: '17.00', title: 'Mamyčių šventė', who: 'Visos grupės' },
  { date: '2027-05-26', time: '17.00', title: 'Diplomų įteikimas priešmokyklinukams', who: 'Saulutės ir Drugeliai' },
];

const data = {
  generated: '2026-12-06',
  studio: {
    name: 'Ikimokyklinio ugdymo studija Ukmergėje – „Zuikutis“',
    phone: '+370 615 59 255',
    phoneHref: '+37061559255',
    city: 'Ukmergė',
    facebook: 'https://www.facebook.com/people/Ikimokyklinio-ugdymo-studija-Ukmerg%C4%97je-Zuikutis/100057302566283/',
  },
  feeMonth: { label: 'gruodžio', acc: 'gruodį', name: 'Gruodis', amount: 60 },
  currentYear: '2026-2027',
  years: [
    { id: '2026-2027', label: '2026–2027 m. m.', status: 'Vyksta dabar', note: 'Mokslo metai prasidėjo rugsėjo 7 d. Prisijungti galima bet kada, jei grupėje yra laisva vieta.' },
    { id: '2027-2028', label: '2027–2028 m. m.', status: 'Išankstinė registracija', note: 'Užsiėmimai prasidės 2027 m. rugsėjį. Tvarkaraštis – preliminarus.' },
  ],
  groups,
  children,
  applications,
  messages,
  events,
  templates: [
    { id: 'cancel', title: 'Užsiėmimas neįvyks', text: 'Mieli tėveliai, [diena] užsiėmimas neįvyks. Atsiprašome už nepatogumus! Iki greito susitikimo. Zuikutis 🐰' },
    { id: 'event', title: 'Kvietimas į šventę', text: 'Mieli tėveliai, [data] [laikas] val. kviečiame į [šventės pavadinimas]! 🎉 Lauksime jūsų ir senelių!' },
    { id: 'birthday', title: 'Gimtadienio sveikinimas', text: 'Šiandien gimtadienį švenčia {vaikas}! 🎂 Linkime daug džiaugsmo, smalsumo ir saulėtų dienų! Zuikutis ir draugai' },
    { id: 'fee', title: 'Priminimas apie mokestį', text: 'Laba diena, primename apie gruodžio mėnesio mokestį. Jei jau sumokėjote – ačiū ir nekreipkite dėmesio! 😊' },
    { id: 'bring', title: 'Ką atsinešti', text: 'Mieli tėveliai, kitam užsiėmimui įdėkite vaikučiui [ką atsinešti]. Ačiū!' },
  ],
};

const out = `/* Pavyzdiniai (išgalvoti) duomenys demonstracijai. Sugeneruota: node tools/generate-data.mjs */\nwindow.ZUIKUTIS_DATA = ${JSON.stringify(data, null, 2)};\n`;
const target = fileURLToPath(new URL('../assets/js/data.js', import.meta.url));
writeFileSync(target, out);
console.log(`Wrote ${target}: ${children.length} children, ${applications.length} applications, ${messages.length} messages`);
