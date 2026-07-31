/**
 * Contact Form Handler — Ganesh Trader
 * Uses Formspree (https://formspree.io) for database storage & email notifications.
 *
 * ─── SETUP STEPS ───────────────────────────────────────────────────────────────
 *  1. Go to https://formspree.io  →  Sign Up Free (use your email)
 *  2. Click "New Form"  →  Name it "Ganesh Trader Contact"
 *  3. Copy your Form ID (looks like: xyzabcde)
 *  4. Replace  YOUR_FORM_ID  below with that ID
 * ───────────────────────────────────────────────────────────────────────────────
 */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

(function () {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('contactSubmitBtn');
  const toast   = document.getElementById('contactToast');

  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // ── Loading state ──
    btn.disabled    = true;
    btn.textContent = 'Sending…';
    btn.style.opacity = '0.7';
    hideToast();

    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        showToast('✅ Message sent! Ganesh will get back to you soon.', 'success');
        form.reset();
      } else {
        const json = await response.json();
        const errMsg = (json && json.errors)
          ? json.errors.map(err => err.message).join(', ')
          : 'Something went wrong. Please try again.';
        showToast('❌ ' + errMsg, 'error');
      }
    } catch (_err) {
      showToast('❌ Network error. Please check your connection and try again.', 'error');
    } finally {
      btn.disabled    = false;
      btn.textContent = 'Send Message 🚀';
      btn.style.opacity = '1';
    }
  });

  function showToast(message, type) {
    toast.textContent = message;
    toast.style.display  = 'block';
    toast.style.background = type === 'success'
      ? 'rgba(16, 185, 129, 0.15)'
      : 'rgba(239, 68, 68, 0.15)';
    toast.style.border = type === 'success'
      ? '1px solid rgba(16, 185, 129, 0.4)'
      : '1px solid rgba(239, 68, 68, 0.4)';
    toast.style.color = type === 'success' ? '#10b981' : '#f87171';

    // Auto-hide after 6 seconds
    setTimeout(hideToast, 6000);
  }

  function hideToast() {
    toast.style.display = 'none';
  }
})();
