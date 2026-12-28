/* Sunday Painters: the little canvas you can paint on the home page.
   Paint only sticks to squares with its own number. Each digit of "grid" is a color, counted from 1. */
{
  const work = {"name":"Red poppy","w":16,"colors":["#c42628","#f0563c","#281c2c","#ece0be"],"grid":"4444444444444444444111144111144444122221122221444122222112222214122222211222222112222213312222211122213333122211411113333331111441111333333111141122213333122211122222133122222112222221122222214122222112222214441222133122214444411143341114444444444334444444"};
  const REACH = .8; // how far around the pointer the brush paints, in squares
  const $ = id => document.getElementById(id);
  const cv = $("easel"), cx = cv.getContext("2d"), cans = $("cans"), say = $("psay"),
        help = $("phelp"), next = $("pnext"), cur = $("pcur"), tip = $("ptip");
  const PAPER = "#f3eee2", INK = "#281c2c";
  let done, left, color = 1, C = 40, down = false, last = null, auto = 0;

  const dark = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 3 + (n >> 8 & 255) * 6 + (n & 255)) / 10 < 140; };

  function cell(i) {
    const x = i % work.w * C, y = Math.floor(i / work.w) * C, n = +work.grid[i], c = work.colors[n - 1];
    if (done[i]) {
      cx.fillStyle = c; cx.fillRect(x, y, C, C);
      // three brush strokes, up and down or side to side
      for (let q = 0; q < 3; q++) {
        const r = (i * 31 + q * 17) % 10 / 10, p = (q + .15 + r * .5) * C / 3;
        cx.fillStyle = r > .5 ? "rgba(255,255,255,.13)" : "rgba(20,10,30,.09)";
        if ((i * 7 + Math.floor(i / work.w)) % 3) cx.fillRect(x, y + p, C, C * .13); else cx.fillRect(x + p, y, C * .13, C);
      }
      cx.strokeStyle = "rgba(20,10,30,.16)"; cx.lineWidth = 1; cx.strokeRect(x + .5, y + .5, C - 1, C - 1);
      return;
    }
    const on = n === color;
    cx.fillStyle = PAPER; cx.fillRect(x, y, C, C);
    if (on) { cx.globalAlpha = .3; cx.fillStyle = c; cx.fillRect(x, y, C, C); cx.globalAlpha = 1; }
    cx.strokeStyle = on ? INK : "#c9c2b4"; cx.lineWidth = 1; cx.strokeRect(x + .5, y + .5, C - 1, C - 1);
    cx.fillStyle = on ? INK : "#827a70";
    cx.font = `${on ? 800 : 700} ${Math.round(C * .55)}px Nunito, sans-serif`;
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(n, x + C / 2, y + C * .54);
  }
  const all = () => { for (let i = 0; i < done.length; i++) cell(i); };

  function pick(n) {
    color = n; all();
    tip.style.backgroundColor = work.colors[n - 1];
    cans.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", j === n - 1));
  }
  function start() {
    stop();
    done = new Uint8Array(work.grid.length); left = work.colors.map(() => 0);
    for (const g of work.grid) left[g - 1]++;
    C = Math.floor(960 / work.w); cv.width = cv.height = C * work.w;
    cv.setAttribute("aria-label", `${work.name}, a paint by numbers canvas with ${done.length} squares`);
    cans.innerHTML = work.colors.map((c, j) => `<button type="button" style="--c:${c};color:${dark(c) ? "#fff" : INK}" aria-label="Color ${j + 1}">${j + 1}</button>`).join("");
    say.textContent = `${work.name}. Pick a color, then brush over its number.`;
    help.hidden = false; help.textContent = "Paint this color for me"; next.hidden = true;
    pick(1);
  }
  function fill(i) {
    if (done[i] || +work.grid[i] !== color) return;
    done[i] = 1; left[color - 1]--; cell(i);
    if (left[color - 1]) return;
    const b = cans.children[color - 1]; b.classList.add("ok"); b.textContent = "✓"; b.setAttribute("aria-label", `Color ${color}, finished`);
    stop();
    const go = left.findIndex(v => v > 0);
    if (go >= 0) return pick(go + 1);
    say.textContent = `${work.name}, finished! ${done.length.toLocaleString("en-CA")} squares, all yours.`;
    help.hidden = true; next.hidden = false;
  }
  function dab(x, y) { // x, y in squares
    const r = REACH, was = color, on = [];
    for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++)
      if (i >= 0 && j >= 0 && i < work.w && j < work.w && (Math.floor(x) === i && Math.floor(y) === j || Math.hypot(i + .5 - x, j + .5 - y) <= r)) on.push(j * work.w + i);
    for (const i of on) if (color === was) fill(i); // a finished color stops the stroke
  }
  const at = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * work.w, (e.clientY - b.top) / b.height * work.w]; };
  function stroke(e) {
    const p = at(e), q = last || p, n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) * 2)), was = color;
    for (let s = 1; s <= n && color === was; s++) dab(q[0] + (p[0] - q[0]) * s / n, q[1] + (p[1] - q[1]) * s / n);
    last = p;
    if (color !== was) down = false; // lift the brush when the color changes by itself
  }
  const stop = () => { clearInterval(auto); auto = 0; if (help) help.textContent = "Paint this color for me"; };

  cv.addEventListener("pointerdown", e => {
    if (e.button) return;
    e.preventDefault(); stop(); cv.setPointerCapture(e.pointerId); down = true; last = null; stroke(e);
  });
  cv.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") { const b = cv.getBoundingClientRect(); cur.style.transform = `translate(${e.clientX - b.left}px,${e.clientY - b.top}px)`; }
    if (down) stroke(e);
  });
  for (const t of ["pointerup", "pointercancel"]) cv.addEventListener(t, () => { down = false; last = null; });
  cans.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const n = [...cans.children].indexOf(b) + 1; if (left[n - 1]) { stop(); pick(n); } });
  help.addEventListener("click", () => {
    if (auto) return stop();
    const mine = [...work.grid].flatMap((g, i) => +g === color && !done[i] ? [i] : []), per = Math.max(1, Math.ceil(mine.length / 60));
    help.textContent = "Stop";
    auto = setInterval(() => { for (let s = 0; s < per && auto; s++) mine.length ? fill(mine.shift()) : stop(); }, 25);
  });
  next.addEventListener("click", start);

  start();
  if (document.fonts) document.fonts.ready.then(all);
}
