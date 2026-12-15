// Rendu et interactions de l'appli. Chargé par js/stockage.js une fois le profil et le contenu de la semaine installés (js/contenu.js).
function exId(d, i) { return d.id + "-" + i; }
// Jour de flemme : le plan B du profil (pour Ben, une session de basse énergique de 45 min et plus) remplace la séance prévue
const BASS = PLANB ? PLANB.options : [];
function bassOf(id) { const m = (state.alt || {})[id]; return BASS.find(b => b.min === m) || null; }
function dayDone(id) { const d = DAYS.find(x => x.id === id); return !!bassOf(id) || (d.ex.length > 0 && d.ex.every((_, i) => state.checks[exId(d, i)])); }
// XP de la journée : 15 XP par exercice coché, plus le bonus quand la séance est complète ; un plan B vaut la séance complète
function dayXp(d) {
  if (bassOf(d.id) || dayDone(d.id)) return dayFullXp(d);
  return d.ex.filter((_, i) => state.checks[exId(d, i)]).length * EX_XP;
}
function questDone(q) { return q.auto ? q.auto() : !!state.quests[q.id]; }

const pad = n => String(n).padStart(2, "0");
const now = new Date();
const todayIso = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
const SHORT = ["L", "M", "M", "J", "V", "S", "D"];
// Jour affiché sur mobile : aujourd'hui pendant la semaine, sinon lundi (avant) ou dimanche (après)
let focusId = (DAYS.find(d => d.iso === todayIso) || (todayIso < DAYS[0].iso ? DAYS[0] : DAYS[DAYS.length - 1])).id;
let tab = "prog";
try { tab = localStorage.getItem(KEY + "-tab") || "prog"; } catch (e) {}

function renderDays() {
  const L = state.lvl === "I" ? 3 : 2;
  document.getElementById("daypick").innerHTML = DAYS.map((d, i) =>
    `<button type="button" id="pick-${d.id}" data-day="${d.id}" aria-pressed="${d.id === focusId}" class="${dayDone(d.id) ? "ok" : ""}${d.iso === todayIso ? " is-today" : ""}">${SHORT[i]}<i>${d.iso === todayIso ? "auj." : d.iso.slice(8)}</i></button>`).join("");
  document.getElementById("days").innerHTML = DAYS.map(d => {
    const done = d.ex.filter((_, i) => state.checks[exId(d, i)]).length;
    const bass = bassOf(d.id), full = (d.ex.length > 0 && done === d.ex.length) || !!bass;
    if (!d.ex.length) return `<section class="day rest${d.iso === todayIso ? " today" : ""}${d.id === focusId ? " focus" : ""}" aria-labelledby="h-${d.id}">
      <div class="day-head"><span class="day-date">${d.iso === todayIso ? "Aujourd'hui" : d.date}</span><h3 id="h-${d.id}">${d.title}</h3><span class="pill">Repos</span></div>
      <div class="day-note">${d.note || ""}</div></section>`;
    const kc = b => b.kcal ? `<i>≈ ${b.kcal} kcal</i>` : "";
    return `<section class="day${d.iso === todayIso ? " today" : ""}${d.id === focusId ? " focus" : ""}" aria-labelledby="h-${d.id}">
      <div class="day-head">
        <span class="day-date">${d.iso === todayIso ? "Aujourd'hui" : d.date}</span>
        <h3 id="h-${d.id}">${d.title}</h3>
        <span class="pill${full ? " ok" : ""}">${bass ? (PLANB.court || "Plan B") + " · +" + dayFullXp(d) + " XP" : full ? "Séance validée · +" + dayFullXp(d) + " XP" : done + "/" + d.ex.length + " · " + dayXp(d) + "/" + dayFullXp(d) + " XP"}</span>
      </div>
      <div class="day-note">${d.note}</div>
      ${PLANB ? `<div class="alt${bass ? " on" : ""}"><span class="alt-q">${bass ? `Séance remplacée par ton plan B (${PLANB.label.toLowerCase()}${BASS.length > 1 ? ", " + bass.label : ""}${bass.kcal ? ", ≈ " + bass.kcal + " kcal" : ""}). Bien joué quand même !` : `Pas la motivation ? ${PLANB.label} remplace la séance :`}</span>
        <div class="seg alt-seg" role="group" aria-label="${PLANB.label} à la place">${BASS.map(b =>
          `<button type="button" id="alt-${d.id}-${b.min}" data-alt="${b.min}" data-altday="${d.id}" aria-pressed="${!!bass && bass.min === b.min}">${b.label}${kc(b)}</button>`).join("")}</div></div>` : ""}
      ${full && !bass ? avisSeance(d) : ""}
      <table class="ex-table${bass ? " swapped" : ""}">
        <thead><tr><th></th><th>Exercice</th><th>Séries × reps</th><th>Repos</th></tr></thead>
        <tbody>${d.ex.map((e, i) => {
          const id = exId(d, i), on = !!state.checks[id];
          return `<tr class="${on ? "is-done" : ""}">
            <td class="chk"><input type="checkbox" id="c-${id}" data-ex="${id}" ${on ? "checked" : ""} aria-label="${e[0]} fait"></td>
            <td class="ex"><label for="c-${id}"><span class="ex-name">${e[0]}</span><span class="ex-tip">${e[1]}</span></label>${e[5] ? `<a class="ex-link" href="${imgUrl(e[5])}" target="_blank" rel="noopener">Voir des schémas ↗</a>` : ""}</td>
            <td class="num sets">${e[L]}</td>
            <td class="num">${e[4] === "—" ? "—" : "repos " + e[4]}</td>
          </tr>`;
        }).join("")}</tbody>
      </table>
    </section>`;
  }).join("");
}

