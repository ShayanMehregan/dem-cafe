/* ============================================
   کافه دِم — تعاملات
   ============================================ */

(function () {
  'use strict';

  /* ----- منوی موبایل ----- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // بستن منو با کلیک روی لینک‌ها
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // بستن منو با کلیک بیرون
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----- سایهٔ هدر هنگام اسکرول ----- */
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = function () {
      if (window.scrollY > 10) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----- تغییر تم تیره/روشن ----- */
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
  // بررسی اینکه قبلاً تم تیره انتخاب شده یا نه
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  }

  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    // تغییر آیکون
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    
    // ذخیره انتخاب کاربر در حافظه مرورگر
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}
  
})();
