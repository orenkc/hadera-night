// All rules as data. Costs are [food, wood, stone, metal, fuel].
export const TPS = 10, TILE = 2;
export const RES = ['מזון', 'עץ', 'אבן', 'מתכת', 'דלק'];
export const ERAS = [
  { n: 'תקופת האבן', s: 'אבן', cost: null },
  { n: 'תקופת הברונזה', s: 'ברונזה', cost: [400, 100, 0, 0, 0], t: 45, need: 2 },
  { n: 'תקופת הברזל', s: 'ברזל', cost: [650, 150, 100, 200, 0], t: 55, need: 2 },
  { n: 'ימי הביניים', s: 'ביניים', cost: [1000, 250, 350, 450, 0], t: 65, need: 2 },
  { n: 'עידן אבק השריפה', s: 'אבק שריפה', cost: [1500, 400, 400, 800, 0], t: 75, need: 2 },
  { n: 'העידן התעשייתי', s: 'תעשייה', cost: [2100, 600, 500, 1300, 0], t: 85, need: 2 },
  { n: 'העידן המודרני', s: 'מודרני', cost: [2800, 600, 600, 1900, 500], t: 95, need: 2 },
];
// architecture per era: 0 huts, 1 ancient, 2 medieval, 3 industrial
export const STYLE = [0, 1, 1, 2, 2, 3, 3];
export const CLS = ['inf', 'rng', 'spr', 'cav', 'veh', 'tnk', 'sge', 'air', 'wrk', 'sup', 'bld'];
export const CLS_N = { inf: 'רגלים', rng: 'קלעים', spr: 'נגד פרשים ורכב', cav: 'פרשים', veh: 'רכב קל', tnk: 'שריון', sge: 'מצור וארטילריה', air: 'אוויר', wrk: 'אזרחים', sup: 'אספקה', bld: 'מבנים' };
const M = (...a) => Object.fromEntries(CLS.map((c, i) => [c, a[i]]));
export const DMG = { //  inf  rng  spr  cav  veh  tnk  sge  air  wrk  sup  bld
  melee:  M(1.0, 1.25, 1.1, 0.8, .15, .07, 1.6, 0, 1.5, 1.3, .34),
  spear:  M(.85, 1.05, 1.0, 2.3, .10, .04, 1.3, 0, 1.3, 1.2, .14),
  arrow:  M(1.0, 1.1, 1.0, .75, .05, .01, .45, .12, 1.3, .8, .04),
  gun:    M(1.1, 1.1, 1.1, 1.25, .16, .03, .7, .45, 1.4, .9, .05),
  mg:     M(1.4, 1.4, 1.4, 1.5, .32, .05, .8, .9, 1.5, 1.0, .06),
  at:     M(.22, .22, .22, .5, 2.2, 1.9, 1.5, .35, .25, 1.3, .8),
  cannon: M(.8, .8, .8, .9, 1.6, 1.15, 1.3, 0, .8, 1.2, 1.1),
  blast:  M(1.2, 1.2, 1.2, 1.0, .9, .6, 1.2, 0, 1.3, 1.2, 1.5),
  stone:  M(.9, .9, .9, .8, .5, .3, 1.3, 0, .9, 1.0, 2.3),
  ram:    M(.2, .2, .2, .2, .2, .1, 1.5, 0, .2, 1.0, 5.5),
  aa:     M(.2, .2, .2, .2, .35, .05, .3, 2.6, .2, .3, .03),
};
// r: reach in metres (beyond both bodies), cd: seconds between attacks, men: figures in the squad, rad: body radius
const U = (id, n, era, cls, o) => ({ id, n, era, cls, hp: 100, atk: 10, dt: 'melee', r: 0.9, min: 0, cd: 1.3, spd: 3.1, sight: 12, ar: 0, men: 5, rad: 1.5, pop: 2, cost: [50, 0, 0, 0, 0], t: 14, from: 'bar', line: '', ...o });
export const UNITS = Object.fromEntries([
  U('wrk', 'אזרח', 0, 'wrk', { hp: 55, atk: 4, men: 1, rad: .45, pop: 1, cost: [50, 0, 0, 0, 0], t: 11, from: 'tc', spd: 3.2, sight: 10, line: 'wrk', d: 'אוסף משאבים, בונה ומתקן.' }),
  U('sct', 'סייר', 0, 'cav', { hp: 90, atk: 5, men: 1, rad: .5, pop: 1, cost: [45, 0, 0, 0, 0], t: 10, from: 'tc', spd: 5.4, sight: 17, line: 'sct', d: 'מהיר ורואה רחוק. חלש בקרב.' }),
  U('clb', 'לוחמי אלה', 0, 'inf', { hp: 150, atk: 12, cost: [55, 20, 0, 0, 0], t: 13, line: 'inf', d: 'רגלים פשוטים לקרב מגע.' }),
  U('jav', 'מטילי כידון', 0, 'rng', { hp: 110, atk: 12, dt: 'arrow', r: 13, cd: 1.9, proj: 'jav', cost: [40, 30, 0, 0, 0], t: 13, line: 'rng', sight: 13, d: 'טווח קצר. כדאי לשמור עליהם מאחור.' }),
  U('axe', 'לוחמי ברונזה', 1, 'inf', { hp: 205, atk: 16, ar: 1, cost: [60, 0, 0, 20, 0], line: 'inf', d: 'גרזני ברונזה ומגן עור.' }),
  U('spm', 'נושאי חנית', 1, 'spr', { hp: 190, atk: 14, dt: 'spear', r: 1.8, cd: 1.5, cost: [50, 35, 0, 0, 0], line: 'spr', d: 'עוצרים פרשים ומרכבות.' }),
  U('bow', 'קשתים', 1, 'rng', { hp: 125, atk: 13, dt: 'arrow', r: 19, cd: 2, proj: 'arrow', cost: [35, 45, 0, 0, 0], line: 'rng', sight: 14, d: 'טווח טוב, ועוד יותר מראש גבעה.' }),
  U('cht', 'מרכבות', 1, 'cav', { hp: 230, atk: 15, dt: 'arrow', r: 14, cd: 1.9, proj: 'arrow', men: 2, rad: 2, spd: 6, cost: [70, 65, 0, 0, 0], t: 17, from: 'stb', line: 'cav', sight: 14, d: 'יורות ונסוגות. נפגעות מחניתות.' }),
  U('ram', 'איל ניגוח', 1, 'sge', { hp: 330, atk: 21, dt: 'ram', r: .8, cd: 2.2, men: 1, rad: 1.9, spd: 1.9, ar: 3, pop: 3, cost: [0, 150, 0, 20, 0], t: 24, from: 'sge', line: 'ram', sight: 8, d: 'מפיל חומות ומבנים. חסר אונים מול רגלים.' }),
  U('sup', 'עגלת אספקה', 1, 'sup', { hp: 180, atk: 0, men: 1, rad: 1.7, spd: 2.8, pop: 1, cost: [60, 80, 0, 0, 0], t: 16, from: 'sge', line: 'sup', sight: 9, d: 'מחדשת אספקה ומרפאת כוחות ברדיוס 18 מ׳.' }),
  U('lgn', 'לוחמי חרב ומגן', 2, 'inf', { hp: 290, atk: 20, ar: 2, cost: [65, 0, 0, 35, 0], t: 15, line: 'inf', d: 'משוריינים היטב מול חצים.' }),
  U('hop', 'פלנקס', 2, 'spr', { hp: 270, atk: 18, dt: 'spear', r: 2.4, cd: 1.6, ar: 2, spd: 2.8, cost: [55, 40, 0, 15, 0], t: 15, line: 'spr', d: 'חומת חניתות. חזקה מלפנים, פגיעה מהאגף.' }),
  U('arc', 'קשתי קשת מורכבת', 2, 'rng', { hp: 155, atk: 18, dt: 'arrow', r: 22, cd: 2, proj: 'arrow', cost: [40, 55, 0, 10, 0], t: 15, line: 'rng', sight: 15, d: 'קשת חזקה יותר, טווח ארוך יותר.' }),
  U('hrs', 'פרשים', 2, 'cav', { hp: 280, atk: 23, cd: 1.4, men: 3, rad: 2, spd: 7, ar: 1, cost: [90, 0, 0, 35, 0], t: 18, from: 'stb', line: 'cav', sight: 14, d: 'מהירים, איגוף ומרדף.' }),
  U('cat', 'קטפולטה', 2, 'sge', { hp: 170, atk: 48, dt: 'stone', r: 36, min: 10, cd: 5.5, proj: 'boulder', spl: 2.6, spread: .06, men: 1, rad: 1.9, spd: 2, pop: 3, cost: [0, 140, 0, 60, 0], t: 26, from: 'sge', line: 'sge', sight: 11, d: 'אבנים בקשת. נמנעים ממנה בתנועה.' }),
  U('maa', 'אבירי רגל', 3, 'inf', { hp: 400, atk: 27, ar: 4, spd: 2.9, cost: [75, 0, 0, 50, 0], t: 16, line: 'inf', d: 'שריון כבד וחרב ארוכה.' }),
  U('pik', 'נושאי רומח', 3, 'spr', { hp: 330, atk: 25, dt: 'spear', r: 3, cd: 1.7, ar: 2, spd: 2.8, cost: [60, 45, 0, 20, 0], t: 15, line: 'spr', d: 'רומח של חמישה מטרים. שוברים הסתערות פרשים.' }),
  U('xbw', 'קלעי צלב', 3, 'rng', { hp: 200, atk: 32, dt: 'arrow', r: 23, cd: 3, proj: 'bolt', pierce: 3, cost: [45, 55, 0, 25, 0], t: 15, line: 'rng', sight: 15, d: 'יורים לאט, חודרים שריון.' }),
  U('kng', 'אבירים', 3, 'cav', { hp: 450, atk: 36, cd: 1.5, men: 3, rad: 2, spd: 7, ar: 4, pop: 3, cost: [110, 0, 0, 75, 0], t: 21, from: 'stb', line: 'cav', sight: 13, d: 'הסתערות משוריינת.' }),
  U('trb', 'טרבושה', 3, 'sge', { hp: 220, atk: 100, dt: 'stone', r: 52, min: 16, cd: 8, proj: 'boulder', spl: 3.2, spread: .06, men: 1, rad: 2.3, spd: 1.5, pop: 4, cost: [0, 220, 0, 90, 0], t: 34, from: 'sge', line: 'sge', sight: 11, d: 'מפרקת מצודות מרחוק.' }),
  U('grn', 'גרנדירים', 4, 'inf', { hp: 400, atk: 38, dt: 'blast', r: 12, cd: 3.2, proj: 'grenade', spl: 2.2, spread: .06, ar: 2, cost: [80, 0, 0, 55, 0], t: 17, line: 'inf', d: 'רימוני יד. טובים נגד ריכוזי כוח ומבנים.' }),
  U('msk', 'מוסקטרים', 4, 'rng', { hp: 260, atk: 58, dt: 'gun', r: 20, cd: 4.6, acc: .8, proj: 'ball', cost: [55, 20, 0, 45, 0], t: 16, line: 'rng', sight: 15, rain: .6, d: 'מטח אחד וטעינה ארוכה. בגשם האבק נרטב.' }),
  U('cui', 'קירסירים', 4, 'cav', { hp: 480, atk: 44, cd: 1.4, men: 3, rad: 2, spd: 7.6, ar: 3, pop: 3, cost: [120, 0, 0, 80, 0], t: 21, from: 'stb', line: 'cav', sight: 14, d: 'פרשים כבדים עם חרב ושריון חזה.' }),
  U('can', 'תותח שדה', 4, 'sge', { hp: 230, atk: 95, dt: 'blast', r: 44, min: 9, cd: 6, proj: 'shot', spl: 2.2, spread: .035, men: 1, rad: 2, spd: 2.2, pop: 3, cost: [0, 110, 0, 130, 0], t: 28, from: 'sge', line: 'sge', sight: 13, d: 'יורה ישר. מדויק מהטרבושה.' }),
  U('rfl', 'רובאים', 5, 'rng', { hp: 310, atk: 28, dt: 'gun', r: 26, cd: 1.7, acc: .8, proj: 'ball', cost: [70, 0, 0, 50, 0], t: 14, line: 'rng', sight: 16, d: 'עמוד השדרה של הצבא התעשייתי.' }),
  U('mgn', 'צוות מקלע', 5, 'inf', { hp: 230, atk: 9, dt: 'mg', r: 28, cd: .3, acc: .6, proj: 'ball', men: 3, spd: 2.4, pop: 3, supx: 2, cost: [70, 0, 0, 90, 0], t: 18, line: 'inf', sight: 15, d: 'קוטל רגלים ופרשים. יורה גם על מטוסים. צורך הרבה תחמושת.' }),
  U('atg', 'צוות נ״ט', 5, 'spr', { hp: 220, atk: 66, dt: 'at', r: 25, cd: 3.4, acc: .85, proj: 'rocket', men: 3, spd: 2.9, cost: [70, 0, 0, 70, 0], t: 17, line: 'spr', sight: 15, d: 'מכוון לצד ולאחור של טנקים: שם השריון דק.' }),
  U('arm', 'רכב משוריין', 5, 'veh', { hp: 430, atk: 12, dt: 'mg', r: 24, cd: .35, acc: .65, proj: 'ball', men: 1, rad: 1.8, spd: 8.6, ar: 3, turret: 1, cost: [40, 0, 0, 95, 30], t: 18, from: 'stb', line: 'cav', sight: 17, d: 'סיור מהיר עם מקלע.' }),
  U('tk5', 'טנק', 5, 'tnk', { hp: 850, atk: 82, dt: 'cannon', r: 28, cd: 3.4, acc: .8, proj: 'shell', spl: 1, men: 1, rad: 2.1, spd: 4.6, ar: 7, turret: 1, pop: 4, cost: [50, 0, 0, 170, 70], t: 28, from: 'stb', line: 'tnk', sight: 13, d: 'שריון עבה מלפנים. יורה בתנועה.' }),
  U('how', 'הוביצר', 5, 'sge', { hp: 240, atk: 130, dt: 'blast', r: 78, min: 20, cd: 8, proj: 'shell', spl: 4.6, spread: .045, men: 1, rad: 2, spd: 2.2, pop: 4, supx: 1.5, cost: [40, 0, 0, 190, 20], t: 32, from: 'sge', line: 'sge', sight: 12, d: 'מפגיז מעבר לאופק. צריך סייר שיסמן מטרות.' }),
  U('trk', 'משאית אספקה', 5, 'sup', { hp: 260, atk: 0, men: 1, rad: 1.9, spd: 7, pop: 1, cost: [50, 0, 0, 70, 30], t: 16, from: 'sge', line: 'sup', sight: 11, d: 'מחדשת אספקה ומרפאת כוחות ברדיוס 18 מ׳.' }),
  U('flk', 'תותח נ״מ', 5, 'sge', { hp: 300, atk: 17, dt: 'aa', r: 38, cd: .5, acc: .7, proj: 'flak', men: 1, rad: 1.9, spd: 5, turret: 1, pop: 2, cost: [40, 0, 0, 110, 20], t: 20, from: 'sge', line: 'aa', sight: 18, d: 'נגד מטוסים ומסוקים בלבד.' }),
  U('bpl', 'מפציץ קרב', 5, 'air', { hp: 260, atk: 150, dt: 'blast', r: 3, cd: 1.2, proj: 'bomb', spl: 4.2, spread: .1, men: 1, rad: 2.2, spd: 23, ammo: 3, pop: 3, cost: [50, 0, 0, 150, 80], t: 26, from: 'air', line: 'air', sight: 18, d: 'שלוש פצצות, וחזרה לשדה לחימוש.' }),
  U('mod', 'חי״ר מודרני', 6, 'rng', { hp: 400, atk: 20, dt: 'gun', r: 28, cd: .8, acc: .75, proj: 'ball', ar: 2, cost: [85, 0, 0, 65, 0], t: 15, line: 'rng', sight: 18, nv: 1, d: 'אפוד מגן וראיית לילה.' }),
  U('atm', 'צוות טילי נ״ט', 6, 'spr', { hp: 280, atk: 150, dt: 'at', r: 38, cd: 5, acc: .95, proj: 'missile', men: 3, cost: [85, 0, 0, 110, 0], t: 19, line: 'spr', sight: 18, nv: 1, d: 'טיל מונחה שעוקב אחרי המטרה.' }),
  U('ifv', 'נגמ״ש', 6, 'veh', { hp: 760, atk: 20, dt: 'mg', r: 28, cd: .35, acc: .75, proj: 'ball', men: 1, rad: 2, spd: 8.4, ar: 6, turret: 1, pop: 3, cost: [50, 0, 0, 150, 50], t: 22, from: 'stb', line: 'cav', sight: 18, nv: 1, d: 'תותח מהיר. מלווה טנקים.' }),
  U('mbt', 'טנק מערכה', 6, 'tnk', { hp: 1550, atk: 175, dt: 'cannon', r: 34, cd: 3.2, acc: .93, proj: 'shell', spl: 1.2, men: 1, rad: 2.3, spd: 7.2, ar: 13, turret: 1, pop: 5, cost: [70, 0, 0, 280, 120], t: 34, from: 'stb', line: 'tnk', sight: 16, nv: 1, d: 'האגרוף של העידן המודרני.' }),
  U('spg', 'תותח מתנייע', 6, 'sge', { hp: 480, atk: 190, dt: 'blast', r: 98, min: 24, cd: 7, proj: 'shell', spl: 5.2, spread: .022, men: 1, rad: 2.2, spd: 5.4, ar: 3, turret: 1, pop: 5, supx: 1.5, cost: [60, 0, 0, 280, 90], t: 36, from: 'sge', line: 'sge', sight: 13, d: 'טווח של כמעט מאה מטרים ודיוק גבוה.' }),
  U('sam', 'סוללת טילי נ״מ', 6, 'sge', { hp: 360, atk: 150, dt: 'aa', r: 60, cd: 4, acc: .95, proj: 'missile', men: 1, rad: 2.1, spd: 6, turret: 1, pop: 3, cost: [50, 0, 0, 200, 40], t: 26, from: 'sge', line: 'aa', sight: 24, d: 'שומרת על השמיים.' }),
  U('hel', 'מסוק תקיפה', 6, 'air', { hp: 520, atk: 95, dt: 'at', r: 30, cd: 2.6, acc: .9, proj: 'missile', men: 1, rad: 2.4, spd: 13, hover: 1, pop: 4, supx: 2, cost: [70, 0, 0, 240, 130], t: 32, from: 'air', line: 'hel', sight: 20, nv: 1, d: 'מרחף מעל כל שטח. צייד טנקים.' }),
  U('jet', 'מטוס תקיפה', 6, 'air', { hp: 430, atk: 270, dt: 'blast', r: 4, cd: 1, proj: 'bomb', spl: 5.5, spread: .04, men: 1, rad: 2.6, spd: 36, ammo: 4, pop: 4, cost: [70, 0, 0, 300, 160], t: 34, from: 'air', line: 'air', sight: 22, nv: 1, d: 'ארבע פצצות מונחות בכל גיחה.' }),
].map(u => [u.id, u]));
// latest unit of a line for an era
export const LINE = {}; for (const u of Object.values(UNITS)) (LINE[u.line] ||= []).push(u); for (const l of Object.values(LINE)) l.sort((a, b) => a.era - b.era);
export const lineUnit = (line, era) => { let r = null; for (const u of LINE[line]) if (u.era <= era) r = u; return r; };

