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

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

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
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      themeToggle.textContent = isDark ? '☀️' : '🌙';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  /* ----- باز و بسته کردن کارت‌های مزیت‌ها (Accordion) ----- */
  window.toggleFeature = function(element) {
    // اگر کارت قبلاً باز بود، فقط ببندش
    if (element.classList.contains('active')) {
      element.classList.remove('active');
      return;
    }

    // بستن تمام کارت‌های باز دیگر (تا فقط یکی باز بماند)
    document.querySelectorAll('.feature-card').forEach(function(card) {
      card.classList.remove('active');
    });

    // باز کردن کارت جدید
    element.classList.add('active');
  };

/* ----- انیمیشن اسکرول (Fade-in) ----- */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // بعد از نمایش، دیگر نظارت نکن
      }
    });
  }, {
    threshold: 0.15 // وقتی ۱۵٪ از بخش وارد صفحه شد، فعال شود
  });
  
  revealElements.forEach(function(el) {
    revealObserver.observe(el);
  });
} else {
  // اگر مرورگر قدیمی بود، همه را فوراً نشان بده
  revealElements.forEach(function(el) {
    el.classList.add('active');
  });
}

/* ----- باز و بسته کردن سوالات متداول ----- */
window.toggleFaq = function(element) {
  const wasActive = element.classList.contains('active');
  
  // بستن همه سوالات باز
  document.querySelectorAll('.faq-item').forEach(function(item) {
    item.classList.remove('active');
  });
  
  // اگر قبلاً بسته بود، بازش کن
  if (!wasActive) {
    element.classList.add('active');
  }
};

/* ----- دکمه بازگشت به بالا ----- */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }, { passive: true });
  
  backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

})();