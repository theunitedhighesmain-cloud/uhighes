// Client-side JS: ticket generation, theme toggle, loading screen and simple handlers
const App = (function(){
  function generateTicketID(){
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth()+1).padStart(2,'0');
    const dd = String(now.getDate()).padStart(2,'0');
    const rand = Math.floor(1000 + Math.random()*9000);
    return `TUH-${yyyy}${mm}${dd}-${rand}`;
  }

  function submitComplaint(e){
    e && e.preventDefault();
    const ticket = generateTicketID();
    const out = document.getElementById('ticket-id-output');
    if(out) out.textContent = ticket;
    const conf = document.getElementById('complaint-confirm');
    if(conf) conf.hidden = false;
    // In prod: POST to backend with proper validation/auth
  }

  function handleTrack(e){
    e && e.preventDefault();
    const idEl = document.getElementById('track-id');
    if(!idEl) return;
    const id = idEl.value.trim();
    if(!id) return;
    const tEl = document.getElementById('track-ticket');
    const sEl = document.getElementById('track-status');
    const uEl = document.getElementById('track-update');
    if(tEl) tEl.textContent = id;
    if(sEl) sEl.textContent = 'Under Review';
    if(uEl) uEl.textContent = new Date().toLocaleString();
    const res = document.getElementById('track-result');
    if(res) res.hidden = false;
  }

  function submitFeedback(e){
    e && e.preventDefault();
    const conf = document.getElementById('feedback-confirm');
    if(conf) conf.hidden = false;
  }

  function handleCallback(e){
    e && e.preventDefault();
    alert('Callback request received. Our agent will contact you.');
  }

  function handleAgentCallback(e){
    e && e.preventDefault();
    alert('Agent callback scheduled (placeholder).');
  }

  function openWhatsApp(){
    alert('Opening WhatsApp support (placeholder).');
  }

  /* Theme (dark mode) */
  function isDarkPreferred(){
    try{
      const stored = localStorage.getItem('tuh_theme');
      if(stored) return stored === 'dark';
    }catch(e){}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

// (removed duplicate applyTheme)
  function applyTheme(dark){
    const root = document.documentElement;
    if(dark){
      root.classList.add('dark-mode');
      const btn = document.getElementById('theme-toggle'); if(btn) btn.setAttribute('aria-pressed','true');
    } else {
      root.classList.remove('dark-mode');
      const btn = document.getElementById('theme-toggle'); if(btn) btn.setAttribute('aria-pressed','false');
    }
    try{ localStorage.setItem('tuh_theme', dark ? 'dark' : 'light'); }catch(e){}
    // Sync loading screen overlay
    const loading = document.getElementById('loading-screen');
    if(loading){
      if(dark){ loading.classList.add('dark-mode'); } else { loading.classList.remove('dark-mode'); }
    }
  }

  function toggleTheme(){
    const dark = document.documentElement.classList.contains('dark-mode');
    applyTheme(!dark);
  }

  /* Loading screen handling */
  function hideLoading(){
    const ls = document.getElementById('loading-screen');
    if(!ls) return;
    ls.classList.add('hidden');
    ls.setAttribute('aria-hidden','true');
  }

  function init(){
    // Apply theme preference
    applyTheme(isDarkPreferred());

    // Hook theme toggle
    const tbtn = document.getElementById('theme-toggle');
    if(tbtn) tbtn.addEventListener('click', toggleTheme);

    // Hook forms if present
    const cf = document.getElementById('complaint-form'); if(cf) cf.addEventListener('submit', submitComplaint);
    const tf = document.getElementById('track-form'); if(tf) tf.addEventListener('submit', handleTrack);
    const ff = document.getElementById('feedback-form'); if(ff) ff.addEventListener('submit', submitFeedback);
    const cb = document.getElementById('callback-form'); if(cb) cb.addEventListener('submit', handleCallback);
    const acb = document.getElementById('agent-callback'); if(acb) acb.addEventListener('submit', handleAgentCallback);

    // Service status placeholder
    const el = document.getElementById('service-status'); if(el) el.textContent='Operational';

    // Hide loading: prefer waiting for full load, with fallbacks
    window.addEventListener('load', function(){
      try{ setTimeout(hideLoading, 300); }catch(e){}
    });
    // Fallback: in case `load` doesn't fire (rare), hide after 2s
    setTimeout(function(){
      const ls = document.getElementById('loading-screen');
      if(ls && !ls.classList.contains('hidden')) hideLoading();
    }, 2000);
  }

  return { init, submitComplaint, handleTrack, submitFeedback, handleCallback, handleAgentCallback, openWhatsApp };
})();

document.addEventListener('DOMContentLoaded',()=>{ App.init(); });

// Expose a few helpers for inline handlers if used elsewhere
window.submitComplaint = App.submitComplaint;
window.handleTrack = App.handleTrack;
window.submitFeedback = App.submitFeedback;
window.handleCallback = App.handleCallback;
window.handleAgentCallback = App.handleAgentCallback;
window.openWhatsApp = App.openWhatsApp;

