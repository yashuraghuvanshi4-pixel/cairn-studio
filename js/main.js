/* ==========================================================================
   Cairn — Core Interactive Logic (Zero Dependencies)
   Handles theme toggle, sticky header, mobile drawer, keyboard-accessible
   tabs, interactive portal approval, dynamic proposal calculator, pricing
   billing toggle, accordion, early-access modal, scroll reveals, and toasts.
   ========================================================================== */

(function () {
  'use strict';

  const THEME_KEY = 'cairn-theme';

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  window.CairnToast = showToast;

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const buttons = document.querySelectorAll('[data-theme-toggle]');
    const root = document.documentElement;

    const syncButtons = (theme) => {
      const isDark = theme === 'dark';
      buttons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(isDark));
        btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      });
    };

    const current = root.getAttribute('data-theme') || 'light';
    syncButtons(current);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem(THEME_KEY, next);
        syncButtons(next);
        document.dispatchEvent(new CustomEvent('cairn:themechange', { detail: { theme: next } }));
      });
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Header Border on Scroll
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Tabs (Product Browser Mockup)
     ------------------------------------------------------------------------ */
  function initTabs() {
    const tabList = document.querySelector('[role="tablist"]');
    if (!tabList) return;

    const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
    const urlEl = document.getElementById('mockup-url');
    const urls = {
      'tab-portal': 'app.cairn.studio/filter-and-bean',
      'tab-proposal': 'app.cairn.studio/filter-and-bean/proposal-v2',
      'tab-invoice': 'app.cairn.studio/filter-and-bean/inv-0482'
    };

    function activateTab(tab, moveFocus) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.setAttribute('tabindex', selected ? '0' : '-1');
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !selected;
      });

      if (urlEl && urls[tab.id]) {
        urlEl.textContent = urls[tab.id];
      }
      if (moveFocus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') nextIndex = 0;
        if (e.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          e.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Portal Deliverable Approval Micro-Interaction
     ------------------------------------------------------------------------ */
  function initPortalApproval() {
    const btn = document.getElementById('approve-deliverable-btn');
    const badge = document.getElementById('checkout-badge');
    const statusBadge = document.getElementById('portal-status-badge');
    const progressText = document.getElementById('portal-progress-text');
    const progressFill = document.getElementById('portal-progress-fill');
    const progressBar = document.getElementById('portal-progress-bar');

    if (!btn || !badge) return;

    let approved = false;

    btn.addEventListener('click', () => {
      approved = !approved;

      if (approved) {
        badge.textContent = 'Approved';
        badge.className = 'badge badge--success';
        if (statusBadge) statusBadge.textContent = '3 of 3 approved';
        if (progressText) progressText.textContent = '100%';
        if (progressFill) progressFill.style.width = '100%';
        if (progressBar) progressBar.setAttribute('aria-valuenow', '100');
        btn.textContent = 'Undo';
        btn.className = 'btn btn--ghost btn--sm';
        showToast('Checkout flow approved — milestone complete.');
      } else {
        badge.textContent = 'In Review';
        badge.className = 'badge badge--warning';
        if (statusBadge) statusBadge.textContent = '2 of 3 approved';
        if (progressText) progressText.textContent = '67%';
        if (progressFill) progressFill.style.width = '67%';
        if (progressBar) progressBar.setAttribute('aria-valuenow', '67');
        btn.textContent = 'Approve';
        btn.className = 'btn btn--primary btn--sm';
        showToast('Moved back to In Review.');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dynamic Proposal Scope Calculator
     ------------------------------------------------------------------------ */
  function initProposalCalculator() {
    const checkboxes = document.querySelectorAll('.scope-addon');
    const addonsEl = document.getElementById('proposal-addons');
    const depositEl = document.getElementById('proposal-deposit');
    const totalEl = document.getElementById('proposal-total');

    if (!checkboxes.length || !totalEl) return;

    const basePrice = 4200;
    const fmt = (n) => '$' + n.toLocaleString('en-US');

    function update() {
      let addons = 0;
      checkboxes.forEach((cb) => {
        if (cb.checked) addons += Number(cb.dataset.price || 0);
      });
      const total = basePrice + addons;
      const deposit = Math.round(total * 0.5);

      if (addonsEl) addonsEl.textContent = fmt(addons);
      if (depositEl) depositEl.textContent = fmt(deposit);
      totalEl.textContent = fmt(total);
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', update));
    update();
  }

  /* ------------------------------------------------------------------------
     Pricing Billing Toggle (Monthly / Annual)
     ------------------------------------------------------------------------ */
  function initPricingToggle() {
    const toggleBtns = document.querySelectorAll('[data-billing]');
    const priceEls = document.querySelectorAll('.pricing-amount__value');
    const noteEls = document.querySelectorAll('[data-billing-note]');

    if (!toggleBtns.length || !priceEls.length) return;

    function setMode(mode) {
      toggleBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.billing === mode));
      });

      priceEls.forEach((el, idx) => {
        const value = Number(el.dataset[mode]);
        el.textContent = '$' + value;
        const note = noteEls[idx];
        if (note) {
          note.textContent = mode === 'annual'
            ? 'Billed annually ($' + (value * 12).toLocaleString('en-US') + '/year)'
            : 'Billed monthly — switch anytime';
        }
      });
    }

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.billing));
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Accordion (FAQ)
     ------------------------------------------------------------------------ */
  function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');

        items.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.accordion-trigger');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modal Dialog with Focus Restoration & Validation
     ------------------------------------------------------------------------ */
  function initModal() {
    const modal = document.getElementById('trial-modal');
    if (!modal) return;

    const openers = document.querySelectorAll('[data-open-modal]');
    const closers = modal.querySelectorAll('[data-close-modal]');
    const form = document.getElementById('trial-form');
    const formWrap = document.getElementById('modal-form-wrap');
    const successWrap = document.getElementById('modal-success');
    const successText = document.getElementById('modal-success-text');
    const planSelect = document.getElementById('studio-plan');
    const nameInput = document.getElementById('studio-name');
    const emailInput = document.getElementById('studio-email');
    const nameErr = document.getElementById('name-error');
    const emailErr = document.getElementById('email-error');

    let lastFocused = null;

    function openModal(plan) {
      lastFocused = document.activeElement;
      if (formWrap) formWrap.hidden = false;
      if (successWrap) successWrap.hidden = true;
      if (planSelect && plan) planSelect.value = plan;
      if (nameErr) nameErr.textContent = '';
      if (emailErr) emailErr.textContent = '';
      nameInput?.setAttribute('aria-invalid', 'false');
      emailInput?.setAttribute('aria-invalid', 'false');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      window.setTimeout(() => nameInput?.focus(), 60);
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    openers.forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openModal));
    });

    closers.forEach((btn) => btn.addEventListener('click', closeModal));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = (nameInput?.value || '').trim();
      const emailVal = (emailInput?.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (!nameVal) {
        if (nameErr) nameErr.textContent = 'Please enter your studio or name.';
        nameInput?.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (nameErr) nameErr.textContent = '';
        nameInput?.setAttribute('aria-invalid', 'false');
      }

      if (!emailOk) {
        if (emailErr) emailErr.textContent = 'Please enter a valid work email.';
        emailInput?.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        if (emailErr) emailErr.textContent = '';
        emailInput?.setAttribute('aria-invalid', 'false');
      }

      if (!valid) return;

      if (formWrap) formWrap.hidden = true;
      if (successWrap) successWrap.hidden = false;
      if (successText) {
        successText.textContent =
          nameVal + ' (' + (planSelect?.value || 'Studio') + ') is ready to preview. No real data was sent.';
      }
      form.reset();
      showToast('Demo workspace created locally.');
    });
  }

  /* ------------------------------------------------------------------------
     Portal Client Comment Composer (Local Preview State)
     ------------------------------------------------------------------------ */
  function initPortalComments() {
    const form = document.getElementById('comment-form');
    const input = document.getElementById('comment-input');
    const feed = document.getElementById('comment-feed');
    if (!form || !input || !feed) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      const bubble = document.createElement('div');
      bubble.className = 'comment-bubble';

      const author = document.createElement('strong');
      author.textContent = 'You';
      const body = document.createTextNode(text);
      const time = document.createElement('span');
      time.style.cssText = 'display:block;font-size:0.7rem;color:var(--color-text-muted);margin-top:2px;';
      time.textContent = 'Just now · local preview';

      bubble.appendChild(author);
      bubble.appendChild(body);
      bubble.appendChild(time);
      feed.appendChild(bubble);
      feed.scrollTop = feed.scrollHeight;

      input.value = '';
      showToast('Reply added to the portal preview.');
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations (respecting prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHeader();
    initMobileNav();
    initTabs();
    initPortalApproval();
    initPortalComments();
    initProposalCalculator();
    initPricingToggle();
    initAccordion();
    initModal();
    initReveals();
  });
})();
