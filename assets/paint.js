/* Sunday Painters: the little canvas you can paint on the home page.
   The drawings, their numbers and their colors are the first three artworks of the game (obras.json).
   Same rules as the game: paint only sticks to squares with its own number, and the tools get bigger.
   Each digit of "grid" is a color, counted from 1. */
{
  const WORKS = [
    {"name":"Red poppy","w":16,"colors":["#c42628","#f0563c","#281c2c","#ece0be"],"grid":"4444444444444444444111144111144444122221122221444122222112222214122222211222222112222213312222211122213333122211411113333331111441111333333111141122213333122211122222133122222112222221122222214122222112222214441222133122214444411143341114444444444334444444"},
    {"name":"Monarch butterfly","w":24,"colors":["#261a22","#ec7a1e","#fab03c","#faf4e4","#a8c8ce"],"grid":"555555555551155555555555555555555515515555555555511111555515515555111115114141115551155511141411142222211551155112222241112222122151151221222211142212222111111222212241114221222211112222122411512222122221122221222215511221222221122222122115514122212221122212221415551112221221122122211155555511112211112211115555555551221111111122155555555512223121121322215555555142212221122212241555555112221221122122211555555142222211112222241555555114221151151122411555555511411551155114115555555551115555555511155555555555555555555555555555555555555555555555555555555555555555555555555555"},
    {"name":"Kingfisher","w":32,"colors":["#182646","#1e62b0","#4abad6","#f08026","#a04a26","#faeed4","#96b28c","#c4d4aa"],"grid":"7777777777777777777777777777777777777777777777777777777777777777777777777777888888887777777777777777777777882222888888777777777777777777882232232288888877777777777777788232232222288888877777777777778882222232232288888877777777777881122612222222888888877777777111111441122232328888888777777111111114444442222288888888777771778888444444444666888888887777777888888266644466662888888887777778888882666666666622888888877777788888886666666223222888888777777888888866666662223228888887777778888888444444422332328888877777788888844444444222232228888777777888888444444444223323288887777778888884444444442221322288877777778888844444444422211132887777777788888444444444422131118877777777788888544444444222131187777777777888885444444444221111877777777777888845444444444211117777777777777888855444444442211177777777777777888855545544825555555555777777777785555555555555555555517555555555555555555511111111111155555555551111111111111211177777111111111111777777777722211777771777777777777777777777722117777777777777777777777777777777777777"}
  ];
  // squares painted in total before each tool arrives, and how many squares around the pointer it covers
  const TOOLS = [
    { from: 0, reach: 0, img: "tool_brush", name: "Small brush" },
    { from: 60, reach: 1.25, img: "tool_wide", name: "Wide brush" },
    { from: 190, reach: 2.3, img: "tool_shotgun", name: "Paint shotgun" },
    { from: 600, reach: 3.7, img: "tool_gun", name: "Paintball machine gun" }
  ];
  const $ = id => document.getElementById(id);
  const cv = $("easel"), cx = cv.getContext("2d"), cans = $("cans"), tool = $("ptool"), say = $("psay"),
        help = $("phelp"), next = $("pnext"), cur = $("pcur"), tip = $("ptip");
  const PAPER = "#f3eee2", INK = "#281c2c";
  let k = 0, work, done, left, color = 1, total = 0, level = 0, C = 40, down = false, last = null, auto = 0;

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
  function showTool() {
    const t = TOOLS[level];
    tool.innerHTML = `<img src="assets/games/sundaypainters/${t.img}.webp" alt=""><span>${t.name}</span>`;
  }
  function start(n) {
    k = n; work = WORKS[k]; stop();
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
    done[i] = 1; left[color - 1]--; total++; cell(i);
    if (level + 1 < TOOLS.length && total >= TOOLS[level + 1].from) {
      level++; showTool(); say.textContent = `New tool: ${TOOLS[level].name.toLowerCase()}!`;
    }
    if (left[color - 1]) return;
    const b = cans.children[color - 1]; b.classList.add("ok"); b.textContent = "✓"; b.setAttribute("aria-label", `Color ${color}, finished`);
    stop();
    const go = left.findIndex(v => v > 0);
    if (go >= 0) return pick(go + 1);
    say.textContent = `${work.name}, finished! ${done.length.toLocaleString("en-CA")} squares, all yours.`;
    help.hidden = true; next.hidden = false;
    next.textContent = k + 1 < WORKS.length ? `Next: ${WORKS[k + 1].name}` : "Start over";
  }
  function dab(x, y) { // x, y in squares
    const r = TOOLS[level].reach, was = color, on = [];
    for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++)
      if (i >= 0 && j >= 0 && i < work.w && j < work.w && (r < 1 || Math.hypot(i + .5 - x, j + .5 - y) <= r)) on.push(j * work.w + i);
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
  next.addEventListener("click", () => { const n = (k + 1) % WORKS.length; if (!n) { total = 0; level = 0; showTool(); } start(n); });

  showTool(); start(0);
  if (document.fonts) document.fonts.ready.then(all);
}
