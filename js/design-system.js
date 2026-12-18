/* ==========================================================================
   Cairn Design System — Interactive Token & WCAG Contrast Explorer
   ========================================================================== */

(function () {
  'use strict';

  const TOKENS = [
    { name: 'Brand Primary', var: '--color-brand' },
    { name: 'Brand Hover', var: '--color-brand-hover' },
    { name: 'Brand Soft', var: '--color-brand-soft' },
    { name: 'Accent Terracotta', var: '--color-accent' },
    { name: 'Accent Soft', var: '--color-accent-soft' },
    { name: 'Background', var: '--color-bg' },
    { name: 'Background Subtle', var: '--color-bg-subtle' },
    { name: 'Surface', var: '--color-surface' },
    { name: 'Text Primary', var: '--color-text' },
    { name: 'Text Secondary', var: '--color-text-secondary' },
    { name: 'Text Muted', var: '--color-text-muted' },
    { name: 'Border', var: '--color-border' },
    { name: 'Success', var: '--color-success' },
    { name: 'Warning', var: '--color-warning' },
    { name: 'Danger', var: '--color-danger' },
    { name: 'Info', var: '--color-info' }
  ];

  const CONTRAST_TOKENS = [
    { label: 'Text Primary (--color-text)', var: '--color-text' },
    { label: 'Text Secondary (--color-text-secondary)', var: '--color-text-secondary' },
    { label: 'Text Muted (--color-text-muted)', var: '--color-text-muted' },
    { label: 'Brand Primary (--color-brand)', var: '--color-brand' },
    { label: 'Brand Contrast (--color-brand-contrast)', var: '--color-brand-contrast' },
    { label: 'Accent (--color-accent)', var: '--color-accent' },
    { label: 'Background (--color-bg)', var: '--color-bg' },
    { label: 'Surface (--color-surface)', var: '--color-surface' },
    { label: 'Brand Soft (--color-brand-soft)', var: '--color-brand-soft' },
    { label: 'Accent Soft (--color-accent-soft)', var: '--color-accent-soft' }
  ];

  function resolveColorToHex(tokenVar) {
    const raw = getComputedStyle(document.documentElement).getPropertyValue(tokenVar).trim();
    if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw.toUpperCase();
    if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
      return ('#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3]).toUpperCase();
    }
    return raw.replace(/\s*,\s*/g, ',') || '#000000';
  }

  function parseRgbaFromComputed(cssColor) {
    const probe = document.createElement('span');
    probe.style.color = cssColor;
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();

    const match = computed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!match) return { r: 0, g: 0, b: 0, a: 1 };
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] !== undefined ? Number(match[4]) : 1
    };
  }

  function compositeOver(fg, bg) {
    const a = fg.a;
    return {
      r: Math.round(fg.r * a + bg.r * (1 - a)),
      g: Math.round(fg.g * a + bg.g * (1 - a)),
      b: Math.round(fg.b * a + bg.b * (1 - a)),
      a: 1
    };
  }

  function relativeLuminance(rgb) {
    const channel = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(rgb.r) + 0.7152 * channel(rgb.g) + 0.0722 * channel(rgb.b);
  }

  function contrastRatio(c1, c2) {
    const l1 = relativeLuminance(c1);
    const l2 = relativeLuminance(c2);
    const light = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (light + 0.05) / (dark + 0.05);
  }

  function renderSwatches() {
    const grid = document.getElementById('swatch-grid');
    if (!grid) return;

    grid.innerHTML = '';

    TOKENS.forEach((tok) => {
      const value = resolveColorToHex(tok.var);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch';
      btn.setAttribute('aria-label', `Copy CSS token var(${tok.var})`);

      btn.innerHTML = `
        <span class="swatch__color" style="background: var(${tok.var});"></span>
        <span class="swatch__meta">
          <span class="swatch__name">${tok.name}</span>
          <span class="swatch__token">${tok.var}</span>
          <span class="swatch__hex">${value}</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        const snippet = `var(${tok.var})`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).then(() => {
            window.CairnToast?.(`Copied ${snippet}`);
          }).catch(() => {
            window.CairnToast?.(`Token: ${snippet}`);
          });
        } else {
          window.CairnToast?.(`Token: ${snippet}`);
        }
      });

      grid.appendChild(btn);
    });
  }

  function initContrastChecker() {
    const fgSel = document.getElementById('fg-select');
    const bgSel = document.getElementById('bg-select');
    const swapBtn = document.getElementById('swap-colors-btn');
    const preview = document.getElementById('contrast-preview');
    const ratioEl = document.getElementById('contrast-ratio');
    const badgesEl = document.getElementById('contrast-badges');

    if (!fgSel || !bgSel || !preview || !ratioEl || !badgesEl) return;

    CONTRAST_TOKENS.forEach((tok) => {
      fgSel.add(new Option(tok.label, tok.var));
      bgSel.add(new Option(tok.label, tok.var));
    });

    fgSel.value = '--color-text';
    bgSel.value = '--color-bg';

    function update() {
      const fgVar = fgSel.value;
      const bgVar = bgSel.value;
      const baseBg = parseRgbaFromComputed(getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim());
      const rawBg = parseRgbaFromComputed(getComputedStyle(document.documentElement).getPropertyValue(bgVar).trim());
      const bgRgb = rawBg.a < 1 ? compositeOver(rawBg, baseBg) : rawBg;

      const rawFg = parseRgbaFromComputed(getComputedStyle(document.documentElement).getPropertyValue(fgVar).trim());
      const fgRgb = rawFg.a < 1 ? compositeOver(rawFg, bgRgb) : rawFg;

      const ratio = contrastRatio(fgRgb, bgRgb);
      preview.style.color = `var(${fgVar})`;
      preview.style.backgroundColor = `var(${bgVar})`;
      ratioEl.textContent = ratio.toFixed(2) + ':1';

      const passAALarge = ratio >= 3.0;
      const passAA = ratio >= 4.5;
      const passAAA = ratio >= 7.0;

      badgesEl.innerHTML = `
        <span class="badge ${passAA ? 'badge--success' : 'badge--danger'}">AA Normal ${passAA ? 'Pass' : 'Fail'}</span>
        <span class="badge ${passAALarge ? 'badge--success' : 'badge--danger'}">AA Large ${passAALarge ? 'Pass' : 'Fail'}</span>
        <span class="badge ${passAAA ? 'badge--success' : 'badge--neutral'}">AAA ${passAAA ? 'Pass' : 'Below 7:1'}</span>
      `;
    }

    fgSel.addEventListener('change', update);
    bgSel.addEventListener('change', update);
    swapBtn?.addEventListener('click', () => {
      const tmp = fgSel.value;
      fgSel.value = bgSel.value;
      bgSel.value = tmp;
      update();
    });

    document.addEventListener('cairn:themechange', () => {
      renderSwatches();
      update();
    });

    update();
  }

  function initLoadingDemo() {
    const btn = document.getElementById('demo-loading-btn');
    if (!btn) return;

    const original = btn.textContent;
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-loading')) return;
      btn.classList.add('is-loading');
      btn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Saving token...</span>';
      window.setTimeout(() => {
        btn.classList.remove('is-loading');
        btn.textContent = original;
        window.CairnToast?.('Action completed.');
      }, 1400);
    });
  }

  function initTokenExporter() {
    const preview = document.getElementById('export-preview');
    const formatBtns = document.querySelectorAll('[data-export-format]');
    const copyBtn = document.getElementById('copy-export-btn');
    const downloadBtn = document.getElementById('download-export-btn');
    if (!preview || !formatBtns.length) return;

    let currentFormat = 'css';

    function getTokenMap() {
      const map = {};
      TOKENS.forEach((tok) => {
        map[tok.var] = resolveColorToHex(tok.var);
      });
      return map;
    }

    function formatOutput(fmt) {
      const theme = document.documentElement.getAttribute('data-theme') || 'light';
      const tokens = getTokenMap();

      if (fmt === 'json') {
        const clean = {};
        Object.entries(tokens).forEach(([k, v]) => {
          clean[k.replace('--color-', '')] = { value: v, type: 'color' };
        });
        return JSON.stringify({ theme, color: clean }, null, 2);
      }

      if (fmt === 'tailwind') {
        const lines = Object.entries(tokens).map(
          ([k]) => `        '${k.replace('--color-', '')}': 'var(${k})',`
        );
        return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n${lines.join('\n')}\n      }\n    }\n  }\n};`;
      }

      const selector = theme === 'dark' ? '[data-theme="dark"]' : ':root';
      const lines = Object.entries(tokens).map(([k, v]) => `  ${k}: ${v};`);
      return `/* Cairn Design Tokens — ${theme} theme */\n${selector} {\n${lines.join('\n')}\n}`;
    }

    function render() {
      preview.textContent = formatOutput(currentFormat);
    }

    formatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFormat = btn.dataset.exportFormat;
        formatBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        render();
      });
    });

    copyBtn?.addEventListener('click', () => {
      const text = preview.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          window.CairnToast?.(`Copied ${currentFormat.toUpperCase()} tokens.`);
        });
      }
    });

    downloadBtn?.addEventListener('click', () => {
      const extMap = { css: 'css', json: 'json', tailwind: 'js' };
      const fileMap = { css: 'cairn-tokens.css', json: 'cairn-tokens.json', tailwind: 'tailwind.config.js' };
      const blob = new Blob([preview.textContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileMap[currentFormat] || `cairn-tokens.${extMap[currentFormat]}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      window.CairnToast?.(`Downloaded ${a.download}`);
    });

    document.addEventListener('cairn:themechange', render);
    render();
  }

  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.ds-sidebar a[href^="#"]'));
    const sections = links
      .map((l) => document.querySelector(l.getAttribute('href')))
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const setActive = (id) => {
      links.forEach((l) => {
        l.classList.toggle('is-active', l.getAttribute('href') === `#${id}`);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    setActive(sections[0].id);
  }

  function initSnippetCopy() {
    document.querySelectorAll('[data-copy-snippet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.copySnippet);
        if (!target) return;
        const text = target.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            window.CairnToast?.('Component HTML copied.');
          });
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderSwatches();
    initContrastChecker();
    initTokenExporter();
    initScrollSpy();
    initSnippetCopy();
    initLoadingDemo();
  });
})();