const B = (id, n, era, w, h, hp, cost, t, o) => ({ id, n, era, w, h, hp, cost, t, sight: 11, max: 99, cls: 'bld', ...o });
export const BUILD = Object.fromEntries([
  B('tc', 'מרכז היישוב', 0, 8, 8, 2400, [0, 300, 250, 0, 0], 90, { k: 'Q', pop: 15, drop: 1, sight: 16, sup: 50, gar: 15, lines: ['wrk', 'sct'], atk: 12, r: 20, cd: 2, xera: 1, d: 'מאמן אזרחים, מקבל את כל המשאבים, ומשם עוברים עידן.' }),
  B('hse', 'בית', 0, 4, 4, 500, [0, 45, 0, 0, 0], 16, { k: 'W', pop: 10, sight: 8, d: 'מקום לעוד 10 אנשים.' }),
  B('sto', 'מחסן', 0, 4, 4, 600, [0, 70, 0, 0, 0], 16, { k: 'E', drop: 1, sight: 9, sup: 24, d: 'נקודת פריקה לכל משאב. להציב קרוב ליער ולמכרה.' }),
  B('frm', 'שדה', 0, 5, 5, 220, [0, 60, 0, 0, 0], 12, { k: 'R', sight: 6, flat: 1, d: 'עד 3 אזרחים. כל זריעה נותנת 600 מזון, ואז זורעים שוב לבד תמורת 40 עץ.' }),
  B('bar', 'קסרקטין', 0, 6, 6, 1200, [0, 130, 0, 0, 0], 28, { k: 'A', sup: 30, lines: ['inf', 'rng', 'spr'], prod: 1, d: 'מאמן רגלים לכל סוגיהם.' }),
  B('stb', 'אורווה', 1, 7, 6, 1200, [0, 160, 0, 40, 0], 32, { k: 'S', n5: 'מפעל רכב', sup: 30, lines: ['cav', 'tnk'], prod: 1, d: 'פרשים, ומהעידן התעשייתי רכב וטנקים.' }),
  B('sge', 'בית מלאכה למצור', 1, 6, 6, 1200, [0, 160, 40, 40, 0], 32, { k: 'D', n5: 'בסיס ארטילריה', sup: 30, lines: ['sge', 'ram', 'sup', 'aa'], prod: 1, d: 'כלי מצור, ארטילריה, נ״מ ועגלות אספקה.' }),
  B('mkt', 'שוק', 1, 5, 5, 800, [0, 120, 40, 0, 0], 24, { k: 'F', d: 'החלפת משאבים. המחיר זז עם כל עסקה.' }),
  B('acd', 'אקדמיה', 1, 6, 6, 1100, [0, 150, 80, 0, 0], 32, { k: 'Z', d: 'שיפורים לצבא, לרפואה ולבנייה.' }),
  B('twr', 'מגדל שמירה', 1, 2, 2, 800, [0, 50, 90, 0, 0], 22, { k: 'X', sight: 17, sup: 22, gar: 5, atk: 15, r: 23, cd: 1.8, xera: 1, high: 6, d: 'יורה על אויבים ומחזיק חיל מצב של 5.' }),
  B('wal', 'חומה', 1, 1, 1, 700, [0, 0, 6, 0, 0], 5, { k: 'C', sight: 3, wall: 1, d: 'גוררים כדי לבנות קו שלם.' }),
  B('gat', 'שער', 1, 3, 1, 1100, [0, 20, 30, 0, 0], 12, { k: 'V', sight: 6, wall: 1, gate: 1, d: 'נפתח לכוחות שלך ושל בעלי בריתך.' }),
  B('oil', 'קידוח נפט', 5, 3, 3, 700, [0, 80, 0, 120, 0], 24, { k: 'T', on: 5, sight: 8, d: 'רק על מאגר נפט. מפיק דלק לבד.' }),
  B('air', 'שדה תעופה', 5, 9, 7, 1400, [0, 150, 100, 220, 0], 42, { k: 'G', sup: 34, lines: ['air', 'hel'], prod: 1, d: 'מטוסים ומסוקים. מקום לשישה מטוסים.' }),
  B('wnd', 'פלא', 3, 9, 9, 4200, [1200, 1400, 1500, 1400, 0], 220, { k: 'B', sight: 16, max: 1, d: 'מי שמחזיק בפלא 8 דקות מנצח.' }),
].map(b => [b.id, b]));
export const BORDER = ['tc', 'hse', 'sto', 'frm', 'bar', 'stb', 'sge', 'mkt', 'acd', 'twr', 'wal', 'gat', 'oil', 'air', 'wnd'];
export const WONDER_T = 8 * 60 * TPS;

