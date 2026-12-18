// Mismos ids que la version anterior para conservar el avance guardado
const KEY = "curso-programacion-v1";
let done = {};
try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

const INFO = [
  {corto:"Memoria", cat:"C",        ico:"*p",  color:"#4fd68a", lang:"c"},
  {corto:"C a fondo", cat:"C",      ico:"C",   color:"#5aa8ff", lang:"c"},
  {corto:"Embebido", cat:"Embebido",ico:"IRQ", color:"#f2a35e", lang:"c"},
  {corto:"Depurar", cat:"Embebido", ico:"gdb", color:"#e8cf5a", lang:"c"},
  {corto:"C++", cat:"C++",          ico:"++",  color:"#b191ff", lang:"cpp"},
  {corto:"Python", cat:"Python",    ico:"py",  color:"#46c9e8", lang:"python"},
  {corto:"Rust", cat:"Rust",        ico:"rs",  color:"#f27a5e", lang:"rust"},
  {corto:"Arquitectura", cat:"Oficio", ico:"{ }", color:"#9fd65a", lang:"c"},
  {corto:"IA", cat:"Oficio",        ico:"IA",  color:"#f282b4", lang:"c"}
];
const LANG = {c:"C", cpp:"C++", python:"Python", rust:"Rust"};
const TIPO = {l:"Lección", e:"Caza de fallos"};
const app = document.getElementById("app");
let filtro = "Todo";

const items = CURSO.flatMap((m, i) => [
  ...m.lec.map((x, j) => ({i, t:"l", j, id:i+"l"+j, x})),
  ...m.ex.map((x, j) => ({i, t:"e", j, id:i+"e"+j, x}))
]);

const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

