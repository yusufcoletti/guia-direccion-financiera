{
const D = window.DF;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TEMAS = ["t1","t2","t3","t4","fl","t5","t6","t7","t8"];
const PAGE_OF = {t1:"tema1",t2:"tema2",t3:"tema3",t4:"tema4",t5:"tema5",t6:"tema6",t7:"tema7",t8:"tema8",fl:"flujos"};
const SHORT = {t1:"Tema 1",t2:"Tema 2",t3:"Tema 3",t4:"Tema 4",t5:"Tema 5",t6:"Tema 6",t7:"Tema 7",t8:"Tema 8",fl:"Flujos"};

/* ---------- estado guardado ---------- */
const KEY = "df2-guia-v1";
let S = {read:{}, q:{}, vf:{}, fc:{}, plan:{}, day:{}, pr:{}, calc:{}};
try { const j = JSON.parse(localStorage.getItem(KEY) || "null"); if (j && typeof j === "object") S = Object.assign(S, j); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} refresh(); };

/* ---------- utilidades numéricas ---------- */
const nf = (x, d = 2) => Number.isFinite(x) ? (x + 0).toLocaleString("es-ES", {minimumFractionDigits:d, maximumFractionDigits:d}) : "–";
const pc = (x, d = 2) => nf(x, d) + " %";
const eu = (x, d = 2) => nf(x, d) + " €";
const rr = (a, b, s) => { const n = Math.max(0, Math.round((b - a) / s)); return Math.round((a + s * Math.floor(Math.random() * (n + 1))) * 1e6) / 1e6 + 0; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const ann = (n, r) => (1 - Math.pow(1 + r, -n)) / r;
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function parseNum(v, big) {
  let s = String(v).trim().replace(/\s/g, "").replace(/[%€]/g, "");
  if (!s) return NaN;
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (big && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  return parseFloat(s);
}

/* ---------- fórmulas ---------- */
function renderTex(el) {
  const t = el.dataset.t || el.textContent;
  el.dataset.t = t;
  if (window.katex) { try { window.katex.render(t, el, {displayMode:true, throwOnError:false}); return; } catch (e) {} }
  el.classList.add("raw");
  el.innerHTML = '<span class="src">' + esc(t) + "</span>";
}
const texHTML = t => '<div class="tx" data-t="' + esc(t) + '"></div>';
const texIn = root => root.querySelectorAll(".tx:not([data-done])").forEach(el => { el.dataset.done = "1"; renderTex(el); });

/* ---------- apartados estudiados ---------- */
$$(".sec[data-id]").forEach(sec => {
  const b = document.createElement("button");
  b.className = "btn sm ghost donebtn";
  b.type = "button";
  sec.appendChild(b);
  b.addEventListener("click", () => { const id = sec.dataset.id; S.read[id] = !S.read[id]; save(); });
});
const secsOf = t => $$('.sec[data-id^="' + t + '-"]');
const readPct = t => { const s = secsOf(t); return s.length ? s.filter(x => S.read[x.dataset.id]).length / s.length : 0; };
function testStat(t) {
  let a = 0, c = 0;
  D.Q.forEach((q, i) => { if ((!t || q[0] === t) && S.q[i]) { a += S.q[i].a; c += S.q[i].c; } });
  return {a, c, p: a ? c / a : null};
}

/* ---------- cuenta atrás ---------- */
function countdown() {
  const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const n = $("#cdN"), u = $("#cdU"), m = $("#mDays"), f = $("#exDate");
  $("#cd").classList.remove("hide");
  if (!f.dataset.on) { f.dataset.on = 1; f.value = S.fecha || ""; f.addEventListener("change", () => { S.fecha = f.value; save(); countdown(); }); }
  const p = /^(\d{4})-(\d\d)-(\d\d)$/.exec(S.fecha || "");
  if (!p) { n.textContent = "8"; u.textContent = "temas entran en el examen final"; m.textContent = ""; return; }
  const days = Math.round((new Date(+p[1], +p[2] - 1, +p[3]) - today) / 86400000);
  if (days > 1) { n.textContent = days; u.textContent = "días para el examen"; m.innerHTML = "Examen en <strong>" + days + " días</strong>"; }
  else if (days === 1) { n.textContent = "1"; u.textContent = "día para el examen"; m.innerHTML = "Examen <strong>mañana</strong>"; }
  else if (days === 0) { n.textContent = "Hoy"; u.textContent = "es el examen"; m.innerHTML = "<strong>Examen hoy</strong>"; }
  else { $("#cd").classList.add("hide"); m.textContent = ""; }
}

/* ---------- refresco general ---------- */
function refresh() {
  $$(".sec[data-id]").forEach(sec => {
    const on = !!S.read[sec.dataset.id];
    sec.classList.toggle("done", on);
    const b = sec.querySelector(".donebtn");
    if (b) b.textContent = on ? "Estudiado (pulsa para desmarcar)" : "Marcar como estudiado";
  });
  let tot = 0, rd = 0;
  TEMAS.forEach(t => {
    const s = secsOf(t), r = s.filter(x => S.read[x.dataset.id]).length;
    tot += s.length; rd += r;
    const pr = $("#pr-" + t), bar = $("#bar-" + t);
    if (pr) pr.textContent = r + " de " + s.length + " apartados estudiados";
    if (bar) bar.style.width = (s.length ? 100 * r / s.length : 0) + "%";
  });
  $("#mTeo").textContent = Math.round(tot ? 100 * rd / tot : 0) + " %";
  const ts = testStat();
  $("#mTest").textContent = ts.p === null ? "–" : Math.round(100 * ts.p) + " %";
  $("#board").innerHTML = '<h3 style="margin:0;color:#fff">Tu progreso</h3>' + TEMAS.map(t => {
    const p = readPct(t), st = testStat(t);
    const tp = st.p === null ? "sin test" : "test " + Math.round(100 * st.p) + " % (" + st.a + ")";
    return '<a class="trow" href="#' + PAGE_OF[t] + '"><span class="t">' + esc(D.temas[t]) + '</span><span class="pct">' + Math.round(100 * p) + ' %</span><span class="meter"><i style="width:' + 100 * p + '%"></i></span><span class="meter okb"><i style="width:' + (st.p === null ? 0 : 100 * st.p) + '%"></i></span><span class="s">' + secsOf(t).filter(x => S.read[x.dataset.id]).length + " de " + secsOf(t).length + " apartados · " + tp + "</span></a>";
  }).join("") + '<p class="small" style="margin:0;color:#ecd6c9">Barra clara: teoría estudiada. Barra verde: acierto en test.</p>';
  const next = TEMAS.find(t => readPct(t) < 1);
  $("#goNext").setAttribute("href", "#" + (next ? PAGE_OF[next] : "test"));
  $("#goNext").textContent = next ? "Seguir con " + SHORT[next] : "Hacer test";
  const done = Object.values(S.pr).reduce((a, b) => a + (b.ok || 0), 0);
  $("#prPr").textContent = done + (done === 1 ? " ejercicio resuelto" : " ejercicios resueltos");
  renderTestStats();
}

/* ---------- checklists ---------- */
const PLAN = [
 ["g1","Acciones (tema 2): ejercicios 15, 16 y 17. Es el problema que más se ha repetido"],
 ["g2","Proyecto, flujos y VAN (tema 4): ejercicios 20, 21 y 22"],
 ["g3","Carteras y CAPM (tema 5): ejercicios 1, 3 y 4"],
 ["g4","CMPC, VAA y Modigliani-Miller (temas 7 y 8): ejercicios 10, 12 y 9"],
 ["g5","Cortos de la primera parte: Fisher (14), bonos (18), VAN y TIR (19), renovación (23) y CAE (24)"],
 ["g6","Si te sobra tiempo: ejercicios 2, 5, 6, 7, 8, 11, 13 y del 25 al 29"],
 ["g8","Teoría que cae en el test: temas 1 y 3, y los apartados 2.2 y 2.5"],
 ["g7","Dos simulacros de test y lectura del resumen final"]];
const DAY = [
 ["d1","Calculadora con pilas, y saber hacer potencias negativas como 1,07^−5"],
 ["d2","Escribir el formulario en el borrador nada más empezar"],
 ["d3","Práctico en orden: tasa, flujos del caso base, préstamo y ahorros fiscales, VAA o CMPC, conclusión"],
 ["d4","Escribir la fórmula antes de sustituir: puntúa aunque falle la cuenta"],
 ["d5","Si te atascas en un apartado, supón un dato razonable y sigue"],
 ["d6","Antes de entregar: signos, unidades y una conclusión por apartado"]];
function checklist(box, items, store) {
  box.innerHTML = items.map(([id, t]) => '<label class="check' + (S[store][id] ? " done" : "") + '"><input type="checkbox" id="ck-' + id + '"' + (S[store][id] ? " checked" : "") + "><span>" + esc(t) + "</span></label>").join("");
  items.forEach(([id]) => $("#ck-" + id).addEventListener("change", e => { S[store][id] = e.target.checked; e.target.parentNode.classList.toggle("done", e.target.checked); save(); }));
}
checklist($("#plan"), PLAN, "plan");
checklist($("#dayList"), DAY, "day");

$("#tools").innerHTML = [
 ["#ejercicios","Ejercicios completos",(window.CASOS || []).length + " ejercicios largos de la relación y de exámenes reales, con la teoría de cada apartado y preguntas de test intercaladas"],
 ["#formulario","Formulario",D.FORM.length + " fórmulas con modo memorizar"],
 ["#calculadoras","Calculadoras","11 calculadoras que enseñan los pasos con tus números"],
 ["#practica","Práctica","10 tipos de ejercicio con datos aleatorios y corrección automática"],
 ["#test","Test",D.Q.length + " preguntas, simulacro de examen y " + D.VF.length + " de verdadero o falso"],
 ["#flashcards","Flashcards",D.FC.length + " conceptos clave para repasar en voz alta"],
 ["#examen","Errores y examen","Trampas del práctico, estrategia del test y checklist del día"]
].map(([h, t, d]) => '<a class="card" style="text-decoration:none;color:inherit" href="' + h + '"><h3>' + t + '</h3><p class="muted" style="margin:0">' + esc(d) + "</p></a>").join("");

/* ---------- formulario ---------- */
let formT = "all";
function renderForm() {
  $("#formF").innerHTML = [["all","Todas"]].concat(TEMAS.map(t => [t, SHORT[t]])).map(([k, l]) => '<button class="chip" data-k="' + k + '" aria-pressed="' + (formT === k) + '">' + l + "</button>").join("");
  $("#formList").innerHTML = D.FORM.filter(f => formT === "all" || f[0] === formT).sort((a, b) => TEMAS.indexOf(a[0]) - TEMAS.indexOf(b[0])).map(f => '<div class="card"><span class="pill">' + SHORT[f[0]] + '</span><h4 style="margin-top:8px">' + esc(f[1]) + "</h4>" + texHTML(f[2]) + "</div>").join("");
  texIn($("#formList"));
}
$("#formF").addEventListener("click", e => { const b = e.target.closest("[data-k]"); if (b) { formT = b.dataset.k; renderForm(); } });
$("#memo").addEventListener("click", e => { const on = $("#formList").classList.toggle("memo"); e.currentTarget.setAttribute("aria-pressed", on); $$("#formList .tx").forEach(x => x.classList.remove("show")); });
$("#formList").addEventListener("click", e => { const t = e.target.closest(".tx"); if (t && $("#formList").classList.contains("memo")) t.classList.toggle("show"); });

/* ---------- motor de preguntas ---------- */
function record(i, ok) { const r = S.q[i] || {a:0, c:0}; r.a++; if (ok) r.c++; r.last = ok; S.q[i] = r; save(); }
function qCard(i, mode, num) {
  const q = D.Q[i], el = document.createElement("div");
  el.className = "q";
  const order = shuffle(q[2].map((_, k) => k));
  el.innerHTML = '<div class="meta">' + (num ? "Pregunta " + num + " · " : "") + esc(D.temas[q[0]]) + '</div><div class="stem">' + esc(q[1]) + '</div><div class="opts">' +
    order.map((k, j) => '<button type="button" class="opt" data-k="' + k + '"><span class="l">' + "abcd"[j] + ")</span><span>" + esc(q[2][k]) + "</span></button>").join("") + '</div><div class="fb"></div>';
  el.dataset.i = i;
  el.sel = null;
  const reveal = chosen => {
    el.querySelectorAll(".opt").forEach(b => { const k = +b.dataset.k; b.disabled = true; if (k === q[3]) b.classList.add("ok"); else if (k === chosen) b.classList.add("bad"); });
    const ok = chosen === q[3];
    el.querySelector(".fb").innerHTML = '<div class="expl ' + (chosen === null ? "" : ok ? "ok" : "bad") + '"><b>' + (chosen === null ? "En blanco." : ok ? "Correcto." : "Incorrecto.") + "</b> " + esc(q[4]) + "</div>";
  };
  el.reveal = reveal;
  el.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
    const k = +b.dataset.k;
    if (mode === "sim") {
      el.sel = el.sel === k ? null : k;
      el.querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", +x.dataset.k === el.sel));
    } else { reveal(k); record(i, k === q[3]); if (el.onDone) el.onDone(k === q[3]); }
  }));
  return el;
}
const idxOf = t => D.Q.map((q, i) => i).filter(i => !t || t === "all" || D.Q[i][0] === t);

