// Dr. B.R. Ambedkar PM Shri Gurukulam, Kalasamudram — shared site behaviour
document.addEventListener('DOMContentLoaded', function () {

  /* ---------------- Mobile nav toggle ---------------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-navigation');
  var header = document.querySelector('.site-header');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.toggle-label').textContent = 'Menu';
  }

  function openNav() {
    if (!nav || !toggle) return;
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('.toggle-label').textContent = 'Close';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.contains('open');
      if (isOpen) { closeNav(); } else { openNav(); }
    });

    // Close menu when a link is chosen (mobile)
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 920) closeNav();
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeNav();
    });

    // Close on Escape, return focus to the toggle button
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        toggle.focus();
      }
    });

    // Reset nav state if the viewport is resized back to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeNav();
    });
  }

  /* ---------------- Sticky header shadow on scroll ---------------- */
  if (header) {
    var applyScrollState = function () {
      if (window.scrollY > 8) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    applyScrollState();
    window.addEventListener('scroll', applyScrollState, { passive: true });
  }

  /* ---------------- Back-to-top button ---------------- */
  var backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M6 11l6-6 6 6"/></svg>';
  document.body.appendChild(backToTop);

  var toggleBackToTop = function () {
    if (window.scrollY > 500) {
      backToTop.classList.add('is-visible');
    } else {
      backToTop.classList.remove('is-visible');
    }
  };
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    var mainEl = document.getElementById('main');
    if (mainEl) { mainEl.setAttribute('tabindex', '-1'); mainEl.focus(); }
  });

  /* ---------------- Scroll-reveal animation ---------------- */
  var revealTargets = document.querySelectorAll(
    '.card, .stat-card, .gallery-item, .download-item, .timeline li, .table-wrap'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window && revealTargets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    // No IntersectionObserver support — show everything immediately
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------------- Footer year ---------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------------- Gallery filtering (Gallery page) ---------------- */
  var filterButtons = document.querySelectorAll('.filter-tabs [data-filter]');
  var galleryItems = document.querySelectorAll('.gallery-item');
  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var filter = btn.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.style.display = show ? '' : 'none';
          if (show) { item.classList.add('is-visible'); }
        });
      });
    });
  }

  /* ---------------- Basic client-side form feedback ---------------- */
  /* (Admissions enquiry / Contact us — demo only, no server configured) */
  document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      if (form.checkValidity()) {
        if (status) {
          status.textContent = 'Thank you. Your submission has been recorded. Our office will contact you within 2 working days.';
          status.style.color = '#1E6B4C';
        }
        form.reset();
      } else {
        if (status) {
          status.textContent = 'Please fill in all required fields correctly before submitting.';
          status.style.color = '#B3261E';
        }
        form.reportValidity();
      }
      if (status) { status.setAttribute('tabindex', '-1'); status.focus(); }
    });
  });

});
