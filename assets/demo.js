/* Demo builds live as GitHub Releases of this repository (the zip is too big for GitHub Pages).
   Tag each one "demo-vX.Y.Z" and attach the zip. GitHub counts every download of the zip.
   - /demo/        the Download button points at the zip of the newest demo release
   - /demo/stats/  shows the download count of every demo release */
const REPO = "bjjalemdatecnica/symbiont-games-site";
const isDemo = r => /^demo-/i.test(r.tag_name) && !r.draft;
const zipOf = r => (r.assets || []).find(a => /\.zip$/i.test(a.name));
const mb = b => Math.round(b / 1048576) + " MB";
const ver = r => r.tag_name.replace(/^demo-/i, "");
const day = s => new Date(s).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" });

fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers: { Accept: "application/vnd.github+json" } })
  .then(r => { if (!r.ok) throw new Error("GitHub said " + r.status); return r.json(); })
  .then(all => {
    const demos = all.filter(isDemo).filter(zipOf);
    const btn = document.getElementById("dlBtn");
    if (btn && demos.length) {
      const z = zipOf(demos[0]);
      btn.href = z.browser_download_url;
      document.getElementById("dlMeta").textContent = `Free · ${ver(demos[0])} · zip, ${mb(z.size)}`;
      document.querySelectorAll("[data-ver]").forEach(e => e.textContent = ver(demos[0]));
    }
    const rows = document.getElementById("rows");
    if (rows) {
      let tot = 0;
      rows.innerHTML = demos.length ? demos.map(r => {
        const z = zipOf(r); tot += z.download_count;
        return `<tr><td><b>${ver(r)}</b>${r.prerelease ? " (test)" : ""}</td><td>${day(r.published_at || r.created_at)}</td><td>${z.name} · ${mb(z.size)}</td><td class="n">${z.download_count.toLocaleString("en-CA")}</td></tr>`;
      }).join("") : '<tr><td colspan="4">No demo uploaded yet.</td></tr>';
      document.getElementById("tot").textContent = tot.toLocaleString("en-CA");
      document.getElementById("cur").textContent = demos.length ? zipOf(demos[0]).download_count.toLocaleString("en-CA") : "0";
      if (demos.length) document.getElementById("curLab").textContent = ver(demos[0]) + " (newest)";
    }
  })
  .catch(e => { const el = document.getElementById("err"); if (el) el.textContent = "Couldn't reach GitHub right now (" + e.message + "). Try again in a minute."; });
