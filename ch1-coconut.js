/* ============================================================================
   Chapter 1 — The Coconut Tree
   Smooth gravity-accelerated drop after 2s, realistic bounce, lift-to-enter!
   ============================================================================ */

(function (global) {
  'use strict';

  let dropTimer = null;
  let rafId = null;
  let isDropped = false;
  let isAnimating = false;

  const els = {};

  function getDropDistancePx() {
    if (!els.wrap) return 310;
    // Start top ~29.5% of container, land around ~81.5% (resting snugly on the mound!)
    return els.wrap.clientHeight * 0.515;
  }

  function resetCoconut() {
    if (dropTimer) {
      clearTimeout(dropTimer);
      dropTimer = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    isDropped = false;
    isAnimating = false;

    if (els.btn) {
      els.btn.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
      els.btn.classList.remove('is-lifting', 'is-ready');
    }
    if (els.prompt) {
      els.prompt.classList.remove('is-landed');
    }
    if (els.snap) {
      els.snap.classList.remove('is-show');
    }
    if (els.puff) {
      els.puff.classList.remove('is-pop');
      // force SVG animation reset
      void els.puff.offsetWidth;
    }
    if (els.shadow) {
      els.shadow.setAttribute('rx', '9');
      els.shadow.setAttribute('opacity', '0.14');
    }
  }

  function startFallAnimation() {
    if (isAnimating) return;
    isAnimating = true;

    if (els.snap) {
      els.snap.classList.add('is-show');
      setTimeout(function () {
        if (els.snap) els.snap.classList.remove('is-show');
      }, 650);
    }

    const totalDist = getDropDistancePx();
    const fallDuration = 680; // ~realistic visual pace for ~12m virtual tree
    const startTime = performance.now();
    let bounced1 = false;

    function tick(now) {
      const elapsed = now - startTime;
      let y = 0;
      let rot = 0;
      let shadowScale = 0;

      if (elapsed < fallDuration) {
        // Real constant-acceleration kinematics: y = d * (t/T)^2
        const t = elapsed / fallDuration;
        y = totalDist * t * t;
        rot = -14 * t;
        shadowScale = t;
      } else if (elapsed < fallDuration + 420) {
        if (!bounced1) {
          bounced1 = true;
          if (els.puff) {
            els.puff.classList.remove('is-pop');
            void els.puff.getBoundingClientRect();
            els.puff.classList.add('is-pop');
          }
          if (els.prompt) {
            els.prompt.classList.add('is-landed');
          }
        }
        // First bounce arc
        const t = (elapsed - fallDuration) / 420;
        const arc = 4 * t * (1 - t); // 0 -> 1 -> 0
        y = totalDist - totalDist * 0.13 * arc;
        rot = -14 + 28 * t;
        shadowScale = 1 - 0.35 * arc;
      } else if (elapsed < fallDuration + 650) {
        // Tiny settle bounce
        const t = (elapsed - fallDuration - 420) / 230;
        const arc = 4 * t * (1 - t);
        y = totalDist - totalDist * 0.03 * arc;
        rot = 14 - 8 * t;
        shadowScale = 1 - 0.12 * arc;
      } else {
        // Landed resting cleanly on the ground mound!
        els.btn.style.transform = 'translate3d(0, ' + totalDist.toFixed(1) + 'px, 0) rotate(6deg)';
        if (els.shadow) {
          els.shadow.setAttribute('rx', '27');
          els.shadow.setAttribute('opacity', '0.28');
        }
        els.btn.classList.add('is-ready');
        isAnimating = false;
        isDropped = true;
        rafId = null;
        return;
      }

      els.btn.style.transform = 'translate3d(0, ' + y.toFixed(1) + 'px, 0) rotate(' + rot.toFixed(1) + 'deg)';
      if (els.shadow) {
        const rx = 9 + shadowScale * 18;
        const op = 0.14 + shadowScale * 0.15;
        els.shadow.setAttribute('rx', rx.toFixed(1));
        els.shadow.setAttribute('opacity', op.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  function scheduleDrop(delayMs) {
    resetCoconut();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const dist = getDropDistancePx();
      els.btn.style.transform = 'translate3d(0, ' + dist.toFixed(1) + 'px, 0) rotate(6deg)';
      if (els.prompt) els.prompt.classList.add('is-landed');
      if (els.shadow) {
        els.shadow.setAttribute('rx', '27');
        els.shadow.setAttribute('opacity', '0.28');
      }
      isDropped = true;
      els.btn.classList.add('is-ready');
      return;
    }

    // Subtle anticipation wiggle right before the ~2s drop!
    dropTimer = setTimeout(function () {
      if (els.btn) {
        els.btn.style.transform = 'translate3d(-2px, 1px, 0) rotate(-6deg)';
      }
      dropTimer = setTimeout(function () {
        if (els.btn) {
          els.btn.style.transform = 'translate3d(2px, 0, 0) rotate(5deg)';
        }
        dropTimer = setTimeout(startFallAnimation, 110);
      }, 110);
    }, Math.max(200, delayMs - 220));
  }

  function handleResize() {
    if (isDropped && !isAnimating && els.btn) {
      const dist = getDropDistancePx();
      els.btn.style.transform = 'translate3d(0, ' + dist.toFixed(1) + 'px, 0) rotate(6deg)';
    }
  }

  function init() {
    const stage = document.getElementById('ch1-tree-stage');
    if (stage) {
      stage.innerHTML = global.CoconutArt.buildCh1TreeSVG();
    }

    els.wrap = document.getElementById('ch1-art-wrap');
    els.btn = document.getElementById('ch1-coconut-btn');
    els.prompt = document.getElementById('ch1-prompt');
    els.snap = document.getElementById('ch1-snap-text');
    els.puff = document.getElementById('ch1-impact-puff');
    els.shadow = document.getElementById('ch1-coco-shadow');
    els.replay = document.getElementById('ch1-replay-btn');

    if (els.btn) {
      els.btn.addEventListener('click', function () {
        if (dropTimer) {
          clearTimeout(dropTimer);
          dropTimer = null;
        }
        els.btn.classList.add('is-lifting');
        setTimeout(function () {
          global.CoconutRouter.goTo('page-2');
        }, 280);
      });
    }

    if (els.replay) {
      els.replay.addEventListener('click', function () {
        scheduleDrop(450);
      });
    }

    window.addEventListener('resize', handleResize);

    global.CoconutRouter.registerChapter('page-1', {
      onEnter: function () {
        scheduleDrop(2000);
      },
      onLeave: function () {
        resetCoconut();
      }
    });
  }

  global.CoconutCh1 = { init: init };
})(window);
