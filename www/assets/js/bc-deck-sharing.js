/* Beycrafter — Deck Sharing (PNG + PDF)
   Reads the existing local deck without changing its storage or battle logic. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const readDeck = () => {
    try {
      const deck = JSON.parse(localStorage.getItem('beycrafter_deck') || '[]');
      return Array.isArray(deck) ? deck.slice(0, 3) : [];
    } catch (_) { return []; }
  };
  const getBlader = () => localStorage.getItem('beycrafter_blader_name') || localStorage.getItem('bladerName') || 'Blader';
  const getTheme = () => {
    const css = getComputedStyle(document.documentElement);
    return {
      accent: css.getPropertyValue('--accent').trim() || '#ff9800',
      bg: css.getPropertyValue('--bg-card').trim() || '#141414',
      text: css.getPropertyValue('--text-primary').trim() || '#ffffff',
      muted: css.getPropertyValue('--text-secondary').trim() || '#b0b0b0'
    };
  };
  const safeFile = (s) => String(s || 'beycrafter-deck').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'beycrafter-deck';
  const comboName = (c) => [c.blade, c.ratchet, c.bit].filter(Boolean).join(' · ') || 'Slot non configurato';
  const validDeck = (deck) => deck.length === 3 && deck.every(c => c && c.blade && c.ratchet && c.bit);
  function drawDeckCanvas() {
    const deck = readDeck();
    if (!validDeck(deck)) throw new Error('Completa tutti e 3 gli slot del Deck prima di esportare.');
    const theme = getTheme();
    const canvas = document.createElement('canvas');
    canvas.width = 1200; canvas.height = 1500;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#090b10'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const glow = ctx.createRadialGradient(1000, 80, 10, 1000, 80, 700);
    glow.addColorStop(0, theme.accent + '55'); glow.addColorStop(1, '#090b1000');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const rounded = (x,y,w,h,r,fill,stroke) => {
      ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fillStyle=fill; ctx.fill();
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
    };
    ctx.fillStyle = theme.accent; ctx.font = '800 34px Arial'; ctx.fillText('BEYCRAFTER', 72, 92);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 76px Arial'; ctx.fillText('MY DECK', 72, 190);
    ctx.fillStyle = '#aeb7c5'; ctx.font = '28px Arial'; ctx.fillText('3-ON-3 COMPETITIVE SETUP', 76, 238);
    ctx.fillStyle = '#ffffff'; ctx.font = '600 30px Arial'; ctx.fillText(getBlader().slice(0,32), 76, 310);
    deck.forEach((c, i) => {
      const y = 365 + i * 330;
      rounded(64, y, 1072, 285, 28, '#171c26', '#343d4c');
      rounded(88, y+28, 112, 112, 24, theme.accent);
      ctx.fillStyle = '#090b10'; ctx.font = '900 64px Arial'; ctx.textAlign = 'center'; ctx.fillText(String(i+1), 144, y+105); ctx.textAlign = 'left';
      ctx.fillStyle = '#aeb7c5'; ctx.font = '700 22px Arial'; ctx.fillText('BEY SLOT', 232, y+65);
      ctx.fillStyle = '#ffffff'; ctx.font = '800 34px Arial';
      const lines = [c.blade || 'Blade non selezionata', c.ratchet || 'Ratchet non selezionato', c.bit || 'Bit non selezionato'];
      lines.forEach((line,j) => ctx.fillText(String(line).slice(0,34), 232, y+120+j*48));
      if (c.rpm) { ctx.fillStyle = theme.accent; ctx.font = '700 22px Arial'; ctx.fillText('RPM record: ' + Number(c.rpm).toLocaleString('it-IT'), 232, y+258); }
    });
    ctx.fillStyle = '#788395'; ctx.font = '22px Arial'; ctx.fillText('Creato con Beycrafter · ' + new Date().toLocaleDateString('it-IT'), 72, 1450);
    return canvas;
  }
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  window.bcExportDeckPNG = function () {
    try {
      const canvas = drawDeckCanvas();
      canvas.toBlob(blob => { if(blob) downloadBlob(blob, safeFile(getBlader()) + '-beycrafter-deck.png'); else alert('Esportazione PNG non riuscita.'); }, 'image/png');
    } catch (e) { alert(e.message || 'Esportazione PNG non riuscita.'); }
  };
  window.bcExportDeckPDF = async function () {
    try {
      const canvas = drawDeckCanvas();
      if (!window.jspdf?.jsPDF) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
          script.onload = resolve; script.onerror = () => reject(new Error('Libreria PDF non disponibile. Controlla la connessione.'));
          document.head.appendChild(script);
        });
      }
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({orientation:'portrait', unit:'mm', format:'a4'});
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 262.5);
      pdf.save(safeFile(getBlader()) + '-beycrafter-deck.pdf');
    } catch (e) { alert(e.message || 'Esportazione PDF non riuscita.'); }
  };
  function mountButtons() {
    const host = $('bc-profile-qr-actions');
    if (!host || $('bc-deck-sharing-actions')) return;
    const wrap = document.createElement('div');
    wrap.id = 'bc-deck-sharing-actions';
    wrap.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px;';
    wrap.innerHTML = '<button type="button" class="chip" style="padding:12px;" onclick="bcExportDeckPNG()">🖼️ ESPORTA PNG</button><button type="button" class="chip" style="padding:12px;" onclick="bcExportDeckPDF()">📄 ESPORTA PDF</button>';
    host.appendChild(wrap);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountButtons, {once:true});
  else mountButtons();
  const observer = new MutationObserver(mountButtons);
  if (document.documentElement) observer.observe(document.documentElement, {childList:true,subtree:true});
  setTimeout(() => observer.disconnect(), 15000);
})();