function computeXp() {
  return DAYS.reduce((s, d) => s + dayXp(d) + foodDayXp(d.id), 0) + QUESTS.reduce((s, q) => s + (questDone(q) ? q.xp : 0), 0);
}

function renderProgress() {
  const xp = computeXp(), pct = x => Math.min(100, x / MAX_XP * 100);
  document.getElementById("xp").innerHTML = `${xp}<small>/ ${MAX_XP} XP</small>`;
  const bar = document.getElementById("bar");
  bar.setAttribute("aria-valuenow", xp); bar.setAttribute("aria-valuemax", MAX_XP);
  bar.innerHTML = `<div class="bar-fill" style="width:${pct(xp)}%"></div>`;
  document.getElementById("bar-labels").innerHTML = TIERS.map(t => `<span class="${palierAtteint(t) ? "won" : ""}">${t.name}${palierAtteint(t) ? " ✓" : ""}</span>`).join("");
  const next = TIERS.find(t => !palierAtteint(t));
  document.getElementById("xp-next").innerHTML = next ? `Prochain palier : <b>${next.name}</b> · il te manque ${palierManque(next).join(", ")}` : `<b>Palier Or atteint</b>, semaine parfaite`;

  const doneCount = QUESTS.filter(questDone).length;
  const cnt = document.getElementById("q-count");
  cnt.textContent = doneCount + "/" + QUESTS.length; cnt.className = "count" + (doneCount ? " hot" : "");
  const qItem = q => {
    const done = questDone(q);
    const box = q.auto
      ? `<input type="checkbox" id="q-${q.id}" ${done ? "checked" : ""} disabled aria-label="${q.title}, validée automatiquement">`
      : `<input type="checkbox" id="q-${q.id}" data-quest="${q.id}" ${done ? "checked" : ""}>`;
    return `<li class="quest${done ? " done" : ""}">${box}
      <label for="q-${q.id}"><span class="q-title">${q.title}</span><span class="q-desc">${q.desc}${q.auto ? ' <span class="auto-tag">· auto</span>' : ""}</span></label>
      <span class="q-xp">+${q.xp}</span></li>`;
  };
  document.getElementById("quests").innerHTML = QUESTS.filter(q => !q.food).map(qItem).join("");
  document.getElementById("quests-food").innerHTML = QUESTS.filter(q => q.food).map(qItem).join("");
  document.getElementById("tiers").innerHTML = TIERS.map(t => {
    const won = palierAtteint(t), obj = t.goals().map(g => `${g.label} <span class="num">(${Math.min(g.have(), g.need)}/${g.need})</span>`).join(" + ");
    return `<div class="tier${won ? " won" : ""}"><b>${t.name}${won ? " ✓" : ""}</b><span><strong>${obj}</strong> · ${t.reward}</span></div>`;
  }).join("");
}