/* mini test al final de cada tema */
$$(".quiz").forEach(box => {
  const t = box.dataset.tema;
  const draw = () => {
    box.innerHTML = "";
    shuffle(idxOf(t)).slice(0, 4).forEach((i, n) => box.appendChild(qCard(i, "inst", n + 1)));
    const r = document.createElement("div");
    r.className = "row"; r.style.marginTop = "14px";
    r.innerHTML = '<button class="btn sm" type="button">Otras 4 preguntas</button><a class="btn sm ghost" href="#test" data-mode="prac" data-tema="' + t + '">Practicar todo el tema</a>';
    r.querySelector("button").addEventListener("click", draw);
    box.appendChild(r);
  };
  draw();
});

/* ---------- página de test ---------- */
const T = {mode:"prac", tema:"all", sess:{a:0, c:0}};
const MODES = [["prac","Practicar"],["sim","Simulacro de examen"],["vf","Verdadero o falso"],["fail","Repasar falladas"]];
function renderTestStats() {
  const box = $("#tStats");
  if (!box) return;
  const all = testStat();
  $("#tStat").textContent = all.a ? all.a + " respuestas · " + Math.round(100 * all.p) + " % de acierto" : "Sin respuestas todavía";
  box.innerHTML = '<div class="row" style="justify-content:space-between"><h4 style="margin:0">Acierto por tema</h4><button class="btn sm ghost" type="button" id="tReset">Borrar estadísticas del test</button></div>' +
    TEMAS.map(t => { const s = testStat(t); return '<div style="display:grid;grid-template-columns:90px minmax(0,1fr) 120px;gap:10px;align-items:center;margin-top:8px"><span>' + SHORT[t] + '</span><span class="meter okb"><i style="width:' + (s.p === null ? 0 : 100 * s.p) + '%"></i></span><span class="small muted">' + (s.p === null ? "sin respuestas" : Math.round(100 * s.p) + " % de " + s.a) + "</span></div>"; }).join("");
  const rb = $("#tReset");
  rb.addEventListener("click", () => {
    if (rb.dataset.c) { S.q = {}; S.vf = {}; save(); } else { rb.dataset.c = "1"; rb.textContent = "Pulsa otra vez para borrar"; }
  });
}
function renderTestNav() {
  $("#tMode").innerHTML = MODES.map(([k, l]) => '<button class="chip" data-m="' + k + '" aria-pressed="' + (T.mode === k) + '">' + l + "</button>").join("");
  $("#tTema").innerHTML = [["all","Todos los temas"]].concat(TEMAS.map(t => [t, SHORT[t]])).map(([k, l]) => '<button class="chip" data-t="' + k + '" aria-pressed="' + (T.tema === k) + '">' + l + "</button>").join("");
}
$("#tMode").addEventListener("click", e => { const b = e.target.closest("[data-m]"); if (b) { T.mode = b.dataset.m; renderTest(); } });
$("#tTema").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { T.tema = b.dataset.t; renderTest(); } });
function pickNext(pool) {
  const unseen = pool.filter(i => !S.q[i]);
  if (unseen.length) return pick(unseen);
  const weak = pool.filter(i => S.q[i].last === false || S.q[i].c / S.q[i].a < 0.75);
  return pick(weak.length && Math.random() < 0.7 ? weak : pool);
}
function renderTest() {
  renderTestNav();
  const box = $("#tBox");
  box.innerHTML = "";
  T.sess = {a:0, c:0};
  if (T.mode === "prac" || T.mode === "fail") {
    let pool = idxOf(T.tema);
    if (T.mode === "fail") pool = pool.filter(i => S.q[i] && S.q[i].last === false);
    if (!pool.length) { box.innerHTML = '<div class="card"><p style="margin:0">No tienes preguntas falladas pendientes' + (T.tema === "all" ? "" : " en este tema") + ". Practica un poco más o elige otro tema.</p></div>"; return; }
    const info = document.createElement("p"); info.className = "muted"; box.appendChild(info);
    const slot = document.createElement("div"); box.appendChild(slot);
    const nx = document.createElement("div"); nx.className = "row"; nx.style.marginTop = "12px";
    nx.innerHTML = '<button class="btn" type="button">Siguiente pregunta</button>';
    box.appendChild(nx);
    let n = 0;
    const next = () => {
      if (T.mode === "fail") pool = pool.filter(i => S.q[i] && S.q[i].last === false);
      if (!pool.length) { slot.innerHTML = '<div class="card"><p style="margin:0">Has corregido todas las falladas.</p></div>'; nx.classList.add("hide"); return; }
      n++;
      slot.innerHTML = "";
      const c = qCard(T.mode === "fail" ? pick(pool) : pickNext(pool), "inst", n);
      c.onDone = ok => { T.sess.a++; if (ok) T.sess.c++; info.textContent = "En esta sesión: " + T.sess.c + " de " + T.sess.a + " correctas."; };
      slot.appendChild(c);
      info.textContent = T.sess.a ? "En esta sesión: " + T.sess.c + " de " + T.sess.a + " correctas." : "Responde y lee la explicación antes de pasar a la siguiente.";
    };
    nx.querySelector("button").addEventListener("click", () => { next(); slot.scrollIntoView({block:"start"}); });
    next();
  } else if (T.mode === "sim") {
    let ids;
    if (T.tema === "all") ids = shuffle(["t1","t2","t3","t4","t5","t6","t7","t8"]).slice(0, 5).map(t => pick(t === "t4" ? idxOf("t4").concat(idxOf("fl")) : idxOf(t)));
    else ids = shuffle(idxOf(T.tema)).slice(0, 5);
    box.innerHTML = '<div class="card"><p style="margin:0">5 preguntas de 1 punto. Cada fallo resta 0,25; en blanco, 0. Pulsa una opción para marcarla y otra vez para dejarla en blanco. Corrige al final.</p></div>';
    const cards = ids.map((i, n) => { const c = qCard(i, "sim", n + 1); box.appendChild(c); return c; });
    const r = document.createElement("div"); r.className = "row"; r.style.marginTop = "14px";
    r.innerHTML = '<button class="btn" type="button">Corregir</button>';
    box.appendChild(r);
    r.querySelector("button").addEventListener("click", () => {
      let ok = 0, bad = 0, blank = 0;
      cards.forEach(c => { const i = +c.dataset.i, s = c.sel; c.reveal(s); if (s === null) blank++; else { const g = s === D.Q[i][3]; if (g) ok++; else bad++; record(i, g); } });
      const score = ok - 0.25 * bad;
      const res = document.createElement("div"); res.className = "card"; res.style.marginTop = "14px";
      res.innerHTML = '<div class="score">' + nf(score, 2) + ' <span style="font-size:22px">/ 5</span></div><p>' + ok + " correctas, " + bad + " incorrectas, " + blank + " en blanco. " + (score >= 4 ? "Muy bien: así se saca nota." : score >= 2.5 ? "Aprobado en el test; repasa las explicaciones de las falladas." : "Repasa la teoría de los temas de las falladas y repite.") + '</p><button class="btn" type="button">Otro simulacro</button>';
      res.querySelector("button").addEventListener("click", () => { renderTest(); $("#tBox").scrollIntoView({block:"start"}); });
      r.replaceWith(res);
    });
  } else {
    const list = D.VF.map((v, i) => i).filter(i => T.tema === "all" || D.VF[i][0] === T.tema);
    const head = document.createElement("p"); head.className = "muted"; head.textContent = "Decide si cada afirmación es verdadera o falsa. Son las trampas típicas del test.";
    box.appendChild(head);
    const card = document.createElement("div"); card.className = "card"; box.appendChild(card);
    let a = 0, c = 0;
    card.innerHTML = shuffle(list).map(i => '<div class="vf" data-i="' + i + '"><div><span class="pill">' + SHORT[D.VF[i][0]] + "</span> " + esc(D.VF[i][1]) + '</div><div class="vfb"><button type="button" data-v="1">V</button><button type="button" data-v="0">F</button></div><div class="why hide"></div></div>').join("");
    card.addEventListener("click", e => {
      const b = e.target.closest("[data-v]"); if (!b) return;
      const row = b.closest(".vf"), i = +row.dataset.i;
      if (row.dataset.done) return;
      row.dataset.done = "1";
      const ans = b.dataset.v === "1", ok = ans === D.VF[i][2];
      b.classList.add(ok ? "ok" : "bad");
      if (!ok) row.querySelector('[data-v="' + (D.VF[i][2] ? 1 : 0) + '"]').classList.add("ok");
      const w = row.querySelector(".why"); w.classList.remove("hide");
      w.innerHTML = "<b>" + (D.VF[i][2] ? "Verdadera" : "Falsa") + ".</b> " + esc(D.VF[i][3]);
      a++; if (ok) c++; S.vf[i] = ok; save();
      head.textContent = c + " de " + a + " correctas.";
    });
  }
}

/* ---------- flashcards ---------- */
const F = {t:"all", queue:[], cur:null, back:false};
function fcBuild() {
  let ids = D.FC.map((x, i) => i).filter(i => F.t === "all" || F.t === "no" || D.FC[i][0] === F.t);
  if (F.t === "no") ids = ids.filter(i => S.fc[i] !== true);
  const unk = shuffle(ids.filter(i => S.fc[i] !== true)), kn = shuffle(ids.filter(i => S.fc[i] === true));
  F.queue = unk.concat(kn);
  F.cur = F.queue.shift();
  F.back = false;
  fcDraw();
}
function fcDraw() {
  $("#fcF").innerHTML = [["all","Todas"]].concat(TEMAS.map(t => [t, SHORT[t]]), [["no","Solo las que no sé"]]).map(([k, l]) => '<button class="chip" data-f="' + k + '" aria-pressed="' + (F.t === k) + '">' + l + "</button>").join("");
  const known = D.FC.filter((x, i) => S.fc[i] === true).length;
  $("#fcStat").textContent = "Sabes " + known + " de " + D.FC.length;
  const card = $("#fcCard");
  if (F.cur === undefined || F.cur === null) { card.classList.remove("back"); card.innerHTML = "<p>No quedan tarjetas en este filtro.</p>"; return; }
  const c = D.FC[F.cur];
  card.classList.toggle("back", F.back);
  card.innerHTML = F.back
    ? '<span class="side">' + esc(SHORT[c[0]]) + ' · respuesta</span><div style="max-width:60ch">' + esc(c[2]) + "</div>" + (c[3] ? texHTML(c[3]) : "")
    : '<span class="side">' + esc(SHORT[c[0]]) + '</span><div style="font-weight:560;letter-spacing:-.02em;font-size:clamp(24px,3.4vw,34px)">' + esc(c[1]) + '</div><span class="side">Pulsa para ver la respuesta</span>';
  texIn(card);
}
$("#fcF").addEventListener("click", e => { const b = e.target.closest("[data-f]"); if (b) { F.t = b.dataset.f; fcBuild(); } });
const flip = () => { if (F.cur !== undefined && F.cur !== null) { F.back = !F.back; fcDraw(); } };
$("#fcCard").addEventListener("click", flip);
$("#fcCard").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
$("#fcYes").addEventListener("click", () => { if (F.cur == null) return; S.fc[F.cur] = true; save(); F.cur = F.queue.shift(); F.back = false; fcDraw(); });
$("#fcNo").addEventListener("click", () => { if (F.cur == null) return; S.fc[F.cur] = false; save(); F.queue.splice(Math.min(3, F.queue.length), 0, F.cur); F.cur = F.queue.shift(); F.back = false; fcDraw(); });

