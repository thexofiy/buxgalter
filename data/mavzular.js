// Saytdagi mavzular. Matnni o'zgartirmoqchi bo'lsangiz, shu faylni tahrirlang.
// Stavka va muddatlar 26.12.2026 kuni lex.uz dagi hujjatlardan olingan.
window.TEKSHIRILGAN = "26.12.2026";

const NK = ["Soliq kodeksi", "https://lex.uz/uz/docs/-4674902"];
const QONUN = ["\"Buxgalteriya hisobi to'g'risida\"gi Qonun (O'RQ-404)", "https://lex.uz/uz/docs/-2931253"];
const BHMS21 = ["21-son BHMS (hisobvaraqlar rejasi)", "https://lex.uz/uz/docs/-7282737"];
const PF115 = ["PF-115, 23.06.2026", "https://lex.uz/uz/docs/-8283656"];

window.BOLIMLAR = ["Boshlash", "Buxgalteriya asoslari", "Soliqlar", "Ish haqi", "Amaliy ish"];

window.MAVZULAR = [
{ id: "qayerdan", bolim: "Boshlash", sarlavha: "Yangi boshlovchi: nimadan boshlash kerak?",
  qisqa: "Birinchi kundan qilinadigan ishlar ketma-ketligi.",
  html: `<ol>
<li><a href="#/mavzu/asoslar">Buxgalteriya asoslari</a>ni o'qing: aktiv, passiv, debet, kredit.</li>
<li>Korxonangiz qaysi soliq rejimida ekanini aniqlang: <a href="#/mavzu/rejim">aylanma solig'imi yoki QQS + foyda solig'imi</a>.</li>
<li>E-IMZO kalitingiz va soliq kabinetiga kirishingizni tekshiring: <a href="#/mavzu/elektron">elektron xizmatlar</a>.</li>
<li><a href="#/mavzu/muddatlar">Hisobot muddatlari</a>ni taqvimingizga yozib qo'ying.</li>
<li>Har bir operatsiyaga hujjat yig'ing, so'ng <a href="#/mavzu/provodkalar">provodka</a> bering.</li>
<li>Har hafta <a href="#/yangiliklar">yangiliklar</a>ga qarab turing.</li>
</ol>`, manbalar: [QONUN] },

{ id: "asoslar", bolim: "Buxgalteriya asoslari", sarlavha: "Buxgalteriya nima? Aktiv, passiv, kapital",
  qisqa: "Eng asosiy tushunchalar oddiy tilda.",
  html: `<p>Buxgalteriya hisobi — korxonadagi barcha pul va mol harakatini <b>hujjat asosida</b>, uzluksiz yozib borish va shu asosda hisobot tuzish.</p>
<ul>
<li><b>Aktiv</b> — korxonada nima bor: kassa, bankdagi pul, tovar, uskuna, sizga qarzdorlar.</li>
<li><b>Majburiyat</b> — korxona kimga qarzdor: yetkazib beruvchiga, xodimga, budjetga, bankka.</li>
<li><b>Kapital</b> — egalarining ulushi: ustav kapitali va yig'ilgan foyda.</li>
</ul>
<p class="formula">Aktiv = Majburiyat + Kapital</p>
<p>Bu tenglik har doim saqlanadi. Saqlanmasa, qayerdadir xato bor.</p>
<h3>Bilib qo'ying</h3>
<ul>
<li>Hisobni tashkil etishga korxona <b>rahbari</b> javob beradi (Qonunning 11-moddasi). Rahbar buxgalter yollashi yoki ixtisoslashgan tashkilot bilan shartnoma tuzishi mumkin.</li>
<li>Hujjatlar hisobot yilidan keyin <b>kamida 5 yil</b> saqlanadi (29-modda).</li>
</ul>`, manbalar: [QONUN] },

{ id: "debet-kredit", bolim: "Buxgalteriya asoslari", sarlavha: "Debet, kredit va ikkiyoqlama yozuv",
  qisqa: "Har bir operatsiya nega ikki joyga yoziladi?",
  html: `<p>Har bir operatsiya kamida <b>ikkita hisobvaraqda</b> bir vaqtda yoziladi: biriga <b>debet (Dt)</b>, ikkinchisiga <b>kredit (Kt)</b>, bir xil summada. Bunga <i>provodka</i> deyiladi.</p>
<table><tr><th>Hisobvaraq turi</th><th>Ko'payishi</th><th>Kamayishi</th></tr>
<tr><td>Aktiv (kassa, bank, tovar)</td><td>Debet</td><td>Kredit</td></tr>
<tr><td>Majburiyat va kapital</td><td>Kredit</td><td>Debet</td></tr>
<tr><td>Daromad</td><td>Kredit</td><td>Debet</td></tr>
<tr><td>Xarajat</td><td>Debet</td><td>Kredit</td></tr></table>
<p><b>Misol.</b> Kassadan bankdagi hisob raqamga 1 000 000 so'm topshirildi: bankdagi pul ko'paydi, kassadagi kamaydi.</p>
<p class="formula">Dt 5110 — Kt 5010: 1 000 000</p>`, manbalar: [QONUN, BHMS21] },

{ id: "provodkalar", bolim: "Buxgalteriya asoslari", sarlavha: "Eng ko'p uchraydigan provodkalar",
  qisqa: "Savdo, xarid, ish haqi, soliq va kapital bo'yicha tayyor misollar.",
  html: `<p>Bu o'quv misollari. Korxonangizning hisob siyosati va faoliyat turiga qarab hisobvaraqlar farq qilishi mumkin.</p>
<table><tr><th>Operatsiya</th><th>Dt</th><th>Kt</th></tr>
<tr><td>Ta'sischilarning ulushi e'lon qilindi</td><td>4610</td><td>8330</td></tr>
<tr><td>Ta'sischi ulushini bankka o'tkazdi</td><td>5110</td><td>4610</td></tr>
<tr><td>Yetkazib beruvchidan tovar olindi</td><td>2910</td><td>6010</td></tr>
<tr><td>Xariddagi QQS (kirim QQS)</td><td>4410</td><td>6010</td></tr>
<tr><td>Yetkazib beruvchiga pul to'landi</td><td>6010</td><td>5110</td></tr>
<tr><td>Tovar xaridorga sotildi (tushum)</td><td>4010</td><td>9020</td></tr>
<tr><td>Sotuvdagi QQS</td><td>4010</td><td>6410</td></tr>
<tr><td>Sotilgan tovar tannarxi hisobdan chiqarildi</td><td>9120</td><td>2910</td></tr>
<tr><td>Xaridor pul to'ladi</td><td>5110</td><td>4010</td></tr>
<tr><td>Ma'muriy xodimlarga ish haqi hisoblandi</td><td>9420</td><td>6710</td></tr>
<tr><td>Daromad solig'i ushlab qolindi</td><td>6710</td><td>6410</td></tr>
<tr><td>Ijtimoiy soliq hisoblandi</td><td>9420</td><td>6520</td></tr>
<tr><td>Ish haqi to'landi</td><td>6710</td><td>5110 / 5010</td></tr>
<tr><td>Kompyuter eskirishi hisoblandi</td><td>9420</td><td>0250</td></tr></table>`, manbalar: [BHMS21] },

{ id: "hujjatlar", bolim: "Buxgalteriya asoslari", sarlavha: "Boshlang'ich hujjatlar va saqlash",
  qisqa: "Hujjatsiz provodka bo'lmaydi.",
  html: `<p>Har bir yozuv boshlang'ich hujjatga asoslanadi:</p>
<ul><li><b>Hisobvaraq-faktura</b> — tovar yoki xizmat sotilganda (odatda elektron).</li>
<li><b>Dalolatnoma (akt)</b> — xizmat yoki ish bajarilganda.</li>
<li><b>Yuk xati</b> — tovar topshirilganda.</li>
<li><b>Kassa kirim va chiqim orderi</b> — naqd pul harakatida.</li>
<li><b>Bank ko'chirmasi, to'lov topshiriqnomasi</b> — bank orqali to'lovda.</li>
<li><b>Buyruq, tabel, hisob-kitob qaydnomasi</b> — ish haqida.</li></ul>
<p>Saqlash muddati: hisobot yilidan keyin kamida <b>5 yil</b>.</p>`, manbalar: [QONUN, NK] },

{ id: "standartlar", bolim: "Buxgalteriya asoslari", sarlavha: "Standartlar: BHMS va yangi MHMS",
  qisqa: "2028-yildan yangi milliy standartlar kuchga kiradi.",
  html: `<p>Hozir hisob <b>BHMS</b> (buxgalteriya hisobining milliy standartlari) asosida yuritiladi. Hisobvaraqlar rejasi — <a href="#/hisoblar">21-son BHMS</a>.</p>
<p>2026-yil dekabrda Iqtisodiyot va moliya vazirligi yangi <b>MHMS</b> (moliyaviy hisobotning milliy standartlari) hujjatlarini e'lon qildi. Masalan, 50-sonli MHMSning kuchga kirish sanasi — <b>01.01.2028</b>. O'tishga oldindan tayyorlaning.</p>
<p><a href="#/yangiliklar">Yangiliklar bo'limida</a> har bir standartning havolasi va kuchga kirish sanasi ko'rsatiladi.</p>`,
  manbalar: [["50-sonli MHMS", "https://lex.uz/uz/docs/8685212"], BHMS21] },

{ id: "rejim", bolim: "Soliqlar", sarlavha: "Qaysi soliq rejimi: aylanma solig'imi yoki QQS + foyda?",
  qisqa: "Chegara — yillik 1 milliard so'm.",
  html: `<table><tr><th></th><th>Aylanmadan soliq</th><th>QQS + foyda solig'i</th></tr>
<tr><td>Kim</td><td>Yillik daromadi 1 mlrd so'mdan oshmagan korxona va YTT</td><td>1 mlrd dan oshganlar yoki ixtiyoriy o'tganlar</td></tr>
<tr><td>Asosiy stavka</td><td>4%</td><td>QQS 12% + foyda 15%</td></tr>
<tr><td>Hisobot</td><td>15-sanagacha</td><td>QQS: har oy 20-sanagacha; foyda: har chorak</td></tr></table>
<ul>
<li>Daromad yil davomida 1 mlrd so'mga yetsa, <b>shu kundan</b> QQS va foyda solig'iga o'tiladi.</li>
<li>Korxona aylanma solig'i o'rniga QQS va foyda solig'ini to'lashni tanlashi mumkin.</li>
<li>Import qiluvchilar, aksiz to'lanadigan mahsulot ishlab chiqaruvchilar va ayrim boshqa faoliyatlar aylanma solig'ini qo'llay olmaydi (461-modda).</li>
</ul>`, manbalar: [NK] },

{ id: "qqs", bolim: "Soliqlar", sarlavha: "QQS (qo'shilgan qiymat solig'i)",
  qisqa: "Stavka 12%, hisobot har oy. Kalkulyator bor.",
  html: `<ul><li>Stavka: <b>12%</b>; eksport kabi hollarda 0% (258-modda).</li>
<li>Soliq davri: <b>bir oy</b>.</li>
<li>Hisobot va to'lov: keyingi oyning <b>20-sanasigacha</b> (273-modda).</li>
<li>Budjetga to'lanadigan summa odatda = sotuvdagi QQS − hisobga olinadigan xarid QQSi.</li></ul>
<div class="kalk" data-kalk="qqs"></div>`, manbalar: [NK] },

{ id: "aylanma", bolim: "Soliqlar", sarlavha: "Aylanmadan olinadigan soliq",
  qisqa: "4%, chakana savdoda joyga qarab 4 / 2 / 1%.",
  html: `<table><tr><th>Kim</th><th>Stavka</th></tr>
<tr><td>Ko'pchilik tarmoqlar</td><td>4%</td></tr>
<tr><td>Chakana savdo: aholisi 100 ming va undan ko'p shaharlar</td><td>4%</td></tr>
<tr><td>Chakana savdo: boshqa aholi punktlari</td><td>2%</td></tr>
<tr><td>Chakana savdo: borish qiyin va tog'li tumanlar</td><td>1%</td></tr>
<tr><td>Tamaki mahsulotlari savdosi</td><td>4%</td></tr>
<tr><td>Yakka tartibdagi tadbirkor va o'zini o'zi band qilganlar</td><td>1%</td></tr></table>
<p>Hisobot: keyingi oyning <b>15-sanasigacha</b>; yil yakuni bo'yicha <b>15-fevralgacha</b> (470-modda). Ayrim toifalar uchun boshqa stavkalar ham bor (467-modda).</p>`, manbalar: [NK] },

{ id: "foyda", bolim: "Soliqlar", sarlavha: "Foyda solig'i va dividend",
  qisqa: "Asosiy stavka 15%, hisobot har chorakda.",
  html: `<table><tr><th>Kim yoki nima</th><th>Stavka</th></tr>
<tr><td>Ko'pchilik korxonalar</td><td>15%</td></tr>
<tr><td>Banklar, mobil aloqa, bozor va savdo komplekslari xizmati va ayrim boshqalar</td><td>20%</td></tr>
<tr><td>Dividendlar</td><td>5%</td></tr>
<tr><td>Ijtimoiy soha va ayrim boshqa toifalar</td><td>0%</td></tr></table>
<ul><li>Hisobot davri: chorak. Hisobot keyingi oyning <b>20-sanasigacha</b>.</li>
<li>Yillik hisobot keyingi yilning <b>1-martigacha</b>.</li>
<li>Oldingi yil daromadi 20 mlrd so'mdan oshganlar har oy bo'nak to'lovi qiladi (23-sanagacha).</li></ul>`, manbalar: [NK] },

{ id: "mulk", bolim: "Soliqlar", sarlavha: "Yuridik shaxslarning mol-mulk solig'i",
  qisqa: "Asosiy stavka 1,5%, hisobot yilda bir marta.",
  html: `<ul><li>Asosiy stavka: <b>1,5%</b>; muddatida tugallanmagan qurilishga 3%; ayrim obyektlarga pasaytirilgan stavka (415-modda).</li>
<li>Yillik hisobot keyingi yilning <b>1-martigacha</b> (417-modda). Yil davomida bo'nak to'lovlari qilinadi.</li></ul>`, manbalar: [NK] },

{ id: "ozgarish2027", bolim: "Soliqlar", sarlavha: "2027-yilda nima o'zgaradi?",
  qisqa: "Diqqat: 26.12.2026 holatiga takliflar, qonun matnidan tekshiring.",
  html: `<p class="ogoh">26.12.2026 holatiga ko'ra bu yerdagilar OAVda e'lon qilingan <b>takliflar</b>. Rasmiy qabul qilingan qonunni lex.uz dan tekshiring.</p>
<ul><li>Asosiy stavkalarni (QQS 12%, aylanma 4%, ijtimoiy soliq 12%) o'zgarishsiz qoldirish rejalashtirilgan.</li>
<li>Yer, mol-mulk, suv va yer qa'ri soliqlari stavkalarini indeksatsiya qilish taklif etilgan.</li>
<li>O'zini o'zi band qilganlar uchun ijtimoiy soliqni majburiy qilish taklif etilgan.</li></ul>`,
  manbalar: [["Gazeta.uz, 22.12.2026", "https://www.gazeta.uz/oz/2026/12/22/taxes-2027/"], ["Kun.uz, 24.12.2026", "https://kun.uz/news/2026/12/24/2027-yil-1-yanvardan-ozbekistonda-nimalar-ozgaradi-65267"]] },

{ id: "ishhaqi", bolim: "Ish haqi", sarlavha: "Ish haqidan soliqlar (kalkulyator bilan)",
  qisqa: "Daromad solig'i 12%, ijtimoiy soliq 12%, INPS 0,1%.",
  html: `<table><tr><th>To'lov</th><th>Stavka</th><th>Kim hisobidan</th></tr>
<tr><td>Jismoniy shaxslar daromad solig'i</td><td>12%</td><td>Xodim maoshidan ushlanadi</td></tr>
<tr><td>Shu jumladan shaxsiy jamg'arib boriladigan pensiya hisobvarag'iga (INPS)</td><td>0,1%</td><td>12% ichidan</td></tr>
<tr><td>Ijtimoiy soliq</td><td>12% (budjet tashkilotlari 25%)</td><td>Ish beruvchi qo'shimcha to'laydi</td></tr></table>
<p>Hisobot va to'lov: keyingi oyning <b>15-sanasigacha</b>; yillik hisobot <b>15-fevralgacha</b>.</p>
<div class="kalk" data-kalk="ish"></div>`,
  manbalar: [NK, ["INPS 0,1% haqida (president.uz)", "https://president.uz/oz/lists/view/9414"]] },

{ id: "bhm", bolim: "Ish haqi", sarlavha: "BHM va eng kam ish haqi",
  qisqa: "BHM 440 000 so'm, eng kam ish haqi 1 360 000 so'm.",
  html: `<p>2026-yil <b>1-sentabrdan</b>:</p>
<ul><li>Bazaviy hisoblash miqdori (BHM): <b>440 000 so'm</b>.</li>
<li>Mehnatga haq to'lashning eng kam miqdori: <b>1 360 000 so'm</b> oyiga.</li></ul>
<p>Yakka tartibdagi tadbirkor ijtimoiy soliqni oyiga kamida 1 BHM miqdorida to'laydi (408-modda).</p>`, manbalar: [PF115, NK] },

{ id: "muddatlar", bolim: "Amaliy ish", sarlavha: "Hisobot va to'lov muddatlari",
  qisqa: "Bitta jadvalda asosiy sanalar.",
  html: `<table><tr><th>Soliq</th><th>Davriy</th><th>Yillik</th></tr>
<tr><td>Ish haqidan daromad solig'i va ijtimoiy soliq</td><td>Har oy 15-sanagacha</td><td>15-fevral</td></tr>
<tr><td>Aylanmadan olinadigan soliq</td><td>Keyingi oyning 15-sanasigacha</td><td>15-fevral</td></tr>
<tr><td>QQS</td><td>Har oy 20-sanagacha</td><td>—</td></tr>
<tr><td>Foyda solig'i</td><td>Chorakdan keyingi oyning 20-sanasigacha</td><td>1-mart</td></tr>
<tr><td>Mol-mulk solig'i (yuridik shaxs)</td><td>bo'nak to'lovlari</td><td>1-mart</td></tr></table>
<p class="ogoh">Muddat dam olish kuniga to'g'ri kelsa yoki alohida qaror bo'lsa, o'zgarishi mumkin. To'lashdan oldin soliq kabinetidan tekshiring.</p>`, manbalar: [NK] },

{ id: "elektron", bolim: "Amaliy ish", sarlavha: "Elektron xizmatlar: E-IMZO, hisobot, hisobvaraq-faktura",
  qisqa: "Kundalik ishda ochiladigan saytlar.",
  html: `<ul><li><b>E-IMZO</b> — elektron raqamli imzo dasturi. Kalit parolini hech kimga bermang.</li>
<li>Soliq hisoboti elektron hujjat tarzida topshiriladi (82-modda): <a href="https://my.soliq.uz" target="_blank" rel="noopener">my.soliq.uz</a>.</li>
<li>Hisobvaraq-faktura odatda elektron rasmiylashtiriladi (47-modda).</li>
<li>Qonun hujjatlari: <a href="https://lex.uz" target="_blank" rel="noopener">lex.uz</a>. Valyuta kursi: <a href="https://cbu.uz" target="_blank" rel="noopener">cbu.uz</a>.</li></ul>`, manbalar: [NK] },

{ id: "lugat", bolim: "Amaliy ish", sarlavha: "Lug'at: qisqartma va atamalar",
  qisqa: "QQS, BHM, BHMS, YTT va boshqalar.",
  html: `<dl>
<dt>Aylanma</dt><dd>Sotishdan tushgan umumiy tushum.</dd>
<dt>Bo'nak (avans)</dt><dd>Oldindan to'lov.</dd>
<dt>BHM</dt><dd>Bazaviy hisoblash miqdori; jarima va yig'imlar shunga qarab hisoblanadi.</dd>
<dt>BHMS</dt><dd>Buxgalteriya hisobining milliy standarti.</dd>
<dt>Debitor</dt><dd>Sizga qarzdor.</dd>
<dt>Kreditor</dt><dd>Siz qarzdor bo'lgan tomon.</dd>
<dt>INPS</dt><dd>Shaxsiy jamg'arib boriladigan pensiya hisobvarag'i.</dd>
<dt>MHMS</dt><dd>Moliyaviy hisobotning milliy standarti.</dd>
<dt>Provodka</dt><dd>Operatsiyaning Dt va Kt yozuvi.</dd>
<dt>QQS</dt><dd>Qo'shilgan qiymat solig'i.</dd>
<dt>Saldo</dt><dd>Hisobvaraqdagi qoldiq.</dd>
<dt>Tannarx</dt><dd>Mahsulot yoki tovarning o'zingizga tushgan qiymati.</dd>
<dt>YTT</dt><dd>Yakka tartibdagi tadbirkor.</dd>
<dt>Eskirish (amortizatsiya)</dt><dd>Uskuna qiymatini foydalanish davomida xarajatga o'tkazish.</dd>
</dl>`, manbalar: [] }
];