// techs. e: effects multiply or add into player.m
const T = (id, n, at, era, cost, t, e, d, req) => ({ id, n, at, era, cost, t, e, d, req });
export const TECHS = Object.fromEntries([
  T('w1', 'גרזן מלוטש', 'sto', 0, [60, 40, 0, 0, 0], 20, { g1: .2 }, '+20% לכריתת עץ'),
  T('w2', 'מסור ברזל', 'sto', 2, [150, 100, 0, 60, 0], 28, { g1: .25 }, '+25% לכריתת עץ', 'w1'),
  T('w3', 'מסור מכני', 'sto', 5, [300, 200, 0, 200, 0], 34, { g1: .35 }, '+35% לכריתת עץ', 'w2'),
  T('f1', 'השקיה', 'sto', 1, [80, 90, 0, 0, 0], 22, { g0: .2 }, '+20% למזון'),
  T('f2', 'מחזור זרעים', 'sto', 3, [200, 160, 0, 0, 0], 30, { g0: .25 }, '+25% למזון', 'f1'),
  T('f3', 'דישון ומיכון', 'sto', 5, [300, 200, 0, 200, 0], 36, { g0: .4 }, '+40% למזון', 'f2'),
  T('m1', 'סיתות', 'sto', 1, [90, 70, 0, 0, 0], 22, { g2: .25, g3: .2 }, '+25% לאבן, +20% למתכת'),
  T('m2', 'פירי מכרה', 'sto', 3, [200, 180, 0, 0, 0], 30, { g2: .25, g3: .25 }, '+25% לאבן ולמתכת', 'm1'),
  T('m3', 'קיטור ודינמיט', 'sto', 5, [300, 200, 0, 200, 0], 36, { g2: .35, g3: .35 }, '+35% לאבן ולמתכת', 'm2'),
  T('c1', 'סלים וגלגל', 'tc', 1, [120, 80, 0, 0, 0], 26, { cap: 6, wspd: .12 }, 'אזרחים נושאים יותר והולכים מהר יותר'),
  T('c2', 'עגלות יד', 'tc', 3, [260, 200, 0, 60, 0], 34, { cap: 8, wspd: .12 }, 'עוד נשיאה ומהירות', 'c1'),
  T('a1', 'חישול', 'acd', 1, [100, 0, 0, 80, 0], 26, { am: .12 }, '+12% לנזק בקרב מגע'),
  T('a2', 'פלדה', 'acd', 3, [250, 0, 0, 250, 0], 36, { am: .18 }, '+18% לנזק בקרב מגע', 'a1'),
  T('r1', 'חיצים משובחים', 'acd', 1, [90, 90, 0, 0, 0], 26, { ar: .1, rr: 1.5 }, '+10% לנזק הקלעים ו-1.5 מ׳ לטווח'),
  T('r2', 'בליסטיקה', 'acd', 3, [250, 200, 0, 120, 0], 36, { ar: .12, rr: 1.5, acc: .3 }, '+12% נזק, טווח ודיוק', 'r1'),
  T('r3', 'קנה מחורק', 'acd', 5, [400, 0, 0, 400, 0], 42, { ar: .15, rr: 2, acc: .3 }, '+15% נזק, 2 מ׳ לטווח, דיוק', 'r2'),
  T('d1', 'שריון קשקשים', 'acd', 2, [150, 0, 0, 120, 0], 30, { df: 1 }, '+1 שריון לחיילים'),
  T('d2', 'שריון לוחות', 'acd', 3, [300, 0, 0, 300, 0], 38, { df: 2 }, '+2 שריון לחיילים', 'd1'),
  T('d3', 'שריון מרוכב', 'acd', 6, [500, 0, 0, 600, 100], 48, { dv: 4, df: 1 }, '+4 שריון לרכב', 'd2'),
  T('l1', 'לוגיסטיקה', 'acd', 2, [200, 100, 0, 0, 0], 30, { sup: -.3 }, 'האספקה מספיקה ל-40% יותר זמן'),
  T('l2', 'שימורים', 'acd', 4, [350, 0, 0, 150, 0], 38, { sup: -.25 }, 'עוד חיסכון באספקה', 'l1'),
  T('h1', 'רפואת שדה', 'acd', 2, [180, 0, 0, 60, 0], 30, { heal: 1 }, 'כוחות מחלימים לבד בשטח שלך'),
  T('b1', 'בנאות', 'acd', 2, [100, 150, 100, 0, 0], 30, { bhp: .25 }, '+25% לעמידות מבנים'),
  T('b2', 'בטון', 'acd', 5, [200, 200, 300, 200, 0], 40, { bhp: .35 }, '+35% לעמידות מבנים', 'b1'),
  T('g1', 'משמעת', 'acd', 2, [200, 0, 0, 0, 0], 30, { mor: .3 }, 'מורל יציב יותר'),
  T('g2', 'גיוס חובה', 'acd', 4, [500, 0, 0, 0, 0], 40, { trn: .3 }, 'אימון יחידות מהיר ב-30%', 'g1'),
].map(t => [t.id, t]));