// Notifications : on compare ce qui est accompli avant et après chaque action
let achieved = null;
function snapshot() {
  return new Set([
    ...QUESTS.filter(questDone).map(q => "q:" + q.id),
    ...TIERS.filter(palierAtteint).map(t => "t:" + t.name),
    ...DAYS.filter(d => dayDone(d.id)).map(d => "d:" + d.id),
    ...DAYS.filter(d => foodDayDone(d.id)).map(d => "f:" + d.id),
  ]);
}
function notifyNew() {
  const cur = snapshot();
  if (achieved) {
    cur.forEach(k => {
      if (achieved.has(k)) return;
      const [type, id] = k.split(":");
      if (type === "q") { const q = QUESTS.find(x => x.id === id); toast("Quête accomplie", `${q.title} · +${q.xp} XP`, "★"); }
      if (type === "t") { const t = TIERS.find(x => x.name === id); toast(`Palier ${t.name} atteint`, `Récompense débloquée : ${t.reward}`, t.name[0]); }
      if (type === "f") { const d = DAYS.find(x => x.id === id); toast("Journée nutrition notée", `${d.date} · +${foodDayXp(d.id)} XP`, "✓"); }
      if (type === "d") { const d = DAYS.find(x => x.id === id); toast("Séance validée", `${d.title} · +${dayFullXp(d)} XP`, "✓"); }
    });
  }
  achieved = cur;
}
function toast(title, text, mark) {
  const el = document.createElement("div");
  el.className = "toast"; el.setAttribute("role", "status");
  el.innerHTML = `<div class="medal" aria-hidden="true">${mark}</div><strong></strong><span></span>`;
  el.querySelector("strong").textContent = title; el.querySelector("span").textContent = text;
  document.getElementById("toasts").appendChild(el);
  try { navigator.vibrate && navigator.vibrate([60, 40, 60]); } catch (e) {}
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 350); }, 3800);
}