/* ---------- gráficos ---------- */
function niceStep(span) { const raw = span / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p; }
function plot(svg, cfg) {
  svg._cfg = cfg;
  const draw = () => {
    const c = svg._cfg, W = svg.clientWidth || 600, H = 280, m = {l:48, r:16, t:14, b:40};
    const xs = [], ys = [];
    c.lines.forEach(l => l.pts.forEach(p => { xs.push(p[0]); ys.push(p[1]); }));
    c.dots.forEach(d => { xs.push(d.x); ys.push(d.y); });
    const z = c.zero !== false;
    let x0 = z ? Math.min(0, ...xs) : Math.min(...xs), x1 = Math.max(...xs), y0 = z ? Math.min(0, ...ys) : Math.min(...ys), y1 = Math.max(...ys);
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    if (!z) { const dx = (x1 - x0) * 0.12, dy = (y1 - y0) * 0.12; x0 -= dx; y0 -= dy; }
    x1 += (x1 - x0) * 0.12; y1 += (y1 - y0) * 0.12;
    const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    let g = "";
    const sx = niceStep(x1 - x0), sy = niceStep(y1 - y0);
    for (let v = Math.ceil(x0 / sx) * sx; v <= x1; v += sx) g += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + m.t + '" y2="' + (H - m.b) + '" stroke="var(--line)"/><text x="' + X(v) + '" y="' + (H - m.b + 16) + '" text-anchor="middle">' + nf(v, sx < 1 ? 1 : 0) + "</text>";
    for (let v = Math.ceil(y0 / sy) * sy; v <= y1; v += sy) g += '<line x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--line)"/><text x="' + (m.l - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + nf(v, sy < 1 ? 1 : 0) + "</text>";
    g += '<text x="' + (W - m.r) + '" y="' + (H - 6) + '" text-anchor="end">' + esc(c.xl) + '</text><text x="' + (m.l + 4) + '" y="' + (m.t + 10) + '">' + esc(c.yl) + "</text>";
    c.lines.forEach(l => { g += '<polyline fill="none" stroke="' + l.col + '" stroke-width="2.5" points="' + l.pts.map(p => X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1)).join(" ") + '"/>'; });
    c.dots.forEach((d, k) => { const right = X(d.x) < W - 110, dy = k % 2 ? 20 : -10; g += '<circle cx="' + X(d.x) + '" cy="' + Y(d.y) + '" r="6" fill="' + d.col + '" stroke="var(--panel)" stroke-width="2"/><text x="' + (X(d.x) + (right ? 10 : -10)) + '" y="' + (Y(d.y) + dy) + '" text-anchor="' + (right ? "start" : "end") + '" style="fill:var(--ink);font-weight:600">' + esc(d.l) + "</text>"; });
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = g;
  };
  svg._draw = draw;
  if (!svg._ro) { svg._ro = new ResizeObserver(() => svg._draw && svg._draw()); svg._ro.observe(svg); }
  draw();
}

/* ---------- gráficos de la teoría (temas 2 y 3) ---------- */
{
  const inv = Array.from({length:49}, (_, i) => { const I = i * 0.25; return [12 - I, 6.24 * Math.pow(I / 4, 2 / 3)]; });
  plot($("#chFisher"), {xl:"t = 0 (miles de €)", yl:"t = 1 (miles de €)",
    lines:[{col:"var(--muted)", pts:[[0, 12.48], [12, 0]]}, {col:"var(--ok)", pts:inv}, {col:"var(--acc)", pts:[[0, 14.56], [14, 0]]}],
    dots:[{x:14, y:0, l:"K", col:"var(--acc)"}, {x:8, y:6.24, l:"G", col:"var(--ink)"}, {x:12, y:0, l:"D", col:"var(--muted)"}, {x:0, y:14.56, l:"M", col:"var(--acc)"}]});
  const rs = Array.from({length:41}, (_, i) => i / 200), A = r => -350 + 400 / (1 + r), B = r => -350 + 16 / (1 + r) + 16 / Math.pow(1 + r, 2) + 466 / Math.pow(1 + r, 3);
  plot($("#chVan"), {xl:"tasa r (%)", yl:"VAN",
    lines:[{col:"var(--acc)", pts:rs.map(r => [100 * r, A(r)])}, {col:"var(--ok)", pts:rs.map(r => [100 * r, B(r)])}],
    dots:[{x:12.264, y:A(0.12264), l:"se cruzan: 12,26 %", col:"var(--ink)"}, {x:7, y:A(0.07), l:"A", col:"var(--acc)"}, {x:7, y:B(0.07), l:"B", col:"var(--ok)"}]});
}

/* ---------- cálculos compartidos ---------- */
function loanTable(Dl, i, n, tipo) {
  const rows = []; let saldo = Dl;
  const A = tipo === "francés" ? Dl * i / (1 - Math.pow(1 + i, -n)) : null;
  for (let t = 1; t <= n; t++) {
    const int = saldo * i;
    const amort = tipo === "francés" ? A - int : (t === n ? Dl : 0);
    saldo -= amort;
    rows.push({t, int, amort, cuota:int + amort, saldo:Math.max(0, saldo)});
  }
  return {rows, A};
}
const loanHTML = (L, tc, rate) => '<div class="tbl"><table><thead><tr><th>Año</th><th class="n">Intereses</th><th class="n">Amortización</th><th class="n">Saldo final</th><th class="n">AF = tc·Int</th><th class="n">VA del AF</th></tr></thead><tbody>' +
  L.rows.map(r => '<tr><td>' + r.t + '</td><td class="n">' + nf(r.int) + '</td><td class="n">' + nf(r.amort) + '</td><td class="n">' + nf(r.saldo) + '</td><td class="n">' + nf(tc * r.int) + '</td><td class="n">' + nf(tc * r.int / Math.pow(1 + rate, r.t)) + "</td></tr>").join("") + "</tbody></table></div>";

