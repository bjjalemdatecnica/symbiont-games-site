/* Preview builds: GitHub Releases tagged "preview-N", one per link, so each link has its own download count.
   Never tag them "demo-": that prefix belongs to /demo/ (assets/demo.js). */
fetch("https://api.github.com/repos/bjjalemdatecnica/symbiont-games-site/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" }, cache: "no-store" })
  .then(r => { if (!r.ok) throw new Error("GitHub said " + r.status); return r.json(); })
  .then(all => {
    const rows = document.getElementById("rows");
    rows.textContent = "";
    for (const r of all.filter(r => /^preview-/.test(r.tag_name) && !r.draft)) {
      const z = r.assets.find(a => /\.zip$/i.test(a.name));
      if (!z) continue;
      const tr = rows.insertRow();
      [r.name || r.tag_name, new Date(r.published_at).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" }),
        `${z.name} · ${Math.round(z.size / 1048576)} MB`, z.download_count.toLocaleString("en-CA")].forEach(t => { tr.insertCell().textContent = t; });
      tr.lastChild.className = "n";
    }
    if (!rows.rows.length) rows.insertRow().insertCell().textContent = "Nothing here yet.";
  })
  .catch(e => { document.getElementById("err").textContent = "Couldn't reach GitHub right now (" + e.message + "). Try again in a minute."; });
