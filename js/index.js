// Small interaction: mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  toggle.addEventListener('click', function () {
    const isOpen = nav.style.display === 'block';
    nav.style.display = isOpen ? '' : 'block';
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });

  // Close nav on resize to large screens
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
      nav.style.display = '';
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});