const eur = n => n.toFixed(2).replace('.', ',').replace(',00', '') + ' €';
function renderFood() {
  const d = DAYS.find(x => x.id === focusId), i = DAYS.indexOf(d);
  document.getElementById("food-pick").innerHTML = DAYS.map((x, k) =>
    `<button type="button" id="fpick-${x.id}" data-day="${x.id}" aria-pressed="${x.id === focusId}" class="${foodDayDone(x.id) ? "ok" : ""}${x.iso === todayIso ? " is-today" : ""}">${SHORT[k]}<i>${x.iso === todayIso ? "auj." : x.iso.slice(8)}</i></button>`).join("");
  const sport = d.cardio !== undefined ? d.cardio : (d.id === "mer" || d.id === "dim");
  document.getElementById("food-day").innerHTML = `
    <div class="day-head" style="padding:0"><span class="day-date">${d.iso === todayIso ? "Aujourd'hui" : d.date}</span><h3>Ma journée</h3>
      <span class="pill${foodDayDone(d.id) ? " ok" : ""}">${foodDayXp(d.id)}/${FOOD_DAY_XP} XP</span></div>
    <ul class="checklist">${FOOD_DAILY.map(f => {
      if (f.type === "compteur") {
        const n = state.food.water[d.id] || 0;
        return `<li class="water${n >= f.max ? " done" : ""}"><div><span class="ex-name">${f.label}</span><span class="ex-tip">${sport ? f.bonus + " (" + d.title.toLowerCase() + " aujourd'hui)" : f.bonus}</span></div>
          <div class="glasses" role="group" aria-label="Verres d'eau bus">${Array.from({ length: f.max }, (_, k) =>
            `<button type="button" class="glass${k < n ? " full" : ""}" data-water="${k + 1}" aria-label="${k + 1} verre${k ? "s" : ""}"></button>`).join("")}<span class="num">${n}/${f.max}</span></div></li>`;
      }
      if (f.type === "repas") {
        const c = mealChoice(d.id, f);
        return `<li class="meal"><div class="meal-head"><span class="ex-name">${f.label}</span><span class="q-xp">${c ? (c.sain === false ? "0 XP" : "+" + f.xp) : "+" + f.xp}</span></div>
          <div class="seg meal-seg" role="group" aria-label="${f.label}">${f.options.map(o =>
            `<button type="button" id="m-${d.id}-${f.id}-${o.id}" data-meal="${f.id}" data-opt="${o.id}" aria-pressed="${c && c.id === o.id}" class="${o.sain === false ? "out" : ""}">${o.label}</button>`).join("")}</div>
          ${c && c.sain === false ? `<span class="ex-tip">Pas grave : reprends au repas suivant.</span>` : ""}</li>`;
      }
      const id = d.id + "-" + f.id, on = !!state.food.daily[id];
      return `<li class="${on ? "done" : ""}"><input type="checkbox" id="f-${id}" data-food="${id}" ${on ? "checked" : ""}><label for="f-${id}" class="ex-name">${f.label}</label><span class="q-xp">+${f.xp}</span></li>`;
    }).join("")}</ul>`;
  const S = NUTRI.batch_cooking.sessions;
  document.getElementById("batch-sub").textContent = S.length ? S.length + " recettes · " + S[0].parts + " parts" : "";
  document.getElementById("batch-rule").textContent = NUTRI.batch_cooking.principe;
  const next = typeof NUTRI_NEXT !== "undefined" && NUTRI_NEXT ? NUTRI_NEXT : null;
  const curPick = pickedBatch(NUTRI, "");
  document.getElementById("batch").innerHTML = S.map((s, k) => recipeCard(s, k, true, curPick.includes(k))).join("");
  // Le vendredi, la semaine prochaine arrive (data/prochaine.js) : ses recettes et ses courses passent devant
  const nw = document.getElementById("next-week");
  if (nw) {
    nw.hidden = !next;
    if (next) {
      const np = pickedBatch(next, "n");
      document.getElementById("next-sub").textContent = next.dates || "";
      document.getElementById("next-batch").innerHTML = next.batch_cooking.sessions.map((s, k) => recipeCard(s, k, false, np.includes(k))).join("");
    }
  }
  // Courses : uniquement les recettes choisies, groupées par recette pour étaler les achats
  const N = next || NUTRI, pre = next ? "n" : "", R = N.batch_cooking.sessions, chosen = pickedBatch(N, pre);
  const ct = document.getElementById("courses-title"); if (ct) ct.textContent = next ? "Courses de la semaine prochaine" : "Courses";
  document.getElementById("pick").innerHTML = R.map((s, k) =>
    `<button type="button" id="p-${pre}${k}" data-pick="${pre}${k}" aria-pressed="${chosen.includes(k)}"><b>${s.recette}</b><i>${s.jour} · ≈ ${eur(s.prix_total_eur)}</i></button>`).join("");
  // Ingrédients des recettes choisies additionnés (un doublon = une seule ligne), rangés par rayon
  let all = 0, got = 0, spent = 0, total = 0;
  const merged = {}, short = r => r.split(/,| à | aux /)[0];
  chosen.forEach(k => {
    const s = R[k]; total += s.prix_total_eur || 0;
    (s.courses || s.ingredients.map(x => ({ produit: x }))).forEach(c => {
      const name = c.produit || c.item, id = (name + "|" + (c.unite || "")).toLowerCase();
      const m = merged[id] || (merged[id] = { name, unite: c.unite || "", qte: 0, noQ: true, prix: 0, rayon: c.rayon || "Autres", from: [],
        key: pre + "c-" + id.normalize("NFD").replace(/[^a-z0-9]+/g, "-") });
      if (c.qte != null) { m.qte += c.qte; m.noQ = false; }
      m.prix += c.prix_eur || 0; m.from.push(short(s.recette));
    });
  });
  const qty = m => m.noQ ? "" : !m.unite ? "× " + m.qte : m.unite === "g" && m.qte >= 1000 ? (m.qte / 1000).toLocaleString("fr-FR") + " kg"
    : m.qte + " " + m.unite + (m.qte > 1 && !["g", "ml"].includes(m.unite) ? "s" : "");
  const RAYONS = ["Fruits et légumes", "Viande et frais", "Surgelés", "Épicerie"];
  const byRayon = {}; Object.values(merged).forEach(m => (byRayon[m.rayon] = byRayon[m.rayon] || []).push(m));
  const groups = Object.keys(byRayon).sort((a, b) => (RAYONS.indexOf(a) + 99) % 99 - (RAYONS.indexOf(b) + 99) % 99).map(r =>
    `<div class="c-group"><div class="eyebrow">${r}</div><ul class="checklist courses">${byRayon[r].map(m => {
      const on = !!state.food.courses[m.key]; all++; if (on) { got++; spent += m.prix; }
      return `<li class="${on ? "done" : ""}"><input type="checkbox" id="s-${m.key}" data-course="${m.key}" ${on ? "checked" : ""}><label for="s-${m.key}">${m.name}${qty(m) ? ` <b class="c-qty">${qty(m)}</b>` : ""}${m.from.length > 1 ? `<span class="ex-tip">${m.from.join(" + ")}</span>` : ""}</label>${m.prix ? `<span class="c-price">${eur(m.prix)}</span>` : ""}</li>`;
    }).join("")}</ul></div>`);
  document.getElementById("courses").innerHTML = groups.length ? groups.join("") : `<p class="rules">${R.length ? "Choisis au moins une recette au-dessus." : "Ta liste de courses arrivera avec tes recettes."}</p>`;
  document.getElementById("courses-count").textContent = got + "/" + all;
  document.getElementById("budget").innerHTML = `<div class="budget-row"><span>Recettes choisies (${chosen.length}/${R.length})</span><b>≈ ${eur(total)}</b></div>
    <div class="budget-row"><span>Déjà acheté</span><b>≈ ${eur(spent)}</b></div><div class="budget-row"><span>Reste à acheter</span><b>≈ ${eur(Math.max(0, total - spent))}</b></div>
    ${N.budget ? `<p class="rules">${N.budget.note} ${N.budget.principe}.</p>` : ""}`;
}
function recipeCard(s, k, withCheck, picked) {
    const on = withCheck && !!state.food.batch[k];
    return `<details class="recipe${on ? " done" : ""}${picked ? "" : " off"}">
      <summary><span class="day-date">${s.jour}${picked ? "" : " · pas choisie"}</span><span class="r-name">${s.recette}</span>
        <span class="r-meta">${s.parts} parts · ${s.kcal_part} kcal · ${s.proteines_part_g} g prot. · ${s.temps}</span>${s.prix_part_eur ? `<span class="r-price">≈ ${eur(s.prix_part_eur)} la part · ${eur(s.prix_total_eur)} la recette</span>` : ""}</summary>
      <div class="r-body">
        <div><div class="eyebrow">Ingrédients</div><ul>${s.ingredients.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div><div class="eyebrow">Étapes</div><ol>${s.etapes.map(x => `<li>${x}</li>`).join("")}</ol></div>
        <div class="r-actions"><a class="ex-link" href="${s.image}" target="_blank" rel="noopener">Voir des photos ↗</a>
          ${withCheck ? `<label class="r-check"><input type="checkbox" id="b-${k}" data-batch="${k}" ${on ? "checked" : ""}> Batch fait</label>` : ""}</div>
      </div></details>`;
}
function renderLevel() { document.querySelectorAll(".level button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lvl === state.lvl))); }
function renderTab() {
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
  document.getElementById("view-prog").hidden = tab !== "prog";
  document.getElementById("view-quests").hidden = tab !== "quests";
  document.getElementById("view-food").hidden = tab !== "food";
  document.getElementById("view-profil").hidden = tab !== "profil";
  if (tab === "profil") renderProfil();
  document.getElementById("view-title").textContent = { prog: "Ta séance", quests: "Tes quêtes", food: "Ta nutrition", profil: "Ton profil" }[tab];
  document.querySelector(".level").hidden = tab !== "prog";
}
function renderMarcel() {
  const d = DAYS.find(x => x.iso === todayIso);
  const next = TIERS.find(t => !palierAtteint(t));
  let msg;
  const first = DAYS.find(x => x.ex.length) || DAYS[0];
  if (todayIso < DAYS[0].iso) msg = `Bonjour ${PRENOM} ! On commence ${new Date(first.iso + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long" })} avec : ${first.title.toLowerCase()}. Repose-toi bien d'ici là.`;
  else if (!d) msg = `Bravo pour cette semaine, ${PRENOM}. Je prépare la suivante à partir de tes résultats.`;
  else if (!d.ex.length) msg = `Bonjour ${PRENOM} ! Aujourd'hui c'est repos. Profites-en pour bien récupérer.`;
  else if (dayDone(d.id)) msg = `Séance du jour bouclée, chapeau ! ${next ? "Pour le palier " + next.name + ", il te manque " + palierManque(next).join(", ") + "." : "Palier Or en poche."}`;
  else msg = `Bonjour ${PRENOM} ! Aujourd'hui : ${d.title.toLowerCase()}. On s'y met ?`;
  if (tab === "prog" && PROG_DEMARRAGE) msg += " C'est ton programme de démarrage : le vrai arrive dimanche soir.";
  if (tab === "prog" && bilanOuvert() && !bilanFait()) msg += BILAN ? " Mes propositions pour la semaine prochaine t'attendent dans ton bilan, juste en dessous." : " Ton bilan de la semaine t'attend juste en dessous : dis-moi comment ça s'est passé.";
  if (tab === "food") { const i = Math.max(0, DAYS.findIndex(x => x.id === focusId)); const A = NUTRI.astuces_marcel || []; if (A.length) msg = "Astuce du jour : " + A[i % A.length]; }
  document.getElementById("marcel").textContent = msg;
}
function renderAll(silent) { renderLevel(); renderTab(); renderDays(); renderBilan(); renderFood(); renderRecords(); renderProgress(); renderMarcel(); if (silent) achieved = snapshot(); else notifyNew(); }

document.querySelector(".level").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  state.lvl = b.dataset.lvl; save(); renderLevel(); renderDays();
});
document.querySelector(".tabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  tab = b.dataset.tab; try { localStorage.setItem(KEY + "-tab", tab); } catch (err) {} renderTab(); renderMarcel(); window.scrollTo(0, 0);
});
document.getElementById("daypick").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  focusId = b.dataset.day; renderDays(); renderFood(); document.getElementById("pick-" + focusId)?.focus();
});
document.getElementById("days").addEventListener("click", e => {
  const b = e.target.closest("[data-alt]"); if (!b) return;
  const id = b.dataset.altday, m = +b.dataset.alt; state.alt = state.alt || {};
  state.alt[id] = state.alt[id] === m ? null : m;
  save(); renderDays(); renderBilan(); renderProgress(); renderMarcel(); notifyNew();
  document.getElementById(b.id)?.focus();
});
document.getElementById("days").addEventListener("change", e => {
  const id = e.target.dataset.ex; if (!id) return;
  state.checks[id] = e.target.checked; save(); renderDays(); renderBilan(); renderProgress(); renderMarcel(); notifyNew();
  document.getElementById("c-" + id)?.focus();
});
document.getElementById("view-quests").addEventListener("change", e => {
  const id = e.target.dataset.quest; if (!id) return;
  state.quests[id] = e.target.checked; save(); renderProgress(); notifyNew();
  document.getElementById("q-" + id)?.focus();
});
// Records de fin de semaine : définis par le programme (pour Ben : pompes, rowing sous une table, planche)
function renderRecords() {
  document.getElementById("records").innerHTML = RECORDS.map(r =>
    `<label for="rec-${r.id}">${r.label}<input id="rec-${r.id}" data-rec="${r.id}" inputmode="numeric" placeholder="${r.unit || ""}" value="${String(state.records[r.id] || "").replace(/"/g, "&quot;")}"></label>`).join("");
  document.getElementById("records-note").textContent = RECORDS_NOTE;
  document.getElementById("records-panel").hidden = !RECORDS.length;
}
document.getElementById("records").addEventListener("input", e => {
  const k = e.target.dataset.rec; if (!k) return;
  state.records[k] = e.target.value; save(); renderProgress(); notifyNew();
});
document.getElementById("view-food").addEventListener("click", e => {
  const pick = e.target.closest("[data-day]");
  if (pick) { focusId = pick.dataset.day; renderFood(); renderDays(); renderMarcel(); document.getElementById("fpick-" + focusId)?.focus(); return; }
  const pk = e.target.closest("[data-pick]");
  if (pk) { const key = pk.dataset.pick; state.food.pick[key] = state.food.pick[key] === false; afterFood(); document.getElementById("p-" + key)?.focus(); return; }
  const m = e.target.closest("[data-meal]");
  if (m) { const key = focusId + "-" + m.dataset.meal; state.food.daily[key] = state.food.daily[key] === m.dataset.opt ? null : m.dataset.opt; if (state.food.daily[key] === "batch") batchAuto(); const sel = "#" + m.id; afterFood(); document.querySelector(sel)?.focus(); return; }
  const w = e.target.closest("[data-water]");
  if (w) { const n = +w.dataset.water, cur = state.food.water[focusId] || 0; state.food.water[focusId] = cur === n ? n - 1 : n; afterFood(); document.querySelector(`[data-water="${n}"]`)?.focus(); }
});
document.getElementById("view-food").addEventListener("change", e => {
  const el = e.target, ds = el.dataset;
  if (ds.food) state.food.daily[ds.food] = el.checked;
  else if (ds.batch) state.food.batch[ds.batch] = el.checked;
  else if (ds.course) state.food.courses[ds.course] = el.checked;
  else return;
  const openIdx = [...document.querySelectorAll("#batch details")].map(x => x.open);
  afterFood();
  document.querySelectorAll("#batch details").forEach((x, k) => x.open = openIdx[k]);
  document.getElementById(el.id)?.focus();
});
// Une part de batch notée à un repas suppose une recette cuisinée : on coche la prochaine recette choisie
// (une par tranche de parts mangées), sauf celles que la personne a elle-même décochées
function batchAuto() {
  const S = NUTRI.batch_cooking.sessions; if (!S.length) return;
  const parts = S[0].parts || 4, choisies = pickedBatch(NUTRI, "");
  const mangees = Object.values(state.food.daily).filter(v => v === "batch").length;
  const faites = choisies.filter(i => state.food.batch[i]).length;
  if (faites >= Math.min(choisies.length, Math.ceil(mangees / parts))) return;
  const i = choisies.find(k => state.food.batch[k] === undefined); if (i === undefined) return;
  state.food.batch[i] = true;
  toast("Batch noté", `${S[i].recette.split(/,| : /)[0]} cochée comme cuisinée. Décoche-la si ce n'est pas la bonne.`, "✓");
}
function afterFood() { save(); renderFood(); renderProgress(); notifyNew(); }

