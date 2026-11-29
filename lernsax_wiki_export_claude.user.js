// ==UserScript==
// @name         LernSax Wiki Export
// @description  Button im LernSax-Wiki, der alle Wiki-Seiten als eine HTML-Datei herunterlädt
// @version      1.0
// @match        https://www.lernsax.de/wws/*
// @match        https://lernsax.de/wws/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
//claude
// Content-Script der Erweiterung "LernSax Wiki Export"
// LernSax-Wiki-Downloader – im eingeloggten Browser auf einer Wiki-Seite ausführen.
// Sammelt alle verlinkten Wiki-Seiten, bettet Bilder ein und speichert alles als EINE HTML-Datei.
async function lernsaxWikiExport() {
  const MAX_PAGES = 500;
  const parser = new DOMParser();
  const pageName = (href) => {
    try { return new URL(href, location.href).searchParams.get('page'); } catch { return null; }
  };
  const slug = (n) => 'p_' + n.replace(/[^\wäöüÄÖÜß-]+/g, '_');

  const status = document.createElement('div');
  status.style.cssText = 'position:fixed;top:10px;right:10px;z-index:99999;background:#222;color:#fff;padding:10px 14px;border-radius:8px;font:14px sans-serif';
  document.body.appendChild(status);
  const say = (t) => (status.textContent = t);

  const start = pageName(location.href) || 'Index';
  const queue = [[start, location.href]];
  const seen = new Set([start]);
  const pages = [];

  while (queue.length && pages.length < MAX_PAGES) {
    const [name, url] = queue.shift();
    say(`Lade Seite ${pages.length + 1}: ${name} (noch ${queue.length} in Warteschlange)`);
    try {
      const res = await fetch(url, { credentials: 'include' });
      // LernSax liefert ISO-8859-1 – richtig dekodieren, sonst gehen Umlaute kaputt
      const buf = await res.arrayBuffer();
      const cs = (res.headers.get('content-type') || '').match(/charset=([\w-]+)/i)?.[1] || 'iso-8859-1';
      const doc = parser.parseFromString(new TextDecoder(cs).decode(buf), 'text/html');
      const wiki = doc.querySelector('div.wiki');
      if (!wiki) { console.warn('Kein Wiki-Inhalt:', name); continue; }

      for (const a of wiki.querySelectorAll('a[href]')) {
        const target = pageName(a.getAttribute('href'));
        if (target) {
          if (!seen.has(target)) { seen.add(target); queue.push([target, new URL(a.getAttribute('href'), url).href]); }
          a.setAttribute('href', '#' + slug(target));
        } else {
          a.setAttribute('href', new URL(a.getAttribute('href'), url).href);
        }
      }

      for (const img of wiki.querySelectorAll('img[src]')) {
        try {
          const blob = await (await fetch(new URL(img.getAttribute('src'), url), { credentials: 'include' })).blob();
          img.src = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
        } catch (e) { console.warn('Bild fehlgeschlagen', img.src, e); }
      }
      pages.push({ name, html: wiki.innerHTML });
    } catch (e) {
      console.error('Fehler bei', name, e);
    }
    await new Promise((r) => setTimeout(r, 300)); // Server schonen
  }

  pages.sort((a, b) => (a.name === start ? -1 : b.name === start ? 1 : a.name.localeCompare(b.name, 'de')));
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const title = document.title || 'LernSax Wiki';
  const out = `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>body{font-family:system-ui,sans-serif;max-width:900px;margin:auto;padding:20px;line-height:1.5}
nav{background:#f3f3f3;padding:10px 20px;border-radius:8px}section{border-top:2px solid #ccc;margin-top:40px;padding-top:10px}
img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px}</style></head><body>
<h1>${esc(title)}</h1><p>Exportiert am ${new Date().toLocaleString('de-DE')} – ${pages.length} Seiten</p>
<nav><h2>Inhalt</h2><ul>${pages.map((p) => `<li><a href="#${slug(p.name)}">${esc(p.name)}</a></li>`).join('')}</ul></nav>
${pages.map((p) => `<section id="${slug(p.name)}"><p><small>Seite: ${esc(p.name)} · <a href="#">nach oben</a></small></p>${p.html}</section>`).join('\n')}
</body></html>`;

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([out], { type: 'text/html' }));
  a.download = (title.replace(/[^\wäöüÄÖÜß -]+/g, '').trim() || 'wiki') + '.html';
  document.body.appendChild(a); a.click(); a.remove();
  say(`Fertig: ${pages.length} Seiten heruntergeladen ✔`);
  setTimeout(() => status.remove(), 8000);
}

// Button nur auf Wiki-Seiten einblenden
if (document.querySelector('div.wiki')) {
  const btn = document.createElement('button');
  btn.textContent = '⬇ Wiki herunterladen';
  btn.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:99999;padding:10px 16px;border:0;border-radius:8px;background:#0a6ebd;color:#fff;font:bold 14px sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  btn.addEventListener('click', async () => {
    btn.disabled = true; btn.style.opacity = '.5';
    try { await lernsaxWikiExport(); } finally { btn.disabled = false; btn.style.opacity = '1'; }
  });
  document.body.appendChild(btn);
}
