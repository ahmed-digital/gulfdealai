/* ══════════════════════════════════════════
   GulfDealAI — app.js
══════════════════════════════════════════ */

// ── Notify Form ──────────────────────────
function handleNotify() {
  const input = document.getElementById('tg-input');
  const btn   = document.querySelector('.notify-btn');
  const val   = input.value.trim();

  if (!val) {
    input.focus();
    input.style.borderColor = 'rgba(201,74,26,0.6)';
    setTimeout(() => input.style.borderColor = '', 1500);
    return;
  }

  // Success state
  btn.textContent      = '✅ تم التسجيل!';
  btn.style.background = '#2A7A3B';
  input.value          = '';
  input.placeholder    = 'شكراً! سنبلغك عند الإطلاق 🎉';

  // Reset after 4s
  setTimeout(() => {
    btn.textContent      = 'أبلغني عند الإطلاق';
    btn.style.background = '';
    input.placeholder    = '@username تليجرام';
  }, 4000);
}

// Enter key support
document.addEventListener('DOMContentLoaded', () => {

  const input = document.getElementById('tg-input');
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleNotify();
    });
  }

  // ── Animate stats count-up ──────────────
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target') || '0');
    const unit   = el.querySelector('.unit')?.outerHTML || '';
    if (!target) return;

    let count = 0;
    const step     = Math.max(1, Math.ceil(target / 30));
    const interval = setInterval(() => {
      count = Math.min(count + step, target);
      el.innerHTML = count + unit;
      if (count >= target) clearInterval(interval);
    }, 40);
  });

  // ── Layer pills stagger ─────────────────
  const pills = document.querySelectorAll('.layer-pill');
  pills.forEach((pill, i) => {
    pill.style.animationDelay = `${0.6 + i * 0.08}s`;
    pill.style.animation      = 'fadeUp 0.6s ease both';
  });

  // ── Active phase pulse ──────────────────
  const activePhase = document.querySelector('.phase.active .phase-icon');
  if (activePhase) {
    setInterval(() => {
      activePhase.style.transform = 'scale(1.15)';
      setTimeout(() => activePhase.style.transform = '', 300);
    }, 3000);
  }

});
