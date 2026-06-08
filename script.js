/* ============================================================
   COUNTDOWN TIMER
   ============================================================ */
(function initCountdown() {
  // Target: July 4, 2026 at 13:00 local time
  const target = new Date('2026-07-04T13:00:00');

  const daysEl    = document.getElementById('days');
  const hoursEl   = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const msgEl     = document.getElementById('countdown-msg');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick(el, newVal) {
    if (el.textContent !== newVal) {
      el.textContent = newVal;
      el.classList.remove('tick');
      // Force reflow to restart animation
      void el.offsetWidth;
      el.classList.add('tick');
    }
  }

  function update() {
    const now  = new Date();
    const diff = target - now;

    if (diff <= 0) {
      tick(daysEl, '00');
      tick(hoursEl, '00');
      tick(minutesEl, '00');
      tick(secondsEl, '00');
      if (msgEl) msgEl.textContent = 'A festa está rolando! 🎉🔥';
      return;
    }

    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000)  / 60000);
    const seconds = Math.floor((diff % 60000)    / 1000);

    tick(daysEl,    pad(days));
    tick(hoursEl,   pad(hours));
    tick(minutesEl, pad(minutes));
    tick(secondsEl, pad(seconds));
  }

  update();
  setInterval(update, 1000);
})();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach(el => observer.observe(el));
})();