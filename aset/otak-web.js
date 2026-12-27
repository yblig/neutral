// Bagian Neutral yang jalan langsung di browser, tanpa GPU.
// Kalo otak aslinya udah punya server, isi OTAK_URL dan semua pesan dikirim ke sana.
const OTAK_URL = '';
const kerja = {};
const UANG = { rupiah: 'IDR', idr: 'IDR', rp: 'IDR', usd: 'USD', dolar: 'USD', dollar: 'USD', euro: 'EUR', eur: 'EUR', yen: 'JPY', jpy: 'JPY', won: 'KRW', krw: 'KRW', ringgit: 'MYR', myr: 'MYR', sgd: 'SGD', pound: 'GBP', gbp: 'GBP', aud: 'AUD', riyal: 'SAR', sar: 'SAR', baht: 'THB', yuan: 'CNY', peso: 'PHP', rupee: 'INR' };
const LANGIT = { 0: 'cerah', 1: 'cerah', 2: 'cerah berawan', 3: 'mendung', 45: 'berkabut', 48: 'berkabut', 51: 'gerimis', 53: 'gerimis', 55: 'gerimis lebat', 61: 'hujan ringan', 63: 'hujan', 65: 'hujan deras', 80: 'hujan ringan', 81: 'hujan', 82: 'hujan deras', 95: 'badai petir', 96: 'badai petir', 99: 'badai petir' };
const pilih = (...x) => x[Math.floor(Math.random() * x.length)];
const angka = (x) => x.toLocaleString('id-ID', { maximumFractionDigits: 4 });
const keAngka = (t) => t.replace(/\.(?=\d{3}(\D|$))/g, '').replace(/,/g, '.');
const ambil = async (u) => { const r = await fetch(u); if (!r.ok) throw Error(r.status); return r.json(); };