function color(code, lang) {
  const com = lang === "python" ? "#[^\\n]*" : "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/";
  const kw = "int|char|void|float|bool|return|if|else|for|while|static|const|volatile|struct|typedef|enum|sizeof|unsigned|class|public|private|auto|new|delete|true|false|NULL|def|print|in|try|except|with|as|import|lambda|None|let|mut|fn|use|pub|impl|match|uint8_t|uint16_t|uint32_t|int16_t|size_t";
  const re = new RegExp("(" + com + ")|(\"(?:\\\\.|[^\"\\\\\\n])*\")|\\b(" + kw + ")\\b|\\b(0x[0-9A-Fa-f]+|\\d+(?:\\.\\d+)?[uf]?)\\b", "g");
  let out = "", last = 0, m;
  while ((m = re.exec(code))) {
    const cls = m[1] ? "cm" : m[2] ? "s" : m[3] ? "k" : "n";
    out += esc(code.slice(last, m.index)) + '<span class="' + cls + '">' + esc(m[0]) + "</span>";
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}

const bloque = (code, lang) => '<div class="codigo"><div><span>' + LANG[lang] + '</span><button data-copiar>copiar</button></div><pre>' + color(code, lang) + "</pre></div>";
const casilla = (id, texto) => '<label><input type="checkbox" data-id="' + id + '"' + (done[id] ? " checked" : "") + "><span>" + esc(texto) + "</span></label>";
const url = it => "#/" + it.i + "/" + it.t + "/" + it.j;

function ficha(it) {
  const n = it.t === "l" ? INFO[it.i].ico : "bug";
  return '<a class="ficha ' + (it.t === "e" ? "caza " : "") + (done[it.id] ? "on" : "") + '" href="' + url(it) + '"><span class="ico">' + esc(n) + "</span>" + esc(it.x.n) + "</a>";
}

function inicio() {
  const hechos = items.filter(it => done[it.id]).length;
  const sig = items.find(it => !done[it.id]) || items[0];
  const cats = ["Todo", ...new Set(INFO.map(x => x.cat))];
  let h = '<div class="hero"><div><div class="kicker">C · embebido · C++ · Python · Rust</div><h1>CODE<span>LABS</span></h1><div class="kicker">lee · escribe · rompe · explica</div></div>'
    + '<div class="panel"><div class="kicker">Tu avance</div><div class="cuenta">' + hechos + " <small>/ " + items.length + '</small></div><div class="barras">'
    + items.map(it => '<i style="--c:' + INFO[it.i].color + '" class="' + (done[it.id] ? "on" : "") + '"></i>').join("")
    + '</div></div><div class="panel seguir" style="--c:' + INFO[sig.i].color + '"><div class="kicker">' + (hechos ? "Continúa aquí" : "Empieza aquí") + '</div><div><span class="etq">' + TIPO[sig.t] + " · " + INFO[sig.i].corto + '</span><h3>' + esc(sig.x.n) + '</h3></div><a class="boton" href="' + url(sig) + '">Abrir laboratorio →</a></div></div>';
  h += '<div class="filtros">' + cats.map(c => '<button data-filtro="' + c + '" aria-pressed="' + (c === filtro) + '">' + c + "</button>").join("") + "</div>";
  CURSO.forEach((m, i) => {
    const inf = INFO[i];
    if (filtro !== "Todo" && inf.cat !== filtro) return;
    const mios = items.filter(it => it.i === i);
    const n = mios.filter(it => done[it.id]).length;
    h += '<section class="fila" style="--c:' + inf.color + '"><div class="cab"><div class="anillo" style="--p:' + Math.round(n / mios.length * 100) + '%"><b>' + esc(inf.ico) + "</b></div><div><h2>" + esc(m.t) + "</h2><p>" + esc(m.w) + "</p><p>" + n + " / " + mios.length + ' completados</p><p><a href="#/' + i + '/plan" style="color:var(--c)">Temas, proyectos y libros →</a></p></div></div><div>'
      + '<div class="grupo"><div class="kicker">Lecciones</div><div class="fichas">' + mios.filter(it => it.t === "l").map(ficha).join("") + "</div></div>"
      + '<div class="grupo"><div class="kicker">Caza de fallos</div><div class="fichas">' + mios.filter(it => it.t === "e").map(ficha).join("") + "</div></div></div></section>";
  });
  return h + "<footer>Tu avance se guarda solo en este navegador.</footer>";
}

function laboratorio(it) {
  const inf = INFO[it.i], x = it.x, k = items.indexOf(it), a = items[k-1], s = items[k+1];
  let h = '<article class="vista" style="--c:' + inf.color + '"><a class="kicker" href="#/">← todos los laboratorios</a><h1>' + esc(x.n) + '</h1><span class="etq">' + TIPO[it.t] + " · " + esc(inf.corto) + "</span>";
  if (it.t === "l") h += "<p>" + esc(x.p) + "</p>" + bloque(x.c, inf.lang) + "<p><b>Tu turno:</b> escribe el ejemplo sin copiarlo, cambia algo y predice qué pasará antes de ejecutarlo.</p>" + casilla(it.id, "Lección entendida: puedo explicarla sin mirar");
  else h += "<p>Lee el código, encuentra el fallo y explica por qué ocurre.</p>" + bloque(x.c, inf.lang) + "<details><summary>Pista</summary><p>" + esc(x.p) + "</p></details><details><summary>Solución (ábrela después de escribir tu respuesta)</summary><p>" + esc(x.s) + "</p></details>" + casilla(it.id, "Resuelto y entendido");
  return h + '<div class="pasos">' + (a ? '<a href="' + url(a) + '">← anterior</a>' : "<span></span>") + (s ? '<a href="' + url(s) + '">siguiente →</a>' : "") + "</div></article>";
}

function plan(i) {
  const m = CURSO[i];
  return '<article class="vista" style="--c:' + INFO[i].color + '"><a class="kicker" href="#/">← todos los laboratorios</a><h1>' + esc(m.t) + '</h1><span class="etq">' + esc(m.w) + "</span><h3>Temas</h3>"
    + m.temas.map((t, j) => casilla(i + "t" + j, t)).join("") + "<h3>Proyectos</h3>" + m.proy.map((t, j) => casilla(i + "p" + j, t)).join("") + "<h3>Material</h3><p>" + esc(m.mat) + "</p></article>";
}

const reglas = '<article class="vista"><a class="kicker" href="#/">← todos los laboratorios</a><h1>Cómo estudiar</h1><ul><li>Escribe tú el código, sin autocompletado de IA.</li><li>Intenta 30 minutos antes de pedir ayuda, y pide pistas, no soluciones.</li><li>Marca un tema solo si puedes explicarlo sin mirar.</li><li>Unas 8 a 10 horas por semana, unas 40 semanas.</li><li>Los códigos con errores son solo para estudiar: no los copies a un proyecto.</li></ul></article>';

function pintar() {
  const [a, b, c] = location.hash.replace(/^#\/?/, "").split("/");
  const it = items.find(x => x.i === +a && x.t === b && x.j === +c);
  app.innerHTML = a === "reglas" ? reglas : it ? laboratorio(it) : (b === "plan" && CURSO[+a]) ? plan(+a) : inicio();
}

app.addEventListener("click", e => {
  const f = e.target.closest("[data-filtro]");
  if (f) { filtro = f.dataset.filtro; pintar(); return; }
  const b = e.target.closest("[data-copiar]");
  if (b) navigator.clipboard.writeText(b.closest(".codigo").querySelector("pre").textContent)
    .then(() => b.textContent = "copiado", () => b.textContent = "no se pudo");
});
app.addEventListener("change", e => {
  const id = e.target.dataset.id;
  if (!id) return;
  done[id] = e.target.checked;
  try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (err) {}
});
document.getElementById("tema").onclick = () => {
  const t = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("theme", t); } catch (e) {}
};
window.addEventListener("hashchange", () => { pintar(); scrollTo(0, 0); });
pintar();
