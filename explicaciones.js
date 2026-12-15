/* Soluciones explicadas: para cada apartado, la teoría que se aplica, de dónde sale cada dato y cada número. Sustituye a las soluciones cortas de casos.js. */
(function () {
const C = window.CASOS || [];
const N = (x, d = 2) => (x + 0).toLocaleString("es-ES", {minimumFractionDigits:d, maximumFractionDigits:d});
const val = (id, k, j) => C.find(c => c.id === id).pasos[k].asks[j][1];
const ann = (n, r) => (1 - Math.pow(1 + r, -n)) / r;
const X = {};
const set = (id, k, arr) => { const c = C.find(x => x.id === id); if (c && c.pasos[k] && c.pasos[k].t === "num") c.pasos[k].sol = arr; };

/* ===================== 1. Repsol y Endesa ===================== */
{
  const E = val("cartera2", 1, 0), s = val("cartera2", 1, 1), xm = val("cartera2", 5, 0) / 100;
  set("cartera2", 0, [
    "**Teoría.** El peso (x) de un título es la fracción del dinero total de la cartera que está invertida en él. Se calcula con euros, no con número de acciones, porque la rentabilidad de la cartera depende de cuánto dinero tienes en cada título.",
    "**Datos.** Repsol: 50 acciones a 15 €. Endesa: 50 acciones a 10 €.",
    "**Cálculo.** Valor en Repsol = 50 × 15 = 750 €. Valor en Endesa = 50 × 10 = 500 €. Valor total = 750 + 500 = 1.250 €.",
    "**Resultado.** xRepsol = 750 / 1.250 = 0,60 = 60 %. xEndesa = 500 / 1.250 = 0,40 = 40 %. Los pesos siempre suman 1 (100 %)."]);
  set("cartera2", 1, [
    "**Teoría de la rentabilidad.** La rentabilidad de la cartera es la media ponderada de las rentabilidades de los títulos, con los pesos como ponderaciones: E(RP) = xA·E(RA) + xB·E(RB). Si tienes el 60 % del dinero en algo que rinde un 10 %, ese dinero aporta 0,6 × 10 = 6 puntos.",
    "**Datos.** xRepsol = 0,6 (apartado anterior), E(Repsol) = 10 %; xEndesa = 0,4, E(Endesa) = 5 % (enunciado).",
    "**Cálculo.** E = 0,6 × 10 + 0,4 × 5 = 6 + 2 = **8 %**.",
    "**Teoría del riesgo.** El riesgo NO es la media ponderada de las σ. Se calcula con la varianza de una suma: Var(xA·RA + xB·RB) = xA²·σA² + xB²·σB² + 2·xA·xB·Cov(RA, RB). Los pesos van al cuadrado porque la varianza mide desviaciones al cuadrado. El tercer término recoge cómo se mueven juntos los dos títulos.",
    "**De dónde sale la covarianza.** Por definición del coeficiente de correlación, ρ = Cov / (σA·σB), así que Cov = ρ·σA·σB = 0,5 × 0,25 × 0,15 = 0,01875. El 0,5 es el coeficiente de correlación del enunciado.",
    "**Datos en tanto por uno.** σRepsol = 25 % = 0,25 y σEndesa = 15 % = 0,15. Se pasan a decimal para que la varianza salga en tanto por uno (si trabajas en %, sale en %² y también vale, pero sin mezclar).",
    "**Cálculo, término a término.** Repsol: 0,6² × 0,25² = 0,36 × 0,0625 = 0,0225. Endesa: 0,4² × 0,15² = 0,16 × 0,0225 = 0,0036. Covarianza: 2 × 0,6 × 0,4 × 0,01875 = 0,48 × 0,01875 = 0,0090. Varianza = 0,0225 + 0,0036 + 0,0090 = 0,0351.",
    "**Resultado.** σ = √0,0351 = 0,1873 = **" + N(s) + " %**. Es la raíz porque la desviación típica es la raíz cuadrada de la varianza.",
    "**Interpretación.** Si ρ fuera 1, σ sería la media ponderada: 0,6 × 25 + 0,4 × 15 = 21 %. Como ρ = 0,5 < 1, el riesgo baja a " + N(s) + " %: eso es el efecto de la diversificación."]);
  set("cartera2", 3, [
    "**Teoría.** Una cartera mixta combina el activo libre de riesgo (peso x1) con una cartera con riesgo (peso x2), con x1 + x2 = 1. Prestar a rf es x1 > 0; pedir prestado a rf es x1 < 0, porque «debes» activo libre.",
    "**Datos.** Se endeuda en un 50 % del presupuesto, así que x1 = −0,5 y x2 = 1 − (−0,5) = 1,5. Presupuesto = 1.250 €; rf = 3 %; la cartera de acciones tiene E = " + N(E) + " % y σ = " + N(s) + " % (apartado a).",
    "**Importes.** Pide prestado 0,5 × 1.250 = 625 €. Invierte en acciones sus 1.250 € más los 625 € prestados: 1.875 € (= 1,5 × 1.250).",
    "**Rentabilidad.** E = x1·rf + x2·E(cartera) = −0,5 × 3 + 1,5 × " + N(E) + " = −1,5 + 12 = **" + N(val("cartera2", 3, 2)) + " %**. El −1,5 es el coste de los intereses del préstamo expresado sobre el presupuesto.",
    "**Riesgo.** En la fórmula de la varianza, el activo libre tiene σ = 0 y covarianza 0 con todo, así que solo queda x2²·σ² y al hacer la raíz σ = x2·σcartera = 1,5 × " + N(s) + " = **" + N(val("cartera2", 3, 3)) + " %**.",
    "**Interpretación.** Endeudarse sube la rentabilidad porque la cartera (8 %) rinde más que lo que cuesta la deuda (3 %), pero multiplica el riesgo por 1,5."]);
  set("cartera2", 5, [
    "**Teoría.** La cartera de mínimo riesgo se obtiene derivando σ²P respecto a xA e igualando a cero. El resultado es xA* = (σB² − Cov) / (σA² + σB² − 2·Cov). Ojo: en el numerador va la varianza del OTRO título.",
    "**Datos (en %).** σRepsol = 25, así que σ² = 625. σEndesa = 15, así que σ² = 225. Cov = ρ·σA·σB = 0,5 × 25 × 15 = 187,5.",
    "**Cálculo.** xRepsol = (225 − 187,5) / (625 + 225 − 2 × 187,5) = 37,5 / 475 = 0,0789 = **" + N(xm * 100) + " %**; xEndesa = " + N(100 - xm * 100) + " %.",
    "**Rentabilidad y riesgo.** E = 0,0789 × 10 + 0,9211 × 5 = **" + N(val("cartera2", 5, 1)) + " %**. σ² = 0,0789² × 625 + 0,9211² × 225 + 2 × 0,0789 × 0,9211 × 187,5 = " + N(Math.pow(val("cartera2", 5, 2), 2)) + " (%²), así que σ = **" + N(val("cartera2", 5, 2)) + " %**.",
    "**Interpretación.** Apenas baja del 15 % de Endesa porque los dos títulos están bastante correlacionados (0,5): diversificar sirve menos cuanto más alta es ρ."]);
}

/* ===================== 2. Alimentación y Banca ===================== */
{
  const T = x => [x * x * 25, (1 - x) * (1 - x) * 9, 2 * x * (1 - x) * (-0.3) * 5 * 3];
  const row = x => { const t = T(x), v = t[0] + t[1] + t[2]; return N(x, 1) + "² × 25 = " + N(t[0]) + "; " + N(1 - x, 1) + "² × 9 = " + N(t[1]) + "; 2 × " + N(x, 1) + " × " + N(1 - x, 1) + " × (−4,5) = " + N(t[2]) + ". Varianza = " + N(v) + " y σ = √" + N(v) + " = " + N(Math.sqrt(v)) + " %."; };
  const xm = val("frontera", 2, 0) / 100, tm = T(xm);
  set("frontera", 0, [
    "**Teoría.** E(RP) = xA·E(RA) + xB·E(RB) es la media ponderada. σ²P = xA²·σA² + xB²·σB² + 2·xA·xB·ρ·σA·σB.",
    "**Datos (en %).** Alimentación: E = 12, σ = 5, así que σ² = 25. Banca: E = 10, σ = 3, así que σ² = 9. ρ = −0,3, así que Cov = ρ·σA·σB = −0,3 × 5 × 3 = −4,5. Es negativa: el término de covarianza RESTA.",
    "**Rentabilidades.** 70 %: 0,7 × 12 + 0,3 × 10 = 8,4 + 3 = 11,4 %. 50 %: 6 + 5 = 11 %. 30 %: 3,6 + 7 = 10,6 %.",
    "**Riesgo con 70 %.** " + row(0.7),
    "**Riesgo con 50 %.** " + row(0.5),
    "**Riesgo con 30 %.** " + row(0.3),
    "**Interpretación.** Con 30 % en Alimentación el riesgo (2,18 %) es menor que el de cualquiera de los dos sectores por separado (5 % y 3 %): la correlación negativa hace que sus oscilaciones se compensen."]);
  set("frontera", 2, [
    "**Teoría.** Derivando σ²P respecto a xA e igualando a cero: xA* = (σB² − ρ·σA·σB) / (σA² + σB² − 2·ρ·σA·σB).",
    "**Datos.** σA² = 25 (Alimentación), σB² = 9 (Banca), ρ·σA·σB = −4,5.",
    "**Cálculo.** Numerador = 9 − (−4,5) = 13,5. Denominador = 25 + 9 − 2 × (−4,5) = 34 + 9 = 43. xA = 13,5 / 43 = **" + N(xm * 100) + " %**; Banca = " + N(100 - xm * 100) + " %. Cuidado con los signos: restar un número negativo suma.",
    "**Rentabilidad.** E = " + N(xm, 4) + " × 12 + " + N(1 - xm, 4) + " × 10 = **" + N(val("frontera", 2, 2)) + " %**. (La diapositiva de clase escribe por error las σ en lugar de las rentabilidades, pero el resultado correcto es este).",
    "**Riesgo.** " + N(xm, 4) + "² × 25 = " + N(tm[0]) + "; " + N(1 - xm, 4) + "² × 9 = " + N(tm[1]) + "; 2 × " + N(xm, 4) + " × " + N(1 - xm, 4) + " × (−4,5) = " + N(tm[2]) + ". Varianza = " + N(tm[0] + tm[1] + tm[2]) + " y σ = **" + N(val("frontera", 2, 3)) + " %**.",
    "**Interpretación.** Es el punto más a la izquierda de la curva (frontera de Markowitz). Las carteras con menos rentabilidad que esta (por ejemplo, 100 % Banca) son ineficientes."]);
  set("frontera", 4, [
    "**Teoría.** Con ρ = −1 la fórmula de la varianza se convierte en un cuadrado perfecto: σ² = (xA·σA − xB·σB)², así que σ = |xA·σA − xB·σB|. Se anula cuando xA·σA = xB·σB.",
    "**Cálculo.** xA × 5 = (1 − xA) × 3, así que 5xA + 3xA = 3 y xA = 3/8 = **37,5 %**. Es lo mismo que xA = σB / (σA + σB).",
    "**Comprobación.** 0,375 × 5 = 1,875 y 0,625 × 3 = 1,875: las dos oscilaciones se cancelan y el riesgo es 0."]);
}

/* ===================== 3. OHL, Santander, BBVA ===================== */
{
  const v = [1697, 521.6, 527], V = v[0] + v[1] + v[2], x = v.map(a => a / V), s = [0.3862, 0.3796, 0.2769];
  const t = [x[0] ** 2 * s[0] ** 2, x[1] ** 2 * s[1] ** 2, x[2] ** 2 * s[2] ** 2, 2 * x[0] * x[1] * 0.2 * s[0] * s[1], 2 * x[0] * x[2] * 0.15 * s[0] * s[2], 2 * x[1] * x[2] * 0.98 * s[1] * s[2]];
  const vb = v[1] + v[2], xb = [v[1] / vb, v[2] / vb], tb = [xb[0] ** 2 * s[1] ** 2, xb[1] ** 2 * s[2] ** 2, 2 * xb[0] * xb[1] * 0.98 * s[1] * s[2]];
  const Eb = val("cartera3", 2, 1), sb = val("cartera3", 2, 2);
  set("cartera3", 0, [
    "**Teoría.** Peso = valor invertido en el título / valor total de la cartera, y valor = número de acciones × cotización.",
    "**Cálculo.** OHL: 100 × 16,97 = 1.697 €. Santander: 100 × 5,216 = 521,60 €. BBVA: 100 × 5,27 = 527 €. Total = **2.745,60 €**.",
    "**Pesos.** OHL = 1.697 / 2.745,60 = **" + N(x[0] * 100) + " %**; Santander = 521,60 / 2.745,60 = **" + N(x[1] * 100) + " %**; BBVA = 527 / 2.745,60 = **" + N(x[2] * 100) + " %**."]);
  set("cartera3", 1, [
    "**Teoría de la rentabilidad.** Media ponderada: E = Σ xi·E(Ri).",
    "**Cálculo.** " + N(x[0], 4) + " × 10,25 = " + N(x[0] * 10.25, 4) + "; " + N(x[1], 4) + " × 4,09 = " + N(x[1] * 4.09, 4) + "; " + N(x[2], 4) + " × 4,26 = " + N(x[2] * 4.26, 4) + ". Suma = **" + N(val("cartera3", 1, 0)) + " %**.",
    "**Teoría del riesgo.** Con 3 títulos la varianza tiene 3 varianzas ponderadas (xi²·σi²) y 3 pares de covarianzas (OHL-SAN, OHL-BBVA, SAN-BBVA), cada una multiplicada por 2: 2·xi·xj·ρij·σi·σj.",
    "**Varianzas ponderadas (σ en tanto por uno).** OHL: " + N(x[0], 4) + "² × 0,3862² = " + N(t[0], 5) + ". SAN: " + N(x[1], 4) + "² × 0,3796² = " + N(t[1], 5) + ". BBVA: " + N(x[2], 4) + "² × 0,2769² = " + N(t[2], 5) + ".",
    "**Covarianzas (con las ρ del enunciado).** OHL-SAN: 2 × " + N(x[0], 4) + " × " + N(x[1], 4) + " × 0,2 × 0,3862 × 0,3796 = " + N(t[3], 5) + ". OHL-BBVA: 2 × " + N(x[0], 4) + " × " + N(x[2], 4) + " × 0,15 × 0,3862 × 0,2769 = " + N(t[4], 5) + ". SAN-BBVA: 2 × " + N(x[1], 4) + " × " + N(x[2], 4) + " × 0,98 × 0,3796 × 0,2769 = " + N(t[5], 5) + ".",
    "**Resultado.** Varianza = suma de los seis términos = " + N(t.reduce((a, b) => a + b, 0), 5) + "; σ = √ = **" + N(val("cartera3", 1, 1)) + " %**."]);
  set("cartera3", 2, [
    "**Teoría.** Al vender OHL la cartera tiene solo dos títulos y hay que recalcular los pesos con el nuevo valor total.",
    "**Pesos.** Valor = 521,60 + 527 = **1.048,60 €**. Santander = 521,60 / 1.048,60 = " + N(xb[0] * 100) + " %; BBVA = 527 / 1.048,60 = " + N(xb[1] * 100) + " %.",
    "**Rentabilidad.** " + N(xb[0], 4) + " × 4,09 + " + N(xb[1], 4) + " × 4,26 = **" + N(Eb) + " %**.",
    "**Riesgo.** " + N(xb[0], 4) + "² × 0,3796² = " + N(tb[0], 5) + "; " + N(xb[1], 4) + "² × 0,2769² = " + N(tb[1], 5) + "; 2 × " + N(xb[0], 4) + " × " + N(xb[1], 4) + " × 0,98 × 0,3796 × 0,2769 = " + N(tb[2], 5) + ". Varianza = " + N(tb[0] + tb[1] + tb[2], 5) + " y σ = **" + N(sb) + " %**.",
    "**Interpretación.** El riesgo sube aunque se ha vendido el título más volátil: Santander y BBVA tienen ρ = 0,98, casi se mueven igual, así que ya no se diversifica."]);
  set("cartera3", 4, [
    "**Teoría.** Endeudarse por el 100 % del valor de la cartera significa x1 = −1 en el activo libre y x2 = 1 − (−1) = 2 en la cartera con riesgo.",
    "**Datos.** rf = 4,5 % (enunciado); cartera de (b): E = " + N(Eb) + " %, σ = " + N(sb) + " %.",
    "**Rentabilidad.** E = x1·rf + x2·E = −1 × 4,5 + 2 × " + N(Eb) + " = **" + N(val("cartera3", 4, 0)) + " %**.",
    "**Riesgo.** El activo libre no aporta riesgo, así que σ = x2·σ = 2 × " + N(sb) + " = **" + N(val("cartera3", 4, 1)) + " %**.",
    "**Interpretación.** La rentabilidad BAJA al endeudarse porque la cartera rinde " + N(Eb) + " %, menos que el 4,5 % que cuesta la deuda, y el riesgo se duplica: es una mala decisión."]);
}

/* ===================== 4. CAPM y SML ===================== */
set("capm", 0, [
  "**Teoría.** La SML es una recta: r = rf + β·(RM − rf). El punto de corte (β = 0) es rf y la pendiente es la prima de mercado (RM − rf). Si dos títulos están en equilibrio, están sobre la recta y con ellos se saca la recta entera.",
  "**De dónde sale el primer punto.** La cartera de mercado M tiene siempre β = 1, porque β = Cov(RM, RM) / σM² = σM² / σM² = 1. Su rentabilidad es 15 % (enunciado). Punto: (β = 1; 15 %).",
  "**Segundo punto.** A está en equilibrio: β = 1,5 y rinde 20 %. Punto: (1,5; 20 %).",
  "**Pendiente = prima de mercado.** (20 − 15) / (1,5 − 1) = 5 / 0,5 = **10 %**.",
  "**rf (corte con β = 0).** Desde M: 15 = rf + 1 × 10, así que rf = **5 %**."]);
set("capm", 1, [
  "**Teoría.** Según el CAPM, la rentabilidad que se exige a un título depende solo de su beta: r = rf + β·prima.",
  "**Cálculo.** B tiene β = 2: exigida = 5 + 2 × 10 = **25 %**.",
  "**Comparación.** B solo ofrece un 22 %: menos de lo que exige su riesgo, así que está POR DEBAJO de la SML.",
  "**Por qué es sobrevalorada.** Rentabilidad y precio van al revés: si el precio de B bajara, su rentabilidad esperada subiría hasta el 25 % que le corresponde. Hoy su precio es demasiado alto: **sobrevalorada**, no comprar."]);
set("capm", 2, [
  "**C.** Rentabilidad de equilibrio = rf + β·prima = 5 + 1,25 × 10 = **17,5 %**.",
  "**D.** Se conoce la rentabilidad (10 %) y se despeja la beta de la SML: 10 = 5 + β × 10, así que β = (10 − 5) / 10 = **0,5**.",
  "**Tipo de cartera.** 0 < β < 1: se mueve en la misma dirección que el mercado pero con la mitad de intensidad. Es **defensiva**."]);
set("capm", 3, [
  "**Teoría.** Combinando el activo libre y la cartera de mercado (CML): E = (1 − xM)·rf + xM·RM, y σ = xM·σM porque el activo libre no tiene riesgo.",
  "**Planteamiento.** Se quiere E = 20 %: 20 = (1 − xM) × 5 + xM × 15 = 5 + 10·xM.",
  "**Cálculo.** 10·xM = 15, así que xM = **150 %** y x1 = 1 − 1,5 = **−50 %**: se pide prestado la mitad del presupuesto a rf.",
  "**Riesgo.** σ = 1,5 × 4 = **6 %** (σM = 4 %, enunciado)."]);
set("capm", 5, [
  "**Teoría.** Para saber si un título está bien valorado se compara la rentabilidad que OFRECE (su E del enunciado) con la que EXIGE el CAPM según su beta.",
  "**Prima de mercado.** RM − rf = 9 − 3 = 6 %.",
  "**A (β = 1,2).** Exige 3 + 1,2 × 6 = 3 + 7,2 = **10,2 %** y ofrece 8 %: por debajo de la SML, sobrevalorada (vender).",
  "**B (β = 0,9).** Exige 3 + 0,9 × 6 = 3 + 5,4 = **8,4 %** y ofrece 10 %: por encima, infravalorada (comprar).",
  "**C (β = 0,7).** Exige 3 + 0,7 × 6 = 3 + 4,2 = **7,2 %** y ofrece 6 %: por debajo, sobrevalorada."]);
set("capm", 6, [
  "**Rentabilidad de la cartera.** Media ponderada: 0,4 × 8 + 0,3 × 10 + 0,3 × 6 = 3,2 + 3 + 1,8 = **8 %**.",
  "**Teoría de la beta de una cartera.** Es la media ponderada de las betas: βP = Σ xi·βi. (La beta sí se pondera linealmente; la σ no).",
  "**Cálculo.** 0,4 × 1,2 = 0,48; 0,3 × 0,9 = 0,27; 0,3 × 0,7 = 0,21. βP = **0,96**.",
  "**Lo que exige el CAPM.** 3 + 0,96 × 6 = **8,76 %**. Ofrece 8 %, así que la cartera en conjunto está sobrevalorada.",
  "**Contribución al riesgo sistemático.** Cada título aporta xi·βi / βP. A: 0,48 / 0,96 = **50 %**; B: 0,27 / 0,96 = 28,13 %; C: 0,21 / 0,96 = 21,88 %."]);

/* ===================== 5. Estructura de capital ===================== */
set("estructura", 0, [
  "**Teoría.** El CAPM sirve para cualquier título con riesgo de mercado, también para la deuda: r = rf + β·prima.",
  "**De dónde sale cada dato.** rf = rentabilidad de las letras del Tesoro = 10 %. Prima de mercado = RM − rf = 18 − 10 = 8 %.",
  "**rE.** 10 + 1,5 × 8 = 10 + 12 = **22 %** (βE = 1,5 del enunciado).",
  "**βD.** La deuda rinde 12 %, así que 12 = 10 + βD × 8 y βD = 2 / 8 = **0,25**."]);
set("estructura", 1, [
  "**Teoría.** Quien comprara toda la deuda y todas las acciones tendría todos los flujos de los activos. Por eso los activos son una cartera de deuda y acciones: rA y βA son medias ponderadas con pesos D/V y E/V.",
  "**Datos.** D/V = 0,5 (enunciado), así que E/V = 0,5. rD = 12 %, rE = 22 %, βD = 0,25, βE = 1,5.",
  "**Cálculo.** rA = 0,5 × 12 + 0,5 × 22 = 6 + 11 = **17 %**. βA = 0,5 × 0,25 + 0,5 × 1,5 = 0,125 + 0,75 = **0,875**.",
  "**Comprobación.** El CAPM con βA debe dar rA: 10 + 0,875 × 8 = 17 %. Cuadra."]);
set("estructura", 3, [
  "**rD antes.** CAPM de la deuda: 4 + 0,3 × (16 − 4) = 4 + 3,6 = **7,6 %**.",
  "**Teoría de rE.** Proposición II de MM: rE = rA + (D/E)·(rA − rD). El accionista exige rA más una prima por el riesgo financiero que crece con D/E.",
  "**Cálculo.** D/E = 150 / 150 = 1. rE = 22 + 1 × (22 − 7,6) = 22 + 14,4 = **36,4 %**."]);
set("estructura", 4, [
  "**Nueva estructura.** Se sustituyen 15 de fondos propios por deuda: D = 150 + 15 = 165 y E = 150 − 15 = 135. V sigue siendo 300 porque los activos no cambian.",
  "**rA.** Los activos son los mismos, así que su riesgo económico y su rentabilidad exigida no cambian: **22 %**.",
  "**rD.** Con más deuda, los obligacionistas soportan más riesgo: βD sube a 0,4 (enunciado) y rD = 4 + 0,4 × 12 = **8,8 %**.",
  "**rE.** D/E = 165 / 135 = 1,2222. rE = 22 + 1,2222 × (22 − 8,8) = 22 + 1,2222 × 13,2 = 22 + 16,13 = **38,13 %**. Sube porque los accionistas también soportan más riesgo."]);

/* ===================== 6. Comparables ===================== */
set("comparables", 1, [
  "**Teoría.** La beta de las acciones de los comparables incluye su riesgo financiero (su deuda). Para quedarnos solo con el riesgo del negocio de calderas hay que desapalancar: βA = (D/V)·βD + (E/V)·βE.",
  "**De D/E a D/V.** D/E = 0,4 significa 0,4 € de deuda por cada 1 € de acciones, así que V = 1 + 0,4 = 1,4. D/V = 0,4 / 1,4 = **28,57 %** y E/V = 1 / 1,4 = **71,43 %**.",
  "**Cálculo.** βA = 0,2857 × 0 + 0,7143 × 1,6 = **1,1429** (βD = 0 porque el enunciado dice que la deuda no tiene riesgo). Es lo mismo que βE / (1 + D/E) = 1,6 / 1,4."]);
set("comparables", 2, [
  "**Teoría.** La tasa de un proyecto es la rentabilidad exigida a sus activos, rA, que depende solo de su riesgo económico (βA).",
  "**Cálculo.** rA = rf + βA × prima = 5 + 1,1429 × 10 = **16,43 %**."]);
set("comparables", 3, [
  "**Teoría.** Para el coste de las acciones de la empresa X hay que volver a meter el riesgo financiero con SU estructura (D/E = 0,3): βE = βA + (D/E)·(βA − βD).",
  "**Cálculo.** βE = 1,1429 + 0,3 × (1,1429 − 0) = 1,1429 × 1,3 = **1,4857**.",
  "**rE.** 5 + 1,4857 × 10 = **19,86 %**. Es mayor que rA porque los accionistas de X soportan además el riesgo de su deuda."]);

/* ===================== 7. Fase piloto ===================== */
{
  const van12 = val("piloto", 1, 0), van10 = val("piloto", 3, 0);
  set("piloto", 0, [
    "**Teoría.** Modelo de Gordon: P0 = D1 / (rE − g). Despejando, rE = D1/P0 + g: la rentabilidad del accionista es la rentabilidad por dividendo más el crecimiento.",
    "**Datos.** Rentabilidad por dividendo D1/P0 = 1,47 %; crecimiento g = 5 %.",
    "**Cálculo.** rE = 1,47 + 5 = **6,47 %**.",
    "**Por qué es rA.** La empresa no tiene deudas: sus activos pertenecen entero a los accionistas, así que el riesgo del negocio es el de las acciones y rA = rE."]);
  set("piloto", 1, [
    "**Teoría.** Un flujo constante a perpetuidad que empieza dentro de un periodo vale hoy F / r. Superado el piloto, la expansión tiene riesgo medio: se descuenta a 6,47 %.",
    "**Datos.** Inversión de 10.000.000 a final de 2012; 1.000.000 al año desde 2013 para siempre.",
    "**Cálculo.** Valor a 31/12/2012 de los flujos = 1.000.000 / 0,0647 = " + N(1000000 / 0.0647) + ". VAN = −10.000.000 + " + N(1000000 / 0.0647) + " = **" + N(van12) + " $**."]);
  set("piloto", 3, [
    "**Teoría.** Valoración por fases, hacia atrás. Se sitúa uno en el momento de la decisión (final del piloto) y se calcula el valor esperado: si sale bien se hace la expansión (VAN de arriba); si sale mal se abandona (vale 0). Después se trae a hoy a la tasa del piloto, porque hasta entonces el riesgo es alto.",
    "**Valor esperado a 31/12/2012.** 0,7 × " + N(van12) + " + 0,3 × 0 = " + N(0.7 * van12) + ".",
    "**Años.** Del 01/01/2010 al 31/12/2012 hay 3 años: se divide por 1,3³ = 2,197.",
    "**Cálculo.** " + N(0.7 * van12) + " / 2,197 = " + N(0.7 * van12 / 2.197) + ". Restando la inversión del piloto: VAN = −200.000 + " + N(0.7 * van12 / 2.197) + " = **" + N(van10) + " $**."]);
}

/* ===================== 8. Equivalentes ciertos ===================== */
{
  const r = 20.5, q = 1.07 / 1.205;
  set("ec", 0, [
    "**Teoría.** La tasa del proyecto sale del CAPM con la beta de sus activos: rA = rf + βA·(RM − rf).",
    "**Cálculo de la tasa.** 7 + 1,5 × (16 − 7) = 7 + 13,5 = **20,5 %**.",
    "**VA.** Cada flujo se divide por (1 + r) elevado a su año: 40 / 1,205 = " + N(40 / 1.205, 3) + "; 60 / 1,205² = 60 / " + N(1.205 ** 2, 4) + " = " + N(60 / 1.205 ** 2, 3) + "; 50 / 1,205³ = 50 / " + N(1.205 ** 3, 4) + " = " + N(50 / 1.205 ** 3, 3) + ". VA = **" + N(val("ec", 0, 1)) + " €**.",
    "**VAN.** VA − inversión = " + N(val("ec", 0, 1)) + " − 100 = **" + N(val("ec", 0, 2)) + " €**."]);
  set("ec", 1, [
    "**Teoría.** El equivalente cierto (EC) es la cantidad SEGURA que vale lo mismo que el flujo arriesgado. Se iguala el valor por los dos caminos: C/(1 + r)^t = EC/(1 + rf)^t. Despejando: EC = C·[(1 + rf)/(1 + r)]^t.",
    "**Factor.** (1 + rf)/(1 + r) = 1,07 / 1,205 = " + N(q, 5) + ".",
    "**Cálculo.** EC1 = 40 × " + N(q, 5) + " = **" + N(40 * q) + "**. EC2 = 60 × " + N(q, 5) + "² = 60 × " + N(q * q, 5) + " = **" + N(60 * q * q) + "**. EC3 = 50 × " + N(q, 5) + "³ = 50 × " + N(q ** 3, 5) + " = **" + N(50 * q ** 3) + "**.",
    "**Comprobación.** Descontados a rf = 7 % dan el mismo VA (" + N(val("ec", 0, 1)) + " €). Los EC son menores que los flujos porque se les ha quitado la prima de riesgo."]);
  set("ec", 2, [
    "**Teoría.** El coeficiente αt = ECt / Ct dice cuántos euros seguros vale cada euro arriesgado de ese año. Como ECt = Ct·q^t, resulta αt = q^t.",
    "**Cálculo.** α1 = " + N(40 * q, 4) + " / 40 = **" + N(q, 4) + "**; α2 = " + N(60 * q * q, 4) + " / 60 = **" + N(q * q, 4) + "**; α3 = " + N(50 * q ** 3, 4) + " / 50 = **" + N(q ** 3, 4) + "**.",
    "**Variación.** α2/α1 − 1 = α3/α2 − 1 = q − 1 = 1,07/1,205 − 1 = **" + N((q - 1) * 100) + " %**.",
    "**Interpretación (teoría).** Usar una tasa constante supone una beta constante y un riesgo que se acumula a ritmo constante: cada año el flujo vale un 11,2 % menos en términos seguros. Los flujos lejanos se consideran más arriesgados."]);
}

/* ===================== 9. Modigliani-Miller ===================== */
set("mm", 0, [
  "**Teoría (MM I).** Sin impuestos y en mercados perfectos, dos empresas con los mismos flujos operativos valen lo mismo, se financien como se financien: VL = VU.",
  "**Datos.** Modigliani no tiene deuda: V = valor de sus acciones = 500 €. Miller tiene 400 € de deuda.",
  "**Cálculo.** VMiller = 500, así que EMiller = V − D = 500 − 400 = **100 €**."]);
set("mm", 1, [
  "**Teoría.** Un accionista con un porcentaje de las acciones cobra ese porcentaje del beneficio que va a los accionistas. En Modigliani (sin deuda) todo el beneficio es de los accionistas.",
  "**Participación.** 20 € / 500 € = **4 %**.",
  "**Flujos.** Expansión: 0,04 × 150 = **6 €**. Crisis: 0,04 × 50 = **2 €**."]);
set("mm", 2, [
  "**Teoría (arbitraje casero).** Comprar el mismo porcentaje de TODO lo que emite la empresa endeudada (acciones y deuda) equivale a comprar ese porcentaje de sus activos, que son idénticos a los de Modigliani.",
  "**Acciones de Miller.** 4 % de 100 = **4 €**. Cobran el 4 % del beneficio menos los 40 € de intereses: expansión 0,04 × (150 − 40) = 4,4; crisis 0,04 × (50 − 40) = 0,4.",
  "**Deuda de Miller.** 4 % de 400 = **16 €**. Cobra el 4 % de los intereses: 0,04 × 40 = 1,6 en los dos casos.",
  "**Total.** Inversión 4 + 16 = 20 €; flujos 4,4 + 1,6 = 6 (expansión) y 0,4 + 1,6 = 2 (crisis). Mismos flujos y mismo coste: por eso VL = VU. Si costaran distinto, comprarías lo barato y venderías lo caro (arbitraje)."]);
set("mm", 4, [
  "**rA.** Es la rentabilidad de los activos: beneficio operativo esperado / valor. Beneficio esperado = 0,5 × 150 + 0,5 × 50 = 100. rA = 100 / 500 = **20 %**.",
  "**Teoría (MM II).** rE = rA + (D/E)·(rA − rD): el accionista de la empresa endeudada exige rA más una prima por riesgo financiero.",
  "**Cálculo.** D/E = 400 / 100 = 4; rD = 10 %. rE = 20 + 4 × (20 − 10) = 20 + 40 = **60 %**.",
  "**Comprobación directa.** El accionista de Miller espera 100 − 40 = 60 € sobre 100 € invertidos: 60 %. Cuadra con MM II."]);
set("mm", 7, [
  "**Teoría.** Con impuesto de sociedades, los intereses son deducibles: cada euro de intereses ahorra Tc euros de impuesto. AF = Tc·rD·D. Si la deuda es permanente, su VA es una perpetuidad: AF / rD = Tc·D.",
  "**Cálculo.** Intereses = 0,10 × 400 = 40 €. AF = 0,30 × 40 = **12 €** al año.",
  "**VA.** 12 / 0,10 = 0,30 × 400 = **120 €**. Es lo que la deuda añadiría al valor: VL = VU + Tc·D."]);

/* ===================== 10. CMPC tres escenarios ===================== */
{
  const g = (id, k, j) => val("cmpc", k, j);
  set("cmpc", 0, [
    "**Teoría.** El CMPC después de impuestos es la media ponderada del coste de cada fuente: la deuda cuesta rD·(1 − t) porque los intereses ahorran impuestos. Sirve si el proyecto tiene el mismo riesgo económico y la misma estructura (D/V) que la empresa.",
    "**Datos.** D/V = 0,4, rD = 7 %; E/V = 0,6, rE = 13,5 %; t = 35 %.",
    "**Cálculo.** Deuda: 7 × (1 − 0,35) = 4,55 % y 0,4 × 4,55 = 1,82. Acciones: 0,6 × 13,5 = 8,10. CMPC = 1,82 + 8,10 = **9,92 %**.",
    "**VAN.** Perpetuidad: VA = 6.500 / 0,0992 = " + N(6500 / 0.0992) + ". VAN = −180.500 + " + N(6500 / 0.0992) + " = **" + N(g(0, 0, 1)) + " €**."]);
  set("cmpc", 1, [
    "**Teoría (los tres pasos).** Si cambia la estructura pero no el negocio: (1) se quita el efecto de la deuda actual para obtener rA; (2) se aplica MM II con la nueva estructura para obtener el nuevo rE; (3) se recalcula el CMPC con los nuevos pesos.",
    "**Paso 1.** rA = (D/V)·rD + (E/V)·rE, SIN impuestos (rA solo mide el riesgo del negocio): 0,4 × 7 + 0,6 × 13,5 = 2,8 + 8,1 = **10,90 %**.",
    "**Paso 2.** Nueva estructura: D/V = 20 %, E/V = 80 %, así que D/E = 0,2 / 0,8 = 0,25. r′E = 10,90 + 0,25 × (10,90 − 7) = 10,90 + 0,975 = **11,875 %**.",
    "**Paso 3.** CMPC′ = 0,2 × 7 × 0,65 + 0,8 × 11,875 = 0,91 + 9,50 = **10,41 %**.",
    "**VAN.** −180.500 + 6.500 / 0,1041 = **" + N(g(0, 1, 3)) + " €**. Con menos deuda hay menos ahorro fiscal, el CMPC sube y el VAN empeora."]);
  set("cmpc", 2, [
    "**Teoría.** El proyecto es de otro sector: su riesgo económico es el del sector, así que en el paso 1 se desapalanca la estructura del SECTOR (no la de la empresa).",
    "**Paso 1.** rA del sector = 0,3 × 6 + 0,7 × 10 = 1,8 + 7 = **8,80 %**.",
    "**Paso 2.** El proyecto se financia con D/V = 40 %, E/V = 60 %, así que D/E = 0,4 / 0,6 = 0,6667. r″E = 8,80 + 0,6667 × (8,80 − 6) = 8,80 + 1,87 = **10,67 %** (rD = 6 % del sector).",
    "**Paso 3.** CMPC″ = 0,4 × 6 × 0,65 + 0,6 × 10,67 = 1,56 + 6,40 = **7,96 %**.",
    "**VAN.** −180.500 + 6.500 / 0,0796 = **" + N(g(0, 2, 3)) + " €**. Se rechaza en los tres escenarios: el flujo es muy pequeño para lo que cuesta."]);
}

/* ===================== 11. Valor económico y financiero ===================== */
set("economico", 1, [
  "**Teoría.** El CMPC se calcula siempre con valores de MERCADO, porque es lo que exigen hoy los inversores sobre lo que vale hoy su dinero.",
  "**Pesos.** D/V = 30 / 150 = 0,2; E/V = 120 / 150 = 0,8.",
  "**CMPC.** 0,2 × 9 × (1 − 0,3) + 0,8 × 14 = 1,26 + 11,20 = **12,46 %**.",
  "**Flujo.** Para una perpetuidad, VAN = −I + FNC / CMPC. 1,854 = −15 + FNC / 0,1246, así que FNC / 0,1246 = 16,854 y FNC = 16,854 × 0,1246 = **2,10 €** al año (después de impuestos).",
  "**Antes de impuestos.** En una perpetuidad sin amortizaciones, el flujo después de impuestos es el de antes por (1 − t): FNCa = 2,10 / 0,7 = **3,00 €**."]);
set("economico", 2, [
  "**Teoría.** El VAN del caso base es el del proyecto como si se financiara solo con fondos propios: los mismos flujos descontados a rA, que no incluye ningún efecto de la deuda.",
  "**rA.** 0,2 × 9 + 0,8 × 14 = 1,8 + 11,2 = **13 %** (sin el (1 − t)).",
  "**VAN base.** −15 + 2,10 / 0,13 = −15 + 16,1538 = **" + N(val("economico", 2, 1), 4) + " €**."]);
set("economico", 3, [
  "**Teoría.** VAN al CMPC = valor económico (VAN base) + valor financiero (lo que aporta la deuda por sus ahorros fiscales).",
  "**Cálculo.** Valor financiero = 1,854 − " + N(val("economico", 2, 1), 4) + " = **" + N(val("economico", 3, 0), 4) + " €**. Parte económica = " + N(val("economico", 2, 1), 4) + " / 1,854 = **" + N(val("economico", 3, 1)) + " %**.",
  "**Comprobación con la teoría.** Con deuda reequilibrada al 20 % del valor (0,2 × 16,854 = 3,3708), los intereses son 0,09 × 3,3708 = 0,3034 y el ahorro fiscal 0,3 × 0,3034 = 0,0910 al año. Descontado a rA: 0,0910 / 0,13 = 0,700. Cuadra."]);
set("economico", 4, [
  "**Teoría.** El proyecto vale en el mercado lo invertido más su VAN, y los accionistas se quedan con todo lo que no es de la deuda.",
  "**Cálculo.** V = 15 + 1,854 = 16,854 €. E = V − D = 16,854 − 3 = **13,854 €**.",
  "**Interpretación.** Los socios pusieron 12 € y sus acciones valen 13,854 €: se quedan íntegro el VAN (1,854 €)."]);

/* ===================== 12. VAA con préstamo francés ===================== */
{
  const a = ann(5, 0.12), A = val("vaa", 2, 0), i1 = 1890, s1 = 27000 - (A - i1);
  const ints = []; let s = 27000; for (let k = 1; k <= 5; k++) { const it = s * 0.07; ints.push(it); s -= A - it; }
  const af = ints.map(x => 0.35 * x), vaf = af.map((x, k) => x / Math.pow(1.07, k + 1));
  set("vaa", 0, [
    "**Inversión inicial.** Lo que sale de caja en t = 0: la máquina (90.000) y el fondo de maniobra que hay que dotar (2.000). C0 = **92.000 €**.",
    "**Amortización.** Lineal en 5 años sin valor residual: CAF = 90.000 / 5 = **18.000 €** al año.",
    "**Teoría del flujo.** Flujo = (ingresos − gastos)·(1 − t) + CAF·t. La amortización no es un pago, pero es un gasto deducible: reduce el impuesto en CAF·t. Por eso se suma ese ahorro.",
    "**Cálculo.** (30.000 − 15.000) × 0,65 = 9.750; 18.000 × 0,35 = 6.300. Flujo = 9.750 + 6.300 = **16.050 €**."]);
  set("vaa", 1, [
    "**Teoría.** El VAN del caso base supone que el proyecto se financia solo con fondos propios: flujos SIN intereses, descontados a rA = 12 %.",
    "**Renta.** Como el flujo es igual 5 años, se usa la renta: a(5; 12 %) = (1 − 1,12⁻⁵) / 0,12 = (1 − " + N(Math.pow(1.12, -5), 6) + ") / 0,12 = " + N(a, 6) + ".",
    "**Cálculo.** 16.050 × " + N(a, 6) + " = " + N(16050 * a) + ". El FM se recupera en el año 5: 2.000 / 1,12⁵ = " + N(2000 / Math.pow(1.12, 5)) + ".",
    "**VAN base.** −92.000 + " + N(16050 * a) + " + " + N(2000 / Math.pow(1.12, 5)) + " = **" + N(val("vaa", 1, 0)) + " €**."]);
  set("vaa", 2, [
    "**Importe.** 30 % de 90.000 = 27.000 €.",
    "**Teoría.** En el sistema francés la cuota (anualidad) es constante: a = D·i / (1 − (1 + i)⁻ⁿ). Cada cuota paga primero los intereses del saldo pendiente y el resto amortiza deuda.",
    "**Anualidad.** 27.000 × 0,07 = 1.890; 1 − 1,07⁻⁵ = 1 − " + N(Math.pow(1.07, -5), 6) + " = " + N(1 - Math.pow(1.07, -5), 6) + ". a = 1.890 / " + N(1 - Math.pow(1.07, -5), 6) + " = **" + N(A) + " €**.",
    "**Año 1.** Intereses = 27.000 × 0,07 = **1.890 €**. Amortiza " + N(A) + " − 1.890 = " + N(A - i1) + "; quedan " + N(s1) + ".",
    "**Año 2.** Intereses = " + N(s1) + " × 0,07 = **" + N(ints[1]) + " €**. Siguientes: " + N(ints[2]) + "; " + N(ints[3]) + "; " + N(ints[4]) + "."]);
  set("vaa", 4, [
    "**Teoría.** Cada año los intereses ahorran t·intereses de impuestos (ahorro fiscal, AF). Con deuda fija, ese ahorro tiene el riesgo de la deuda: se descuenta a rD = 7 %.",
    "**Ahorros fiscales.** 0,35 × intereses: " + af.map(x => N(x)).join("; ") + ".",
    "**Descontados al 7 %.** " + vaf.map((x, k) => N(af[k]) + "/1,07" + (k ? "^" + (k + 1) : "") + " = " + N(x)).join("; ") + ". Suma = **" + N(val("vaa", 4, 0)) + " €**.",
    "**VAA.** VAN base + VA(AF) = " + N(val("vaa", 1, 0)) + " + " + N(val("vaa", 4, 0)) + " = **" + N(val("vaa", 4, 1)) + " €**. Negativo: el préstamo ayuda poco y el proyecto se rechaza."]);
  set("vaa", 5, [
    "**Idea.** Hay que subir los ingresos hasta que el VAA llegue a 0. Cada euro extra de ingresos anuales deja 1 − t = 0,65 € después de impuestos durante 5 años.",
    "**Planteamiento.** ΔI × 0,65 × a(5; 12 %) = " + N(-val("vaa", 4, 1)) + ", es decir ΔI × 0,65 × " + N(a, 6) + " = " + N(-val("vaa", 4, 1)) + ".",
    "**Cálculo.** ΔI = " + N(-val("vaa", 4, 1)) + " / " + N(0.65 * a, 6) + " = " + N(val("vaa", 5, 0) - 30000) + ". Ingresos mínimos = 30.000 + " + N(val("vaa", 5, 0) - 30000) + " = **" + N(val("vaa", 5, 0)) + " €**. (El enunciado oficial pone 432.331,67: es una errata)."]);
}

/* ===================== 13. Galatino ===================== */
set("galatino", 0, [
  "**Teoría.** La inversión inicial es todo lo que sale de caja al empezar: activos, gastos iniciales y fondo de maniobra.",
  "**Gastos de puesta en marcha.** 8.000 € deducibles. Como la empresa tiene otros proyectos con beneficios, ese gasto le ahorra 8.000 × 0,25 = 2.000 € de impuestos: su coste real es 8.000 × (1 − 0,25) = 6.000 €.",
  "**Cálculo.** C0 = 160.500 + 6.000 + 50.000 = **216.500 €**."]);
set("galatino", 1, [
  "**Amortización.** Fiscalmente en 7 años con valor residual contable de 3.000 €: CAF = (160.500 − 3.000) / 7 = **22.500 €** (aunque el proyecto dure 5 años).",
  "**Flujo de explotación 2024.** Resultado antes de impuestos sin amortización = 170.500 − 120.250 − 3.000 = 47.250. Qd = 47.250 × 0,75 + 22.500 × 0,25 = 35.437,50 + 5.625 = **41.062,50 €**.",
  "**Teoría del FM.** FM = activo corriente − pasivo corriente. Si el FM sube, ese dinero queda inmovilizado y RESTA; si baja, se libera y SUMA.",
  "**FM 2024.** 10.000 − 3.500 = 6.500. Venía de 50.000 (dotación inicial), así que baja 43.500: se liberan y suman.",
  "**Flujo neto 2024.** 41.062,50 + 43.500 = **84.562,50 €**."]);
set("galatino", 2, [
  "**2025.** 190.000 − 130.300 − 5.000 = 54.700; × 0,75 = 41.025; + 5.625 (ahorro de la amortización) = 46.650. FM = 12.000 − 4.500 = 7.500, sube 1.000 respecto a 6.500, así que resta: FNC = **45.650 €**.",
  "**2026 y 2027.** Con el mismo método: 55.687,50 y 61.987,50.",
  "**2028.** 270.000 − 180.900 − 7.000 = 82.100; × 0,75 = 61.575; + 5.625 = 67.200. FM = 14.500 − 4.500 = 10.000, sube 1.000 respecto a 9.000: FNC = **66.200 €** (el valor residual va aparte)."]);
set("galatino", 3, [
  "**Teoría.** Al vender un activo solo tributa la plusvalía (venta − valor contable). VR = venta − plusvalía × t.",
  "**Valor contable.** 160.500 − 5 años × 22.500 = 48.000. Plusvalía = 59.000 − 48.000 = 11.000; impuesto = 11.000 × 0,25 = 2.750.",
  "**VR de las máquinas.** 59.000 − 2.750 = **56.250 €**.",
  "**FM.** Se recupera el 80 % de 10.000 = 8.000. El 20 % perdido (2.000) es una pérdida deducible que ahorra 2.000 × 0,25 = 500. FM recuperado = **8.500 €**. Total VR = 64.750 €."]);
set("galatino", 4, [
  "**Pesos.** El préstamo financia el 50 % de las máquinas: D = 0,5 × 160.500 = 80.250. El resto de la inversión inicial neta la ponen los socios: E = 216.500 − 80.250 = 136.250. D/V = 80.250 / 216.500 = **37,07 %** y E/V = 62,93 %.",
  "**CMPC.** rD = 5 % (préstamo) y rE = 11,75 %: 0,3707 × 5 × 0,75 + 0,6293 × 11,75 = 1,39 + 7,39 = **" + N(val("galatino", 4, 1)) + " %**.",
  "**Teoría.** Al descontar al CMPC, los flujos NO llevan intereses ni dividendos: el coste de la financiación ya está dentro de la tasa.",
  "**VAN.** −216.500 + 84.562,50/1,0878 + 45.650/1,0878² + 55.687,50/1,0878³ + 61.987,50/1,0878⁴ + (66.200 + 64.750)/1,0878⁵ = **" + N(val("galatino", 4, 2)) + " €** > 0: el proyecto crea valor."]);
})();