/* ---------- calculadoras ---------- */
const CALCS = [
 {id:"c2", name:"Cartera de dos títulos", f:[["ea","E(RA) %",5.75],["sa","σA %",6],["eb","E(RB) %",7],["sb","σB %",8],["rho","Correlación ρ",0.4],["xa","Peso de A, xA %",50]],
  run(v) {
   const xa = v.xa / 100, xb = 1 - xa, cov = v.rho * v.sa * v.sb;
   const E = xa * v.ea + xb * v.eb, s = Math.sqrt(xa * xa * v.sa * v.sa + xb * xb * v.sb * v.sb + 2 * xa * xb * cov);
   const den = v.sa * v.sa + v.sb * v.sb - 2 * cov, xm = den ? (v.sb * v.sb - cov) / den : NaN;
   const Em = xm * v.ea + (1 - xm) * v.eb, sm = Math.sqrt(xm * xm * v.sa * v.sa + (1 - xm) * (1 - xm) * v.sb * v.sb + 2 * xm * (1 - xm) * cov);
   return {out:[["E(RP)",pc(E)],["σ(RP)",pc(s)],["Covarianza",nf(cov) + " %²"],["xA de mínimo riesgo",pc(xm * 100)],["E en mínimo riesgo",pc(Em)],["σ en mínimo riesgo",pc(sm)]],
    steps:["Cov = ρ·σA·σB = " + nf(v.rho) + "·" + nf(v.sa) + "·" + nf(v.sb) + " = " + nf(cov) + " %².",
     "E = " + nf(xa) + "·" + nf(v.ea) + " + " + nf(xb) + "·" + nf(v.eb) + " = " + pc(E) + ".",
     "σ² = " + nf(xa) + "²·" + nf(v.sa) + "² + " + nf(xb) + "²·" + nf(v.sb) + "² + 2·" + nf(xa) + "·" + nf(xb) + "·" + nf(cov) + " = " + nf(s * s) + " %², así que σ = " + pc(s) + ".",
     "xA* = (σB² − Cov)/(σA² + σB² − 2Cov) = (" + nf(v.sb * v.sb) + " − " + nf(cov) + ")/(" + nf(v.sa * v.sa) + " + " + nf(v.sb * v.sb) + " − " + nf(2 * cov) + ") = " + pc(xm * 100) + "."],
    chart:{zero:false, xl:"σ (%)", yl:"E (%)", lines:[{col:"var(--acc)", pts:Array.from({length:51}, (_, k) => { const x = k / 50; return [Math.sqrt(x * x * v.sa * v.sa + (1 - x) * (1 - x) * v.sb * v.sb + 2 * x * (1 - x) * cov), x * v.ea + (1 - x) * v.eb]; })}],
     dots:[{x:v.sa, y:v.ea, l:"A", col:"var(--ink)"},{x:v.sb, y:v.eb, l:"B", col:"var(--ink)"},{x:s, y:E, l:"Tu cartera", col:"var(--acc)"}].concat(xm >= 0 && xm <= 1 ? [{x:sm, y:Em, l:"Mínimo riesgo", col:"var(--ok)"}] : [])}};
  }},
 {id:"mix", name:"Cartera mixta y CML", f:[["rf","rf %",5],["es","E(RS) %",12],["ss","σS %",10],["x2","Peso en S, x2 %",150],["so","σ objetivo %",6.32]],
  run(v) {
   const x2 = v.x2 / 100, x1 = 1 - x2, E = x1 * v.rf + x2 * v.es, s = x2 * v.ss, xo = v.so / v.ss, Eo = (1 - xo) * v.rf + xo * v.es, sl = (v.es - v.rf) / v.ss;
   return {out:[["x1 (activo libre)",pc(x1 * 100)],["E(RP)",pc(E)],["σ(RP)",pc(s)],["x2 para el σ objetivo",pc(xo * 100)],["E con el σ objetivo",pc(Eo)],["Pendiente (E − rf)/σ",nf(sl, 4)]],
    steps:["x1 = 1 − x2 = " + nf(x1) + (x1 < 0 ? ": te endeudas a rf por el " + pc(-x1 * 100) + " del presupuesto." : ": prestas a rf el " + pc(x1 * 100) + " del presupuesto."),
     "E = x1·rf + x2·E(RS) = " + nf(x1) + "·" + nf(v.rf) + " + " + nf(x2) + "·" + nf(v.es) + " = " + pc(E) + ".",
     "σ = x2·σS = " + nf(x2) + "·" + nf(v.ss) + " = " + pc(s) + " (el activo libre no aporta riesgo ni covarianza).",
     "Para σ = " + pc(v.so) + ": x2 = " + nf(v.so) + "/" + nf(v.ss) + " = " + pc(xo * 100) + " y E = " + pc(Eo) + "."],
    chart:{xl:"σ (%)", yl:"E (%)", lines:[{col:"var(--acc)", pts:[[0, v.rf],[Math.max(s, v.ss) * 1.1, v.rf + sl * Math.max(s, v.ss) * 1.1]]}], dots:[{x:0, y:v.rf, l:"rf", col:"var(--ink)"},{x:v.ss, y:v.es, l:"S", col:"var(--ink)"},{x:s, y:E, l:"Tu cartera", col:"var(--acc)"}]}};
  }},
 {id:"sml", name:"CAPM y SML", f:[["rf","rf %",3],["rm","E(RM) %",11],["b","Beta del título",1.2],["of","Rentabilidad que ofrece %",13]],
  run(v) {
   const prm = v.rm - v.rf, req = v.rf + v.b * prm, d = v.of - req;
   const ver = Math.abs(d) < 1e-9 ? "Bien valorado (sobre la SML)" : d > 0 ? "Infravalorado: comprar" : "Sobrevalorado: no comprar";
   return {out:[["Prima de mercado",pc(prm)],["Rentabilidad exigida",pc(req)],["Ofrece − exige",pc(d)],["Veredicto",ver]],
    steps:["Prima de mercado = " + nf(v.rm) + " − " + nf(v.rf) + " = " + pc(prm) + ".",
     "Exigida = rf + β·prima = " + nf(v.rf) + " + " + nf(v.b) + "·" + nf(prm) + " = " + pc(req) + ".",
     "Ofrece " + pc(v.of) + (d > 0 ? ", más de lo que exige: está por encima de la SML, su precio es bajo." : d < 0 ? ", menos de lo que exige: está por debajo de la SML, su precio es alto." : ": está justo en la SML.") + " Para un proyecto: si su TIR supera la exigida, se acepta."],
    chart:{xl:"Beta", yl:"r (%)", lines:[{col:"var(--acc)", pts:[[0, v.rf],[Math.max(2, v.b * 1.2), v.rf + Math.max(2, v.b * 1.2) * prm]]}], dots:[{x:0, y:v.rf, l:"rf", col:"var(--ink)"},{x:1, y:v.rm, l:"M", col:"var(--ink)"},{x:v.b, y:v.of, l:"Título", col:d >= 0 ? "var(--ok)" : "var(--bad)"}]}};
  }},
 {id:"sml2", name:"SML con dos títulos", f:[["ba","Beta de A",0.5],["ra","r de A %",7],["bb","Beta de B",1.5],["rb","r de B %",15]],
  run(v) {
   const prm = (v.rb - v.ra) / (v.bb - v.ba), rf = v.ra - v.ba * prm;
   return {out:[["Prima de mercado",pc(prm)],["rf",pc(rf)],["E(RM)",pc(rf + prm)]],
    steps:["Si los dos están en equilibrio, están sobre la SML: la pendiente es la prima de mercado.",
     "Prima = (" + nf(v.rb) + " − " + nf(v.ra) + ")/(" + nf(v.bb) + " − " + nf(v.ba) + ") = " + pc(prm) + ".",
     "rf = rA − βA·prima = " + nf(v.ra) + " − " + nf(v.ba) + "·" + nf(prm) + " = " + pc(rf) + ". E(RM) = rf + prima = " + pc(rf + prm) + "."]};
  }},
 {id:"beta", name:"Estructura de capital: rA, βA y nuevo rE", f:[["d","Deuda D",40],["e","Acciones E",60],["rd","rD %",8],["re","rE %",15],["bd","βD",0.2],["be","βE",1.2],["dn","Nueva deuda D′",30],["rdn","Nuevo rD′ %",7.3],["bdn","Nueva βD′",0.1]],
  run(v) {
   const V = v.d + v.e, ra = (v.d * v.rd + v.e * v.re) / V, ba = (v.d * v.bd + v.e * v.be) / V, en = V - v.dn, de = v.dn / en;
   const ren = ra + de * (ra - v.rdn), ben = ba + de * (ba - v.bdn);
   return {out:[["rA",pc(ra)],["βA",nf(ba, 3)],["D′/E′",nf(de, 4)],["Nuevo rE′",pc(ren)],["Nueva βE′",nf(ben, 3)]],
    steps:["rA = (D/V)·rD + (E/V)·rE = " + nf(v.d / V, 4) + "·" + nf(v.rd) + " + " + nf(v.e / V, 4) + "·" + nf(v.re) + " = " + pc(ra) + ".",
     "βA = " + nf(v.d / V, 4) + "·" + nf(v.bd) + " + " + nf(v.e / V, 4) + "·" + nf(v.be) + " = " + nf(ba, 3) + ".",
     "Los activos no cambian: rA y βA se mantienen. E′ = V − D′ = " + nf(en) + ", así que D′/E′ = " + nf(de, 4) + ".",
     "rE′ = rA + (D′/E′)(rA − rD′) = " + nf(ra) + " + " + nf(de, 4) + "·(" + nf(ra) + " − " + nf(v.rdn) + ") = " + pc(ren) + ".",
     "βE′ = βA + (D′/E′)(βA − βD′) = " + nf(ben, 3) + "."]};
  }},
 {id:"comp", name:"Beta de empresas comparables", f:[["bc","βE del comparable",1.6],["dec","D/E del comparable",0.4],["bd","βD",0],["det","D/E objetivo",0.3],["rf","rf %",5],["prm","Prima de mercado %",10]],
  run(v) {
   const dv = v.dec / (1 + v.dec), ev = 1 - dv, ba = dv * v.bd + ev * v.bc, ra = v.rf + ba * v.prm, be = ba + v.det * (ba - v.bd), re = v.rf + be * v.prm;
   return {out:[["βA",nf(ba, 4)],["rA (tasa del proyecto)",pc(ra)],["βE con tu D/E",nf(be, 4)],["rE con tu D/E",pc(re)]],
    steps:["Pesos del comparable: D/V = " + nf(v.dec) + "/(1 + " + nf(v.dec) + ") = " + nf(dv, 4) + " y E/V = " + nf(ev, 4) + ".",
     "Desapalancar: βA = " + nf(dv, 4) + "·" + nf(v.bd) + " + " + nf(ev, 4) + "·" + nf(v.bc) + " = " + nf(ba, 4) + (v.bd === 0 ? " (igual a βE/(1 + D/E))." : "."),
     "rA = rf + βA·prima = " + nf(v.rf) + " + " + nf(ba, 4) + "·" + nf(v.prm) + " = " + pc(ra) + ".",
     "Reapalancar: βE = βA + (D/E)(βA − βD) = " + nf(be, 4) + ", así que rE = " + pc(re) + "."]};
  }},
 {id:"cmpc", name:"CMPC y los tres pasos", f:[["rd","rD %",6],["re","rE %",12.4],["t","Tipo impositivo %",35],["dv","D/V actual %",40],["dvn","D/V nuevo %",20],["rdn","rD con la nueva deuda %",6]],
  run(v) {
   const t = v.t / 100, dv = v.dv / 100, dn = v.dvn / 100, c1 = v.rd * (1 - t) * dv + v.re * (1 - dv), ra = dv * v.rd + (1 - dv) * v.re, de = dn / (1 - dn), ren = ra + de * (ra - v.rdn), c2 = v.rdn * (1 - t) * dn + ren * (1 - dn);
   return {out:[["CMPC actual",pc(c1)],["rA",pc(ra)],["Nuevo D/E",nf(de, 4)],["Nuevo rE",pc(ren)],["Nuevo CMPC",pc(c2)]],
    steps:["CMPC actual = rD(1 − t)·D/V + rE·E/V = " + nf(v.rd) + "·" + nf(1 - t) + "·" + nf(dv) + " + " + nf(v.re) + "·" + nf(1 - dv) + " = " + pc(c1) + ".",
     "Paso 1, desapalancar: rA = " + nf(dv) + "·" + nf(v.rd) + " + " + nf(1 - dv) + "·" + nf(v.re) + " = " + pc(ra) + ".",
     "Paso 2, apalancar: D′/E′ = " + nf(dn) + "/" + nf(1 - dn) + " = " + nf(de, 4) + "; r′E = " + nf(ra) + " + " + nf(de, 4) + "·(" + nf(ra) + " − " + nf(v.rdn) + ") = " + pc(ren) + ".",
     "Paso 3: CMPC′ = " + nf(v.rdn) + "·" + nf(1 - t) + "·" + nf(dn) + " + " + nf(ren) + "·" + nf(1 - dn) + " = " + pc(c2) + "."]};
  }},
 {id:"vaa", name:"VAA con préstamo", f:[["inv","Inversión en equipo",90000],["fm","Fondo de maniobra inicial",2000],["n","Años",5],["mg","Ingresos − gastos (anual)",15000],["pv","Venta del equipo al final",0],["ra","rA %",12],["t","Tipo impositivo %",35],["dl","Importe del préstamo",27000],["i","Interés del préstamo %",7],["tipo","Sistema",["francés","americano"]],["g","Gastos de formalización %",0],["deuda","Hipótesis de deuda",["fija","reequilibrada"]]],
  run(v) {
   const n = Math.max(1, Math.round(v.n)), t = v.t / 100, ra = v.ra / 100, i = v.i / 100, caf = v.inv / n, Q = v.mg * (1 - t) + caf * t;
   const vr = v.pv - v.pv * t, a = ann(n, ra);
   const vanb = -(v.inv + v.fm) + Q * a + (v.fm + vr) / Math.pow(1 + ra, n);
   const L = loanTable(v.dl, i, n, v.tipo), rate = v.deuda === "fija" ? i : ra;
   const vaaf = L.rows.reduce((s, r) => s + t * r.int / Math.pow(1 + rate, r.t), 0), gas = v.g / 100 * v.dl * (1 - t), vaa = vanb + vaaf - gas;
   return {out:[["Flujo anual de explotación",eu(Q)],["VAN del caso base",eu(vanb)],["VA de los ahorros fiscales",eu(vaaf)],["Gastos netos",eu(gas)],["VAA",eu(vaa)],["Decisión",vaa > 0 ? "Aceptar" : "Rechazar"]],
    steps:["CAF = " + nf(v.inv) + "/" + n + " = " + nf(caf) + ". Flujo = (I − C)(1 − t) + CAF·t = " + nf(v.mg) + "·" + nf(1 - t) + " + " + nf(caf) + "·" + nf(t) + " = " + eu(Q) + ".",
     "Al final: FM recuperado " + nf(v.fm) + (v.pv ? " y venta del equipo (valor contable 0) " + nf(v.pv) + " − " + nf(v.pv) + "·" + nf(t) + " = " + nf(vr) : "") + ".",
     "VAN base = −" + nf(v.inv + v.fm) + " + " + nf(Q) + "·a(" + n + "; " + nf(v.ra) + " %) + " + nf(v.fm + vr) + "/" + nf(1 + ra, 4) + "^" + n + " = " + eu(vanb) + ". La renta a(" + n + "; " + nf(v.ra) + " %) = " + nf(a, 6) + ".",
     (v.tipo === "francés" ? "Préstamo francés: anualidad = " + nf(v.dl) + "·" + nf(i, 4) + "/(1 − " + nf(1 + i, 4) + "^−" + n + ") = " + nf(L.A) + "." : "Préstamo americano: intereses de " + nf(v.dl * i) + " cada año y el principal al final.") + " Ahorros fiscales descontados a " + (v.deuda === "fija" ? "rD = " + nf(v.i) + " % (deuda fija)." : "rA = " + nf(v.ra) + " % (deuda reequilibrada)."),
     "TABLE",
     "Gastos de formalización = " + nf(v.g) + " %·" + nf(v.dl) + "·(1 − " + nf(t) + ") = " + nf(gas) + ".",
     "VAA = " + nf(vanb) + " + " + nf(vaaf) + " − " + nf(gas) + " = " + eu(vaa) + "."], table:loanHTML(L, t, rate)};
  }},
 {id:"ec", name:"Equivalentes ciertos", f:[["c","Flujo arriesgado anual",100],["rf","rf %",6],["r","Tasa ajustada al riesgo r %",12],["n","Años",3]],
  run(v) {
   const n = Math.max(1, Math.min(15, Math.round(v.n))), rf = v.rf / 100, r = v.r / 100, rows = [];
   let va = 0;
   for (let t = 1; t <= n; t++) { const ec = v.c * Math.pow((1 + rf) / (1 + r), t); va += v.c / Math.pow(1 + r, t); rows.push([t, ec, v.c - ec]); }
   return {out:[["VA (ambos métodos)",nf(va)],["EC del año 1",nf(rows[0][1])],["Coeficiente α1",nf(rows[0][1] / v.c, 4)]],
    steps:["ECt = Ct·[(1 + rf)/(1 + r)]^t = " + nf(v.c) + "·(" + nf(1 + rf, 4) + "/" + nf(1 + r, 4) + ")^t.", "TABLE", "VA = Σ Ct/(1 + r)^t = Σ ECt/(1 + rf)^t = " + nf(va) + ". La deducción por riesgo crece con el tiempo."],
    table:'<div class="tbl"><table><thead><tr><th>Año</th><th class="n">EC</th><th class="n">Deducción por riesgo</th></tr></thead><tbody>' + rows.map(x => "<tr><td>" + x[0] + '</td><td class="n">' + nf(x[1]) + '</td><td class="n">' + nf(x[2]) + "</td></tr>").join("") + "</tbody></table></div>"};
  }},
 {id:"subv", name:"Préstamo subvencionado", f:[["d","Importe",100000],["rs","Tipo subvencionado %",5],["rm","Tipo de mercado %",13],["t","Tipo impositivo %",35],["n","Años (devolución al final)",5]],
  run(v) {
   const n = Math.max(1, Math.round(v.n)), t = v.t / 100, k = v.rm / 100 * (1 - t), pago = v.d * v.rs / 100 * (1 - t), van = v.d - pago * ann(n, k) - v.d / Math.pow(1 + k, n);
   return {out:[["Tasa de descuento",pc(k * 100)],["Pago neto anual",eu(pago)],["VAN del préstamo",eu(van)]],
    steps:["Tasa = rD de mercado·(1 − t) = " + nf(v.rm) + "·" + nf(1 - t) + " = " + pc(k * 100) + ".",
     "Pago neto de cada año = " + nf(v.d) + "·" + nf(v.rs / 100, 4) + "·(1 − " + nf(t) + ") = " + nf(pago) + "; el último año se devuelve además el principal.",
     "VAN = " + nf(v.d) + " − " + nf(pago) + "·a(" + n + "; " + pc(k * 100) + ") − " + nf(v.d) + "/" + nf(1 + k, 4) + "^" + n + " = " + eu(van) + "."]};
  }},
 {id:"mm", name:"MM con impuestos y proposición II", f:[["vu","Valor sin deuda VU",1000000],["d","Deuda D",400000],["rd","rD %",6],["tc","Tc %",30],["ra","rA %",10]],
  run(v) {
   const tc = v.tc / 100, af = tc * v.rd / 100 * v.d, vaf = tc * v.d, vl = v.vu + vaf, e = v.vu - v.d, re = v.ra + v.d / e * (v.ra - v.rd);
   return {out:[["Ahorro fiscal anual",eu(af)],["VA del ahorro fiscal",eu(vaf)],["VL con impuestos",eu(vl)],["rE sin impuestos (MM II)",pc(re)]],
    steps:["AF = Tc·rD·D = " + nf(tc) + "·" + nf(v.rd / 100, 4) + "·" + nf(v.d) + " = " + eu(af) + ".",
     "Deuda permanente: VA(AF) = Tc·D = " + eu(vaf) + ". VL = VU + Tc·D = " + eu(vl) + ".",
     "Sin impuestos (MM I), E = VU − D = " + nf(e) + " y rE = rA + (D/E)(rA − rD) = " + nf(v.ra) + " + " + nf(v.d / e, 4) + "·(" + nf(v.ra) + " − " + nf(v.rd) + ") = " + pc(re) + "."]};
  }}
];
let calcCur = CALCS[0].id;
function renderCalcNav() { $("#calcNav").innerHTML = CALCS.map(c => '<button class="chip" data-c="' + c.id + '" aria-pressed="' + (calcCur === c.id) + '">' + esc(c.name) + "</button>").join(""); }
$("#calcNav").addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (b) { calcCur = b.dataset.c; renderCalc(); } });
function renderCalc() {
  renderCalcNav();
  const c = CALCS.find(x => x.id === calcCur), saved = S.calc[c.id] || {};
  const box = $("#calcBox");
  box.innerHTML = '<div class="card"><h3>' + esc(c.name) + '</h3><form class="form" id="cf">' + c.f.map(([k, l, d]) => {
    const val = saved[k] !== undefined ? saved[k] : d;
    return Array.isArray(d)
      ? '<label for="c-' + c.id + "-" + k + '">' + esc(l) + '<select id="c-' + c.id + "-" + k + '" name="' + k + '">' + d.map(o => "<option" + (o === val ? " selected" : "") + ">" + esc(o) + "</option>").join("") + "</select></label>"
      : '<label for="c-' + c.id + "-" + k + '">' + esc(l) + '<input type="text" inputmode="decimal" id="c-' + c.id + "-" + k + '" name="' + k + '" value="' + esc(String(val).replace(".", ",")) + '"></label>';
  }).join("") + '</form><div class="out" id="cOut"></div><h4>Pasos</h4><ol class="steps" id="cSteps"></ol><svg class="chart hide" id="cChart" role="img" aria-label="Gráfico"></svg><div class="row" style="margin-top:12px"><button class="btn sm ghost" type="button" id="cReset">Volver al ejemplo</button></div></div>';
  const run = () => {
    const v = {}, keep = {};
    c.f.forEach(([k, l, d]) => { const el = $("#c-" + c.id + "-" + k); if (Array.isArray(d)) { v[k] = el.value; keep[k] = el.value; } else { v[k] = parseNum(el.value, true); keep[k] = Number.isFinite(v[k]) ? v[k] : el.value; } });
    S.calc[c.id] = keep; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    const bad = c.f.some(([k, l, d]) => !Array.isArray(d) && !Number.isFinite(v[k]));
    if (bad) { $("#cOut").innerHTML = '<div class="v"><small>Revisa los datos</small><b>Hay un campo vacío o mal escrito</b></div>'; return; }
    const r = c.run(v);
    $("#cOut").innerHTML = r.out.map(([l, x]) => '<div class="v"><small>' + esc(l) + "</small><b>" + esc(x) + "</b></div>").join("");
    $("#cSteps").innerHTML = r.steps.map(s => s === "TABLE" ? "<li style=\"list-style:none\">" + r.table + "</li>" : "<li>" + esc(s) + "</li>").join("");
    const svg = $("#cChart");
    if (r.chart) { svg.classList.remove("hide"); plot(svg, r.chart); } else svg.classList.add("hide");
  };
  $("#cf").addEventListener("input", run);
  $("#cf").addEventListener("submit", e => e.preventDefault());
  $("#cReset").addEventListener("click", () => { delete S.calc[c.id]; save(); renderCalc(); });
  run();
}