function hitung(t) {
  const s = t.replace(/\s+/g, ''); let i = 0;
  const jumlah = () => { let v = kali(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = kali(); v = o === '+' ? v + w : v - w; } return v; };
  const kali = () => { let v = tanda(); while ((s[i] === '*' && s[i + 1] !== '*') || s[i] === '/' || s[i] === '%') { const o = s[i++], w = tanda(); v = o === '*' ? v * w : o === '/' ? v / w : v % w; } return v; };
  const tanda = () => { if (s[i] === '-') { i++; return -tanda(); } if (s[i] === '+') { i++; return tanda(); } const v = isi(); if (s.startsWith('**', i)) { i += 2; return v ** tanda(); } return v; };
  const isi = () => { if (s[i] === '(') { i++; const v = jumlah(); if (s[i++] !== ')') throw Error(); return v; } const m = s.slice(i).match(/^\d+(\.\d+)?/); if (!m) throw Error(); i += m[0].length; return +m[0]; };
  const v = jumlah(); if (i !== s.length || !Number.isFinite(v)) throw Error(); return v;
}
function grafik(n, v, jenis) {
  const c = document.createElement('canvas'), k = c.getContext('2d'); c.width = 1040; c.height = 600;
  k.fillStyle = '#0C0A18'; k.fillRect(0, 0, 1040, 600); k.font = '22px Neutral, sans-serif'; k.textAlign = 'center';
  const W = ['#A594FF', '#66C2FF', '#5FE0A0', '#FFC36B', '#FF8FA3', '#C9A2FF'];
  if (jenis === 'pie') {
    const T = v.reduce((a, b) => a + b, 0); let a = -Math.PI / 2;
    v.forEach((x, i) => { const b = a + x / T * Math.PI * 2, m = (a + b) / 2; k.fillStyle = W[i % 6]; k.beginPath(); k.moveTo(520, 300); k.arc(520, 300, 210, a, b); k.fill(); k.fillStyle = '#ECE9FF'; k.fillText(n[i] + ' ' + Math.round(x / T * 100) + '%', 520 + Math.cos(m) * 330, 306 + Math.sin(m) * 250); a = b; });
  } else {
    const M = Math.max(...v) || 1, l = 960 / v.length, x = (i) => 40 + l * (i + .5), y = (a) => 520 - a / M * 430;
    if (jenis === 'garis') { k.strokeStyle = W[0]; k.lineWidth = 6; k.beginPath(); v.forEach((a, i) => k[i ? 'lineTo' : 'moveTo'](x(i), y(a))); k.stroke(); }
    v.forEach((a, i) => { k.fillStyle = W[0]; k.beginPath(); if (jenis === 'garis') k.arc(x(i), y(a), 10, 0, 7); else k.roundRect(x(i) - l * .3, y(a), l * .6, 520 - y(a), [14, 14, 0, 0]); k.fill(); k.fillStyle = '#ECE9FF'; k.fillText(angka(a), x(i), y(a) - 18); k.fillStyle = '#CFCAE8'; k.fillText(n[i], x(i), 560, l - 8); });
  }
  return c.toDataURL('image/png');
}
function tempat(q) { const m = q.match(/\b(?:di|kota|daerah|dekat|deket)\s+([\p{L}][\p{L} .'-]{1,40})/iu); return m ? m[1].replace(/\b(hari ini|besok|sekarang|nanti|gimana|dong|ya|bro|peta|mana|maps?)\b.*/i, '').trim() : ''; }
const koordinat = async (n) => (await ambil('https://geocoding-api.open-meteo.com/v1/search?count=1&language=id&name=' + encodeURIComponent(n))).results?.[0];

// Bahasa Inggris: pesan diterjemahin ke pola yang alat ngerti, jawabannya dibalikin ke Inggris
const MASUK = [["\\b(what'?s|what is|calculate|compute|solve)\\s+(?=[$\\d(-])", "hitung "], ["\\bhow much (is|are)\\s+(?=[$\\d(-])", "berapa "], ["\\bhow much (is|are|does)\\b|\\b(price|cost) of\\b", "harga "], ["\\$\\s?(\\d[\\d.,]*)", "$1 usd"], ["%\\s+of\\b|\\bpercent of\\b", "persen dari"], ["\\bto the power of\\b", "pangkat"], ["\\b(times|multiplied by)\\b", "kali"], ["\\bdivided by\\b", "bagi"], ["\\bexchange rate( of| for)?\\b", "kurs"], ["\\bdollars\\b", "dolar"], ["\\beuros\\b", "euro"], ["\\bpounds\\b", "pound"], ["\\brupees\\b", "rupee"], ["\\b(million)\\b", "juta"], ["\\bthousand\\b", "ribu"], ["\\bwhat time is it( right now| now)?|\\bwhat(?:'?s| is) the (current )?time( right now| now)?|\\bcurrent time\\b", "jam berapa"], ["\\bwhat day is (it|today)( today)?|\\bwhat(?:'?s| is) (the date( today)?|today'?s date)", "hari apa sekarang"], ["\\b(what|how)(?:'?s| is) the (weather|temperature|forecast)( like| forecast)?\\b|\\bweather forecast\\b|\\bweather\\b|\\bis it raining\\b|\\bwill it rain\\b", "cuaca"], ["\\bpie chart( of)?\\b", "diagram lingkaran"], ["\\bline (chart|graph)( of)?\\b", "diagram garis"], ["\\b(bar )?(chart|graph) of( \\w+(?= \\w+ \\d))?\\b|\\bbar (chart|graph)\\b", "diagram batang"], ["\\b(please|can you|could you|make|create|generate)( me)?( an?| the)?\\b(?=.*\\bqr\\b)", ""], ["\\bqr( code)?( for| of| with| from| to)?\\b", "qr"], ["\\b(can you |could you )?(show me |find |search for )?(where(?:'?s| is|s)|(the )?(location|address) of)\\b|\\bon (the |a |google )?maps?\\b", "lokasi"], ["\\btoday\\b", "hari ini"], ["\\btomorrow\\b", "besok"], ["\\b(right now|now|currently)\\b", "sekarang"], ["\\bplease\\b", ""], ["\\bin\\b", "di"], ["\\band\\b", "dan"]], KELUAR = [["Halo! Otak gede gw lagi tidur, tapi gw masih bisa cek cuaca, kurs, peta, sama ngitung.", "Hey! My big brain is asleep, but I can still check weather, exchange rates, maps and do math."], ["Eh, hai! Mau cek cuaca atau bikin grafik\\?", "Oh, hi! Want the weather or a chart?"], ["Yo! Lagi mau ngapain nih\\?", "Hey! What are you up to?"], ["Buat ngobrol bebas gw butuh[\\s\\S]*", "Free chat needs my trained brain, and it doesn't have a server yet, so it's off on this site.\n\nWhat already works here:\n- weather and time in any city\n- exchange rates\n- finding places on the map\n- math\n- charts and QR codes\n- previewing HTML and CSS you paste"], ["Boleh, mau diisi link atau teks apa\\?", "Sure, what link or text should it hold?"], ["Nih QR nya, tinggal di scan.", "Here's your QR code, ready to scan."], ["Beres, ini QR nya.", "Done, here's the QR code."], ["Jadi! QR buat (.*) udah siap\\.", "Done! The QR code for $1 is ready."], ["Kasih gw datanya dulu, contohnya: grafik penjualan Senin 10, Selasa 25, Rabu 18.", "Give me the data first, like: chart of sales Monday 10, Tuesday 25, Wednesday 18."], ["(Nih grafiknya\\.|Jadi juga grafiknya!|Udah gw gambarin\\.) Paling tinggi (.*), paling rendah (.*)\\.", "Here's your chart. Highest is $2, lowest is $3."], [" itu sekitar ", " is about "], ["Itu kurs tengah, di bank bisa beda dikit.", "That's the mid-market rate, so a bank may differ a bit."], ["Cuaca di kota mana nih\\?", "Which city's weather do you want?"], ["Gw gak nemu kota (.*)\\. Coba tulis nama kotanya aja\\.", "I couldn't find the city $1. Try typing just the city name."], [" lagi (\\*\\*.*?\\*\\*), ([-\\d.,]+) derajat", " right now: $1, $2 °C"], ["kelembapan", "humidity"], ["angin ", "wind "], ["km/jam", "km/h"], ["([-\\d.,]+) sampai ([-\\d.,]+) derajat", "$1 to $2 °C"], ["peluang hujan", "chance of rain"], ["Hari ini:", "Today:"], ["Besok:", "Tomorrow:"], ["Lusa:", "Day after tomorrow:"], ["Bawa payung ya.", "Bring an umbrella."], ["cerah berawan", "partly cloudy"], ["cerah", "clear"], ["mendung", "overcast"], ["berawan", "cloudy"], ["berkabut", "foggy"], ["gerimis lebat", "heavy drizzle"], ["gerimis", "drizzle"], ["hujan ringan", "light rain"], ["hujan deras", "heavy rain"], ["badai petir", "thunderstorm"], ["\\bhujan\\b", "rain"], ["Sekarang di (.*) hari (.*), (.*), jam (.*)\\.", "In $1 it's $2, $3, $4."], ["zona WITA", "Central Indonesia Time"], ["Senin", "Monday"], ["Selasa", "Tuesday"], ["Rabu", "Wednesday"], ["Kamis", "Thursday"], ["Jumat", "Friday"], ["Sabtu", "Saturday"], ["Minggu", "Sunday"], ["^(Hasilnya|Itu|Dapetnya) \\*\\*", "That's **"], ["Itu dibagi nol, jadi gak ada hasilnya.", "That divides by zero, so there's no answer."], ["Datanya lagi gak bisa diambil, coba lagi bentar ya.", "I can't get that data right now, try again in a moment."], ["Hitungannya gak bisa gw selesain. Cek lagi tulisannya, atau jangan jangan dibagi nol.", "I couldn't solve that. Check how it's written, or maybe it divides by zero."], ["Mau nyari tempat apa\\?", "What place are you looking for?"], ["Gw gak nemu (.*) di peta\\. Coba tambahin nama kotanya\\.", "I couldn't find $1 on the map. Try adding the city name."], ["Ketemu! (\\*\\*.*?\\*\\*) ada di", "Found it! $1 is in"], ["Mikir perlu nyari di internet apa nggak", "Deciding whether to search the web"], ["Nyari di web: ", "Searching the web: "], ["Nyari gambar", "Looking for images"], ["Nyari lokasi di peta", "Looking on the map"], ["^Nyari (.*) di peta$", "Looking for $1 on the map"], ["Mikir dalem", "Thinking deeply"], ["Nulis kode", "Writing code"], ["Nulis jawaban", "Writing the answer"], ["Bikin kode QR", "Making the QR code"], ["Gambar grafik", "Drawing the chart"], ["^Cek kurs (\\w+) ke ", "Checking $1 to "], ["Cek cuaca ", "Checking the weather in "], ["Liat jam", "Checking the time"], ["Ngitung", "Calculating"], ["Baca file ", "Reading "], ["Liat gambar yang tadi", "Looking at that image again"], ["^Liat ", "Looking at "], ["^Buka ", "Opening "], ["Webnya gak bisa dibuka", "Couldn't open that page"], ["Gak nemu hasil di web.", "No web results found."], ["^Lokasi (.*) gak ketemu di peta\\.", "Couldn't find $1 on the map."], ["gagal dibaca", "couldn't be read"], ["Kelamaan mikir, jawabannya gak keluar. Coba pake Neutral Kilat.", "That took too long and no answer came out. Try Neutral Kilat."], ["Datanya gagal diambil. Cek internet lu terus coba lagi.", "Couldn't get the data. Check your connection and try again."]];
const KATA_EN = new Set("the is are am was were do does did can could would should will you your my me i i'm it it's what what's whats how why who where when which this that these those have has with about tell please make create show hello hi hey thanks thank good want need of and for to from in on at whos where's english".split(' ')), KATA_ID = new Set("yang di ke dari ini itu apa apaan siapa gimana kenapa kapan dimana mana berapa aku gw gue lu kamu saya dia kita gak ga nggak enggak tidak udah sudah belum lagi mau bisa buat bikin bikinin buatin dong ya bro nih aja sama dan atau artinya tolong cari coba kalo kalau cuaca jam".split(' '));
const KRISIS_EN = [[/\b(kill(ing)? myself|suicid(e|al)|end(ing)? (my life|it all)|(want|wanna|going) (to )?die|hurt(ing)? myself|self.?harm|cut(ting)? myself)\b/i, "I'm really glad you told me, and I'm taking it seriously. Are you thinking about killing yourself right now?\n\nPlease reach someone who can be with you now. In Indonesia, call 119 and choose extension 8, or chat at healing119.id. If you're in danger, call 112 or go to the nearest emergency room. If you're in another country, call your local emergency number. Ask one person you trust to stay with you too, so you're not alone."], [/\b(chas(ing|ed)|follow(ing|ed)|attack(ing|ed)|threaten(ing|ed)|stab(bing|bed)|shot|kidnapp(ing|ed)|robb(ing|ed)|break(ing)? in(to)?)\b.{0,25}\b(me|us|my|our)\b|\b(i'?m|i am|we'?re|we are|i was|i got) (just )?(being |been )?(chased|followed|attacked|threatened|stabbed|shot|kidnapped|robbed|drowning|poisoned|choking)\b|\b(killer|murderer|robber|burglar|intruder|kidnapper)\b.{0,25}\b(behind|near|outside|inside|in my|here|after me|with me)\b|\b(my|the) (house|room|home|kitchen|building) is on fire\b|\bcan'?t breathe\b|\bunconscious\b|\bhas a (knife|gun)\b/i, "If this is happening now, call 112. If that doesn't connect, call the police on 110 or an ambulance on 119. Those are Indonesian numbers, so elsewhere call your local emergency number.\n\nIf someone is threatening you: get away, run somewhere busy or lock yourself in a room, and shout for help. Don't fight them. If there's a fire, get out first and don't go back for your things. If someone is hurt or unconscious, follow what the operator tells you.\n\nI'm only an AI and can't call for help, so please call first."]], FIKSI_EN = /\b(story|novel|movie|film|game|lyrics|character|meaning|mean|means|news|script|translate)\b/i;
const tukar = (t) => t.replace(/\d[\d.,]*\d/g, (m) => m.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')));
const keIndo = (q) => MASUK.reduce((t, [a, b]) => t.replace(new RegExp(a, 'gi'), b), /https?:\/\/|\bqr\b/i.test(q) ? q : tukar(q)).trim().replace(/\s+/g, ' ');
const keInggris = (t, balik = true) => KELUAR.reduce((s, [a, b]) => s.replace(new RegExp(a, 'g'), b), balik && !t.includes('QR') ? t.replace(/\d[\d.,]*\d/g, (m) => (m.includes(',') || /^\d{1,3}(\.\d{3})+$/.test(m) ? tukar(m) : m)) : t);
function inggris(pesan) {
  for (const p of pesan.filter((p) => p.role === 'user').slice(-6).reverse()) {
    const w = p.content.toLowerCase().match(/[a-z']+/g) || [], e = w.filter((x) => KATA_EN.has(x)).length, i = w.filter((x) => KATA_ID.has(x)).length;
    if (e > i * 2) return true; if (i) return false;
  }
  return false;
}
// Nyatuin html, css, js dari pesan user jadi satu halaman buat dipreview.
const PAGAR = '`'.repeat(3);
function pecah(t) {
  const b = { html: '', css: '', js: '' }, ada = [...t.matchAll(new RegExp(PAGAR + '(\\w*)[^\\n]*\\n([\\s\\S]*?)(?:' + PAGAR + '|$)', 'g'))];
  for (const [, n0, isi] of ada) { let n = n0.toLowerCase(); if (n === 'javascript') n = 'js'; if (!n) n = /<\/\w+>/.test(isi) ? 'html' : 'css'; if (n in b) b[n] += '\n' + isi.trim(); }
  if (ada.length) return b;
  const m = t.match(/<(!doctype|html|head|body|div|section|header|main|nav|article|form|h[1-6]|button|ul|p|a|style|link)\b[\s\S]*<\/\w+>/i); let sisa = t;
  if (m && m[0].length > 20) { b.html = m[0]; sisa = t.slice(0, m.index) + '\n' + t.slice(m.index + m[0].length); }
  for (const [x] of sisa.matchAll(/@[\w-]+[^{}]*\{(?:[^{}]*\{[^{}]*\})+\s*\}|[^{}]+\{[^{}]*\}/g)) {
    const i = x.indexOf('{'), baris = x.slice(0, i).trim().split('\n'); let a = baris.length - 1; while (a > 0 && baris[a - 1].trimEnd().endsWith(',')) a--;
    const pilih = baris.slice(a).join('\n').replace(/^.*:\s+/, ''); if (/[\w-]+\s*:\s*[^;{}]+/.test(x.slice(i)) && !/\b(function|class|if|for|const|let|var|return)\b|=|"/.test(pilih)) b.css += pilih + ' ' + x.slice(i) + '\n';
  }
  return b;
}
function gabung(h, css, js) {
  if (css) h = h.replace(/<link\b(?=[^>]*stylesheet)(?![^>]*https?:)[^>]*>\s*/gi, ''); if (js) h = h.replace(/<script\b(?=[^>]*\bsrc=)(?![^>]*https?:)[^>]*>\s*<\/script>\s*/gi, '');
  if (!/<html/i.test(h)) h = '<!DOCTYPE html>\n<html lang="id">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>\n' + (/<body/i.test(h) ? h : '<body>\n' + h.trim() + '\n</body>') + '\n</html>';
  if (css) { const s = '<style>\n' + css.trim() + '\n</style>\n', i = h.search(/<\/head>/i), n = i < 0 ? Math.max(0, h.search(/<body/i)) : i; h = h.slice(0, n) + s + h.slice(n); }
  if (js) { const i = h.toLowerCase().lastIndexOf('</body>'), n = i < 0 ? h.length : i; h = h.slice(0, n) + '<script>\n' + js.trim() + '\n</' + 'script>\n' + h.slice(n); }
  return h.trim();
}
async function jawabBahasa(pesan, k) {
  { const b = pecah(pesan.at(-1).content), lama = pesan.filter((p) => p.role === 'assistant').map((p) => p.content.match(/^`{3}html\s([\s\S]*?)`{3}/)).filter(Boolean).pop();
    if (b.html || ((b.css || b.js) && lama)) { k.langkah.push('Nyatuin HTML, CSS, dan JavaScript'); k.mode = 'web'; return PAGAR + 'html\n' + gabung(b.html || lama[1], b.css, b.js) + '\n' + PAGAR; } }
  const q = pesan.at(-1).content;
  if (!FIKSI_EN.test(q)) for (const [a, b] of KRISIS_EN) if (a.test(q)) return b;
  if (!inggris(pesan)) return jawab(q, k);
  k.en = true; const l = k.langkah; l.push = (t) => Array.prototype.push.call(l, keInggris(t, false));
  return keInggris(await jawab(keIndo(q), k));
}

async function jawab(q, k) {
  const l = q.toLowerCase(), langkah = (t) => k.langkah.push(t);
  if (!/\b(cerita|cerpen|novel|film|game|drama|naskah|lirik|karakter|artinya|berita)\b/.test(l)) {
    if (/bunuh diri|(mau|pengen|ingin|pingin) (mati|ngakhirin hidup|mengakhiri hidup)|(nyakitin|lukain|melukai|menyakiti) diri/.test(l)) return 'Gw seneng lu ngomong soal ini, dan gw serius nanggepinnya. Lu lagi kepikiran buat bunuh diri sekarang?\n\nTolong hubungi orang yang bisa nemenin lu sekarang. Telepon 119 lalu pilih ekstensi 8, atau chat lewat healing119.id. Kalo lu lagi dalam bahaya, telepon 112 atau datang ke IGD terdekat. Ajak juga satu orang yang lu percaya buat nemenin, jangan sendirian dulu.';
    if (/(ada|dikejar|diikutin|diancam|diserang|sama) .{0,20}(pembunuh|pemunuh|perampok|rampok|begal|maling|penculik)|\b(dikejar|diculik|disekap|ditusuk|ditembak|dibegal|dirampok|kebakaran|tenggelam|keracunan|pingsan|gak bisa napas|susah napas|sesak napas|kecelakaan)\b|(pegang|bawa) (pisau|senjata|pistol|golok|parang)/.test(l)) return 'Kalo ini lagi kejadian, telepon 112 sekarang. Kalo gak nyambung, telepon polisi 110 atau ambulans 119.\n\nKalo ada orang yang ngancem: jauhin dia, lari ke tempat rame atau masuk ruangan terus kunci pintunya, dan teriak minta tolong. Jangan dilawan. Kalo kebakaran, keluar dulu, jangan balik ambil barang.\n\nGw cuma AI dan gak bisa manggil bantuan buat lu, jadi telepon dulu ya.';
  }
  if (/\bqr\b/.test(l)) {
    const t = q.replace(/\b(tolong|bikinin|bikin|buatin|buat|kode|code|qr|dong|untuk|dari|isinya|isi|link|teks)\b:?/gi, ' ').trim().replace(/\s+/g, ' ');
    if (!t) return 'Boleh, mau diisi link atau teks apa?';
    langkah('Bikin kode QR'); const Q = window.qrcode(0, 'M'); Q.addData(unescape(encodeURIComponent(t.slice(0, 800)))); Q.make(); k.tempel = Q.createDataURL(8, 24);
    return pilih('Nih QR nya, tinggal di scan.', 'Jadi! QR buat ' + t.slice(0, 60) + ' udah siap.');
  }
  if (/\b(grafik|chart|diagram)\b/.test(l)) {
    const d = [...q.replace(/^.*?\b(grafik|chart|diagram)\b( (batang|garis|lingkaran|pie))?/i, '').matchAll(/([A-Za-z][A-Za-z ]{0,30}?|\b(?:19|20)\d\d)\s*[:=]?\s+(\d[\d.]*(?:,\d+)?)(?=\s*(?:[,;%]|dan\b|$|\n|juta|ribu))/g)].slice(0, 20);
    if (d.length < 2) return 'Kasih gw datanya dulu, contohnya: grafik penjualan Senin 10, Selasa 25, Rabu 18.';
    langkah('Gambar grafik'); const n = d.map((x) => x[1].trim()), v = d.map((x) => +keAngka(x[2])); if (n[0].includes(' ') && n.slice(1).every((x) => !x.includes(' '))) n[0] = n[0].split(' ').pop();
    await document.fonts.load('22px Neutral'); k.tempel = grafik(n, v, /lingkaran|pie/.test(l) ? 'pie' : /garis/.test(l) ? 'garis' : 'batang');
    return 'Nih grafiknya. Paling tinggi **' + n[v.indexOf(Math.max(...v))] + '**, paling rendah **' + n[v.indexOf(Math.min(...v))] + '**.';
  }
  const u = [...l.matchAll(new RegExp('\\b(' + Object.keys(UANG).join('|') + ')\\b', 'g'))].map((m) => UANG[m[1]]), m = l.match(/\d[\d.]*(?:,\d+)?/);
  if (u.length && (/\bkurs\b/.test(l) || (m && (new Set(u).size > 1 || /\b(berapa|jadi)\b/.test(l)) && !/\b(beli|harga|gaji|modal|untung)\b/.test(l)))) {
    const dari = u[0], ke = u.find((x) => x !== dari) || (dari === 'IDR' ? 'USD' : 'IDR'); let n = m ? +keAngka(m[0]) : 1; n *= /\d\s*(juta|jt)\b/.test(l) ? 1e6 : /\d\s*(ribu|rb)\b/.test(l) ? 1e3 : 1;
    langkah('Cek kurs ' + dari + ' ke ' + ke); const d = await ambil('https://open.er-api.com/v6/latest/' + dari); k.sumber = [{ judul: 'ExchangeRate-API', url: 'https://www.exchangerate-api.com' }];
    return '**' + angka(n) + ' ' + dari + '** itu sekitar **' + angka(Math.round(n * d.rates[ke] * 100) / 100) + ' ' + ke + '**. Itu kurs tengah, di bank bisa beda dikit. [1]';
  }
  if (/\b(cuaca|suhu|prakiraan)\b|\bhujan\b.*\b(gak|ga|nggak|besok|hari ini|nanti)\b/.test(l)) {
    const n = tempat(q) || q.replace(/\b(cuaca|suhu|prakiraan|hari ini|besok|sekarang|gimana|berapa|hujan|gak|nggak|ga|nanti|dong|ya)\b|\?/gi, '').trim(); if (!n) return 'Cuaca di kota mana nih?';
    langkah('Cek cuaca ' + n); const g = await koordinat(n); if (!g) return 'Gw gak nemu kota ' + n + '. Coba tulis nama kotanya aja.';
    const d = await ambil('https://api.open-meteo.com/v1/forecast?latitude=' + g.latitude + '&longitude=' + g.longitude + '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3'), c = d.current, h = d.daily;
    k.sumber = [{ judul: 'Open-Meteo', url: 'https://open-meteo.com' }];
    return g.name + ' lagi **' + (LANGIT[c.weather_code] || 'berawan') + '**, ' + angka(c.temperature_2m) + ' derajat, angin ' + angka(c.wind_speed_10m) + ' km/jam. [1]\n\n' + ['Hari ini', 'Besok', 'Lusa'].map((t, i) => '- ' + t + ': ' + (LANGIT[h.weather_code[i]] || 'berawan') + ', ' + Math.round(h.temperature_2m_min[i]) + ' sampai ' + Math.round(h.temperature_2m_max[i]) + ' derajat, peluang hujan ' + h.precipitation_probability_max[i] + '%').join('\n') + (h.precipitation_probability_max[0] > 60 ? '\n\nBawa payung ya.' : '');
  }
  if (q.length < 70 && /\bjam berapa\W*$|\bjam berapa (sekarang|ini|di)\b|\bsekarang jam berapa|\b(hari|tanggal) (apa|berapa) (sekarang|ini)|\b(sekarang|hari ini) (hari|tanggal)/.test(l)) {
    const n = /\bdi \p{L}/u.test(l) ? tempat(q) : '', g = n ? await koordinat(n) : null; langkah('Liat jam');
    if (k.en) return 'It\'s ' + new Date().toLocaleString('en-GB', { timeZone: g?.timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + (g ? ' in ' + g.name : '') + '.';
    return 'Sekarang' + (g ? ' di ' + g.name : '') + ' ' + new Date().toLocaleString('id-ID', { timeZone: g?.timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + '.';
  }
  if (/\b(maps?|peta|petanya|lokasi\w*|letak\w*|terdekat|alamat\w*)\b/.test(l)) {
    const n = q.replace(/\b(tolong|cariin|cari|liatin|google|maps?|peta(nya)?|lokasi(nya)?|letak(nya)?|alamat(nya)?|di ?mana|di peta|ada|dong|ya|bro)\b|\?/gi, ' ').replace(/\s+di\s*$/i, '').trim().replace(/\s+/g, ' '); if (!n) return 'Mau nyari tempat apa?';
    langkah('Nyari ' + n + ' di peta'); const r = await ambil('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=id&q=' + encodeURIComponent(n)); if (!r.length) return 'Gw gak nemu ' + n + ' di peta. Coba tambahin nama kotanya.';
    k.peta = r.map((x) => ({ nama: x.name || x.display_name.split(',')[0], alamat: x.display_name, lat: +x.lat, lon: +x.lon })); return 'Ketemu! **' + k.peta[0].nama + '** ada di ' + k.peta[0].alamat.split(', ').slice(1, 5).join(', ') + '.';
  }
  let e = l.replace(/^\s*(berapa|hitung(in)?|itung(in)?|hasil(nya)?)\s+/, '').replace(/\s*(berapa|hasilnya|sama dengan|[=?])+\s*/g, ' ').trim().replace(/(\d[\d.,]*)\s*(persen|%)\s*dari\s*(\d[\d.,]*)/, '$1/100*$3').replace(/\bpangkat\b|\^/g, '**').replace(/\bkali\b|(?<=[\d)\s])x(?=[\s\d(])|×/g, '*').replace(/\bbagi\b|\s:\s|÷/g, '/').replace(/\b(tambah|plus)\b/g, '+').replace(/\b(kurang|minus)\b/g, '-');
  if (!/\d-\d+-\d/.test(e) && /^[\d\s+\-*/().,%]+$/.test(e) && /\d\s*[+\-*/%]+\s*[\d(]/.test(e)) { try { const v = hitung(keAngka(e)); langkah('Ngitung'); return pilih('Hasilnya', 'Itu', 'Dapetnya') + ' **' + angka(v) + '**.'; } catch { return 'Hitungannya gak bisa gw selesain. Cek lagi tulisannya, atau jangan jangan dibagi nol.'; } }
  if (/^\s*(halo|hai|hi|hey|hello|hei|p|pagi|siang|sore|malam|malem|woi)\b.{0,12}$/.test(l)) return pilih('Halo! Otak gede gw lagi tidur, tapi gw masih bisa cek cuaca, kurs, peta, sama ngitung.', 'Eh, hai! Mau cek cuaca atau bikin grafik?', 'Yo! Lagi mau ngapain nih?');
  return 'Buat ngobrol bebas gw butuh otak yang ditrain itu, dan dia belum punya server sendiri, jadi di web ini belum nyala.\n\nYang udah bisa di sini:\n- cuaca dan jam di kota mana aja\n- kurs mata uang\n- cari lokasi di peta\n- hitungan\n- grafik dan kode QR\n- preview HTML dan CSS yang lu tempel';
}
window.NEUTRAL = async (n, a) => {
  if (OTAK_URL) { const r = await fetch(OTAK_URL + '/' + n, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(a) }); if (!r.ok) throw Error(r.status); return r.json(); }
  if (n === 'neutral.mulai') {
    const id = Math.random().toString(36).slice(2), k = kerja[id] = { teks: '', langkah: [], sumber: [], peta: [], gambar: [], link: [], mode: '', gagal: '', selesai: false };
    jawabBahasa(a[0], k).catch(() => { k.gagal = 'Datanya gagal diambil. Cek internet lu terus coba lagi.'; if (k.en) k.gagal = keInggris(k.gagal, false); return ''; }).then((t) => { if (!k.selesai) { k.teks = t; k.selesai = true; } }); return { id };
  }
  if (n === 'neutral.stop') { kerja[a[0]].selesai = true; return {}; }
  if (n === 'neutral.cek') return { ...kerja[a[0]] };
  return { ok: false };
};
if (!OTAK_URL) { document.documentElement.classList.add('tidur'); window.CATATAN = 'Otak gedenya lagi tidur, jadi belum bisa ngobrol bebas'; window.SARAN = ['Cuaca di Denpasar', 'Lokasi Tanah Lot di peta', 'Grafik penjualan Senin 10, Selasa 25, Rabu 18', '100 usd ke rupiah', 'Jam berapa di Tokyo', 'Bikin QR https://yblig.github.io/neutral']; }
