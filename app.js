(function () {
  const sahifa = document.getElementById("sahifa");
  const qidiruv = document.getElementById("qidiruv");
  const M = window.MALUMOT || { yangiliklar: [], kurslar: [], tekshirilgan: null };
  const YANGILIKLAR = [].concat(M.yangiliklar || []);
  const HISOBLAR = window.HISOBLAR || [];

  // Tashqaridan kelgan matnni xavfsiz ko'rsatish
  const x = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Qidiruvda o' / oʻ / o‘ farqi bo'lmasin
  const n = (s) => String(s || "").toLowerCase().replace(/['`ʻʼ‘’]/g, "");
  const teglarsiz = (h) => h.replace(/<[^>]+>/g, " ");
  const sana = (s) => (s || "").split("-").reverse().join(".");
  const son = (v) => Math.round(v).toLocaleString("ru-RU");

  const havolaXavfsiz = (u) => (/^https:\/\/lex\.uz\//.test(u) ? u : "https://lex.uz");

  function mavzuKarta(m) {
    return `<a class="karta" href="#/mavzu/${m.id}"><b>${m.sarlavha}</b><span>${m.qisqa}</span></a>`;
  }
  function yangilikQator(y) {
    return `<li><span class="belgi">${x(y.bolim)}</span> <span class="mayda">${sana(x(y.sana))}${y.kuchga ? " · Kuchga kiradi: " + x(y.kuchga) : ""}</span>
      <div><a href="${x(havolaXavfsiz(y.havola))}" target="_blank" rel="noopener">${x(y.sarlavha)}</a></div>
      <div class="mayda">${x(y.organ)} · Manba: <a href="${x(havolaXavfsiz(y.havola))}" target="_blank" rel="noopener">${x(y.manba)}</a></div></li>`;
  }

  function yangilikHolati() {
    if (!M.tekshirilgan) return `<p class="ogoh">Yangiliklar hali yuklanmagan.</p>`;
    const kun = (Date.now() - new Date(M.tekshirilgan)) / 86400000;
    const vaqt = new Date(M.tekshirilgan).toLocaleString("ru-RU");
    return kun > 2
      ? `<p class="ogoh">Diqqat: lex.uz oxirgi marta ${vaqt} da tekshirilgan (${Math.floor(kun)} kun oldin). Avtomatik yangilanish ishlamayotgan bo'lishi mumkin.</p>`
      : `<p class="mayda">lex.uz oxirgi marta tekshirilgan: ${vaqt}</p>`;
  }

  function kurslar() {
    const k = [].concat(M.kurslar || []);
    if (!k.length) return "";
    return `<div class="karta kurs"><span>Markaziy bank kursi, ${x(k[0].sana)}:</span>${k.map((v) => `<span><b style="display:inline">1 ${x(v.kod)}</b> = ${x(v.kurs)} so'm</span>`).join("")}<a href="https://cbu.uz" target="_blank" rel="noopener">cbu.uz</a></div>`;
  }

  function bosh() {
    let h = `<h1>Buxgalteriyani yangi boshlaganlar uchun</h1><p>Mavzuni tanlang yoki yuqoridagi qidiruvga yozing.</p>${kurslar()}`;
    window.BOLIMLAR.forEach((b) => {
      h += `<h2>${b}</h2><div class="panjara">${window.MAVZULAR.filter((m) => m.bolim === b).map(mavzuKarta).join("")}</div>`;
    });
    h += `<h2>So'nggi yangiliklar</h2>${yangilikHolati()}<ul class="royxat">${YANGILIKLAR.slice(0, 4).map(yangilikQator).join("")}</ul><p><a href="#/yangiliklar">Barcha yangiliklar →</a></p>`;
    sahifa.innerHTML = h;
  }

  function mavzu(id) {
    const m = window.MAVZULAR.find((v) => v.id === id);
    if (!m) return bosh();
    const manba = m.manbalar.map(([nomi, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${nomi}</a></li>`).join("");
    sahifa.innerHTML = `<p><a href="#/">← Barcha mavzular</a></p><article><span class="belgi">${m.bolim}</span><h1>${m.sarlavha}</h1>${m.html}
      ${manba ? `<h3>Manbalar</h3><ul>${manba}</ul>` : ""}<p class="mayda">Tekshirilgan sana: ${window.TEKSHIRILGAN}</p></article>`;
    sahifa.querySelectorAll("table").forEach((t) => {
      const d = document.createElement("div");
      d.className = "jadval";
      t.replaceWith(d);
      d.appendChild(t);
    });
    sahifa.querySelectorAll("[data-kalk]").forEach(kalkulyator);
  }

  function kalkulyator(el) {
    if (el.dataset.kalk === "qqs") {
      el.innerHTML = `<b>QQS kalkulyatori (12%)</b><br><label>Summa, so'm<input type="number" min="0" value="1000000"></label>
        <label>Bu summa<select><option value="siz">QQSsiz</option><option value="bilan">QQS bilan</option></select></label><div></div>`;
    } else {
      el.innerHTML = `<b>Ish haqi kalkulyatori</b><br><label>Hisoblangan oylik, so'm<input type="number" min="0" value="5000000"></label>
        <label>Ish beruvchi<select><option value="12">Oddiy korxona (12%)</option><option value="25">Budjet tashkiloti (25%)</option></select></label><div></div>`;
    }
    const kirit = el.querySelector("input"), tanlov = el.querySelector("select"), natija = el.querySelector("div");
    const hisobla = () => {
      const s = Math.max(0, Number(kirit.value) || 0);
      if (el.dataset.kalk === "qqs") {
        const siz = tanlov.value === "siz" ? s : s / 1.12;
        natija.innerHTML = `QQSsiz: <b>${son(siz)}</b> · QQS: <b>${son(siz * 0.12)}</b> · Jami: <b>${son(siz * 1.12)}</b> so'm`;
      } else {
        const ijt = (s * Number(tanlov.value)) / 100;
        natija.innerHTML = `Daromad solig'i (12%): <b>${son(s * 0.12)}</b> (shundan INPSga: ${son(s * 0.001)})<br>
          Xodim qo'liga oladi: <b>${son(s * 0.88)}</b><br>Ijtimoiy soliq (ish beruvchi): <b>${son(ijt)}</b><br>Korxonaga jami xarajat: <b>${son(s + ijt)}</b> so'm
          <div class="mayda">Imtiyozlar hisobga olinmagan.</div>`;
      }
    };
    el.addEventListener("input", hisobla);
    hisobla();
  }

  function yangiliklar() {
    const turlar = ["Hammasi", ...new Set(YANGILIKLAR.map((y) => y.bolim))];
    sahifa.innerHTML = `<h1>Qonunchilikdagi yangiliklar</h1>${yangilikHolati()}
      <p class="mayda">lex.uz rasmiy lentasidan soliq va buxgalteriyaga oid hujjatlar kalit so'zlar bo'yicha avtomatik saralanadi. Saralash xato qilishi mumkin.</p>
      <div class="tugmalar">${turlar.map((t, i) => `<button class="${i ? "" : "faol"}" data-t="${x(t)}">${x(t)}</button>`).join("")}</div><ul class="royxat"></ul>`;
    const ul = sahifa.querySelector(".royxat");
    const chiz = (t) => {
      ul.innerHTML = YANGILIKLAR.filter((y) => t === "Hammasi" || y.bolim === t).slice(0, 200).map(yangilikQator).join("");
    };
    sahifa.querySelector(".tugmalar").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      sahifa.querySelectorAll("button").forEach((v) => v.classList.toggle("faol", v === b));
      chiz(b.dataset.t);
    });
    chiz("Hammasi");
  }

  function hisobJadval(r) {
    return `<div class="jadval"><table><tr><th>Raqam</th><th>Hisobvaraq nomi</th></tr>${r.map((h) => `<tr><td>${x(h.k)}</td><td>${x(h.n)}</td></tr>`).join("")}</table></div>`;
  }
  function hisoblar() {
    sahifa.innerHTML = `<h1>Hisobvaraqlar rejasi</h1><p class="mayda">Manba: <a href="https://lex.uz/uz/docs/-7282737" target="_blank" rel="noopener">21-son BHMS</a>. Raqam yoki nomni yuqoridagi qidiruvga yozing.</p>${hisobJadval(HISOBLAR)}`;
  }

  function qidir(matn) {
    const sozlar = n(matn).split(/\s+/).filter(Boolean);
    // So'z boshidan qidiriladi: "ish" so'zi "kiritish" ichidan topilmasin
    const boshlar = (s) => " " + n(s).replace(/[^0-9a-zа-яё]+/g, " ");
    const mos = (s) => { const t = boshlar(s); return sozlar.every((w) => t.includes(boshlar(w))); };
    const m = window.MAVZULAR.filter((v) => mos(v.sarlavha + " " + v.qisqa + " " + teglarsiz(v.html)));
    // Sarlavhasida topilganlar tepada
    m.sort((a, b) => mos(b.sarlavha) - mos(a.sarlavha));
    const h = HISOBLAR.filter((v) => mos(v.k + " " + v.n));
    const y = YANGILIKLAR.filter((v) => mos(v.sarlavha + " " + v.organ + " " + v.bolim));
    let out = `<h1>Qidiruv: ${x(matn)}</h1>`;
    if (m.length) out += `<h2>Mavzular (${m.length})</h2><div class="panjara">${m.map(mavzuKarta).join("")}</div>`;
    if (h.length) out += `<h2>Hisobvaraqlar (${h.length})</h2>${hisobJadval(h.slice(0, 30))}`;
    if (y.length) out += `<h2>Yangiliklar (${y.length})</h2><ul class="royxat">${y.slice(0, 20).map(yangilikQator).join("")}</ul>`;
    if (!m.length && !h.length && !y.length) out += "<p>Hech narsa topilmadi. Qisqaroq so'z yozib ko'ring, masalan: soliq.</p>";
    sahifa.innerHTML = out;
  }

  function yonaltir() {
    const [, bolim, id] = location.hash.split("/");
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("faol", a.dataset.nav === (bolim === "yangiliklar" || bolim === "hisoblar" ? bolim : "bosh")));
    if (bolim === "mavzu") mavzu(id);
    else if (bolim === "yangiliklar") yangiliklar();
    else if (bolim === "hisoblar") hisoblar();
    else bosh();
    window.scrollTo(0, 0);
  }

  qidiruv.addEventListener("input", () => (qidiruv.value.trim() ? qidir(qidiruv.value.trim()) : yonaltir()));
  window.addEventListener("hashchange", () => { qidiruv.value = ""; yonaltir(); });
  // Joriy sahifaga qayta bosilsa ham qidiruv natijasi yopilsin
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute("href") === (location.hash || "#/")) { qidiruv.value = ""; yonaltir(); }
  });
  yonaltir();
})();