/* ---------- generadores de práctica ---------- */
/* ask: [etiqueta, valor, unidad ("%", "€", "" o lista de opciones), tolerancia] */
const GENS = [
 {id:"cartera", name:"Cartera de dos títulos", tema:"t5", gen() {
   const ea = rr(4, 10, 0.5), eb = rr(ea + 2, ea + 10, 0.5), sa = rr(4, 14, 1), sb = rr(sa + 3, sa + 18, 1), rho = rr(-0.4, 0.5, 0.1), xa = rr(0.2, 0.8, 0.1), xb = 1 - xa;
   const cov = rho * sa * sb, E = xa * ea + xb * eb, v = xa * xa * sa * sa + xb * xb * sb * sb + 2 * xa * xb * cov, s = Math.sqrt(v);
   const xm = (sb * sb - cov) / (sa * sa + sb * sb - 2 * cov), sm = Math.sqrt(xm * xm * sa * sa + (1 - xm) * (1 - xm) * sb * sb + 2 * xm * (1 - xm) * cov);
   return {text:"Inviertes el " + pc(xa * 100, 0) + " en A (E = " + pc(ea, 1) + ", σ = " + pc(sa, 0) + ") y el resto en B (E = " + pc(eb, 1) + ", σ = " + pc(sb, 0) + "). Correlación ρ = " + nf(rho, 1) + ". Calcula la rentabilidad y el riesgo de la cartera, y la cartera de mínimo riesgo.",
    asks:[["E(RP)",E,"%",0.02],["σ(RP)",s,"%",0.03],["xA de mínimo riesgo",xm * 100,"%",0.1],["σ de mínimo riesgo",sm,"%",0.03]],
    steps:["E = " + nf(xa, 1) + "·" + nf(ea, 1) + " + " + nf(xb, 1) + "·" + nf(eb, 1) + " = " + pc(E) + ".","Cov = ρ·σA·σB = " + nf(rho, 1) + "·" + sa + "·" + sb + " = " + nf(cov) + " %².","σ² = " + nf(xa, 1) + "²·" + sa + "² + " + nf(xb, 1) + "²·" + sb + "² + 2·" + nf(xa, 1) + "·" + nf(xb, 1) + "·" + nf(cov) + " = " + nf(v) + ", así que σ = " + pc(s) + ".","xA* = (" + sb * sb + " − " + nf(cov) + ")/(" + sa * sa + " + " + sb * sb + " − " + nf(2 * cov) + ") = " + pc(xm * 100) + ".","σ mínima = " + pc(sm) + "."]};
 }},
 {id:"mixta", name:"Cartera mixta con endeudamiento", tema:"t5", gen() {
   const rf = rr(2, 5, 0.5), es = rr(9, 15, 0.5), ss = rr(12, 26, 1), k = rr(0.2, 1, 0.1), B = rr(10000, 50000, 5000), x2 = 1 + k, E = -k * rf + x2 * es, s = x2 * ss, so = rr(4, ss - 3, 1), xo = so / ss, Eo = (1 - xo) * rf + xo * es;
   return {text:"Tienes " + eu(B, 0) + ". La cartera de mercado ofrece E = " + pc(es, 1) + " con σ = " + pc(ss, 0) + ", y puedes prestar o endeudarte a rf = " + pc(rf, 1) + ". (a) Te endeudas por el " + pc(k * 100, 0) + " de tu presupuesto e inviertes todo en la cartera. (b) Otro inversor quiere un riesgo de σ = " + pc(so, 0) + ".",
    asks:[["(a) Euros invertidos en la cartera",x2 * B,"€",1],["(a) E(RP)",E,"%",0.02],["(a) σ(RP)",s,"%",0.02],["(b) Peso en la cartera, x2",xo * 100,"%",0.1],["(b) E(RP)",Eo,"%",0.03]],
    steps:["(a) x1 = −" + nf(k, 1) + " y x2 = " + nf(x2, 1) + ": inviertes " + eu(x2 * B, 0) + ".","E = −" + nf(k, 1) + "·" + nf(rf, 1) + " + " + nf(x2, 1) + "·" + nf(es, 1) + " = " + pc(E) + "; σ = " + nf(x2, 1) + "·" + ss + " = " + pc(s) + ".","(b) σ = x2·σM, así que x2 = " + so + "/" + ss + " = " + pc(xo * 100) + " y x1 = " + pc((1 - xo) * 100) + " en el activo libre.","E = " + nf(1 - xo, 4) + "·" + nf(rf, 1) + " + " + nf(xo, 4) + "·" + nf(es, 1) + " = " + pc(Eo) + "."]};
 }},
 {id:"sml", name:"SML y valoración de títulos", tema:"t5", gen() {
   const rf = rr(1, 5, 0.5), prm = rr(4, 9, 0.5), ba = rr(0.3, 0.9, 0.1), bb = rr(1.2, 2, 0.1), ra = rf + ba * prm, rb = rf + bb * prm, bc = rr(0.5, 1.8, 0.1), req = rf + bc * prm, d = pick([-1, 1]) * rr(0.5, 2, 0.5), of = req + d;
   return {text:"En equilibrio, A tiene β = " + nf(ba, 1) + " y rentabilidad " + pc(ra) + ", y B tiene β = " + nf(bb, 1) + " y " + pc(rb) + ". El título C tiene β = " + nf(bc, 1) + " y ofrece un " + pc(of) + ".",
    asks:[["Prima de mercado",prm,"%",0.02],["rf",rf,"%",0.02],["E(RM)",rf + prm,"%",0.02],["Rentabilidad exigida a C",req,"%",0.02],["C está…",d > 0 ? 0 : 1,["Infravalorado: comprar","Sobrevalorado: no comprar"]]],
    steps:["Prima = (" + nf(rb) + " − " + nf(ra) + ")/(" + nf(bb, 1) + " − " + nf(ba, 1) + ") = " + pc(prm) + ".","rf = " + nf(ra) + " − " + nf(ba, 1) + "·" + nf(prm) + " = " + pc(rf) + "; E(RM) = " + pc(rf + prm) + ".","C exige " + nf(rf) + " + " + nf(bc, 1) + "·" + nf(prm) + " = " + pc(req) + " y ofrece " + pc(of) + ".",(d > 0 ? "Ofrece más: encima de la SML, infravalorado." : "Ofrece menos: debajo de la SML, sobrevalorado.")]};
 }},
 {id:"estructura", name:"Cambio de estructura de capital", tema:"t6", gen() {
   const V = pick([100, 200, 500, 1000]), d0 = rr(20, 60, 5) / 100, Dd = d0 * V, E = V - Dd, rd = rr(4, 8, 0.5), bd = rr(0, 0.3, 0.1), re = rr(rd + 5, rd + 12, 0.5), be = rr(0.9, 1.6, 0.1);
   const ra = (Dd * rd + E * re) / V, ba = (Dd * bd + E * be) / V;
   let dir = pick([1, -1]); const del = rr(5, 15, 5) / 100 * V;
   if (Dd + dir * del > 0.8 * V || Dd + dir * del < 0.05 * V) dir = -dir;
   const D2 = Dd + dir * del, E2 = V - D2, rd2 = Math.max(1, rd + dir * rr(0.3, 1, 0.1)), bd2 = Math.max(0, Math.round((bd + dir * 0.1) * 10) / 10), de = D2 / E2, re2 = ra + de * (ra - rd2), be2 = ba + de * (ba - bd2);
   return {text:"Una empresa vale V = " + nf(V, 0) + ": deuda " + nf(Dd, 0) + " (rD = " + pc(rd, 1) + ", βD = " + nf(bd, 1) + ") y acciones " + nf(E, 0) + " (rE = " + pc(re, 1) + ", βE = " + nf(be, 1) + "). " + (dir > 0 ? "Emite " + nf(del, 0) + " de deuda para recomprar acciones" : "Emite " + nf(del, 0) + " de capital para amortizar deuda") + "; la deuda pasa a rD = " + pc(rd2, 1) + " y βD = " + nf(bd2, 1) + ". Los activos no cambian.",
    asks:[["rA",ra,"%",0.02],["βA",ba,"",0.005],["Nuevo rE",re2,"%",0.05],["Nueva βE",be2,"",0.01]],
    steps:["rA = " + nf(Dd / V, 2) + "·" + nf(rd, 1) + " + " + nf(E / V, 2) + "·" + nf(re, 1) + " = " + pc(ra) + "; βA = " + nf(ba, 3) + ".","Los activos no cambian: rA y βA se mantienen. Nueva estructura D = " + nf(D2, 0) + ", E = " + nf(E2, 0) + ", D/E = " + nf(de, 4) + ".","rE = " + nf(ra) + " + " + nf(de, 4) + "·(" + nf(ra) + " − " + nf(rd2, 1) + ") = " + pc(re2) + ".","βE = " + nf(ba, 3) + " + " + nf(de, 4) + "·(" + nf(ba, 3) + " − " + nf(bd2, 1) + ") = " + nf(be2, 3) + "."]};
 }},
 {id:"comparables", name:"Beta de comparables", tema:"t6", gen() {
   const bc = rr(1.1, 1.9, 0.1), dec = rr(0.2, 0.8, 0.1); let det = rr(0.1, 0.9, 0.1); if (det === dec) det = Math.round((det + 0.1) * 10) / 10;
   const rf = rr(2, 5, 0.5), prm = rr(5, 9, 0.5), ba = bc / (1 + dec), ra = rf + ba * prm, be = ba * (1 + det), re = rf + be * prm;
   return {text:"Para un proyecto en otro sector, la beta media de las acciones de las empresas comparables es " + nf(bc, 1) + " con D/E = " + nf(dec, 1) + ". Tu empresa financiará el proyecto con D/E = " + nf(det, 1) + ". Deuda sin riesgo (βD = 0), rf = " + pc(rf, 1) + " y prima de mercado " + pc(prm, 1) + ".",
    asks:[["βA del sector",ba,"",0.005],["rA (tasa del proyecto)",ra,"%",0.05],["βE con tu D/E",be,"",0.01],["rE con tu D/E",re,"%",0.06]],
    steps:["βA = " + nf(bc, 1) + "/(1 + " + nf(dec, 1) + ") = " + nf(ba, 4) + ".","rA = " + nf(rf, 1) + " + " + nf(ba, 4) + "·" + nf(prm, 1) + " = " + pc(ra) + ".","βE = " + nf(ba, 4) + "·(1 + " + nf(det, 1) + ") = " + nf(be, 4) + ".","rE = " + nf(rf, 1) + " + " + nf(be, 4) + "·" + nf(prm, 1) + " = " + pc(re) + "."]};
 }},
 {id:"cmpc", name:"CMPC con los tres pasos", tema:"t8", gen() {
   const rd = rr(4, 8, 0.5), re = rr(10, 16, 0.5), t = pick([25, 30, 35]), dv = rr(0.3, 0.6, 0.1); let dn = rr(0.1, 0.5, 0.1); if (dn === dv) dn = Math.round((dn - 0.1) * 10) / 10 || 0.2;
   const c1 = rd * (1 - t / 100) * dv + re * (1 - dv), ra = dv * rd + (1 - dv) * re, de = dn / (1 - dn), re2 = ra + de * (ra - rd), c2 = rd * (1 - t / 100) * dn + re2 * (1 - dn);
   const I = rr(100000, 500000, 10000), F = Math.round(I * c2 / 100 * rr(0.9, 1.12, 0.02) / 100) * 100, van = -I + F / (c2 / 100);
   return {text:"La empresa se financia con un " + pc(dv * 100, 0) + " de deuda (rD = " + pc(rd, 1) + ") y el resto con acciones (rE = " + pc(re, 1) + "); t = " + t + " %. Un proyecto del mismo riesgo económico se financiará con un " + pc(dn * 100, 0) + " de deuda (mismo rD). Cuesta " + eu(I, 0) + " y genera " + eu(F, 0) + " al año después de impuestos, a perpetuidad.",
    asks:[["CMPC actual",c1,"%",0.02],["rA",ra,"%",0.02],["Nuevo rE",re2,"%",0.03],["Nuevo CMPC",c2,"%",0.03],["VAN del proyecto",van,"€",0.004 * I]],
    steps:["CMPC = " + nf(rd, 1) + "·" + nf(1 - t / 100) + "·" + nf(dv, 1) + " + " + nf(re, 1) + "·" + nf(1 - dv, 1) + " = " + pc(c1) + ".","Paso 1: rA = " + nf(dv, 1) + "·" + nf(rd, 1) + " + " + nf(1 - dv, 1) + "·" + nf(re, 1) + " = " + pc(ra) + ".","Paso 2: D/E = " + nf(dn, 1) + "/" + nf(1 - dn, 1) + " = " + nf(de, 4) + "; rE = " + nf(ra) + " + " + nf(de, 4) + "·(" + nf(ra) + " − " + nf(rd, 1) + ") = " + pc(re2) + ".","Paso 3: CMPC = " + nf(rd, 1) + "·" + nf(1 - t / 100) + "·" + nf(dn, 1) + " + " + nf(re2) + "·" + nf(1 - dn, 1) + " = " + pc(c2) + ".","VAN = −" + nf(I, 0) + " + " + nf(F, 0) + "/" + nf(c2 / 100, 4) + " = " + eu(van) + (van > 0 ? ": se acepta." : ": se rechaza.")]};
 }},
 {id:"vaa", name:"VAA con préstamo (deuda fija)", tema:"t8", gen() {
   const I = rr(60000, 200000, 10000), FM = rr(0, 10000, 1000), n = pick([3, 4, 5]), t = pick([25, 30, 35]) / 100, ra = rr(9, 14, 1) / 100, caf = I / n, a = ann(n, ra);
   const Qs = (I + FM - FM / Math.pow(1 + ra, n)) / a, M = Math.round(((Qs * rr(0.92, 1.08, 0.02)) - caf * t) / (1 - t) / 500) * 500;
   const Q = M * (1 - t) + caf * t, vanb = -(I + FM) + Q * a + FM / Math.pow(1 + ra, n);
   const share = rr(0.3, 0.7, 0.1), Dl = I * share, i = rr(4, 8, 0.5) / 100, tipo = pick(["francés", "americano"]), g = pick([0, 0, 0.5, 1, 1.5]);
   const L = loanTable(Dl, i, n, tipo), vaaf = L.rows.reduce((s, r) => s + t * r.int / Math.pow(1 + i, r.t), 0), gas = g / 100 * Dl * (1 - t), vaa = vanb + vaaf - gas;
   return {text:"Un equipo cuesta " + eu(I, 0) + " y se amortiza linealmente en " + n + " años sin valor residual. Necesita un fondo de maniobra de " + eu(FM, 0) + " que se recupera al final por su valor contable. Genera cada año ingresos menos gastos de " + eu(M, 0) + ". rA = " + pc(ra * 100, 0) + " y t = " + pc(t * 100, 0) + ". Se financia el " + pc(share * 100, 0) + " del equipo con un préstamo " + tipo + " a " + n + " años al " + pc(i * 100, 1) + (g ? ", con gastos de formalización del " + pc(g, 1) : "") + ". Deuda fija.",
    asks:[["Flujo anual de explotación",Q,"€",Math.max(1, 0.002 * Q)],["VAN del caso base",vanb,"€",0.002 * I],["VA de los ahorros fiscales",vaaf,"€",Math.max(2, 0.01 * vaaf)],["VAA",vaa,"€",0.0025 * I]],
    steps:["CAF = " + nf(I, 0) + "/" + n + " = " + nf(caf) + ". Flujo = " + nf(M, 0) + "·" + nf(1 - t) + " + " + nf(caf) + "·" + nf(t) + " = " + eu(Q) + ".","VAN base = −" + nf(I + FM, 0) + " + " + nf(Q) + "·a(" + n + "; " + pc(ra * 100, 0) + ") + " + nf(FM, 0) + "/" + nf(1 + ra) + "^" + n + " = " + eu(vanb) + " (renta = " + nf(a, 6) + ").",(tipo === "francés" ? "Préstamo de " + nf(Dl, 0) + ": anualidad = " + nf(Dl, 0) + "·" + nf(i, 4) + "/(1 − " + nf(1 + i, 4) + "^−" + n + ") = " + nf(L.A) + "." : "Préstamo americano de " + nf(Dl, 0) + ": intereses de " + nf(Dl * i) + " cada año.") + " Ahorros fiscales = t·intereses, descontados a rD = " + pc(i * 100, 1) + ":","TABLE","VA(AF) = " + eu(vaaf) + (g ? ". Gastos netos = " + nf(g, 1) + " %·" + nf(Dl, 0) + "·" + nf(1 - t) + " = " + nf(gas) : "") + ".","VAA = " + nf(vanb) + " + " + nf(vaaf) + (g ? " − " + nf(gas) : "") + " = " + eu(vaa) + (vaa > 0 ? ": se acepta." : ": se rechaza.")],
    table:loanHTML(L, t, i)};
 }},
 {id:"piloto", name:"Proyecto con fase piloto", tema:"t6", gen() {
   const C0 = rr(50000, 200000, 25000), p = rr(0.4, 0.8, 0.1), planta = rr(500000, 2000000, 100000), rn = rr(8, 12, 1) / 100, F = Math.round(planta * rn * rr(1.2, 1.8, 0.1) / 5000) * 5000, rh = rr(20, 30, 5) / 100;
   const V1 = -planta + F / rn, van = -C0 + p * V1 / (1 + rh), vanw = -C0 + p * (-planta + F / rh) / (1 + rh);
   return {text:"Una prueba piloto de un año cuesta " + eu(C0, 0) + " y tiene un " + pc(p * 100, 0) + " de probabilidad de éxito. Si sale bien, en t = 1 se construye una planta de " + eu(planta, 0) + " que genera " + eu(F, 0) + " al año a perpetuidad, con riesgo medio (" + pc(rn * 100, 0) + "). La fase piloto es de alto riesgo (" + pc(rh * 100, 0) + "). Si fracasa, se abandona.",
    asks:[["Valor de la planta en t = 1 si hay éxito",V1,"€",Math.max(5, 0.002 * Math.abs(V1))],["VAN del proyecto hoy",van,"€",Math.max(5, 0.003 * Math.abs(V1))],["VAN si todo se descontara al " + pc(rh * 100, 0),vanw,"€",Math.max(5, 0.003 * Math.abs(V1))]],
    steps:["Si sale bien, en t = 1 la planta es de riesgo medio: V1 = −" + nf(planta, 0) + " + " + nf(F, 0) + "/" + nf(rn) + " = " + eu(V1) + ".","VAN = −" + nf(C0, 0) + " + " + nf(p, 1) + "·" + nf(V1) + "/" + nf(1 + rh) + " = " + eu(van) + ".","Con la tasa alta para todo: −" + nf(C0, 0) + " + " + nf(p, 1) + "·(−" + nf(planta, 0) + " + " + nf(F, 0) + "/" + nf(rh) + ")/" + nf(1 + rh) + " = " + eu(vanw) + ". Infravalora el proyecto: una sola tasa no sirve."]};
 }},
 {id:"ec", name:"Equivalentes ciertos", tema:"t6", gen() {
   const C = rr(100, 1000, 50), rf = rr(2, 6, 0.5), prm = rr(5, 9, 0.5), b = rr(0.5, 1.5, 0.25), r = rf + b * prm, q = (1 + rf / 100) / (1 + r / 100);
   const ec = [1, 2, 3].map(t => C * Math.pow(q, t)), va = [1, 2, 3].reduce((s, t) => s + C / Math.pow(1 + r / 100, t), 0);
   return {text:"Un proyecto genera " + eu(C, 0) + " al año durante 3 años. Su beta es " + nf(b, 2) + ", rf = " + pc(rf, 1) + " y la prima de mercado " + pc(prm, 1) + ".",
    asks:[["Tasa ajustada al riesgo r",r,"%",0.02],["EC del año 1",ec[0],"€",Math.max(0.05, 0.002 * C)],["EC del año 3",ec[2],"€",Math.max(0.05, 0.002 * C)],["VA del proyecto",va,"€",Math.max(0.1, 0.002 * va)]],
    steps:["r = " + nf(rf, 1) + " + " + nf(b, 2) + "·" + nf(prm, 1) + " = " + pc(r) + ".","ECt = " + nf(C, 0) + "·(" + nf(1 + rf / 100, 4) + "/" + nf(1 + r / 100, 4) + ")^t: " + ec.map(x => nf(x)).join("; ") + ".","VA = Σ " + nf(C, 0) + "/" + nf(1 + r / 100, 4) + "^t = " + nf(va) + ", igual que Σ ECt/(1 + rf)^t."]};
 }},
 {id:"mm", name:"MM: impuestos y proposición II", tema:"t7", gen() {
   const VU = rr(1000000, 10000000, 500000), Dd = Math.round(VU * rr(0.2, 0.6, 0.1)), rd = rr(4, 8, 0.5), tc = pick([25, 30, 35]), ra = rr(8, 14, 0.5);
   const af = tc / 100 * rd / 100 * Dd, vaf = tc / 100 * Dd, vl = VU + vaf, E = VU - Dd, re = ra + Dd / E * (ra - rd);
   return {text:"Una empresa sin deuda vale VU = " + eu(VU, 0) + " y su rA es " + pc(ra, 1) + ". Emite deuda permanente por " + eu(Dd, 0) + " al " + pc(rd, 1) + " para recomprar acciones. Tc = " + tc + " %. Calcula el efecto de los impuestos y, aparte, el rE que daría MM II sin impuestos.",
    asks:[["Ahorro fiscal anual",af,"€",1],["VA del ahorro fiscal",vaf,"€",1],["VL con impuestos",vl,"€",1],["rE sin impuestos (MM II)",re,"%",0.02]],
    steps:["AF = " + tc + " %·" + nf(rd, 1) + " %·" + nf(Dd, 0) + " = " + eu(af) + ".","VA(AF) = Tc·D = " + eu(vaf) + "; VL = " + nf(VU, 0) + " + " + nf(vaf) + " = " + eu(vl) + ".","Sin impuestos E = " + nf(VU, 0) + " − " + nf(Dd, 0) + " = " + nf(E, 0) + "; rE = " + nf(ra, 1) + " + " + nf(Dd / E, 4) + "·(" + nf(ra, 1) + " − " + nf(rd, 1) + ") = " + pc(re) + "."]};
 }}
];
let genCur = GENS[0].id, curEx = null;
function renderPrNav() {
  $("#prNav").innerHTML = GENS.map(g => { const s = S.pr[g.id]; return '<button class="chip" data-g="' + g.id + '" aria-pressed="' + (genCur === g.id) + '">' + esc(g.name) + (s && s.ok ? " · " + s.ok : "") + "</button>"; }).join("");
}
$("#prNav").addEventListener("click", e => { const b = e.target.closest("[data-g]"); if (b) { genCur = b.dataset.g; newEx(); } });
function newEx() {
  renderPrNav();
  const g = GENS.find(x => x.id === genCur);
  curEx = g.gen(); curEx.done = false;
  const box = $("#prBox");
  box.innerHTML = '<div class="card"><span class="pill">' + esc(D.temas[g.tema]) + '</span><h3 style="margin-top:8px">' + esc(g.name) + "</h3><p>" + esc(curEx.text) + '</p><div id="asks">' +
    curEx.asks.map((a, k) => '<div class="ans"><label for="a' + k + '" style="color:var(--ink);font-size:16px">' + esc(a[0]) + (typeof a[2] === "string" && a[2] ? " (" + a[2] + ")" : "") + "</label>" +
      (Array.isArray(a[2]) ? '<select id="a' + k + '"><option value="">Elige…</option>' + a[2].map((o, j) => '<option value="' + j + '">' + esc(o) + "</option>").join("") + "</select>" : '<input type="text" inputmode="decimal" id="a' + k + '" autocomplete="off">') +
      '<span class="res" id="r' + k + '"></span></div>').join("") +
    '</div><p class="small muted" style="margin-top:8px">Usa coma para los decimales. Los porcentajes, en %: 12,5 para un 12,5 %. Se admite un pequeño margen por redondeo.</p><div class="row"><button class="btn" type="button" id="prCheck">Comprobar</button><button class="btn ghost" type="button" id="prSol">Ver solución</button><button class="btn ghost" type="button" id="prNew">Otro ejercicio</button></div><div id="prSteps"></div></div>';
  $("#prCheck").addEventListener("click", check);
  $("#prSol").addEventListener("click", showSol);
  $("#prNew").addEventListener("click", newEx);
}
function check() {
  let all = true;
  curEx.asks.forEach((a, k) => {
    const el = $("#a" + k), r = $("#r" + k);
    let ok;
    if (Array.isArray(a[2])) ok = el.value !== "" && +el.value === a[1];
    else { const u = parseNum(el.value, Math.abs(a[1]) >= 1000); ok = Number.isFinite(u) && Math.abs(u - a[1]) <= a[3] + 1e-9; }
    all = all && ok;
    r.className = "res " + (ok ? "ok" : "bad");
    r.textContent = ok ? "Correcto" : (el.value === "" ? "Falta" : "Revisa");
  });
  if (all && !curEx.done) { curEx.done = true; const s = S.pr[genCur] || {ok:0}; s.ok++; S.pr[genCur] = s; save(); renderPrNav(); }
  if (all) $("#prSteps").innerHTML = '<div class="expl ok" style="margin-top:12px"><b>Todo correcto.</b> Pide otro ejercicio o mira la solución para repasar el método.</div>';
}
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const GEN_TEORIA = {
 cartera:"**Teoría.** La rentabilidad de la cartera es la media ponderada de las rentabilidades (pesos = fracción del dinero). El riesgo no: σ² = xA²σA² + xB²σB² + 2·xA·xB·Cov, con Cov = ρ·σA·σB (definición de correlación). Los pesos van al cuadrado porque la varianza mide desviaciones al cuadrado. El mínimo riesgo sale de derivar σ² respecto a xA e igualar a 0.",
 mixta:"**Teoría.** Cartera mixta: x1 en el activo libre (σ = 0, covarianza 0) y x2 en la cartera con riesgo, con x1 + x2 = 1. Endeudarse un k % del presupuesto es x1 = −k y x2 = 1 + k. E = x1·rf + x2·E(S) y σ = x2·σS, porque el activo libre no aporta riesgo.",
 sml:"**Teoría.** La SML es la recta r = rf + β·(RM − rf). Dos títulos en equilibrio son dos puntos de la recta: la pendiente entre ellos es la prima de mercado y el corte con β = 0 es rf. Si un título ofrece más de lo que exige su beta está por encima de la recta (infravalorado); si ofrece menos, por debajo (sobrevalorado).",
 estructura:"**Teoría.** Los activos son una cartera de deuda y acciones: rA = (D/V)·rD + (E/V)·rE y βA igual. Si cambia la deuda pero no los activos, rA y βA no cambian. El nuevo rE sale de MM II: rE = rA + (D/E)·(rA − rD), y la beta igual con βD.",
 comparables:"**Teoría.** La beta de las acciones de los comparables incluye su deuda. Se desapalanca con su D/E (βA = βE/(1 + D/E) si βD = 0) para quedarse con el riesgo del negocio; rA = rf + βA·prima es la tasa del proyecto. Para el coste de tus acciones se reapalanca con tu D/E: βE = βA·(1 + D/E).",
 cmpc:"**Teoría.** CMPC = rD·(1 − t)·D/V + rE·E/V: la deuda cuesta menos porque sus intereses ahorran impuestos. Si cambia la estructura: (1) rA = (D/V)·rD + (E/V)·rE sin impuestos; (2) nuevo rE con MM II y el nuevo D/E; (3) nuevo CMPC con los nuevos pesos.",
 vaa:"**Teoría.** VAA = VAN del caso base + VA de los efectos de la financiación. El caso base se calcula como si no hubiera deuda: flujos sin intereses a rA. Cada año la deuda ahorra t·intereses de impuestos; con deuda fija ese ahorro se descuenta a rD. La amortización suma CAF·t al flujo porque es un gasto deducible que no es un pago.",
 piloto:"**Teoría.** Cuando el riesgo cambia con el tiempo, una sola tasa no sirve. Se valora hacia atrás: en el momento de decidir, la planta tiene riesgo medio (se descuenta a la tasa normal); ese valor se multiplica por la probabilidad de éxito (si fracasa vale 0) y se trae a hoy a la tasa alta del piloto.",
 ec:"**Teoría.** El equivalente cierto es la cantidad segura que vale lo mismo que el flujo arriesgado. Igualando C/(1 + r)^t = EC/(1 + rf)^t sale EC = C·[(1 + rf)/(1 + r)]^t. La tasa r viene del CAPM: r = rf + β·prima.",
 mm:"**Teoría.** Con impuestos, los intereses son deducibles: cada año la deuda ahorra Tc·rD·D. Si es permanente, su VA es esa perpetuidad dividida por rD: Tc·D, y VL = VU + Tc·D. Sin impuestos, MM II dice que rE = rA + (D/E)·(rA − rD)."};
