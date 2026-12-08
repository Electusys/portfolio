'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initProjectFilters();
  initMobileDrawer();
  initScrollSpy();
});

/**
 * Filter project cards by Material 3 filter chips.
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-chip');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(/\s+/);
        const shouldShow =
          selectedFilter === 'all' || categories.includes(selectedFilter);

        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

/**
 * Toggle accessible mobile navigation drawer.
 */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    drawer.hidden = isExpanded;
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
  });

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

/**
 * Update Top App Bar tonal state and active navigation link on scroll.
 */
function initScrollSpy() {
  const topAppBar = document.getElementById('top-app-bar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const updateOnScroll = () => {
    if (topAppBar) {
      topAppBar.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    let currentId = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', targetId === currentId);
    });
  };

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();
}