// Choix de Marcel pour la semaine (data/refectory.js, rempli le dimanche)
function renderRefectPicks() {
  const box = document.getElementById("refect-picks");
  const P = REFECTORY_ON && typeof REFECT_PICKS !== "undefined" ? REFECT_PICKS : null;
  const panel = document.getElementById("refectory");
  if (!P || !P.jours || !P.jours.length) { panel.hidden = true; return; }
  panel.hidden = false;
  const h = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = new Date().toLocaleDateString("sv-SE");
  const label = d => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  const info = c => [c.kcal ? c.kcal + " kcal" : "", c.proteines ? c.proteines + " g de protéines" : "", c.prix ? c.prix.toFixed(2).replace(".", ",") + " €" : ""].filter(Boolean).join(" · ");
  box.innerHTML = `<p class="rules">D'après le menu de ton compte, mis à jour le dimanche.</p><ul class="picks">` +
    P.jours.map(j => `<li class="${j.date === today ? "today" : ""}"><span class="pick-day">${label(j.date)}${j.note ? " · " + h(j.note) : ""}${j.date === today ? " · aujourd'hui" : ""}</span>` +
      j.choix.map((c, k) => `<span class="pick">${k + 1}. <b>${h(c.nom)}</b><span class="ex-tip">${h([info(c), c.pourquoi].filter(Boolean).join(" · "))}</span></span>`).join("") + `</li>`).join("") + `</ul>`;
  box.hidden = false;
}
renderRefectPicks();
const resetBtn = document.getElementById("reset");
let armed = false;
resetBtn.addEventListener("click", () => {
  if (!armed) { armed = true; resetBtn.textContent = "Confirmer la remise à zéro"; resetBtn.classList.add("warn");
    setTimeout(() => { armed = false; resetBtn.textContent = "Remettre à zéro"; resetBtn.classList.remove("warn"); }, 4000); return; }
  state = { lvl: state.lvl, checks: {}, quests: {}, records: {}, alt: {}, food: emptyFood(), bilan: emptyBilan() }; save(); renderFood();
  armed = false; resetBtn.textContent = "Remettre à zéro"; resetBtn.classList.remove("warn"); renderAll(true);
});
document.getElementById("plate-rule").textContent = NUTRI.regle_assiette || "";
document.getElementById("week-label").textContent = WEEK_LABEL;
initBilan();
// Ouverture depuis la notification « recettes prêtes » : onglet Nutrition, recettes à venir (ou celles de la semaine) à l'écran
if (/[?&]recettes\b/.test(location.search)) {
  history.replaceState(null, "", location.pathname);
  tab = "food";
  setTimeout(() => {
    const nw = document.getElementById("next-week"), el = nw && !nw.hidden ? nw : document.getElementById("batch"), band = document.querySelector(".xpband");
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (band ? band.offsetHeight : 0) - 12, behavior: "smooth" });
  }, 300);
}
renderAll(true);
loadProgress();
rafraichirAbonnement();