function showSol() {
  const vals = curEx.asks.map(a => Array.isArray(a[2]) ? a[2][a[1]] : a[2] === "%" ? pc(a[1]) : a[2] === "€" ? eu(a[1]) : nf(a[1], 4));
  $("#prSteps").innerHTML = '<h4 style="margin-top:16px">Solución explicada</h4>' + (GEN_TEORIA[genCur] ? '<div class="ex">' + md(GEN_TEORIA[genCur]) + "</div>" : "") + '<p class="small muted">Cada número sale del enunciado de arriba; los resultados intermedios se reutilizan en los pasos siguientes.</p><ol class="steps">' + curEx.steps.map(s => s === "TABLE" ? '<li style="list-style:none">' + curEx.table + "</li>" : "<li>" + md(s) + "</li>").join("") + '</ol><div class="out">' + curEx.asks.map((a, k) => '<div class="v"><small>' + esc(a[0]) + "</small><b>" + esc(vals[k]) + "</b></div>").join("") + "</div>";
}

/* ---------- ejercicios completos ---------- */
const inited = {};
const CASOS = window.CASOS || [];
S.ex = S.ex || {};
const CAE_TXT = {mucho:"Cae mucho", veces:"Ha caído alguna vez", test:"Cae en el test", relacion:"Solo en la relación"};
const PARTES = [[1,"Primera parte · temas 1 a 4"],[2,"Segunda parte · temas 5 a 8"]];
let exCur = CASOS.length ? CASOS[0].id : null;
const exDone = c => Object.keys(S.ex[c.id] || {}).filter(k => (S.ex[c.id] || {})[k]).length;
function exMark(c, k) { const r = S.ex[c.id] || {}; if (!r[k]) { r[k] = true; S.ex[c.id] = r; save(); renderExNav(); exProgress(); } }
function exProgress() {
  const tot = CASOS.reduce((a, c) => a + c.pasos.length, 0), d = CASOS.reduce((a, c) => a + exDone(c), 0);
  const p = $("#exProg"), b = $("#exBar");
  if (p) p.textContent = d + " de " + tot + " apartados resueltos";
  if (b) b.style.width = (tot ? 100 * d / tot : 0) + "%";
}
function renderExNav() {
  $("#exNav").innerHTML = PARTES.map(([n, t]) => '<div class="exgr"><h3>' + t + '</h3><div class="chips">' + CASOS.map((c, i) => c.parte !== n ? "" : '<button class="chip" data-x="' + c.id + '" aria-pressed="' + (exCur === c.id) + '">' + (c.cae === "mucho" ? '<span class="top" title="Cae mucho">★</span> ' : "") + (i + 1) + ". " + esc(c.titulo) + " · " + exDone(c) + "/" + c.pasos.length + "</button>").join("") + "</div></div>").join("");
}
$("#exNav").addEventListener("click", e => { const b = e.target.closest("[data-x]"); if (b) { exCur = b.dataset.x; renderEx(); $("#exBox").scrollIntoView({block:"start"}); } });
function askRow(id, a) {
  const unit = Array.isArray(a[2]) ? "" : a[2];
  return '<div class="ans"><label for="' + id + '" style="color:var(--ink);font-size:16px">' + esc(a[0]) + (unit ? " (" + unit + ")" : "") + "</label>" +
    (Array.isArray(a[2]) ? '<select id="' + id + '"><option value="">Elige…</option>' + a[2].map((o, j) => '<option value="' + j + '">' + esc(o) + "</option>").join("") + "</select>" : '<input type="text" inputmode="decimal" id="' + id + '" autocomplete="off">') +
    '<span class="res" id="' + id + '-r"></span></div>';
}
const askVal = a => Array.isArray(a[2]) ? a[2][a[1]] : a[2] === "%" ? pc(a[1]) : a[2] === "€" ? eu(a[1], Math.abs(a[1]) < 20 ? 4 : 2) : nf(a[1], 4);
function renderEx() {
  if (!inited.x) { inited.x = 1; const f = CASOS.find(c => c.parte === 1 && exDone(c) < c.pasos.length); if (f) exCur = f.id; }
  renderExNav(); exProgress();
  const i = CASOS.findIndex(x => x.id === exCur), c = CASOS[i], done = S.ex[c.id] || {};
  const box = $("#exBox");
  box.innerHTML = '<div class="card"><div class="row"><span class="pill">' + esc(D.temas[c.tema]) + '</span>' + (c.cae ? '<span class="pill' + (c.cae === "mucho" ? " hot" : "") + '">' + CAE_TXT[c.cae] + "</span>" : "") + '<span class="pill">Basado en: ' + esc(c.fuente) + '</span></div><h3 style="margin-top:10px">' + (i + 1) + ". " + esc(c.titulo) + '</h3><div class="ex"><span class="h">Teoría que vas a usar</span>' + c.teoria + '</div><div class="ex" style="border:1.5px solid var(--line)"><span class="h">Enunciado</span>' + esc(c.enunciado) + (c.tabla || "") + "</div></div>" +
    c.pasos.map((p, k) => '<div class="q" id="ex-' + k + '"><div class="meta">' + (p.t === "test" ? "Pregunta de teoría" : "Apartado") + " · paso " + (k + 1) + " de " + c.pasos.length + (done[k] ? ' · <b style="color:var(--ok)">resuelto</b>' : "") + "</div>" +
      (p.t === "num"
        ? '<div class="warn small"><b>Teoría:</b> ' + esc(p.teoria) + '</div><div class="stem">' + esc(p.q) + "</div>" + p.asks.map((a, j) => askRow("x" + k + "-" + j, a)).join("") + '<div class="row" style="margin-top:10px"><button class="btn sm" type="button" data-chk="' + k + '">Comprobar</button><button class="btn sm ghost" type="button" data-sol="' + k + '">Ver solución</button></div><div class="fb"></div>'
        : '<div class="stem">' + esc(p.q) + '</div><div class="opts">' + shuffle(p.o.map((_, j) => j)).map((j, n) => '<button type="button" class="opt" data-k="' + k + '" data-o="' + j + '"><span class="l">' + "abcd"[n] + ")</span><span>" + esc(p.o[j]) + "</span></button>").join("") + '</div><div class="fb"></div>') +
      "</div>").join("") +
    '<div class="row" style="margin-top:16px">' + (i > 0 ? '<button class="btn ghost" type="button" data-go="' + (i - 1) + '">Ejercicio anterior</button>' : "") + (i < CASOS.length - 1 ? '<button class="btn" type="button" data-go="' + (i + 1) + '">Siguiente ejercicio</button>' : "") + "</div>";
  texIn(box);
}
$("#exBox").addEventListener("click", e => {
  const c = CASOS.find(x => x.id === exCur);
  const go = e.target.closest("[data-go]");
  if (go) { exCur = CASOS[+go.dataset.go].id; renderEx(); $("#exBox").scrollIntoView({block:"start"}); return; }
  const ck = e.target.closest("[data-chk]"), sl = e.target.closest("[data-sol]"), op = e.target.closest(".opt[data-o]");
  if (ck) {
    const k = +ck.dataset.chk, p = c.pasos[k]; let all = true;
    p.asks.forEach((a, j) => {
      const el = $("#x" + k + "-" + j), r = $("#x" + k + "-" + j + "-r"); let ok;
      if (Array.isArray(a[2])) ok = el.value !== "" && +el.value === a[1];
      else { const u = parseNum(el.value, Math.abs(a[1]) >= 1000); ok = Number.isFinite(u) && Math.abs(u - a[1]) <= a[3] + 1e-9; }
      all = all && ok; r.className = "res " + (ok ? "ok" : "bad"); r.textContent = ok ? "Correcto" : (el.value === "" ? "Falta" : "Revisa");
    });
    const fb = $("#ex-" + k + " .fb");
    if (all) { fb.innerHTML = '<div class="expl ok" style="margin-top:10px"><b>Correcto.</b> Lee la solución si quieres repasar el razonamiento.</div>'; exMark(c, k); }
    else fb.innerHTML = '<div class="expl bad" style="margin-top:10px"><b>Aún no.</b> Repasa la teoría del recuadro y el redondeo (usa coma para los decimales). Si te atascas, mira la solución.</div>';
  } else if (sl) {
    const k = +sl.dataset.sol, p = c.pasos[k];
    $("#ex-" + k + " .fb").innerHTML = '<div class="expl"><b>Solución explicada</b><ol class="steps">' + p.sol.map(s => "<li>" + md(s) + "</li>").join("") + "</ol>" + (p.tabla || "") + '<div class="out">' + p.asks.map(a => '<div class="v"><small>' + esc(a[0]) + "</small><b>" + esc(askVal(a)) + "</b></div>").join("") + "</div></div>";
  } else if (op && !op.disabled) {
    const k = +op.dataset.k, p = c.pasos[k], j = +op.dataset.o, card = $("#ex-" + k);
    card.querySelectorAll(".opt").forEach(b => { b.disabled = true; const o = +b.dataset.o; if (o === p.k) b.classList.add("ok"); else if (o === j) b.classList.add("bad"); });
    card.querySelector(".fb").innerHTML = '<div class="expl ' + (j === p.k ? "ok" : "bad") + '"><b>' + (j === p.k ? "Correcto." : "Incorrecto.") + "</b> " + esc(p.e) + "</div>";
    if (j === p.k) exMark(c, k);
  }
});

