
    (function () {
      const root = document.documentElement;
      const toggleBtn = document.getElementById('themeToggle');
      const themeIcon = document.getElementById('themeIcon');
      const themeLabel = document.getElementById('themeLabel');

      // -----------------------------------------------------------------------
      // 1. THEME TOGGLE (Light / Dark Mode)
      // -----------------------------------------------------------------------
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const modes = { auto: ['◐', 'Auto'], light: ['☀', 'Light'], dark: ['☾', 'Dark'] };
      let mode = 'auto';
      try { mode = localStorage.getItem('portfolio-theme-mode') || 'auto'; } catch (e) {}

      function applyTheme() {
        const dark = mode === 'dark' || (mode === 'auto' && media.matches);
        if (dark) root.setAttribute('data-theme', 'dark');
        else root.removeAttribute('data-theme');
        themeIcon.textContent = modes[mode][0];
        themeLabel.textContent = modes[mode][1];
      }
      applyTheme();
      media.addEventListener('change', applyTheme);

      toggleBtn.addEventListener('click', function () {
        mode = mode === 'auto' ? 'light' : mode === 'light' ? 'dark' : 'auto';
        try { localStorage.setItem('portfolio-theme-mode', mode); } catch (e) {}
        applyTheme();
      });

      // Reveal sections on scroll
      const items = document.querySelectorAll('.reveal-item');
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((es) => es.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
        }), { threshold: 0.08 });
        items.forEach((i) => io.observe(i));
      } else items.forEach((i) => i.classList.add('is-visible'));

      // -----------------------------------------------------------------------
      // 3. COPY EMAIL ACTION
      // -----------------------------------------------------------------------
      const copyBtn = document.getElementById('copyEmailBtn');
      const toast = document.getElementById('toast');
      const emailText = 'saugatghimire431@gmail.com';

      function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 2400);
      }

      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          const tempInput = document.createElement('input');
          tempInput.value = emailText;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
            showToast('Copied: ' + emailText);
          } catch (err) {
            showToast(emailText);
          }
          document.body.removeChild(tempInput);
        });
      }
    })();
  