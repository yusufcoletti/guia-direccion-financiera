/* Ejercicios completos de la primera parte (temas 1 a 4): un ejercicio por tipo, basado en exámenes reales y en la relación de problemas. Se añaden a window.CASOS. */
(function () {
const N = (x, d = 2) => (x + 0).toLocaleString("es-ES", {minimumFractionDigits:d, maximumFractionDigits:d, useGrouping:"always"});
const num = (q, teoria, asks, sol, tabla) => ({t:"num", q, teoria, asks, sol, tabla});
const test = (q, o, k, e) => ({t:"test", q, o, k, e});
const ann = (n, r) => (1 - Math.pow(1 + r, -n)) / r;
const d = (r, t) => Math.pow(1 + r, -t);
const tabla = (cab, filas) => '<div class="scroll" style="margin-top:10px"><table><thead><tr>' + cab.map(c => "<th>" + c + "</th>").join("") + "</tr></thead><tbody>" + filas.map(f => "<tr>" + f.map((c, i) => (i ? "<td>" : "<th>") + c + (i ? "</td>" : "</th>")).join("") + "</tr>").join("") + "</tbody></table></div>";
const tir = (cf, a = -0.9, b = 5) => { const f = r => cf.reduce((s, c, t) => s + c * d(r, t), 0); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

/* ---------- cálculos ---------- */
const gor = (() => { const bpa1 = 2142857.14 * 1.06 / 500000, p0 = 1.59 / 0.04; return {bpa1, p0, sin:bpa1 / 0.1, vaoc:p0 - bpa1 / 0.1, per:p0 / bpa1}; })();
const alfa = (() => { const r = 3 + 1.13 * 9, p = 4 / (r / 100 - 0.12); return {r, p, sin:10 / (r / 100), vaoc:p - 10 / (r / 100), per:p / 10}; })();
const fas = (() => {
  const r = 0.115, b1 = 0.14 * 65, b2 = b1 * 1.07, b3 = b2 * 1.07, b4 = b3 * 1.0345, D = [0.5 * b1, 0.5 * b2, 0.7 * b3, 0.7 * b4], p2 = D[2] / (r - 0.0345);
  const v1 = -D[0] + D[0] * 0.14 / r, v2 = -D[1] + D[1] * 0.14 / r, vaoc = v1 * d(r, 1) + v2 * d(r, 2);
  return {B:[b1, b2, b3, b4], D, p2, p0:D[0] * d(r, 1) + (D[1] + p2) * d(r, 2), v1, v2, vaoc, sin:b1 / r};
})();
const zeta = (() => { const B = [80, 83.2, 86.528, 89.98912], p4 = B[3] / 0.12, D = [64, 66.56, 69.2224]; return {B, D, p4, p0:D[0] * d(0.12, 1) + D[1] * d(0.12, 2) + D[2] * d(0.12, 3) + (B[3] + p4) * d(0.12, 4)}; })();
const rei = (() => { const r = 0.055, a = ann(3, r), v2 = -9 + 0.54 * a, v3 = -7.77 + 0.5439 * a, vaoc = v2 * d(r, 2) + v3 * d(r, 3); return {a, v2, v3, vaoc, sin:15 / r, p0:15 / r + vaoc}; })();
const bon = (() => { const p0 = 0.5 * ann(3, 0.0013) + 1000 * d(0.0013, 3), p1 = 0.5 * ann(2, 0.001) + 1000 * d(0.001, 2); return {p0, p1, r1:100 * ((0.5 + p1) / p0 - 1), mix:100 * tir([-10 * p0, 5 + 7 * p1, 1.5, 3001.5], -0.01, 0.01), obl:60 * ann(10, 0.07) + 1000 * d(0.07, 10)}; })();
const cri = (() => { const f = [80, 90, 70, 100]; return {va:-1000 + 1200 / 1.1, vb:-2000 + 2360 / 1.1, dv:-1000 + 1160 / 1.1, van:-100 + f.reduce((s, c, i) => s + c * d(0.1, i + 1), 0), pr:1 + 20 / 90, prd:1 + (100 - 80 / 1.1) / (90 / 1.21)}; })();
const bopt = (() => {
  const Q = 17850 * 0.25, i = 9425 * 0.07, bait = Q - 2500, bn = (bait - i) * 0.75, b5 = bait + 2750 - 0.4 * 714, bn5 = (b5 - i) * 0.75, f1 = Q * 0.75 + 625 - 114, f2 = Q * 0.75 + 625, vra = 8500 - 2750 * 0.25, vrf = 0.6 * 714 + 0.4 * 714 * 0.25;
  let van = -18850; for (let t = 1; t <= 5; t++) van += (t === 1 ? f1 : f2) * d(0.09, t); van += -1800 * d(0.09, 3) + (vra + vrf + 1800) * d(0.09, 5);
  const vaaf = i * 0.25 * ann(5, 0.07);
  return {Q, i, bait, bn, div:bn * 0.75, b5, bn5, div5:bn5 * 0.75, f1, f2, vra, vrf, vr:vra + vrf + 1800, van, vaaf, vaa:van + vaaf};
})();
const tele = (() => {
  const f1 = 26000 * 0.7 + 2400 - 1450, f2 = 20600, f8 = 26000 * 0.7 + 2100, vr7 = 2000 + 300, vrf = 1625 + 1625 * 0.3, vr10 = 40000 + 7000 + 350 + vrf, cf = [-122500, f1, f2, f2, f2, f2, f2, f2 + vr7, f8, f8, f8 + vr10];
  return {f1, f2, f8, vr7, vrf, vr10, van:cf.reduce((s, c, t) => s + c * d(0.06, t), 0), pr:6 + (122500 - f1 - 5 * f2) / (f2 + vr7)};
})();
const onl = { van:-14000 + 8000 / 1.05 + 8750 * d(0.05, 2) + 10225 * d(0.05, 3) };
const son = { van:-22200000 + 10350000 * d(0.0473, 1) + 10350000 * d(0.0473, 2) + 10600000 * d(0.0473, 3) };
const ren = { van:-70000 + 74200 * ann(5, 0.12), prensa:-29350 + 5100 * ann(10, 0.1) };
const cae = (() => { const vl = 3.6 + 2 * ann(9, 0.04), vc = 0.6 + 7 / 1.04, a = 17000 + 3000 * ann(4, 0.12), b = 12000 + 4000 * ann(3, 0.12), va = -100 + 105 * ann(2, 0.06), vb = -150 + 100 * ann(3, 0.06); return {vl, vc, cl:vl / ann(9, 0.04), cc:vc * 1.04, a, b, ca:a / ann(4, 0.12), cb:b / ann(3, 0.12), va, vb, ea:va / ann(2, 0.06), eb:vb / ann(3, 0.06)}; })();
const pm = (() => { const a = ann(10, 0.08), Q = 800000 / a; return {a, Q, X:(Q + 17500) / 3.575}; })();
const con = (() => { const a = ann(10, 0.065); return {a, van:-912000 - 12000 / 1.065 + 229750 * a + 8400 * d(0.065, 10)}; })();
const tired = (() => { const t0 = -175271.55 * 0.7 + 428000 + 82500; return {desp:175271.55 * 0.7, t0, v1:270000 / 1.1 + 209000 / 1.21, v2:t0 + 17500 * ann(2, 0.1)}; })();

const NUEVOS = [
/* =================================================================== */
{id:"fisher", tema:"t2", cae:"test", titulo:"Fisher: riqueza hoy y mañana", fuente:"Problemas 1, 2 y 3 de la relación · parcial 1 de 2018-19 (app móvil)",
 teoria:String.raw`<ul><li><b>El VAN es el aumento de riqueza medido hoy.</b> Medido dentro de un año es VAN·(1 + r).</li><li><b>Separación de Fisher:</b> la empresa invierte hasta maximizar el VAN, sin preguntar a los accionistas si prefieren consumir hoy o mañana. Cada uno ajusta después su consumo prestando o endeudándose en el mercado.</li><li>Para llevar dinero de hoy a mañana multiplicas por (1 + r); para traerlo de mañana a hoy divides por (1 + r).</li></ul><div class="tx">VAN=-C_0+\frac{C_1}{1+r}\qquad \Delta\text{riqueza}_{t=0}=VAN\qquad \Delta\text{riqueza}_{t=1}=VAN\,(1+r)</div>`,
 enunciado:"Un inversor tiene hoy 12.000 €. El tipo de interés del mercado de capitales a un año es del 4 %. Invierte 4.000 € en activos reales y con ello consigue un VAN de 2.000 €, que es el máximo posible. El horizonte es de un año.",
 pasos:[
  num("¿Qué flujo de caja recibirá dentro de un año por su inversión?","Con un solo flujo futuro, despejas C1 de la fórmula del VAN.",[["Valor actual del flujo",6000,"€",0.5],["Flujo en t = 1",6240,"€",0.5]],[
   "**Teoría.** El VAN compara lo que pagas hoy (C0) con el valor actual de lo que cobrarás: VAN = −C0 + C1/(1 + r).",
   "**Datos del enunciado.** C0 = 4.000 (lo que invierte en activos reales), VAN = 2.000 y r = 4 % = 0,04.",
   "**Valor actual.** Pasas C0 al otro lado: C1/(1 + r) = VAN + C0 = 2.000 + 4.000 = **6.000 €**.",
   "**Flujo.** Para llevarlo de hoy a dentro de un año multiplicas por (1 + r): 6.000 × 1,04 = **6.240 €**."]),
  num("Si solo quisiera consumir en el futuro (t = 1), ¿cuánto tendría invirtiendo y cuánto sin invertir? ¿Cuánto aumenta su riqueza?","Quien prefiere el futuro presta en el mercado, al 4 %, todo lo que le sobra hoy.",[["Riqueza en t = 1 con la inversión",14560,"€",0.5],["Riqueza en t = 1 sin la inversión",12480,"€",0.5],["Aumento de riqueza en t = 1",2080,"€",0.5]],[
   "**Teoría.** Todo el dinero se mide en t = 1. Lo que no se invierte en activos reales se presta al tipo de mercado.",
   "**Con la inversión.** Le quedan 12.000 − 4.000 = 8.000, que presta: 8.000 × 1,04 = 8.320. Suma los 6.240 del proyecto (apartado anterior): 8.320 + 6.240 = **14.560 €**.",
   "**Sin la inversión.** Presta los 12.000: 12.000 × 1,04 = **12.480 €**.",
   "**Aumento.** 14.560 − 12.480 = **2.080 €**, que es justo VAN × (1 + r) = 2.000 × 1,04."]),
  num("Si solo quisiera consumir hoy (t = 0), ¿cuánto podría gastar invirtiendo? ¿Cuánto aumenta su riqueza?","Quien prefiere el presente se endeuda hoy contra el flujo futuro del proyecto.",[["Consumo máximo hoy con la inversión",14000,"€",0.5],["Aumento de riqueza en t = 0",2000,"€",0.5]],[
   "**Teoría.** Puede pedir prestado hoy el valor actual de lo que cobrará mañana y devolver el préstamo con ese cobro.",
   "**Cálculo.** Le quedan 8.000 y pide prestado 6.240/1,04 = 6.000. Total: 8.000 + 6.000 = **14.000 €**. Con los 6.240 del año 1 paga la deuda (6.000 × 1,04 = 6.240).",
   "**Aumento.** Sin invertir podía gastar 12.000: 14.000 − 12.000 = **2.000 €**, que es el VAN.",
   "**Interpretación.** Al que prefiere hoy y al que prefiere mañana les conviene la misma inversión. Eso es la separación de Fisher."]),
  test("Una empresa ya invierte lo necesario para maximizar su VAN. Si baja el tipo de interés:",["Aumenta la inversión óptima y empeora el inversor que prefiere consumir en el futuro","Aumenta la inversión óptima y empeora el inversor que prefiere consumir hoy","Disminuye la inversión óptima y mejora el que prefiere consumir en el futuro","No cambia nada, por la separación de Fisher"],0,"Con un r más bajo hay más proyectos con VAN positivo, así que se invierte más. Quien prefiere el futuro presta su dinero y ahora le pagan menos: empeora. Quien prefiere hoy se endeuda más barato: mejora."),
  test("Si el tipo para endeudarse es mayor que el tipo para prestar:",["Prestamistas y prestatarios no se ponen de acuerdo en la inversión que maximiza el VAN","La inversión óptima sigue siendo la misma para todos","La recta de quien presta es más inclinada que la de quien se endeuda","Ningún proyecto puede tener VAN positivo"],0,"La separación de Fisher necesita un único tipo de interés. Con dos tipos, cada grupo descuenta a una tasa distinta: el que se endeuda usa la más alta y querría invertir menos."),
  num("(Parcial 2018-19) Cobras 12.000 € este año y 12.600 € el próximo. Inviertes 10.000 € en una app que dará 13.000 € el próximo año. El mercado está al 15 %. ¿Qué rentabilidad tiene la app? ¿Cuánto dinero máximo puedes tener en el año 1 con la app y sin ella?","Compara la rentabilidad del proyecto con el coste de oportunidad (lo que da el mercado).",[["Rentabilidad de la app",30,"%",0.05],["Máximo en t = 1 con la app",27900,"€",1],["Máximo en t = 1 sin la app",26400,"€",1]],[
   "**Rentabilidad.** (13.000 − 10.000)/10.000 = **30 %**, mayor que el 15 % del mercado: el VAN es positivo.",
   "**Con la app.** Sobran 12.000 − 10.000 = 2.000, que prestas: 2.000 × 1,15 = 2.300. Total en t = 1: 12.600 (sueldo) + 13.000 (app) + 2.300 = **27.900 €**.",
   "**Sin la app.** Prestas los 12.000: 12.000 × 1,15 = 13.800. Más el sueldo: 13.800 + 12.600 = **26.400 €**.",
   "**Comprobación.** La diferencia es 1.500. El VAN es −10.000 + 13.000/1,15 = " + N(-10000 + 13000 / 1.15) + ", y × 1,15 = 1.500."])
 ]},
/* =================================================================== */
{id:"gordon", tema:"t2", cae:"mucho", titulo:"Precio de una acción: Gordon, VAOC y PER", fuente:"Parcial 1 de noviembre de 2024 (Lauson Corp) · examen de julio de 2020 (ALFA) · problemas 4 y 6",
 teoria:String.raw`<ul><li>El precio de una acción es el valor actual de sus dividendos. Si crecen siempre al mismo ritmo g, se usa <b>Gordon</b>. Exige r &gt; g.</li><li><b>g = b·ROE</b>: la empresa crece porque retiene una parte b del beneficio y la reinvierte a una rentabilidad ROE. Tasa de retención b = 1 − tasa de reparto.</li><li>En el numerador va el dividendo <b>del año que viene</b> (DIV1), nunca el que se acaba de pagar.</li><li><b>VAOC</b> es la parte del precio que viene de las oportunidades de crecimiento. BPA1/r es lo que valdría la acción si repartiera todo y no creciera.</li></ul><div class="tx">P_0=\frac{DIV_1}{r-g}\qquad g=b\cdot ROE\qquad P_0=\frac{BPA_1}{r}+VAOC\qquad PER=\frac{P_0}{BPA_1}</div>`,
 enunciado:"Es 31 de diciembre de 2023 y hay que valorar las acciones de Lauson Corp por descuento de dividendos. La empresa tiene 500.000 acciones, la rentabilidad de sus reinversiones (ROE) es del 9,23 % y los dividendos seguirán creciendo a la misma tasa constante. La tasa de capitalización del mercado es del 10 %. Su historial es:",
 tabla:tabla(["Año","Beneficio neto (€)","Dividendos (€)"],[["2023","2.142.857,14","750.000,00"],["2022","2.021.563,34","707.547,17"],["2021","1.907.135,23","667.497,33"],["2020","1.799.184,18","629.714,46"]]),
 pasos:[
  num("Halla la tasa de reparto, la tasa de retención y la tasa de crecimiento de los dividendos.","Reparto = dividendos/beneficio. Lo que no se reparte se retiene (b), y g = b·ROE.",[["Tasa de reparto",35,"%",0.05],["Tasa de retención b",65,"%",0.05],["Crecimiento g",6,"%",0.02]],[
   "**Teoría.** El beneficio solo tiene dos destinos: repartirse o reinvertirse. Lo que se reinvierte rinde el ROE y eso hace crecer el beneficio del año siguiente: g = b × ROE.",
   "**Reparto.** De la tabla, en 2023: 750.000 / 2.142.857,14 = 0,35 = **35 %**. En los otros años sale lo mismo, así que la política es constante.",
   "**Retención.** b = 1 − 0,35 = **65 %**.",
   "**Crecimiento.** g = 0,65 × 9,23 % = 5,9995 % ≈ **6 %**.",
   "**Comprobación con la tabla.** 750.000 / 707.547,17 = 1,06: los dividendos han crecido un 6 % cada año."]),
  num("Calcula el dividendo por acción de 2023, el de 2024 y el precio de la acción hoy.","Pasa los dividendos totales a euros por acción. Gordon necesita el dividendo del próximo año.",[["DIV por acción de 2023",1.5,"€",0.005],["DIV por acción de 2024",1.59,"€",0.005],["Precio P0",gor.p0,"€",0.05]],[
   "**Dividendo de 2023 (DIV0).** 750.000 € / 500.000 acciones = **1,50 €**. Ya se ha pagado: no lo recibe quien compra hoy.",
   "**Dividendo de 2024 (DIV1).** DIV1 = DIV0 × (1 + g) = 1,50 × 1,06 = **1,59 €**.",
   "**Gordon.** P0 = DIV1/(r − g) = 1,59 / (0,10 − 0,06) = 1,59 / 0,04 = **39,75 €**. El 0,10 es la tasa de capitalización del enunciado."]),
  num("Descompón el precio: BPA de 2024, valor sin crecimiento, VAOC y PER.","P0 = BPA1/r + VAOC. Despejas el VAOC.",[["BPA de 2024",gor.bpa1,"€",0.01],["Valor sin crecimiento (BPA1/r)",gor.sin,"€",0.1],["VAOC",gor.vaoc,"€",0.1],["PER",gor.per,"",0.03]],[
   "**BPA de 2024.** El beneficio también crece al 6 %: 2.142.857,14 × 1,06 / 500.000 = **" + N(gor.bpa1, 4) + " €**.",
   "**Valor sin crecimiento.** Si repartiera todo, el beneficio sería constante para siempre: una perpetuidad. BPA1/r = " + N(gor.bpa1, 4) + " / 0,10 = **" + N(gor.sin) + " €**.",
   "**VAOC.** P0 − BPA1/r = 39,75 − " + N(gor.sin) + " = **" + N(gor.vaoc) + " €**.",
   "**PER.** P0/BPA1 = 39,75 / " + N(gor.bpa1, 4) + " = **" + N(gor.per) + "** veces."]),
  test("El VAOC de Lauson sale negativo aunque sus dividendos crecen al 6 %. ¿Por qué?",["Porque reinvierte a un ROE del 9,23 %, menor que el 10 % que exige el mercado","Porque reparte demasiado dividendo","Porque g es mayor que r","Porque el PER es menor que 10"],0,"Crecer no es lo mismo que crear valor. Si ROE < r, cada euro retenido vale menos que repartido y el VAOC es negativo. Con ROE = r sería 0 y con ROE > r, positivo."),
  num("(Julio de 2020) Acción ALFA: β = 1,13; reparto del 40 %; BPA1 = 10 €; ROE = 20 %; rf = 3 %; rentabilidad del mercado = 12 %. Calcula la rentabilidad exigida, g, el precio, el VAOC y el PER.","Aquí r no te la dan: sale del CAPM (tema 5). El resto es igual.",[["Rentabilidad exigida r",alfa.r,"%",0.01],["Crecimiento g",12,"%",0.02],["Precio P0",alfa.p,"€",0.6],["VAOC",alfa.vaoc,"€",0.6],["PER",alfa.per,"",0.1]],[
   "**Tasa (CAPM).** r = rf + β·(RM − rf) = 3 + 1,13 × (12 − 3) = 3 + 10,17 = **13,17 %**.",
   "**Crecimiento.** b = 1 − 0,40 = 0,60; g = 0,60 × 20 % = **12 %**.",
   "**Precio.** DIV1 = 0,40 × 10 = 4 €. P0 = 4 / (0,1317 − 0,12) = 4 / 0,0117 = **" + N(alfa.p) + " €**.",
   "**VAOC.** BPA1/r = 10 / 0,1317 = " + N(alfa.sin) + ". VAOC = " + N(alfa.p) + " − " + N(alfa.sin) + " = **" + N(alfa.vaoc) + " €**: casi el 78 % del precio es crecimiento, porque ROE (20 %) > r (13,17 %).",
   "**PER.** " + N(alfa.p) + " / 10 = **" + N(alfa.per) + "**."]),
  num("(Problema 6) Una acción cotiza a 73 €. El BPA esperado es 2,80 €, el dividendo esperado 1,68 € y el ROE 20 %. ¿Cuánto valen g y r?","Gordon al revés: si te dan el precio, despejas r = DIV1/P0 + g.",[["Crecimiento g",8,"%",0.02],["Tasa de capitalización r",100 * 1.68 / 73 + 8,"%",0.03]],[
   "**Reparto y retención.** 1,68 / 2,80 = 0,60, así que b = 0,40.",
   "**g.** 0,40 × 20 % = **8 %**. Ojo: usar 0,60 (el reparto) da 12 %, que es la respuesta trampa.",
   "**r.** Despejando Gordon: r = DIV1/P0 + g = 1,68/73 + 0,08 = 2,30 % + 8 % = **" + N(100 * 1.68 / 73 + 8) + " %**. El 2,30 % es la rentabilidad por dividendo."]),
  test("Dos inversores compran hoy la misma acción: uno la venderá dentro de un año y otro dentro de dos. ¿Qué precio pagan?",["El mismo: el precio no depende de cuánto tiempo se mantenga la acción","Paga más el que la mantiene dos años, porque cobra más dividendos","Paga más el que vende antes, porque recupera antes su dinero","Depende de si reparte más o menos del 50 %"],0,"El precio de venta ya recoge los dividendos posteriores. Con DIV1 = 5, g = 5 % y r = 10 % los dos pagan 5/(0,10 − 0,05) = 100 €. Cayó en el parcial de 2018-19."),
  test("Una empresa con BPA1 = 20 € paga DIV1 = 10 €, crece al 4 % y r = 8 %. Su VAOC es:",["Cero: P0 = 250 = 20/0,08, porque reinvierte justo a la tasa r","250 €, porque reinvierte la mitad del beneficio","Negativo, porque g < r","No se puede calcular sin conocer el ROE"],0,"P0 = 10/(0,08 − 0,04) = 250 y BPA1/r = 20/0,08 = 250. VAOC = 0. El ROE sí se puede sacar: g/b = 4 %/0,5 = 8 % = r.")
 ]},
/* =================================================================== */
{id:"fases", tema:"t2", cae:"mucho", titulo:"Acciones con crecimiento por fases", fuente:"Parcial 1 de 2018-19, problema 1 (3,5 puntos) · problemas 9 y 10 · mismo tipo en la ordinaria de enero de 2026 (Trank)",
 teoria:String.raw`<ul><li>Si la ROE o el reparto cambian, Gordon no vale desde el principio. Haces una <b>tabla año a año</b> hasta que todo se estabiliza y ahí calculas un <b>precio terminal</b>.</li><li>El precio terminal en T usa el dividendo del año <b>siguiente</b> y se descuenta <b>T años</b>.</li><li>Si «la ROE desciende», el nuevo ROE se aplica solo a las <b>reinversiones nuevas</b>. Lo ya invertido sigue rindiendo lo de antes.</li><li>Los dos métodos (dividendos y VAOC) tienen que dar el mismo precio: te sirve de comprobación.</li></ul><div class="tx">P_0=\sum_{t=1}^{T}\frac{DIV_t}{(1+r)^t}+\frac{P_T}{(1+r)^T}\qquad P_T=\frac{DIV_{T+1}}{r-g}</div><div class="tx">VAN_t=-I_t+\frac{ROE\cdot I_t}{r}\qquad VAOC=\sum\frac{VAN_t}{(1+r)^t}</div>`,
 enunciado:"La empresa C tiene un ROE del 14 %, reparte el 50 % de sus beneficios y su capital contable es de 65 € por acción. El ROE y el reparto se mantienen dos años. Después, la competencia hará bajar el ROE al 11,5 % y el reparto subirá al 70 %. El coste de capital es del 11,5 %.",
 pasos:[
  num("Calcula la tasa de crecimiento de cada fase.","g = b·ROE, con el b y el ROE de cada fase.",[["g en los años 1 y 2",7,"%",0.02],["g desde el año 3",3.45,"%",0.02]],[
   "**Fase 1.** Reparte el 50 %, así que retiene b = 50 %. g = 0,50 × 14 % = **7 %**.",
   "**Fase 2.** Reparte el 70 %, así que b = 30 %. g = 0,30 × 11,5 % = **3,45 %**."]),
  num("(A) Calcula el beneficio por acción (BPA) de los años 1 a 4.","El primer BPA sale del ROE: BPA1 = ROE × capital contable por acción. Después, BPA(t+1) = BPA(t) + ROE × lo reinvertido.",[["BPA1",fas.B[0],"€",0.01],["BPA2",fas.B[1],"€",0.01],["BPA3",fas.B[2],"€",0.015],["BPA4",fas.B[3],"€",0.02]],[
   "**BPA1.** El ROE es beneficio/capital contable: BPA1 = 0,14 × 65 = **9,10 €**.",
   "**BPA2.** En el año 1 reinvierte 0,50 × 9,10 = 4,55 al 14 %: gana 4,55 × 0,14 = 0,637 más. BPA2 = 9,10 + 0,637 = **9,737 €** (= 9,10 × 1,07).",
   "**BPA3.** En el año 2 reinvierte 4,8685 al 14 %: + 0,6816. BPA3 = **" + N(fas.B[2], 4) + " €**.",
   "**BPA4.** En el año 3 ya reinvierte el 30 % (3,1256) y al 11,5 %: + 0,3594. BPA4 = **" + N(fas.B[3], 4) + " €** (= BPA3 × 1,0345)."],
   tabla(["Año","1","2","3","4"],[["BPA"].concat(fas.B.map(x => N(x, 4))),["Reparto","50 %","50 %","70 %","70 %"],["DIV"].concat(fas.D.map(x => N(x, 4))),["Reinversión"].concat(fas.B.map((x, i) => N(x - fas.D[i], 4))),["Rinde al","14 %","14 %","11,5 %","11,5 %"]])),
  num("(A) Calcula los dividendos de los años 1 a 4.","DIV = tasa de reparto de ese año × BPA de ese año.",[["DIV1",fas.D[0],"€",0.01],["DIV2",fas.D[1],"€",0.01],["DIV3",fas.D[2],"€",0.015],["DIV4",fas.D[3],"€",0.02]],[
   "**Años 1 y 2 (reparto del 50 %).** DIV1 = 0,5 × 9,10 = **4,55 €**; DIV2 = 0,5 × 9,737 = **4,8685 €**.",
   "**Años 3 y 4 (reparto del 70 %).** DIV3 = 0,7 × " + N(fas.B[2], 4) + " = **" + N(fas.D[2], 4) + " €**; DIV4 = 0,7 × " + N(fas.B[3], 4) + " = **" + N(fas.D[3], 4) + " €**.",
   "**Comprobación.** DIV4/DIV3 = 1,0345: desde el año 3 crece al 3,45 %, así que desde ahí vale Gordon."]),
  num("(B.I) Calcula el precio en el año 2 y el precio actual por descuento de dividendos.","Desde el año 3 el crecimiento es constante, así que Gordon te da el precio en el año 2 (un año antes del primer dividendo que usas).",[["Precio en t = 2",fas.p2,"€",0.1],["Precio actual P0",fas.p0,"€",0.1]],[
   "**Precio terminal.** P2 = DIV3/(r − g) = " + N(fas.D[2], 4) + " / (0,115 − 0,0345) = " + N(fas.D[2], 4) + " / 0,0805 = **" + N(fas.p2) + " €**.",
   "**Precio hoy.** Traes a hoy lo que cobras cada año: DIV1/1,115 + (DIV2 + P2)/1,115² = 4,55/1,115 + (4,8685 + " + N(fas.p2) + ")/1,2432 = 4,08 + " + N((fas.D[1] + fas.p2) * d(0.115, 2)) + " = **" + N(fas.p0) + " €**.",
   "**Ojo.** P2 se descuenta 2 años, no 3: es un precio del año 2 aunque lleve dentro el DIV3."]),
  num("(B.II) Calcula el precio por el método del VAOC.","Cada reinversión es un proyecto: pagas I hoy y ganas ROE·I al año para siempre.",[["VAN de la reinversión del año 1",fas.v1,"€",0.01],["VAN de la reinversión del año 2",fas.v2,"€",0.01],["VAOC",fas.vaoc,"€",0.02],["Precio actual P0",fas.p0,"€",0.1]],[
   "**Reinversión del año 1.** Inviertes 4,55 y ganas 4,55 × 0,14 = 0,637 cada año, a perpetuidad: VAN1 = −4,55 + 0,637/0,115 = −4,55 + 5,5391 = **" + N(fas.v1, 4) + " €** (medido en el año 1).",
   "**Reinversión del año 2.** VAN2 = −4,8685 + 0,6816/0,115 = **" + N(fas.v2, 4) + " €** (medido en el año 2).",
   "**Desde el año 3.** ROE = r = 11,5 %, así que cada VAN es 0.",
   "**VAOC.** Traes los VAN a hoy: " + N(fas.v1, 4) + "/1,115 + " + N(fas.v2, 4) + "/1,115² = **" + N(fas.vaoc) + " €**.",
   "**Precio.** BPA1/r + VAOC = 9,10/0,115 + " + N(fas.vaoc) + " = " + N(fas.sin) + " + " + N(fas.vaoc) + " = **" + N(fas.p0) + " €**. Coincide con los dividendos."]),
  test("(C) ¿Qué comentario es correcto sobre el resultado?",["Solo crean valor las reinversiones de los años 1 y 2; desde el año 3 la empresa crece, pero sin crear valor porque ROE = r","Todas las reinversiones crean valor porque los dividendos crecen siempre","Desde el año 3 las reinversiones destruyen valor porque el ROE ha bajado","El VAOC es 0 porque los dos métodos coinciden"],0,"El apartado de comentario vale 0,5 puntos y siempre es la misma regla: ROE > r crea valor, ROE = r no cambia nada, ROE < r lo destruye. De los 80,87 €, solo 1,74 € son crecimiento."),
  num("(Problema 9, empresa Z) BPA1 = 80 €, reparto del 80 %, ROE del 20 % en las reinversiones de los años 1, 2 y 3. Desde el año 4 no hay más oportunidades y se reparte todo. r = 12 %. Calcula el precio en el año 4 y el precio actual.","Cuando se agota el crecimiento, el dividendo es igual al BPA y constante: el precio terminal es una perpetuidad, BPA/r.",[["BPA del año 4",zeta.B[3],"€",0.05],["Precio en t = 4",zeta.p4,"€",0.6],["Precio actual P0",zeta.p0,"€",0.6]],[
   "**Crecimiento.** b = 0,20; g = 0,20 × 20 % = 4 % hasta el año 4. BPA: 80; 83,20; 86,53; **" + N(zeta.B[3]) + " €**.",
   "**Precio en el año 4.** Desde el año 5 cobras " + N(zeta.B[3]) + " € cada año sin crecer: P4 = " + N(zeta.B[3]) + "/0,12 = **" + N(zeta.p4) + " €**.",
   "**Precio hoy.** Dividendos: 64; 66,56; 69,22 (80 % del BPA) y " + N(zeta.B[3]) + " en el año 4 (100 %). P0 = 64/1,12 + 66,56/1,12² + 69,22/1,12³ + (" + N(zeta.B[3]) + " + " + N(zeta.p4) + ")/1,12⁴ = **" + N(zeta.p0) + " €**.","**Redondeo.** La solución oficial da P4 = 749,92 porque redondea el BPA a 89,99 antes de dividir. Las dos valen."]),
  test("El enunciado dice «después, la competencia hará que la ROE descienda al 11,5 %». ¿A qué se aplica el nuevo ROE?",["Solo a las reinversiones que se hagan a partir de entonces","A todo el capital de la empresa, también al ya invertido","Solo al beneficio que se reparte como dividendo","Al coste de capital r"],0,"Así lo resuelve la corrección oficial del parcial de 2018-19: el capital invertido hasta el año 2 sigue ganando el 14 %. Por eso el BPA3 no baja.")
 ]},
/* =================================================================== */
{id:"reinversion", tema:"t2", cae:"mucho", titulo:"VAOC con reinversiones puntuales", fuente:"Parcial 1 de noviembre de 2025 · problema 8 (MILLION) · ordinaria de 2023-24, problema 3",
 teoria:String.raw`<ul><li>La empresa no crece siempre: hace <b>proyectos concretos en años concretos</b>. Cada proyecto cuesta un dividendo que dejas de cobrar y te da un flujo extra.</li><li>Si el proyecto rinde <b>para siempre</b>, valoras el flujo como perpetuidad (÷ r). Si dura <b>n años</b>, lo valoras con la renta a(n; r) y el capital no se recupera.</li><li>El VAN sale medido en el año de la inversión. Después lo traes a hoy.</li></ul><div class="tx">VAN_t=-I_t+ROE\,I_t\cdot a_{n|r}\qquad a_{n|r}=\frac{1-(1+r)^{-n}}{r}\qquad P_0=\frac{BPA_1}{r}+VAOC</div>`,
 enunciado:"Una empresa espera un BPA de 15 € y estudia dos inversiones. En el año 2 invertirá el 60 % de sus beneficios con un ROE del 6 % durante 3 años. En el año 3 invertirá el 50 % de sus beneficios con un ROE del 7 % durante 3 años. La rentabilidad exigida es del 5,5 %. Hay que calcular el precio y decir si se recomienda el plan.",
 pasos:[
  num("Primera inversión (año 2): capital, flujo anual y VAN en el año 2.","Capital = porcentaje × BPA de ese año. Flujo = ROE × capital, durante 3 años.",[["Capital invertido",9,"€",0.005],["Flujo anual",0.54,"€",0.001],["VAN en t = 2",rei.v2,"€",0.02]],[
   "**Capital.** 60 % del BPA del año 2: 0,60 × 15 = **9 €** por acción. Es dividendo que no cobras.",
   "**Flujo.** 6 % de 9 = **0,54 €** en los años 3, 4 y 5.",
   "**Renta.** a(3; 5,5 %) = (1 − 1,055⁻³)/0,055 = " + N(rei.a, 4) + ". Es lo que valen hoy 3 pagos de 1 €.",
   "**VAN.** −9 + 0,54 × " + N(rei.a, 4) + " = −9 + " + N(0.54 * rei.a, 4) + " = **" + N(rei.v2, 4) + " €**. Muy negativo: en 3 años solo recupera 1,46 de los 9 invertidos."]),
  num("Segunda inversión (año 3): BPA del año 3, capital, flujo y VAN en el año 3.","El BPA del año 3 ya incluye el primer flujo del proyecto anterior. Es la trampa del ejercicio.",[["BPA del año 3",15.54,"€",0.005],["Capital invertido",7.77,"€",0.005],["Flujo anual",0.5439,"€",0.001],["VAN en t = 3",rei.v3,"€",0.02]],[
   "**BPA del año 3.** 15 + 0,54 = **15,54 €**.",
   "**Capital.** 0,50 × 15,54 = **7,77 €**. Con 15 en lugar de 15,54 estaría mal.",
   "**Flujo.** 0,07 × 7,77 = **0,5439 €** en los años 4, 5 y 6.",
   "**VAN.** −7,77 + 0,5439 × " + N(rei.a, 4) + " = **" + N(rei.v3, 4) + " €**."]),
  num("Calcula el VAOC y el precio actual de la acción.","Cada VAN se descuenta desde su año: el primero 2 años y el segundo 3.",[["VAOC",rei.vaoc,"€",0.03],["Precio P0",rei.p0,"€",0.1]],[
   "**VAOC.** " + N(rei.v2, 4) + "/1,055² + (" + N(rei.v3, 4) + ")/1,055³ = " + N(rei.v2 * d(0.055, 2)) + " − " + N(-rei.v3 * d(0.055, 3)) + " = **" + N(rei.vaoc) + " €**.",
   "**Sin crecimiento.** BPA1/r = 15/0,055 = " + N(rei.sin) + " €.",
   "**Precio.** " + N(rei.sin) + " − " + N(-rei.vaoc) + " = **" + N(rei.p0) + " €**."]),
  num("Comprueba el precio con los dividendos: calcula los de los años 2, 3, 4 y 6.","DIV = BPA de ese año − lo que reinvierte ese año.",[["DIV2",6,"€",0.005],["DIV3",7.77,"€",0.005],["DIV4",16.0839,"€",0.005],["DIV6",15.5439,"€",0.005]],[
   "**Año 2.** 15 − 9 = **6 €**. **Año 3.** 15,54 − 7,77 = **7,77 €**.",
   "**Años 4 y 5.** Cobran los dos proyectos: 15 + 0,54 + 0,5439 = **16,0839 €**.",
   "**Año 6.** El primer proyecto ya ha terminado: 15 + 0,5439 = **15,5439 €**. Desde el año 7 vuelve a 15 €.",
   "**Precio.** P6 = 15/0,055 = 272,73. Descontando los seis dividendos y P6 sale otra vez " + N(rei.p0) + " €."],
   tabla(["Año","1","2","3","4","5","6","7 y sig."],[["BPA","15","15","15,54","16,0839","16,0839","15,5439","15"],["− Reinversión","0","9","7,77","0","0","0","0"],["DIV","15","6","7,77","16,0839","16,0839","15,5439","15"]])),
  test("¿Recomendarías el plan de inversión?",["No: el VAOC es negativo y la acción vale menos con el plan que sin él","Sí, porque el ROE (6 % y 7 %) es mayor que la rentabilidad exigida (5,5 %)","Sí, porque el BPA sube en los años 3 a 6","Es indiferente, porque los proyectos son temporales"],0,"ROE > r solo garantiza valor si el proyecto es perpetuo. Aquí dura 3 años y no se recupera el capital: 0,54 € al año durante 3 años no compensa invertir 9 €. Sin plan, la acción vale 272,73 €; con él, 260,58 €."),
  num("(Problema 8, MILLION) BPA de 20 € constante y r = 12 %. En el año 2 reinvierte el 80 % del beneficio al 15 % a perpetuidad. Calcula el VAN en el año 2, el VAOC y el precio.","Ahora el proyecto es perpetuo: divides el flujo entre r.",[["VAN en t = 2",4,"€",0.01],["VAOC",4 * d(0.12, 2),"€",0.01],["Precio P0",20 / 0.12 + 4 * d(0.12, 2),"€",0.05]],[
   "**Capital y flujo.** 0,80 × 20 = 16 €; 16 × 0,15 = 2,40 € al año para siempre.",
   "**VAN.** −16 + 2,40/0,12 = −16 + 20 = **4 €**.",
   "**VAOC.** 4/1,12² = **" + N(4 * d(0.12, 2)) + " €**.",
   "**Precio.** 20/0,12 + 3,19 = 166,67 + 3,19 = **" + N(20 / 0.12 + 4 * d(0.12, 2)) + " €**.",
   "**Rentabilidad mínima aceptable.** El 12 %: si el ROE fuera 12 %, el VAN sería −16 + 1,92/0,12 = 0."]),
  num("(Ordinaria 2023-24) BPA constante de 50 € y r = 10 %. Durante 5 años invierte 20 € por acción al año con una rentabilidad perpetua del 15 %. Calcula el VAN de cada inversión, el VAOC, el precio y el ratio beneficio-precio.","Son 5 proyectos iguales, uno por año: sus VAN forman una renta de 5 años.",[["VAN de cada inversión",10,"€",0.01],["VAOC",10 * ann(5, 0.1),"€",0.05],["Precio P0",500 + 10 * ann(5, 0.1),"€",0.1],["Ratio BPA1/P0",100 * 50 / (500 + 10 * ann(5, 0.1)),"%",0.03]],[
   "**VAN de cada una.** Gana 20 × 0,15 = 3 € al año: −20 + 3/0,10 = **10 €**.",
   "**VAOC.** 10 € en los años 1 a 5: 10 × a(5; 10 %) = 10 × " + N(ann(5, 0.1), 4) + " = **" + N(10 * ann(5, 0.1)) + " €**.",
   "**Precio.** 50/0,10 + " + N(10 * ann(5, 0.1)) + " = **" + N(500 + 10 * ann(5, 0.1)) + " €**.",
   "**Ratio.** 50/" + N(500 + 10 * ann(5, 0.1)) + " = **" + N(100 * 50 / (500 + 10 * ann(5, 0.1))) + " %**, menor que r = 10 %. Siempre pasa cuando VAOC > 0; solo es igual a r si VAOC = 0."])
 ]},
/* =================================================================== */
{id:"bonos", tema:"t2", cae:"veces", titulo:"Bonos: precio, TIR y venta anticipada", fuente:"Prueba 1 de FICO, octubre de 2018, grupo B · test oficial de 12 preguntas",
 teoria:String.raw`<ul><li>El precio de un bono es el valor actual de sus cupones y de su nominal, descontados al <b>tipo de mercado</b>, no al del cupón.</li><li>El precio y el tipo se mueven <b>al revés</b>. Cupón &lt; tipo: cotiza bajo la par (menos que el nominal). Cupón &gt; tipo: sobre la par.</li><li>Si compras a precio de mercado y mantienes hasta el final, tu rentabilidad (TIR) es el tipo de mercado del día de la compra. Si vendes antes, depende del tipo del día de la venta.</li></ul><div class="tx">P_0=C\cdot a_{n|r}+\frac{N}{(1+r)^n}\qquad r_{1\,\text{año}}=\frac{C+P_1}{P_0}-1\qquad P_{perpetua}=\frac{C}{r}</div>`,
 enunciado:"El Estado emite hoy bonos a 3 años con un cupón anual del 0,05 %, y el tipo de interés del mercado es del 0,13 %. Un inversor compra 10 bonos. El enunciado no da el nominal: se supone de 1.000 € (escríbelo en el examen).",
 pasos:[
  num("(a) Calcula el cupón, el precio de un bono y el importe total invertido.","Cupón en euros = tipo del cupón × nominal. Se descuenta al 0,13 %.",[["Cupón anual",0.5,"€",0.001],["Precio de un bono",bon.p0,"€",0.02],["Importe de 10 bonos",10 * bon.p0,"€",0.2]],[
   "**Cupón.** 0,05 % de 1.000 = 0,0005 × 1.000 = **0,50 €** al año.",
   "**Precio.** 0,50/1,0013 + 0,50/1,0013² + 1.000,50/1,0013³ = **" + N(bon.p0) + " €**. El último año cobra cupón y nominal.",
   "**Total.** 10 × " + N(bon.p0, 3) + " = **" + N(10 * bon.p0) + " €**."]),
  test("¿Por qué cada bono cuesta menos de 1.000 €?",["Porque el cupón (0,05 %) es menor que el tipo de mercado (0,13 %): cotiza bajo la par","Porque el Estado siempre emite con descuento","Porque el cupón es mayor que el tipo de mercado","Porque faltan 3 años y el dinero pierde valor con la inflación"],0,"El bono paga menos que el mercado, así que solo se vende si es más barato que su nominal. Con cupón igual al tipo cotizaría a la par (1.000 €)."),
  test("(b) Si mantiene los bonos hasta el vencimiento, ¿qué rentabilidad obtiene?",["El 0,13 %, el tipo de mercado al que compró","El 0,05 %, el tipo del cupón","La media de los dos, el 0,09 %","No se puede saber hasta que venza"],0,"La TIR es la tasa que iguala el precio con el valor actual de lo que cobra. El precio se calculó descontando al 0,13 %, así que la TIR es 0,13 % sin hacer cuentas."),
  num("(c) Vende 7 bonos dentro de un año, cuando el tipo ha bajado al 0,10 %. ¿A qué precio los vende y qué rentabilidad le dan?","El precio de venta se calcula con los años que QUEDAN (2) y el tipo de ESE momento.",[["Precio de venta en t = 1",bon.p1,"€",0.02],["Rentabilidad de los bonos vendidos",bon.r1,"%",0.003]],[
   "**Precio de venta.** Quedan 2 cupones y el nominal: 0,50/1,001 + 1.000,50/1,001² = **" + N(bon.p1) + " €**.",
   "**Rentabilidad.** Ha cobrado el cupón y el precio de venta: (0,50 + " + N(bon.p1) + ")/" + N(bon.p0) + " − 1 = **" + N(bon.r1, 3) + " %**.",
   "**Interpretación.** Gana más del 0,13 % porque el tipo bajó y el precio del bono subió. Si el tipo hubiera subido, ganaría menos."]),
  num("(d) Vende 7 bonos al año y mantiene 3 hasta el final. ¿Qué rentabilidad obtiene en total?","No se hace la media de las dos rentabilidades: sumas todos los flujos año a año y calculas una sola TIR.",[["Flujo total del año 1",5 + 7 * bon.p1,"€",0.2],["Flujo total del año 3",3001.5,"€",0.01],["TIR conjunta",bon.mix,"%",0.004]],[
   "**Año 1.** 10 cupones (5 €) + 7 ventas (7 × " + N(bon.p1, 3) + ") = **" + N(5 + 7 * bon.p1) + " €**.",
   "**Años 2 y 3.** 3 cupones = 1,50 € en el año 2; 1,50 + 3.000 = **3.001,50 €** en el año 3.",
   "**TIR.** La tasa que cumple " + N(10 * bon.p0) + " = " + N(5 + 7 * bon.p1) + "/(1+TIR) + 1,50/(1+TIR)² + 3.001,50/(1+TIR)³. Sale **" + N(bon.mix, 3) + " %**, entre el 0,13 % y el 0,19 %.",
   "**Cómo hallarla a mano.** Prueba dos tasas, una con VAN positivo y otra con VAN negativo, e interpola: TIR ≈ r1 + (r2 − r1)·VAN1/(VAN1 − VAN2)."]),
  num("(Test oficial) Calcula el precio de una obligación a 10 años, nominal 1.000 € y cupón del 6 %, si el mercado da el 7 %. Y el de una deuda perpetua con cupón de 50 € y rentabilidad del 5 %.","La perpetua nunca devuelve el nominal: su precio es cupón/r.",[["Precio de la obligación",bon.obl,"€",0.2],["Precio de la deuda perpetua",1000,"€",0.5]],[
   "**Obligación.** 60 × a(10; 7 %) + 1.000/1,07¹⁰ = 60 × " + N(ann(10, 0.07), 4) + " + 508,35 = **" + N(bon.obl) + " €**. Bajo la par, porque 6 % < 7 %.",
   "**Perpetua.** 50/0,05 = **1.000 €**."]),
  test("Sube el tipo de interés del mercado. ¿Qué bonos caen más de precio?",["Los de plazo largo y cupón bajo","Los de plazo corto","Los de cupón alto","Todos caen lo mismo"],0,"Cuanto más lejos están los cobros, más les afecta el descuento. La duración mide esa sensibilidad: caída aproximada = −duración modificada × subida del tipo.")
 ]},
/* =================================================================== */
{id:"criterios", tema:"t3", cae:"test", titulo:"VAN, TIR, plazo de recuperación e inflación", fuente:"Test oficial de 12 preguntas (pregunta 8) · parcial 1 de noviembre de 2025 · problema 12",
 teoria:String.raw`<ul><li><b>VAN:</b> euros de riqueza creados hoy. Se acepta si es positivo.</li><li><b>TIR:</b> la tasa que hace el VAN igual a cero. Se acepta si es mayor que r. Es un porcentaje: <b>ignora el tamaño</b> del proyecto.</li><li>Con proyectos <b>excluyentes</b> manda el VAN. La TIR solo sirve si la calculas sobre el <b>proyecto incremental</b> (la diferencia entre los dos).</li><li><b>Inflación:</b> flujos nominales con tasa nominal y flujos reales con tasa real. Nunca se mezclan.</li></ul><div class="tx">0=-C_0+\sum\frac{C_t}{(1+TIR)^t}\qquad IR=\frac{VA}{C_0}\qquad 1+r_{real}=\frac{1+r_{nominal}}{1+\pi}</div>`,
 enunciado:"Parte 1. Dos proyectos excluyentes: A cuesta 1.000 € y da 1.200 € en un año; B cuesta 2.000 € y da 2.360 € en un año. El coste de oportunidad es del 10 %. Parte 2. Otro proyecto tiene estos flujos en términos reales: −100, 80, 90, 70 y 100 € (años 0 a 4). La tasa nominal es del 13,3 % y la inflación del 3 %.",
 pasos:[
  num("Parte 1. Calcula el VAN y la TIR de cada proyecto.","Con un solo flujo, la TIR es C1/C0 − 1.",[["VAN de A",cri.va,"€",0.05],["TIR de A",20,"%",0.05],["VAN de B",cri.vb,"€",0.05],["TIR de B",18,"%",0.05]],[
   "**A.** VAN = −1.000 + 1.200/1,10 = **" + N(cri.va) + " €**; TIR = 1.200/1.000 − 1 = **20 %**.",
   "**B.** VAN = −2.000 + 2.360/1,10 = **" + N(cri.vb) + " €**; TIR = 2.360/2.000 − 1 = **18 %**.",
   "**Conflicto.** La TIR prefiere A y el VAN prefiere B."]),
  num("Parte 1. Analiza el proyecto incremental B − A: flujo del año 1, TIR y VAN.","Pregúntate si merece la pena poner los 1.000 € de más que pide B.",[["Flujo incremental del año 1",1160,"€",0.5],["TIR incremental",16,"%",0.05],["VAN incremental",cri.dv,"€",0.05]],[
   "**Flujos.** Hoy: −2.000 − (−1.000) = −1.000. En el año 1: 2.360 − 1.200 = **1.160 €**.",
   "**TIR incremental.** 1.160/1.000 − 1 = **16 %**, mayor que el 10 %: compensa poner los 1.000 € de más.",
   "**VAN incremental.** −1.000 + 1.160/1,10 = **" + N(cri.dv) + " €** = " + N(cri.vb) + " − " + N(cri.va) + "."]),
  test("¿Qué proyecto eliges?",["B, porque su VAN es mayor y la TIR incremental supera el 10 %","A, porque su TIR es mayor","Cualquiera, porque los dos tienen VAN positivo","Ninguno, porque se contradicen"],0,"Entre proyectos excluyentes se elige el de mayor VAN. La TIR de A es más alta, pero sobre la mitad de dinero: ganas un 20 % de 1.000 en vez de un 18 % de 2.000."),
  num("Parte 2. Calcula la tasa real y el VAN.","Los flujos están en términos reales, así que la tasa también tiene que ser real.",[["Tasa real",10,"%",0.02],["VAN",cri.van,"€",0.05]],[
   "**Tasa real (Fisher).** 1 + r real = 1,133/1,03 = 1,10, así que r real = **10 %**. No es 13,3 − 3 = 10,3 %: esa resta solo es una aproximación.",
   "**VAN.** −100 + 80/1,1 + 90/1,1² + 70/1,1³ + 100/1,1⁴ = −100 + 72,73 + 74,38 + 52,59 + 68,30 = **" + N(cri.van) + " €**."]),
  num("Parte 2. Calcula el plazo de recuperación y el plazo de recuperación descontado (en años).","Vas sumando flujos hasta recuperar los 100 €. En el último año, interpolas: lo que falta entre el flujo de ese año.",[["Plazo de recuperación",cri.pr,"",0.02],["Plazo descontado",cri.prd,"",0.02]],[
   "**Simple.** Tras el año 1 llevas 80 y faltan 20. El año 2 da 90: 1 + 20/90 = **" + N(cri.pr) + " años**.",
   "**Descontado.** Con valores actuales (apartado anterior): tras el año 1 llevas 72,73 y faltan 27,27. El año 2 aporta 74,38: 1 + 27,27/74,38 = **" + N(cri.prd) + " años**.",
   "**Defecto de los dos.** Ignoran lo que pasa después de recuperar la inversión."]),
  test("Un proyecto tiene flujos −, +, −. ¿Qué problema da la TIR?",["Puede haber varias TIR, o ninguna, porque los flujos cambian de signo más de una vez","La TIR siempre sale negativa","La TIR coincide con el VAN","Ninguno: la TIR vale en cualquier caso"],0,"Cada cambio de signo puede añadir una TIR. Otros defectos: ignora el tamaño, supone que los flujos se reinvierten a la propia TIR y en financiación la regla se invierte (se acepta si TIR < r)."),
  test("¿Cuál de estas afirmaciones es correcta?",["El VAN sirve para elegir entre dos proyectos con el mismo horizonte temporal","La TIR sirve para elegir entre proyectos con distinto desembolso inicial","VAN y TIR llevan siempre a la misma decisión","El plazo de recuperación descontado tiene en cuenta todos los flujos"],0,"Es el problema 12. Si los horizontes son distintos y los equipos se renuevan, se usa el coste anual equivalente (CAE).")
 ]},
/* =================================================================== */
{id:"proyecto", tema:"t4", cae:"mucho", titulo:"Proyecto completo: BAIT, flujos, valor residual y VAN", fuente:"Ordinaria de enero de 2025 (BOPT, 4 puntos) · mismo esquema que LA ROJA (2012) y Galatino",
 teoria:String.raw`<ul><li><b>Beneficio y flujo no son lo mismo.</b> En el beneficio (BAIT, BN) entran la amortización y los intereses. En el flujo de caja no: la amortización solo cuenta por el impuesto que ahorra y los intereses ya están en la tasa.</li><li>El activo puede amortizarse en más años de los que dura el proyecto. Entonces al final queda <b>valor neto contable (VNC)</b>, y la venta da plusvalía (paga impuesto) o pérdida (ahorra impuesto).</li><li>El fondo de maniobra (FM) es dinero parado: si <b>sube</b>, sale caja; si baja, entra.</li></ul><div class="tx">FNC_t=(I-G)(1-t)+CAF\cdot t-\Delta FM_t\qquad VR=P_{venta}-(P_{venta}-VNC)\,t</div><div class="tx">BAIT=I-G-CAF\qquad BN=(BAIT-\text{intereses})(1-t)</div>`,
 enunciado:"BOPT estudia un proyecto de 5 años. Necesita un activo fijo de 18.250 €, amortizable linealmente en 7 años con valor residual contable de 750 €, y a finales del año 3 comprará un solar de 1.800 €. Las ventas serán de 17.850 € al año y los costes el 75 % de las ventas. El fondo de maniobra inicial es de 600 € y después el 4 % de las ventas. Al final, el activo fijo se vende por 8.500 €, el solar por 1.800 € y el FM se recupera al 60 % de su valor contable. t = 25 %, coste de oportunidad 9 % y se reparte el 75 % del beneficio. El 50 % de la inversión inicial (activo fijo y FM) se financia con un préstamo al 7 % que se devuelve entero al final. La empresa tiene otros proyectos con beneficios.",
 pasos:[
  num("Prepara los datos: amortización anual, valor neto contable en el año 5, saldo del FM desde el año 1 y variación del FM en el año 1.","La amortización va con la vida FISCAL (7 años), no con la del proyecto (5).",[["Amortización (CAF)",2500,"€",0.5],["VNC en el año 5",5750,"€",0.5],["Saldo del FM (años 1 a 5)",714,"€",0.5],["Variación del FM en el año 1",114,"€",0.5]],[
   "**Amortización.** (coste − valor residual contable)/años = (18.250 − 750)/7 = **2.500 €**.",
   "**VNC.** Lo que falta por amortizar cuando acaba el proyecto: 18.250 − 5 × 2.500 = **5.750 €**.",
   "**FM.** 4 % de 17.850 = **714 €** todos los años (las ventas son constantes).",
   "**Variación.** 714 − 600 = **114 €** en el año 1. En los años 2 a 5 no cambia: 0."]),
  num("(1) Calcula los intereses, el BAIT, el beneficio neto y el dividendo de los años 1 a 4.","BAIT = ingresos − costes − amortización. Los intereses solo se restan después, para llegar al BN.",[["Intereses",bopt.i,"€",0.5],["BAIT",bopt.bait,"€",0.5],["Beneficio neto",bopt.bn,"€",0.5],["Dividendo",bopt.div,"€",0.5]],[
   "**Préstamo.** 50 % de (18.250 + 600) = 9.425 €. Se devuelve al final (americano), así que los intereses son iguales cada año: 9.425 × 0,07 = **" + N(bopt.i) + " €**.",
   "**BAIT.** 17.850 − 13.387,50 (75 % de las ventas) − 2.500 = **" + N(bopt.bait) + " €**.",
   "**BN.** (BAIT − intereses) × (1 − t) = (1.962,50 − 659,75) × 0,75 = **" + N(bopt.bn) + " €**.",
   "**Dividendo.** 75 % de " + N(bopt.bn) + " = **" + N(bopt.div) + " €**."]),
  num("(1) Calcula el BAIT, el beneficio neto y el dividendo del año 5.","En el último año el BAIT incluye además el resultado de vender el activo y la pérdida del FM.",[["BAIT del año 5",bopt.b5,"€",0.5],["Beneficio neto del año 5",bopt.bn5,"€",0.5],["Dividendo del año 5",bopt.div5,"€",0.5]],[
   "**Venta del activo.** 8.500 − 5.750 (VNC) = + 2.750 de plusvalía.",
   "**Pérdida del FM.** Solo recupera el 60 %: pierde 0,40 × 714 = 285,60.",
   "**BAIT.** 1.962,50 + 2.750 − 285,60 = **" + N(bopt.b5) + " €**.",
   "**BN.** (" + N(bopt.b5) + " − 659,75) × 0,75 = **" + N(bopt.bn5) + " €**. **Dividendo:** × 0,75 = **" + N(bopt.div5) + " €**."]),
  num("(2) Calcula la inversión inicial y los flujos netos de caja de explotación.","Aquí ya no hay intereses. La amortización solo aparece como ahorro fiscal: CAF × t.",[["Inversión inicial",18850,"€",0.5],["Flujo del año 1",bopt.f1,"€",0.5],["Flujo de los años 2 a 5",bopt.f2,"€",0.5]],[
   "**Inversión inicial.** 18.250 + 600 = **18.850 €**. El préstamo no se resta: la financiación va en la tasa.",
   "**Explotación después de impuestos.** (17.850 − 13.387,50) × 0,75 = 4.462,50 × 0,75 = 3.346,88.",
   "**Ahorro fiscal de la amortización.** 2.500 × 0,25 = 625.",
   "**Año 1.** 3.346,88 + 625 − 114 (sube el FM) = **" + N(bopt.f1) + " €**.",
   "**Años 2 a 5.** 3.346,88 + 625 = **" + N(bopt.f2) + " €**. (El solar del año 3 se resta aparte, como inversión)."]),
  num("(2) Calcula el valor residual después de impuestos del activo fijo, del FM y el total con el solar.","Plusvalía: pagas impuesto. Pérdida: ahorras impuesto. Si vendes al mismo precio al que compraste, nada.",[["Activo fijo",bopt.vra,"€",0.5],["Fondo de maniobra",bopt.vrf,"€",0.5],["Total con el solar",bopt.vr,"€",1]],[
   "**Activo fijo.** 8.500 − (8.500 − 5.750) × 0,25 = 8.500 − 687,50 = **" + N(bopt.vra) + " €**.",
   "**FM.** Cobra 0,60 × 714 = 428,40 y ahorra impuestos por la pérdida: 285,60 × 0,25 = 71,40. Total **" + N(bopt.vrf) + " €**.",
   "**Solar.** Los terrenos no se amortizan y se vende por lo que costó: 1.800 € sin impuesto.",
   "**Total.** " + N(bopt.vra) + " + " + N(bopt.vrf) + " + 1.800 = **" + N(bopt.vr) + " €**."]),
  num("(3) Calcula el VAN básico.","Pon cada flujo en su año. No olvides el solar en el año 3.",[["VAN",bopt.van,"€",1.5]],[
   "**Año 3.** " + N(bopt.f2) + " − 1.800 (solar) = " + N(bopt.f2 - 1800) + ". **Año 5.** " + N(bopt.f2) + " + " + N(bopt.vr) + " = " + N(bopt.f2 + bopt.vr) + ".",
   "**VAN.** −18.850 + " + N(bopt.f1) + "/1,09 + " + N(bopt.f2) + "/1,09² + " + N(bopt.f2 - 1800) + "/1,09³ + " + N(bopt.f2) + "/1,09⁴ + " + N(bopt.f2 + bopt.vr) + "/1,09⁵ = **" + N(bopt.van) + " €**.",
   "**Conclusión.** VAN > 0: se acepta, porque aumenta el valor de la empresa en " + N(bopt.van) + " €."],
   tabla(["Año","0","1","2","3","4","5"],[["Inversión","−18.850","","","−1.800","",""],["Explotación",""].concat([bopt.f1, bopt.f2, bopt.f2, bopt.f2, bopt.f2].map(x => N(x))),["Valor residual","","","","","",N(bopt.vr)],["FNC","−18.850"].concat([bopt.f1, bopt.f2, bopt.f2 - 1800, bopt.f2, bopt.f2 + bopt.vr].map(x => N(x)))])),
  test("¿Por qué no se restan los intereses del préstamo en los flujos de caja?",["Porque el coste de la financiación ya está en la tasa de descuento; restarlos sería contarlo dos veces","Porque los intereses no son deducibles","Porque el préstamo se devuelve al final","Porque los paga el Estado"],0,"Es la pregunta de teoría que más se repite en los flujos. Los intereses solo aparecen en el BN y en el dividendo."),
  num("(Añadido, enlaza con el tema 8) Con deuda fija, ¿cuánto vale hoy el ahorro fiscal de los intereses y cuál es el VAA?","AF = t × intereses, igual los 5 años, descontado a rD = 7 %. VAA = VAN básico + VA(AF).",[["VA de los ahorros fiscales",bopt.vaaf,"€",0.5],["VAA",bopt.vaa,"€",2]],[
   "**Ahorro anual.** 0,25 × " + N(bopt.i) + " = " + N(bopt.i * 0.25) + " €.",
   "**Valor actual.** Son 5 pagos iguales: " + N(bopt.i * 0.25) + " × a(5; 7 %) = " + N(bopt.i * 0.25) + " × 4,1002 = **" + N(bopt.vaaf) + " €**.",
   "**VAA.** " + N(bopt.van) + " + " + N(bopt.vaaf) + " = **" + N(bopt.vaa) + " €**."]),
  test("Si el proyecto tuviera más riesgo que la actividad habitual de la empresa:",["Habría que exigirle una tasa mayor, y su VAN bajaría","Habría que mantener el 9 %, que es el coste de la empresa","Habría que bajar la tasa para compensar","Habría que aumentar los flujos"],0,"El coste de oportunidad depende del riesgo del proyecto, no del de la empresa. Fue el último apartado de LA ROJA (2012).")
 ]},
/* =================================================================== */
{id:"telepizza", tema:"t4", cae:"mucho", titulo:"Proyecto largo con CAPM, CMPC y plazo de recuperación", fuente:"Ordinaria de enero de 2026 de FICO, problema 1 (7 puntos)",
 teoria:String.raw`<ul><li>Es el ejercicio que <b>junta toda la asignatura</b>: flujos (tema 4), CAPM (tema 5) y CMPC (tema 8).</li><li>Si vendes un activo a mitad del proyecto, hay un <b>valor residual intermedio</b> y desde el año siguiente baja la amortización.</li><li>El <b>terreno no se amortiza</b>. Los gastos de puesta en marcha son deducibles: cuestan G·(1 − t).</li></ul><div class="tx">r_E=r_f+\beta(R_M-r_f)\qquad CMPC=\tfrac{E}{V}r_E+\tfrac{D}{V}r_D(1-t)</div>`,
 enunciado:"Una cadena de pizzerías estudia un proyecto a 10 años. Compra un terreno (40.000 €), una construcción (60.000 €) y dos máquinas de 10.000 € cada una; la construcción y las máquinas se amortizan linealmente en 10 años. Tiene gastos de puesta en marcha de 1.000 € y un fondo de maniobra inicial de 1.800 €. Las ventas son de 65.000 € al año y los gastos, el 60 % de las ventas. El FM es el 5 % de las ventas y al final se recupera al 50 %. Una máquina se vende al final del año 7 por 2.000 €; la otra, al final del año 10 por 500 €. En el año 10 el terreno se vende por lo que costó y la construcción por 10.000 €. t = 30 %. Financiación: 50 % de deuda al 5 % y 50 % de fondos propios con β = 1,5; rf = 1 % y prima de mercado del 5 %.",
 pasos:[
  num("Calcula la rentabilidad exigida por los accionistas y el CMPC.","rE sale del CAPM. La «prima de mercado» ya es RM − rf: no le restes rf otra vez.",[["rE",8.5,"%",0.02],["CMPC",6,"%",0.02]],[
   "**CAPM.** rE = 1 + 1,5 × 5 = **8,5 %**.",
   "**CMPC.** 0,5 × 8,5 + 0,5 × 5 × (1 − 0,30) = 4,25 + 1,75 = **6 %**."]),
  num("Calcula la inversión inicial después de impuestos.","Suma lo que pagas en t = 0. Solo la puesta en marcha tiene efecto fiscal inmediato.",[["Inversión inicial",122500,"€",1]],[
   "**Activos.** Terreno 40.000 + construcción 60.000 + máquinas 20.000 = 120.000.",
   "**Puesta en marcha.** Es un gasto deducible y la empresa tiene beneficios: 1.000 × (1 − 0,30) = 700.",
   "**FM.** 1.800.",
   "**Total.** 120.000 + 700 + 1.800 = **122.500 €**."]),
  num("Calcula la amortización de los años 1 a 7 y los flujos de los años 1, 2 a 7 y 8 a 10.","Desde el año 8 solo queda una máquina: la amortización baja 1.000 €.",[["Amortización de los años 1 a 7",8000,"€",0.5],["Flujo del año 1",tele.f1,"€",0.5],["Flujo de los años 2 a 7",tele.f2,"€",0.5],["Flujo de los años 8 a 10",tele.f8,"€",0.5]],[
   "**Amortización.** Construcción 60.000/10 = 6.000; máquinas 2 × 1.000 = 2.000. Total **8.000 €** hasta el año 7 y 7.000 € después.",
   "**Explotación.** 65.000 − 39.000 = 26.000 antes de impuestos; × 0,70 = 18.200.",
   "**Año 1.** 18.200 + 8.000 × 0,30 − (3.250 − 1.800) = 18.200 + 2.400 − 1.450 = **" + N(tele.f1) + " €**. El 3.250 es el 5 % de 65.000.",
   "**Años 2 a 7.** 18.200 + 2.400 = **" + N(tele.f2) + " €**.",
   "**Años 8 a 10.** 18.200 + 7.000 × 0,30 = **" + N(tele.f8) + " €**."]),
  num("Calcula el valor residual después de impuestos de la máquina del año 7 y el total del año 10.","Para cada activo: precio − (precio − VNC) × t.",[["Máquina del año 7",tele.vr7,"€",0.5],["Fondo de maniobra (año 10)",tele.vrf,"€",0.5],["Total del año 10",tele.vr10,"€",1]],[
   "**Máquina del año 7.** VNC = 10.000 − 7 × 1.000 = 3.000 y se vende por 2.000: pierde 1.000 y ahorra 300. VR = 2.000 + 300 = **2.300 €**.",
   "**Terreno.** 40.000 (mismo precio, sin impuesto).",
   "**Construcción.** Ya está amortizada (VNC = 0), todo es plusvalía: 10.000 × 0,70 = 7.000.",
   "**Otra máquina.** VNC = 0: 500 × 0,70 = 350.",
   "**FM.** Recupera 0,5 × 3.250 = 1.625 y ahorra 1.625 × 0,30 = 487,50: **" + N(tele.vrf) + " €**.",
   "**Total.** 40.000 + 7.000 + 350 + 2.112,50 = **" + N(tele.vr10) + " €**."]),
  num("Calcula el VAN y el plazo de recuperación (en años).","Descuenta al 6 %. En el plazo de recuperación, el flujo del año 7 incluye los 2.300 € de la máquina.",[["VAN",tele.van,"€",3],["Plazo de recuperación",tele.pr,"",0.02]],[
   "**VAN.** −122.500 + " + N(tele.f1) + "/1,06 + " + N(tele.f2) + " en los años 2 a 7 + 2.300/1,06⁷ + " + N(tele.f8) + " en los años 8 a 10 + " + N(tele.vr10) + "/1,06¹⁰ = **" + N(tele.van) + " €**. Se acepta.",
   "**Plazo.** Hasta el año 6 recupera 19.150 + 5 × 20.600 = 122.150. Faltan 350 y el año 7 da 22.900: 6 + 350/22.900 = **" + N(tele.pr) + " años**."]),
  test("El enunciado te da la «prima de mercado del 5 %». ¿Cómo entra en el CAPM?",["Multiplica directamente a β, porque ya es RM − rf","Hay que restarle rf antes de multiplicar por β","Es la rentabilidad del mercado RM","Se suma a β"],0,"Si te dan RM, restas rf. Si te dan la prima, la resta ya está hecha. Confundirlos es uno de los fallos más comunes.")
 ]},
/* =================================================================== */
{id:"incremental", tema:"t4", cae:"veces", titulo:"VAN incremental: canibalización y ampliación", fuente:"Parcial 1 de noviembre de 2016 y problema 20 (tienda online) · problema 21 (Sonora)",
 teoria:String.raw`<ul><li>Solo cuentan los flujos que <b>cambian</b> por hacer el proyecto. Pregúntate: «¿esto pasaría igual si no lo hago?». Si la respuesta es sí, fuera.</li><li><b>Dentro:</b> las ventas que el proyecto quita a otros productos (canibalización) y los costes de oportunidad.</li><li><b>Fuera:</b> costes hundidos (ya pagados), intereses y todo lo que siga igual.</li></ul><div class="tx">FNC_{incremental}=FNC_{con\ proyecto}-FNC_{sin\ proyecto}</div>`,
 enunciado:"Una empresa de calzado estudia vender por internet durante 3 años. La plataforma cuesta 10.000 € y se amortiza en 2 años, sin valor residual. Hay un curso de formación inicial de 2.000 € y se amplían las existencias en 2.500 €, que se recuperan al final por el 70 % de su valor. El mantenimiento cuesta 1.000 € al año. Las tiendas físicas venden 100.000 € al año. Las ventas online serán de 20.000 € el primer año y crecerán un 5 % anual, pero las tiendas perderán un 10 % de sus ventas cada año. El resto de gastos no cambia. t = 25 %, la empresa tiene beneficios y la tasa es del 5 %.",
 pasos:[
  num("Calcula las ventas incrementales de cada año.","Ventas online menos lo que pierden las tiendas.",[["Año 1",10000,"€",0.5],["Año 2",11000,"€",0.5],["Año 3",12050,"€",0.5]],[
   "**Ventas online.** 20.000; 20.000 × 1,05 = 21.000; 21.000 × 1,05 = 22.050.",
   "**Canibalización.** Las tiendas pierden el 10 % de 100.000 = 10.000 cada año.",
   "**Incrementales.** 20.000 − 10.000 = **10.000 €**; 21.000 − 10.000 = **11.000 €**; 22.050 − 10.000 = **12.050 €**."]),
  num("(1) Calcula el BAIT incremental de los años 0 a 3.","El curso es gasto del año 0. La plataforma se amortiza solo 2 años. En el año 3 se pierde el 30 % de las existencias.",[["BAIT del año 0",-2000,"€",0.5],["BAIT del año 1",4000,"€",0.5],["BAIT del año 2",5000,"€",0.5],["BAIT del año 3",10300,"€",0.5]],[
   "**Año 0.** Solo el curso: **−2.000 €**.",
   "**Años 1 y 2.** Ventas − mantenimiento − amortización (10.000/2 = 5.000): 10.000 − 1.000 − 5.000 = **4.000 €**; 11.000 − 1.000 − 5.000 = **5.000 €**.",
   "**Año 3.** Ya no hay amortización, pero se pierde 0,30 × 2.500 = 750 en existencias: 12.050 − 1.000 − 750 = **10.300 €**."]),
  num("(2) Calcula la inversión inicial y los flujos de los años 1 y 2.","(ventas − mantenimiento) × (1 − t) + amortización × t.",[["Inversión inicial",14000,"€",0.5],["Flujo del año 1",8000,"€",0.5],["Flujo del año 2",8750,"€",0.5]],[
   "**Inversión inicial.** Plataforma 10.000 + existencias 2.500 (es FM) + curso 2.000 × 0,75 = 1.500. Total **14.000 €**.",
   "**Año 1.** (10.000 − 1.000) × 0,75 + 5.000 × 0,25 = 6.750 + 1.250 = **8.000 €**.",
   "**Año 2.** (11.000 − 1.000) × 0,75 + 1.250 = **8.750 €**."]),
  num("(2) Calcula el flujo de explotación del año 3, el valor residual de las existencias y el VAN.","Lo que se pierde de las existencias es gasto deducible: ahorra impuestos.",[["Flujo de explotación del año 3",8287.5,"€",0.5],["Valor residual de las existencias",1937.5,"€",0.5],["VAN incremental",onl.van,"€",1]],[
   "**Explotación.** (12.050 − 1.000) × 0,75 = **8.287,50 €** (sin amortización).",
   "**Existencias.** 0,70 × 2.500 = 1.750 cobrados + 750 × 0,25 = 187,50 de ahorro fiscal = **1.937,50 €**.",
   "**VAN.** −14.000 + 8.000/1,05 + 8.750/1,05² + 10.225/1,05³ = **" + N(onl.van) + " €**. Se lanza la tienda online."]),
  test("Antes de decidir, la empresa pagó 3.000 € por un estudio de mercado. ¿Qué haces con ese importe?",["No lo incluyes: es un coste hundido, ya está pagado se haga o no el proyecto","Lo sumas a la inversión inicial","Lo sumas neto de impuestos","Lo repartes entre los 3 años"],0,"Un coste hundido no cambia con la decisión, así que no es incremental. Tampoco cuentan los intereses ni los costes generales que seguirían igual."),
  num("(Problema 21, Sonora) Ampliación a 3 años. Equipos: 20 millones, amortizables en 2 años, más 2 millones de transporte, que forman parte de su coste. Ventas de 12 millones y gastos de 2 millones al año. FM de 0,2 millones, recuperado por su valor. Los equipos se venden por 6 millones en el año 3. t = 35 % y r = 4,73 %. Calcula los flujos (en millones) de los años 1-2 y 3, el valor residual y el VAN.","Lo que la empresa ya tenía (sus activos y flujos actuales) no cambia, así que no se usa. Trabaja en millones.",[["Flujo de los años 1 y 2",10.35,"",0.005],["Flujo de explotación del año 3",6.5,"",0.005],["Valor residual del año 3",4.1,"",0.005],["VAN",son.van / 1e6,"",0.01]],[
   "**Inversión inicial.** 20 + 2 + 0,2 (FM) = 22,2 millones.",
   "**Años 1 y 2.** El transporte se suma al coste del equipo, así que se amortizan 22/2 = 11 al año. (12 − 2) × 0,65 + 11 × 0,35 = 6,5 + 3,85 = **10,35**.",
   "**Año 3.** El equipo ya está amortizado: 10 × 0,65 = **6,5**.",
   "**Valor residual.** 6 × 0,65 + 0,2 = 3,9 + 0,2 = **4,1**.",
   "**VAN.** −22,2 + 10,35/1,0473 + 10,35/1,0473² + (6,5 + 4,1)/1,0473³ = **" + N(son.van / 1e6, 4) + " millones**. Se amplía."])
 ]},
/* =================================================================== */
{id:"renovacion", tema:"t4", cae:"veces", titulo:"Renovar un equipo: VAN incremental", fuente:"Examen de febrero de 2012, problema 1 (4 puntos) · julio de 2020 (prensa) · problemas 14 y 15",
 teoria:String.raw`<ul><li>Comparas <b>renovar</b> con <b>seguir con el viejo</b>. Todo lo del equipo viejo que pierdes entra con signo contrario.</li><li>Vender el viejo <b>reduce</b> la inversión inicial. Si se vende por más que su VNC, resta el impuesto de la plusvalía.</li><li>La amortización que cuenta es la <b>diferencia</b>: la del nuevo menos la que dejas de tener del viejo.</li><li>El horizonte es la vida que le queda al viejo.</li></ul><div class="tx">C_0=-C_{nuevo}+\left[P_{viejo}-(P_{viejo}-VNC)\,t\right]\qquad \Delta CAF=CAF_{nuevo}-CAF_{viejo}</div>`,
 enunciado:"Una empresa compró hace 4 años un equipo por 90.000 €, con una vida de 9 años y amortización lineal. Hoy puede venderlo por 50.000 €. El equipo nuevo cuesta 100.000 € más 20.000 € de instalación, dura 5 años y no tendrá valor residual. Con él, las ventas suben 80.000 € al año, la mano de obra baja 30.000 € y la materia prima sube 10.000 €. El FM no cambia. r = 12 % y t = 30 %.",
 pasos:[
  test("¿Qué horizonte usas para comparar las dos alternativas?",["5 años: lo que le queda de vida al equipo viejo (9 − 4) y lo que dura el nuevo","9 años, la vida total del equipo viejo","4 años, lo que ha funcionado el viejo","Infinito, porque los equipos se renuevan siempre"],0,"Las dos alternativas tienen que cubrir el mismo periodo. Aquí coinciden: 5 años."),
  num("Calcula el VNC del equipo viejo, el impuesto por venderlo y la inversión inicial incremental.","VNC = coste − amortización acumulada.",[["VNC del equipo viejo",50000,"€",0.5],["Impuesto por la venta",0,"€",0.5],["Inversión inicial incremental",70000,"€",0.5]],[
   "**VNC.** Amortiza 90.000/9 = 10.000 al año. Lleva 4 años: 90.000 − 40.000 = **50.000 €**.",
   "**Impuesto.** Se vende justo por su VNC: no hay plusvalía, impuesto **0**. Escríbelo aunque sea cero.",
   "**Inversión.** Nuevo 100.000 + 20.000 = 120.000, menos los 50.000 que cobras por el viejo: **70.000 €**."]),
  num("Calcula el flujo antes de impuestos, la amortización incremental, el BAIT y el beneficio neto anuales.","Un ahorro de costes es un ingreso más.",[["Flujo antes de impuestos",100000,"€",0.5],["Amortización incremental",14000,"€",0.5],["BAIT incremental",86000,"€",0.5],["Beneficio neto incremental",60200,"€",0.5]],[
   "**Flujo antes de impuestos.** 80.000 (ventas) + 30.000 (ahorro de mano de obra) − 10.000 (materia prima) = **100.000 €**.",
   "**Amortización.** Nuevo: 120.000/5 = 24.000. Viejo: dejas de amortizar 10.000. Diferencia **14.000 €**. Usar 24.000 es la trampa.",
   "**BAIT.** 100.000 − 14.000 = **86.000 €**. **BN.** 86.000 × 0,70 = **60.200 €**."]),
  num("Calcula el flujo neto anual y el VAN incremental.","El flujo es igual los 5 años: usa la renta a(5; 12 %).",[["Flujo neto anual",74200,"€",0.5],["VAN incremental",ren.van,"€",3]],[
   "**Flujo.** 100.000 × 0,70 + 14.000 × 0,30 = 70.000 + 4.200 = **74.200 €** (también BN + amortización: 60.200 + 14.000).",
   "**Valor residual.** 0: ni el nuevo ni el viejo valdrían nada dentro de 5 años.",
   "**VAN.** −70.000 + 74.200 × a(5; 12 %) = −70.000 + 74.200 × " + N(ann(5, 0.12), 4) + " = **" + N(ren.van) + " €**. Se renueva."]),
  num("(Añadido) ¿Cuál sería la inversión inicial si el viejo se vendiera por 56.000 €?","Ahora sí hay plusvalía: 56.000 − 50.000.",[["Cobro neto por el viejo",54200,"€",0.5],["Inversión inicial incremental",65800,"€",0.5]],[
   "**Plusvalía.** 56.000 − 50.000 = 6.000; impuesto 6.000 × 0,30 = 1.800.",
   "**Cobro neto.** 56.000 − 1.800 = **54.200 €**.",
   "**Inversión.** 120.000 − 54.200 = **65.800 €**."]),
  num("(Julio de 2020) Una editorial imprime 500 libros al mes de abril a septiembre y 350 el resto del año. Cada libro cuesta 3,50 € con la prensa vieja y 2,50 € con la nueva. La vieja se vende hoy por 650 € y la nueva cuesta 30.000 €. Dura 10 años, sin valor residual, r = 10 % y sin impuestos. Calcula el ahorro anual, la inversión incremental y el VAN.","El precio de venta del libro es igual con las dos prensas: no entra.",[["Ahorro anual",5100,"€",0.5],["Inversión incremental",29350,"€",0.5],["VAN",ren.prensa,"€",1]],[
   "**Producción.** 6 × 500 + 6 × 350 = 5.100 libros. Ahorro de 1 € por libro: **5.100 €** al año.",
   "**Inversión.** 30.000 − 650 = **29.350 €**.",
   "**VAN.** −29.350 + 5.100 × a(10; 10 %) = −29.350 + 5.100 × " + N(ann(10, 0.1), 4) + " = **" + N(ren.prensa) + " €**. Conviene comprarla."]),
  test("En una renovación, ¿qué afirmación es FALSA?",["El importe de vender el equipo viejo aumenta el desembolso inicial","Hay que considerar los flujos que el equipo viejo dejaría de generar","Los desembolsos pasados e irreversibles no se incluyen","Se incluye la variación del fondo de maniobra que cause el proyecto"],0,"Vender el viejo es un cobro: reduce el desembolso. Es el problema 14.")
 ]},
/* =================================================================== */
{id:"cae", tema:"t4", cae:"veces", titulo:"Coste anual equivalente (CAE)", fuente:"Parcial 1 de 2018-19, problema 2 (bombillas LED) · problema 24 (hornos) · problema 23",
 teoria:String.raw`<ul><li>Se usa cuando dos equipos hacen lo mismo, <b>duran distinto</b> y se van a reponer. Comparar el valor actual de los costes engaña: el que dura más siempre parece más caro.</li><li>El CAE reparte el coste total en <b>una cuota anual igual</b>. Eliges el <b>menor</b>. Si hay ingresos, haces lo mismo con el VAN y eliges la <b>mayor</b> anualidad.</li><li>Si los costes están en euros de hoy («consume 2 € al año»), usa la <b>tasa real</b>.</li></ul><div class="tx">CAE=\frac{VA(\text{costes})}{a_{n|r}}\qquad a_{n|r}=\frac{1-(1+r)^{-n}}{r}\qquad r_{real}=\frac{1+r_{nominal}}{1+\pi}-1</div>`,
 enunciado:"Parte 1. Una bombilla LED cuesta 3,60 €, dura 9 años y consume 2 € de electricidad al año. Una convencional cuesta 0,60 €, dura 1 año y consume 7 € al año. La tasa nominal es del 6,08 % y la inflación del 2 %. Parte 2. Quickpizza elige horno, con r = 12 %: el A cuesta 17.000 €, gasta 3.000 € al año y dura 4 años; el B cuesta 12.000 €, gasta 4.000 € al año y dura 3 años.",
 pasos:[
  num("Parte 1. Calcula la tasa real.","Los consumos están en euros de hoy (términos reales).",[["Tasa real",4,"%",0.02]],[
   "**Fisher.** 1 + r real = 1,0608/1,02 = 1,04, así que r real = **4 %**.",
   "**Por qué real.** Los 2 € y 7 € no llevan inflación. Con la tasa nominal tendrías que inflarlos primero; el resultado sería el mismo."]),
  num("Parte 1. Calcula el valor actual de los costes y el CAE de cada bombilla.","Cada una con su propia vida: 9 años y 1 año.",[["VA de costes, LED",cae.vl,"€",0.02],["CAE de la LED",cae.cl,"€",0.01],["VA de costes, convencional",cae.vc,"€",0.02],["CAE de la convencional",cae.cc,"€",0.01]],[
   "**Renta de 9 años.** a(9; 4 %) = (1 − 1,04⁻⁹)/0,04 = " + N(ann(9, 0.04), 4) + ".",
   "**LED.** VA = 3,60 + 2 × " + N(ann(9, 0.04), 4) + " = **" + N(cae.vl) + " €**. CAE = " + N(cae.vl) + "/" + N(ann(9, 0.04), 4) + " = **" + N(cae.cl) + " €** al año.",
   "**Convencional.** VA = 0,60 + 7/1,04 = **" + N(cae.vc) + " €**. Con 1 año, a(1; 4 %) = 1/1,04, así que CAE = " + N(cae.vc) + " × 1,04 = **" + N(cae.cc) + " €** al año.",
   "**Decisión.** La LED: ahorra " + N(cae.cc - cae.cl) + " € al año."]),
  test("El VA de costes de la LED (18,47 €) es mayor que el de la convencional (7,33 €). ¿Por qué no eliges la convencional?",["Porque compararías 9 años de luz con 1 año: hay que pasarlo a coste anual","Porque el VA siempre está mal calculado con inflación","Porque la LED es más moderna","Porque hay que elegir siempre el mayor VA"],0,"Con vidas distintas y reposición, el VA de un solo ciclo no es comparable. El CAE los pone en la misma unidad: euros al año."),
  num("Parte 2. Calcula el valor actual de los costes y el CAE de cada horno.","El mismo método, sin inflación.",[["VA de costes, horno A",cae.a,"€",2],["CAE del horno A",cae.ca,"€",1],["VA de costes, horno B",cae.b,"€",2],["CAE del horno B",cae.cb,"€",1]],[
   "**A.** a(4; 12 %) = " + N(ann(4, 0.12), 6) + ". VA = 17.000 + 3.000 × 3,037349 = **" + N(cae.a) + " €**. CAE = VA/3,037349 = **" + N(cae.ca) + " €**.",
   "**B.** a(3; 12 %) = " + N(ann(3, 0.12), 6) + ". VA = 12.000 + 4.000 × 2,401831 = **" + N(cae.b) + " €**. CAE = VA/2,401831 = **" + N(cae.cb) + " €**.",
   "**Decisión.** Horno A: su CAE es menor, ahorra " + N(cae.cb - cae.ca) + " € al año."]),
  num("(Examen de 2000) Con ingresos: la máquina A tiene flujos −100, 105 y 105; la B, −150, 100, 100 y 100. r = 6 % y se repondrán siempre. Calcula el VAN y la anualidad equivalente de cada una.","Aquí hay ingresos: divides el VAN entre la renta y eliges la mayor.",[["VAN de A",cae.va,"",0.05],["Anualidad de A",cae.ea,"",0.05],["VAN de B",cae.vb,"",0.05],["Anualidad de B",cae.eb,"",0.05]],[
   "**A.** VAN = −100 + 105 × a(2; 6 %) = **" + N(cae.va) + "**. Anualidad = " + N(cae.va) + "/" + N(ann(2, 0.06), 4) + " = **" + N(cae.ea) + "**.",
   "**B.** VAN = −150 + 100 × a(3; 6 %) = **" + N(cae.vb) + "**. Anualidad = " + N(cae.vb) + "/" + N(ann(3, 0.06), 4) + " = **" + N(cae.eb) + "**.",
   "**Decisión.** A, aunque B tenga más VAN: gana más por año y se repone antes. Si las dos duraran lo mismo, bastaría con el VAN."]),
  test("¿Para qué está pensado el CAE?",["Para comparar equipos que hacen lo mismo, duran distinto y se reponen","Solo para equipos con la misma duración","Para sustituir al VAN en cualquier caso","Para proyectos independientes sin límite de presupuesto"],0,"Es el problema 23 y una pregunta del test oficial. Además, con inflación conviene calcularlo en términos reales, para que la cuota sea constante.")
 ]},
/* =================================================================== */
{id:"puntomuerto", tema:"t4", cae:"relacion", titulo:"Punto muerto: ventas mínimas para VAN = 0", fuente:"Problema 16 de la relación (bombillas de bajo consumo)",
 teoria:String.raw`<ul><li>Te preguntan «¿cuántas unidades como mínimo?». Pones la cantidad X como <b>incógnita</b>, escribes el flujo en función de X e igualas el VAN a 0.</li><li>Si los costes fijos <b>incluyen la amortización</b>, sácala: no es un pago. Después la usas solo como ahorro fiscal.</li><li>Es la misma idea que los «ingresos mínimos» del VAA (ejercicio 12).</li></ul><div class="tx">-C_0+FNC(X)\cdot a_{n|r}=0\;\Rightarrow\;FNC(X)=\frac{C_0}{a_{n|r}}</div>`,
 enunciado:"Una empresa quiere comprar un equipo de 800.000 € para fabricar bombillas, amortizable linealmente en 10 años y sin valor residual. El precio de venta es de 12 € por bombilla, los costes variables de 6,50 € y los costes fijos de 150.000 € al año, incluida la amortización. t = 35 % y r = 8 %. ¿Cuántas bombillas debe vender al año, como mínimo, para que le interese?",
 pasos:[
  num("Calcula la amortización, los costes fijos que de verdad se pagan y el margen por bombilla.","Coste fijo desembolsado = coste fijo − amortización.",[["Amortización",80000,"€",0.5],["Costes fijos que se pagan",70000,"€",0.5],["Margen por bombilla",5.5,"€",0.005]],[
   "**Amortización.** 800.000/10 = **80.000 €**.",
   "**Costes fijos pagados.** 150.000 − 80.000 = **70.000 €**.",
   "**Margen.** 12 − 6,50 = **5,50 €**: lo que deja cada bombilla para cubrir los costes fijos."]),
  num("Calcula el flujo anual que hace el VAN igual a 0 y la cantidad mínima de bombillas.","Primero el flujo necesario, después despejas X.",[["Flujo anual necesario",pm.Q,"€",15],["Bombillas al año (X)",pm.X,"",4]],[
   "**Flujo necesario.** −800.000 + FNC × a(10; 8 %) = 0, así que FNC = 800.000/" + N(pm.a, 4) + " = **" + N(pm.Q) + " €**.",
   "**Flujo en función de X.** (5,50·X − 70.000) × 0,65 + 80.000 × 0,35 = 3,575·X − 45.500 + 28.000 = 3,575·X − 17.500.",
   "**Despejar.** 3,575·X = " + N(pm.Q) + " + 17.500, así que X = **" + N(pm.X) + "** bombillas.",
   "**Redondeo.** La solución oficial da 38.243 porque redondea el factor de la renta. Con más ventas el VAN es positivo; con menos, negativo."]),
  test("¿Por qué hay que separar la amortización de los costes fijos?",["Porque no es una salida de caja: en el flujo solo cuenta el impuesto que ahorra","Porque no es deducible","Porque ya está incluida en el precio","Porque se paga al final del proyecto"],0,"Si restas los 150.000 completos, estarías quitando 80.000 € que nadie paga y te saldrían demasiadas bombillas.")
 ]},
/* =================================================================== */
{id:"oportunidad", tema:"t4", cae:"test", titulo:"Coste de oportunidad y FM que no se recupera", fuente:"Problema 13 (conservas) · examen de enero de 2022 (terreno propio)",
 teoria:String.raw`<ul><li>Usar algo que ya tienes <b>no es gratis</b>: renuncias a alquilarlo o a venderlo. Ese ingreso perdido es un coste del proyecto.</li><li>Si el FM <b>no se recupera</b>, no cobras nada, pero su valor contable es una pérdida deducible: ahorras FM × t.</li></ul><div class="tx">\text{Coste de oportunidad del terreno}=P_{mercado}-(P_{mercado}-VNC)\,t</div>`,
 enunciado:"Una fábrica de conservas estudia ampliar su envasadora en una nave de su propiedad que ahora está vacía. Si no hace el proyecto, alquilaría la nave por 360.000 € al año durante 10 años. Los equipos cuestan 900.000 € y se amortizan linealmente en 10 años, sin valor residual. El FM inicial es de 12.000 € y después el 2 % de las ventas; no se recupera al final. Ingresos de 1.200.000 € y costes de 535.000 € al año, durante 10 años. t = 35 % y r = 6,5 %.",
 pasos:[
  num("Calcula la inversión inicial y la variación del FM en el año 1.","La nave no se paga, así que no va en la inversión inicial: su coste entra cada año como alquiler perdido.",[["Inversión inicial",912000,"€",0.5],["Variación del FM en el año 1",12000,"€",0.5]],[
   "**Inversión inicial.** 900.000 + 12.000 = **912.000 €**.",
   "**FM.** 2 % de 1.200.000 = 24.000. Pasa de 12.000 a 24.000: sube **12.000 €** en el año 1 y después no cambia."]),
  num("Calcula el flujo antes de impuestos y los flujos netos del año 1 y de los años 2 a 10.","Resta el alquiler perdido como un coste más.",[["Flujo antes de impuestos",305000,"€",0.5],["Flujo del año 1",217750,"€",0.5],["Flujo de los años 2 a 10",229750,"€",0.5]],[
   "**Antes de impuestos.** 1.200.000 − 535.000 − 360.000 (alquiler al que renuncias) = **305.000 €**.",
   "**Años 2 a 10.** 305.000 × 0,65 + 90.000 × 0,35 = 198.250 + 31.500 = **229.750 €**.",
   "**Año 1.** 229.750 − 12.000 (sube el FM) = **217.750 €**."]),
  num("Calcula el ahorro fiscal por el FM no recuperado y el VAN incremental.","El FM se pierde entero: 24.000 € de pérdida deducible en el año 10.",[["Ahorro fiscal del FM",8400,"€",0.5],["VAN incremental",con.van,"€",5]],[
   "**Ahorro fiscal.** 24.000 × 0,35 = **8.400 €** en el año 10.",
   "**VAN.** −912.000 − 12.000/1,065 + 229.750 × a(10; 6,5 %) + 8.400/1,065¹⁰ = −912.000 − 11.267,61 + 1.651.633,75 + 4.474,90 = **" + N(con.van) + " €**.",
   "**La trampa.** Si olvidas los 8.400 sale 728.366,14 €, que era una de las opciones del test."]),
  test("La nave ya es de la empresa y está vacía. ¿Por qué cuenta como coste?",["Porque al usarla renuncia a cobrar 360.000 € de alquiler al año","Porque hay que amortizarla de nuevo","Porque pagó por ella en el pasado","No cuenta: es un coste hundido"],0,"Lo que pagó por la nave sí es hundido. Lo que cuenta es el ingreso que pierde por usarla ahora."),
  num("(Enero de 2022) Una empresa usará un terreno propio con edificios. Su valor de mercado es 50.000 €, su valor contable 20.000 € y t = 25 %. ¿Qué coste de oportunidad incluyes en la inversión inicial?","Si lo vendiera, no se quedaría con los 50.000: pagaría impuesto por la plusvalía.",[["Impuesto que pagaría al venderlo",7500,"€",0.5],["Coste de oportunidad neto",42500,"€",0.5]],[
   "**Impuesto.** (50.000 − 20.000) × 0,25 = **7.500 €**.",
   "**Coste de oportunidad.** 50.000 − 7.500 = **42.500 €**: lo que dejas de ganar por no venderlo.",
   "**Además.** Si hay que demoler los edificios, ese coste también se suma a la inversión inicial. Una carretera construida el año pasado no: es hundida."])
 ]},
/* =================================================================== */
{id:"balance", tema:"t4", cae:"relacion", titulo:"Flujos a partir del balance proyectado", fuente:"Problema 18 de la relación · julio de 2020 (plazo de cobro)",
 teoria:String.raw`<ul><li>No te dan las inversiones ni el FM: los <b>lees en el balance</b>.</li><li><b>Inversión</b> del año = aumento del activo fijo <b>bruto</b>.</li><li><b>FM</b> = activo circulante operativo − pasivo circulante operativo.</li><li>Los intereses se calculan con la deuda que había <b>al principio</b> del año. Van a la cuenta de resultados, no al flujo.</li></ul><div class="tx">FM=AC_{op}-PC_{op}\qquad FNC=(V-C)(1-t)+CAF\cdot t-\Delta FM-\text{Inversión}</div>`,
 enunciado:"Una empresa se constituye a inicios de 2018. Las ventas serán de 1.000 € en 2018 y 2.000 € en 2019, y los costes operativos el 40 % de las ventas. Todo se amortiza linealmente en 10 años. La deuda cuesta el 8 % anual, t = 30 % y el coste de capital es del 10 %. No hay que estimar valor residual. El balance proyectado es:",
 tabla:tabla(["€","Inicio 2018","Final 2018","Final 2019"],[["Activo circulante operativo","100","200","300"],["Activo fijo bruto","200","469","1.170"],["Amortización acumulada","0","−20","−67"],["Total activo","300","649","1.403"],["Pasivo circulante operativo","100","100","100"],["Deuda a largo plazo","100","50","0"],["Fondos propios","100","499","1.303"],["Total pasivo y neto","300","649","1.403"]]),
 pasos:[
  num("Calcula las inversiones de cada fecha y la amortización de cada año.","Inversión = activo fijo bruto de ahora − el de antes. Cada compra se amortiza desde el año siguiente.",[["Inversión a final de 2018",269,"€",0.5],["Inversión a final de 2019",701,"€",0.5],["Amortización de 2018",20,"€",0.05],["Amortización de 2019",46.9,"€",0.05]],[
   "**Inversiones.** A inicios de 2018, 200. A final de 2018: 469 − 200 = **269 €**. A final de 2019: 1.170 − 469 = **701 €**.",
   "**2018.** 200/10 = **20 €**.",
   "**2019.** 20 + 269/10 = **46,90 €**. La inversión de 701 empieza a amortizarse en 2020.",
   "**Comprobación.** Acumulada: 20 + 46,90 = 66,90 ≈ 67, como en el balance."]),
  num("Calcula el BAIT y el beneficio neto de cada año.","Intereses = 8 % de la deuda al inicio del año: 100 en 2018 y 50 en 2019.",[["BAIT de 2018",580,"€",0.05],["BAIT de 2019",1153.1,"€",0.05],["Beneficio neto de 2018",400.4,"€",0.05],["Beneficio neto de 2019",804.37,"€",0.05]],[
   "**BAIT.** 2018: 1.000 − 400 − 20 = **580 €**. 2019: 2.000 − 800 − 46,90 = **1.153,10 €**.",
   "**Intereses.** 100 × 0,08 = 8 y 50 × 0,08 = 4.",
   "**BN.** (580 − 8) × 0,70 = **400,40 €**; (1.153,10 − 4) × 0,70 = **804,37 €**."]),
  num("Calcula los flujos de explotación de cada año, después de impuestos y de FM.","El FM pasa de 0 a 100 y de 100 a 200.",[["Flujo de 2018",326,"€",0.05],["Flujo de 2019",754.07,"€",0.05]],[
   "**FM.** Inicio: 100 − 100 = 0. Final de 2018: 200 − 100 = 100. Final de 2019: 300 − 100 = 200. Sube 100 cada año.",
   "**2018.** 600 × 0,70 + 20 × 0,30 − 100 = 420 + 6 − 100 = **326 €**.",
   "**2019.** 1.200 × 0,70 + 46,90 × 0,30 − 100 = 840 + 14,07 − 100 = **754,07 €**. Sin intereses."]),
  num("Calcula el flujo total de cada fecha y el VAN.","Resta la inversión de cada fecha.",[["Flujo total a final de 2018",57,"€",0.05],["Flujo total a final de 2019",53.07,"€",0.05],["VAN",-200 + 57 / 1.1 + 53.07 / 1.21,"€",0.05]],[
   "**Totales.** Inicio: −200. Final de 2018: 326 − 269 = **57 €**. Final de 2019: 754,07 − 701 = **53,07 €**.",
   "**VAN.** −200 + 57/1,10 + 53,07/1,21 = −200 + 51,82 + 43,86 = **" + N(-200 + 57 / 1.1 + 53.07 / 1.21) + " €**. No se acepta con estos dos años."]),
  num("(Julio de 2020) Una empresa vende 90.000 € al año (360 días) y reduce el plazo de cobro a clientes de 75 a 60 días. ¿Cuánto varía el FM y cuánto cambia la tesorería?","Saldo de clientes = ventas × días/360.",[["Variación del FM",-3750,"€",0.5],["Efecto en la tesorería",3750,"€",0.5]],[
   "**Antes.** 90.000 × 75/360 = 18.750. **Después.** 90.000 × 60/360 = 15.000.",
   "**FM.** 15.000 − 18.750 = **−3.750 €**. **Tesorería.** Es al revés: **+3.750 €**. Cobrar antes libera dinero.",
   "**Con proveedores pasa lo contrario.** Si te dejan pagar más tarde, el FM baja y la tesorería sube."]),
  test("Los proveedores empiezan a darte 60 días para pagar (antes pagabas al contado). ¿Qué pasa ese año?",["El FM disminuye y el flujo de caja aumenta","El FM aumenta y el flujo de caja disminuye","El FM disminuye y el flujo de caja disminuye","No cambia nada, porque el gasto es el mismo"],0,"Los proveedores restan en el FM. Si les debes más, tienes menos dinero parado y más caja. Cayó en el parcial de 2018-19.")
 ]},
/* =================================================================== */
{id:"cesar", tema:"t4", cae:"relacion", titulo:"Continuar el negocio o cerrarlo", fuente:"Problema 22 de la relación (Sr. Tired)",
 teoria:String.raw`<ul><li>Son dos alternativas <b>excluyentes</b>: calculas los flujos de cada una y comparas sus VAN.</li><li>Al cerrar, cada activo se liquida <b>después de impuestos</b>: por encima del valor contable, pagas; por debajo, ahorras. Los despidos son gasto deducible.</li><li>Si las alternativas tienen <b>distinto riesgo</b>, no deben usar la misma tasa.</li></ul><div class="tx">VAN_{II/I}=VAN_{II}-VAN_{I}</div>`,
 enunciado:"El Sr. Tired vende libros y duda entre seguir dos años más o cerrar hoy. Su balance: local 500.000 €, mobiliario 100.000 € y existencias 400.000 €. Si sigue: ventas de 600.000 € el primer año y un 20 % menos el segundo; costes del 75 % de las ventas; despidos de 200.000 € al final del segundo año; el mobiliario se amortiza en dos años sin valor final; el FM (las existencias) baja 150.000 € el primer año y el resto se liquida por su valor contable al final. Si cierra hoy: paga 175.271,55 € de despidos, vende las existencias al 110 % de su valor contable y el mobiliario por 75.000 €, y alquila el local dos años a un inquilino muy solvente por el 5 % de su valor contable. t = 30 % y r = 10 %.",
 pasos:[
  num("Alternativa I (seguir): calcula los flujos de los años 1 y 2.","Que el FM baje es una entrada de caja: 150.000 el primer año y 250.000 el segundo.",[["Flujo del año 1",270000,"€",0.5],["Flujo del año 2",209000,"€",0.5]],[
   "**Año 1.** (600.000 − 450.000) × 0,70 = 105.000; ahorro de la amortización 50.000 × 0,30 = 15.000; baja del FM + 150.000. Total **270.000 €**.",
   "**Año 2.** Ventas 480.000 − costes 360.000 − despidos 200.000 = −80.000; × 0,70 = −56.000. Más 15.000 y más 250.000 del FM. Total **209.000 €**."]),
  num("Alternativa II (cerrar): calcula el flujo de hoy y el alquiler neto anual.","Cada partida, después de impuestos.",[["Existencias, neto",428000,"€",0.5],["Mobiliario, neto",82500,"€",0.5],["Flujo total de hoy",tired.t0,"€",1],["Alquiler neto anual",17500,"€",0.5]],[
   "**Despidos.** −175.271,55 × 0,70 = −" + N(tired.desp) + ".",
   "**Existencias.** Se venden por 440.000; plusvalía de 40.000 × 0,30 = 12.000 de impuesto: **428.000 €**.",
   "**Mobiliario.** Se vende por 75.000 con valor contable 100.000: pierde 25.000 y ahorra 7.500: **82.500 €**.",
   "**Total hoy.** " + N(tired.t0) + " €.",
   "**Alquiler.** 5 % de 500.000 = 25.000; × 0,70 = **17.500 €** los años 1 y 2."]),
  num("Calcula el VAN de cada alternativa y el VAN incremental.","Las dos al 10 %.",[["VAN de seguir",tired.v1,"€",3],["VAN de cerrar",tired.v2,"€",3],["VAN incremental",0,"€",3]],[
   "**Seguir.** 270.000/1,10 + 209.000/1,21 = **" + N(tired.v1) + " €**.",
   "**Cerrar.** " + N(tired.t0) + " + 17.500/1,10 + 17.500/1,21 = **" + N(tired.v2) + " €**.",
   "**Incremental.** Prácticamente **0**: con la misma tasa, da igual."]),
  test("¿Es adecuado usar el 10 % en las dos alternativas?",["No: cobrar un alquiler avalado tiene menos riesgo que vender libros en caída; con una tasa menor, cerrar vale más","Sí, porque la empresa es la misma","Sí, porque el VAN incremental es 0","No: cerrar tiene más riesgo y necesita una tasa mayor"],0,"La tasa depende del riesgo de cada flujo. Con una tasa menor para el alquiler, el VAN de cerrar sube y conviene cerrar.")
 ]},
/* =================================================================== */
{id:"estacional", tema:"t4", cae:"relacion", titulo:"Equipos con demanda estacional", fuente:"Problema 25 de la relación (copiadoras); sin solución oficial publicada, resuelto con el método de las diapositivas del tema 4",
 teoria:String.raw`<ul><li>¿Cuántas máquinas cambio? Comparas el valor actual de los costes de <b>cada combinación</b>: ninguna, todas o solo algunas.</li><li>Con vida indefinida, el coste anual se actualiza como <b>perpetuidad</b> (÷ r).</li><li>Suele ganar la mezcla: la máquina nueva, más barata de usar, a <b>pleno rendimiento</b>, y la vieja solo para los picos.</li></ul><div class="tx">VA=\text{Inversión}+\frac{\text{coste anual}}{r}</div>`,
 enunciado:"Una copistería tiene dos copiadoras. Cada una puede hacer 100.000 copias al año, con un coste de 3 € por copia. Una copiadora nueva cuesta 1.000.000 €, tiene la misma capacidad y su coste es de 1,50 € por copia. Todas duran indefinidamente y no tienen valor residual. La demanda es de 150.000 copias de octubre a junio y 12.500 en verano. r = 10 %.",
 pasos:[
  num("Calcula la demanda anual y el valor actual de los costes si no cambia ninguna.","Coste anual = copias × coste por copia. Como dura siempre, divides entre 0,10.",[["Demanda anual (copias)",162500,"",0.5],["VA sin cambiar ninguna",4875000,"€",5]],[
   "**Demanda.** 150.000 + 12.500 = **162.500** copias.",
   "**Coste anual.** 162.500 × 3 = 487.500 €.",
   "**VA.** 487.500/0,10 = **4.875.000 €**. No hay inversión."]),
  num("Calcula el valor actual si cambia las dos y si cambia solo una.","Si cambia una, la nueva trabaja a pleno rendimiento (100.000 copias) y la vieja hace el resto.",[["VA cambiando las dos",4437500,"€",5],["VA cambiando una",4375000,"€",5],["Ahorro de cambiar una",500000,"€",5]],[
   "**Las dos.** 2.000.000 + 162.500 × 1,50/0,10 = 2.000.000 + 2.437.500 = **4.437.500 €**.",
   "**Una.** 1.000.000 + 100.000 × 1,50/0,10 + 62.500 × 3/0,10 = 1.000.000 + 1.500.000 + 1.875.000 = **4.375.000 €**.",
   "**Ahorro frente a no cambiar.** 4.875.000 − 4.375.000 = **500.000 €**. Es la mejor opción."]),
  test("¿Por qué no conviene cambiar las dos?",["Porque la segunda máquina nueva estaría parada casi todo el año y no amortiza su millón de euros","Porque las viejas son más baratas por copia","Porque la demanda total supera la capacidad","Porque la tasa es demasiado baja"],0,"La segunda nueva solo haría 62.500 copias: ahorra 93.750 € al año, que valen 937.500 € hoy, menos que el 1.000.000 € que cuesta.")
 ]}
];

/* Frecuencia con la que ha caído cada tipo en exámenes reales (para la segunda parte). */
const CAE2 = {cartera2:"mucho", frontera:"relacion", cartera3:"mucho", capm:"mucho", estructura:"test", comparables:"relacion", piloto:"relacion", ec:"relacion", mm:"veces", cmpc:"veces", economico:"veces", vaa:"veces", galatino:"mucho"};
(window.CASOS || []).forEach(c => { c.cae = CAE2[c.id]; c.parte = 2; });
NUEVOS.forEach(c => { c.parte = 1; });
window.CASOS = (window.CASOS || []).concat(NUEVOS);
})();