// what can be gathered
// a: how much one holds, max: how many people fit around it. Nothing is endless
export const NODE = [
  { n: 'עץ', g: 'יער', r: 1, a: 100, rate: .74, max: 2 }, { n: 'שיח פרי', g: 'שיחי פרי', r: 0, a: 180, rate: .84, max: 3 }, { n: 'צבי', g: 'צבאים', r: 0, a: 150, rate: 1.1, max: 3 },
  { n: 'סלע אבן', g: 'מחצבת אבן', r: 2, a: 450, rate: .66, max: 4 }, { n: 'סלע מתכת', g: 'עורק מתכת', r: 3, a: 520, rate: .68, max: 4 }, { n: 'מאגר נפט', g: 'מאגר נפט', r: 4, a: 6000, rate: 0, max: 0 },
];
export const FARM_RATE = .7, FARM_FOOD = 600, FARM_MAX = 3, SOW = [0, 40, 0, 0, 0], OIL_RATE = 1.5, CARRY = 12, DAY = 12 * 60 * TPS;
export const MAPS = [
  { id: 'river', n: 'עמק הנהר', d: 'נהר חוצה את המפה. המעברות הן צוואר הבקבוק.' }, { id: 'high', n: 'רכס הגבול', d: 'הרים ומעברים צרים. מי שלמעלה רואה ויורה רחוק יותר.' },
  { id: 'plain', n: 'מישורים', d: 'שטח פתוח, גן עדן לפרשים ולטנקים.' }, { id: 'coast', n: 'חוף ואגמים', d: 'ים מצד אחד, אגמים בפנים.' },
];
export const SIZES = [{ n: 'קטנה', s: 144, p: 2 }, { n: 'בינונית', s: 184, p: 4 }, { n: 'גדולה', s: 224, p: 6 }];
export const COLORS = [['אדום', '#c8372d'], ['כחול', '#2f6fd0'], ['זהב', '#e0a526'], ['ירוק', '#3a9a4b'], ['סגול', '#8a4fc0'], ['טורקיז', '#23a7a5']];
export const buildingName = (b, era) => era >= 5 && b.n5 ? b.n5 : b.n;