/* ---------- navegación ---------- */
const PAGES = ["inicio","tema1","tema2","tema3","tema4","tema5","tema6","tema7","tema8","flujos","ejercicios","formulario","calculadoras","practica","test","flashcards","examen"];
function route() {
  let h = location.hash.slice(1);
  if (!PAGES.includes(h)) h = "inicio";
  $$(".page").forEach(p => p.classList.toggle("on", p.id === "p-" + h));
  $$("#tabs a").forEach(a => { if (a.getAttribute("href") === "#" + h) { a.setAttribute("aria-current", "page"); a.scrollIntoView({block:"nearest", inline:"nearest"}); } else a.removeAttribute("aria-current"); });
  const page = $("#p-" + h);
  texIn(page);
  if (h === "ejercicios" && !inited.e && CASOS.length) { inited.e = 1; renderEx(); }
  if (h === "formulario" && !inited.f) { inited.f = 1; renderForm(); }
  if (h === "calculadoras" && !inited.c) { inited.c = 1; renderCalc(); }
  if (h === "practica" && !inited.p) { inited.p = 1; newEx(); }
  if (h === "test" && !inited.t) { inited.t = 1; renderTest(); }
  if (h === "flashcards" && !inited.fc) { inited.fc = 1; fcBuild(); }
  if (h === "calculadoras") { const s = $("#cChart"); if (s && s._draw) s._draw(); }
  window.scrollTo(0, 0);
}
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-mode]");
  if (!a) return;
  T.mode = a.dataset.mode;
  if (a.dataset.tema) T.tema = a.dataset.tema;
  if (inited.t) renderTest();
  if (location.hash === "#test") { e.preventDefault(); route(); }
});
window.addEventListener("hashchange", route);
countdown();
refresh();
route();
}
