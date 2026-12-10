window.RMTH = (() => {
  const BASE = 'https://kolirlhcxcyeiibwuyhp.supabase.co';
  const KEY = 'sb_publishable_fluUnC-qZ3YOeS5q58b2nw_dxhhROY9';
  async function rpc(name, body) {
    const r = await fetch(`${BASE}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const txt = await r.text();
    if (!r.ok) {
      let msg = 'Problème de connexion';
      try { msg = JSON.parse(txt).message || msg; } catch (e) {}
      throw new Error(msg);
    }
    return txt ? JSON.parse(txt) : null;
  }
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtSec = s => `${Math.floor((s || 0) / 60)}:${String(Math.floor((s || 0) % 60)).padStart(2, '0')}`;
  const blobToB64 = b => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(b); });
  const b64ToUrl = (b64, mime) => {
    const bin = atob(b64); const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([u], { type: mime }));
  };
  // Réduit une photo (max 1800 px, JPEG) pour qu'elle s'envoie vite
  async function shrinkImage(file) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = url; });
      const k = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.82));
    } finally { URL.revokeObjectURL(url); }
  }
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  // Remplit les médias d'un conteneur (data-media-id) en les chargeant à la demande
  function hydrateMedia(root, cred) {
    root.querySelectorAll('[data-media-id]:not([data-loaded])').forEach(el => {
      el.dataset.loaded = '1';
      rpc('rmth_get_media', { p_cred: cred, p_id: el.dataset.mediaId }).then(m => {
        if (!m) return;
        const src = b64ToUrl(m.data, m.mime);
        if (el.dataset.kind === 'photo') {
          const a = document.createElement('a'); a.href = src; a.target = '_blank'; a.rel = 'noopener';
          const im = document.createElement('img'); im.src = src; im.alt = 'Photo de la réponse'; a.appendChild(im);
          el.replaceChildren(a);
        } else {
          const au = document.createElement('audio'); au.controls = true; au.preload = 'metadata'; au.src = src;
          el.replaceChildren(au);
        }
      }).catch(() => { el.textContent = 'Impossible de charger ce fichier.'; });
    });
  }
  // Rendu lecture seule d'une liste de réponses (tableau de bord)
  function feedHTML(list, nameOf) {
    if (!list.length) return '<p class="empty">Pas encore de réponse.</p>';
    return list.map(a => `<article class="ans">
      <div class="meta">${esc(nameOf(a.author_id))} · jour ${a.day}${a.about_id ? ' · à propos de ' + esc(nameOf(a.about_id)) : ''}${a.is_private ? ' · privé' : ''}</div>
      <h3>${esc(a.question)}</h3>${a.text ? `<p class="t">${esc(a.text)}</p>` : ''}
      <div class="media">${a.media.map(m => `<div class="m ${m.kind}" data-media-id="${esc(m.id)}" data-kind="${esc(m.kind)}">${m.kind === 'photo' ? 'Photo…' : 'Message ' + fmtSec(m.seconds)}</div>`).join('')}</div>
    </article>`).join('');
  }
  return { rpc, esc, fmtSec, blobToB64, b64ToUrl, shrinkImage, store, hydrateMedia, feedHTML };
})();
