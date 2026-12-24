/* ============================================================================
   THE COCONUT TREE — Multi-Chapter Router & Creative Page-Turn Transitions
   Uses hash URLs (#page-1..#page-6) for zero-flash transitions & file:// safety
   ============================================================================ */

(function (global) {
  'use strict';

  const chapters = global.CoconutPhysics.CHAPTERS;
  const hooks = {};
  const visited = new Set(['page-1']);
  let currentId = 'page-1';
  let isTransitioning = false;

  const els = {
    connector: null,
    label: null,
    curtain: null,
    curtainNum: null,
    curtainTitle: null
  };

  function getChapterMeta(id) {
    return chapters.find(function (c) { return c.id === id; }) || chapters[0];
  }

  function registerChapter(id, lifecycle) {
    hooks[id] = lifecycle || {};
  }

  function buildProgressDots() {
    if (!els.connector) return;
    els.connector.innerHTML = '';
    chapters.forEach(function (ch) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'progress-dot';
      btn.textContent = ch.short;
      btn.dataset.chapter = ch.id;
      btn.setAttribute('aria-label', 'Chapter ' + ch.roman + ': ' + ch.label);
      btn.title = 'Ch. ' + ch.roman + ' — ' + ch.label;
      btn.addEventListener('click', function () {
        goTo(ch.id);
      });
      els.connector.appendChild(btn);
    });
  }

  function updateChrome(id) {
    const meta = getChapterMeta(id);
    visited.add(id);

    document.body.classList.toggle('theme-chalk', meta.theme === 'chalk');
    document.body.classList.toggle('theme-paper', meta.theme !== 'chalk');

    if (els.label) {
      els.label.textContent = 'Ch. ' + meta.roman + ' · ' + meta.label;
    }

    if (els.connector) {
      const dots = els.connector.querySelectorAll('.progress-dot');
      dots.forEach(function (dot) {
        const dotId = dot.dataset.chapter;
        dot.classList.toggle('is-active', dotId === id);
        dot.classList.toggle('is-visited', visited.has(dotId) && dotId !== id);
        if (dotId === id) {
          dot.setAttribute('aria-current', 'page');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    }
  }

  function swapDOMChapter(targetId) {
    const prevId = currentId;
    if (hooks[prevId] && typeof hooks[prevId].onLeave === 'function') {
      hooks[prevId].onLeave();
    }

    document.querySelectorAll('.chapter').forEach(function (sec) {
      sec.classList.toggle('is-active', sec.id === targetId);
    });

    currentId = targetId;
    updateChrome(targetId);
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (hooks[targetId] && typeof hooks[targetId].onEnter === 'function') {
      hooks[targetId].onEnter();
    }
  }

  function goTo(targetId, options) {
    const opts = options || {};
    const valid = chapters.some(function (c) { return c.id === targetId; });
    if (!valid) targetId = 'page-1';

    if (opts.instant) {
      swapDOMChapter(targetId);
      if (window.location.hash !== '#' + targetId) {
        history.replaceState(null, '', '#' + targetId);
      }
      return;
    }

    if (isTransitioning || targetId === currentId) return;
    isTransitioning = true;

    const meta = getChapterMeta(targetId);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !els.curtain) {
      swapDOMChapter(targetId);
      window.location.hash = '#' + targetId;
      isTransitioning = false;
      return;
    }

    els.curtain.style.setProperty('--transition-color', meta.color);
    els.curtain.style.setProperty('--transition-ink', meta.ink);
    els.curtainNum.textContent = 'CHAPTER ' + meta.roman;
    els.curtainTitle.textContent = meta.label;

    els.curtain.classList.remove('is-out', 'is-hold');
    els.curtain.classList.add('is-running', 'is-in');

    window.setTimeout(function () {
      swapDOMChapter(targetId);
      if (window.location.hash !== '#' + targetId) {
        history.pushState(null, '', '#' + targetId);
      }
      els.curtain.classList.remove('is-in');
      els.curtain.classList.add('is-hold');

      window.setTimeout(function () {
        els.curtain.classList.remove('is-hold');
        els.curtain.classList.add('is-out');

        window.setTimeout(function () {
          els.curtain.classList.remove('is-running', 'is-out');
          isTransitioning = false;
        }, 390);
      }, 170);
    }, 340);
  }

  function stepChapter(delta) {
    const idx = chapters.findIndex(function (c) { return c.id === currentId; });
    const nextIdx = Math.max(0, Math.min(chapters.length - 1, idx + delta));
    if (nextIdx !== idx) {
      goTo(chapters[nextIdx].id);
    }
  }

  function init() {
    els.connector = document.getElementById('progress-connector');
    els.label = document.getElementById('progress-label');
    els.curtain = document.getElementById('chapter-transition');
    els.curtainNum = document.getElementById('transition-numeral');
    els.curtainTitle = document.getElementById('transition-title');

    buildProgressDots();

    // Wire all declarative [data-goto] buttons/links
    document.querySelectorAll('[data-goto]').forEach(function (el) {
      el.addEventListener('click', function () {
        goTo(el.dataset.goto);
      });
    });

    // Keyboard navigation between chapters (ignore when typing or dragging sliders)
    window.addEventListener('keydown', function (e) {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') {
        stepChapter(1);
      } else if (e.key === 'ArrowLeft') {
        stepChapter(-1);
      }
    });

    window.addEventListener('popstate', function () {
      const hashId = window.location.hash.replace('#', '');
      if (hashId && hashId !== currentId && chapters.some(function (c) { return c.id === hashId; })) {
        swapDOMChapter(hashId);
      }
    });

    const initialHash = window.location.hash.replace('#', '');
    const startId = chapters.some(function (c) { return c.id === initialHash; }) ? initialHash : 'page-1';
    goTo(startId, { instant: true });
  }

  global.CoconutRouter = {
    registerChapter: registerChapter,
    goTo: goTo,
    init: init,
    getCurrentId: function () { return currentId; }
  };
})(window);
