// ═══════════════════════════════════════════════════════════════
// GAM Backend Docs — Navigation & Interactivity
// ═══════════════════════════════════════════════════════════════

(function () {
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('sidebarOpen');
  const closeBtn = document.getElementById('sidebarClose');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  function showSection(id) {
    sections.forEach(s => s.classList.remove('active'));
    navLinks.forEach(l => l.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) target.classList.add('active');

    const link = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (link) link.classList.add('active');

    if (window.innerWidth <= 900) {
      sidebar.classList.remove('open');
    }

    history.replaceState(null, '', '#' + id);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.getAttribute('data-section');
      showSection(section);
    });
  });

  if (openBtn) openBtn.addEventListener('click', () => sidebar.classList.add('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => sidebar.classList.remove('open'));

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && e.target !== openBtn) {
        sidebar.classList.remove('open');
      }
    }
  });

  const hash = location.hash.replace('#', '') || 'overview';
  showSection(hash);
})();
