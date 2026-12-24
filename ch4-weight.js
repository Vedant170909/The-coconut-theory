/* ============================================================================
   Chapter 4 — How Much Would You Weigh on Another Planet?
   Animated weighing station, spring compression, sweeping dial, Mass vs Weight
   ============================================================================ */

(function (global) {
  'use strict';

  const P = global.CoconutPhysics;
  let currentPlanetId = 'earth';
  let currentMass = 60;
  let displayedN = 60 * 9.81;
  let displayedKgf = 60;
  let animRaf = null;
  const els = {};

  function updateSliderFill(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const val = parseFloat(input.value);
    const pct = ((val - min) / (max - min)) * 100;
    input.style.setProperty('--slider-pct', pct + '%');
  }

  function buildPlanetPicker() {
    if (!els.picker) return;
    els.picker.innerHTML = '';
    P.PLANETS.forEach(function (planet) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'planet-chip' + (planet.id === currentPlanetId ? ' is-active' : '');
      btn.dataset.planet = planet.id;
      btn.setAttribute('aria-pressed', String(planet.id === currentPlanetId));
      btn.innerHTML =
        global.CoconutArt.buildPlanetSwatchSVG(planet) +
        '<span class="planet-chip-name">' + planet.name + '</span>' +
        '<span class="planet-chip-g">' + planet.g.toFixed(2) + ' m/s²</span>';
      btn.addEventListener('click', function () {
        selectPlanet(planet.id);
      });
      els.picker.appendChild(btn);
    });
  }

  function buildBars() {
    if (!els.bars) return;
    els.bars.innerHTML = '';
    P.PLANETS.forEach(function (planet) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ch4-bar-btn' + (planet.id === currentPlanetId ? ' is-active' : '');
      btn.dataset.planet = planet.id;
      btn.setAttribute('aria-label', 'Select ' + planet.name);
      btn.innerHTML =
        '<span class="bar-val" data-bar-val="' + planet.id + '">—</span>' +
        '<span class="bar-track"><span class="bar-fill" data-bar-fill="' + planet.id + '"></span></span>' +
        '<span class="bar-name">' + planet.name + '</span>';
      btn.addEventListener('click', function () {
        selectPlanet(planet.id);
      });
      els.bars.appendChild(btn);
    });
  }

  function renderPlanetEnvironment(planet) {
    const skyTop = document.getElementById('s4-sky-top');
    const skyBot = document.getElementById('s4-sky-bot');
    const horizon = document.getElementById('s4-horizon');
    const orb = document.getElementById('s4-planet-orb');
    const detail = document.getElementById('s4-planet-detail');
    const surface = document.getElementById('s4-surface-details');
    const vibe = document.getElementById('s4-vibe-text');

    if (skyTop) skyTop.setAttribute('stop-color', planet.skyTop);
    if (skyBot) skyBot.setAttribute('stop-color', planet.skyBottom);
    if (horizon) horizon.setAttribute('fill', planet.groundFill);
    if (orb) orb.setAttribute('fill', planet.color);

    if (detail) {
      let d = '';
      if (planet.id === 'saturn') {
        d = '<ellipse cx="0" cy="0" rx="74" ry="18" fill="none" stroke="#111111" stroke-width="5" transform="rotate(-18)"/>' +
            '<ellipse cx="0" cy="0" rx="64" ry="13" fill="none" stroke="#ffe135" stroke-width="3" transform="rotate(-18)"/>';
      } else if (planet.id === 'uranus') {
        d = '<ellipse cx="0" cy="0" rx="64" ry="12" fill="none" stroke="#111111" stroke-width="3" transform="rotate(68)"/>';
      } else if (planet.id === 'jupiter') {
        d = '<path d="M-40 -14h80M-45 2h90M-38 18h76" stroke="#111111" stroke-width="3" opacity="0.35"/>' +
            '<ellipse cx="14" cy="14" rx="10" ry="6" fill="#ff5c1a" stroke="#111111" stroke-width="1.6"/>';
      } else if (planet.id === 'earth') {
        d = '<path d="M-22 -14c16-6 20 12 34 8s12 18-4 22-28 2-30-16z" fill="#0070ff" opacity="0.55"/>';
      } else if (planet.id === 'mars' || planet.id === 'mercury') {
        d = '<circle cx="-14" cy="-10" r="8" fill="rgba(17,17,17,0.16)" stroke="#111111" stroke-width="1.4"/>' +
            '<circle cx="18" cy="14" r="6" fill="rgba(17,17,17,0.14)"/>';
      } else if (planet.id === 'venus' || planet.id === 'neptune') {
        d = '<path d="M-34 -10 Q 0 -22 34 -8 M-38 10 Q 0 22 38 8" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.58"/>';
      }
      detail.innerHTML = d;
    }

    if (surface) {
      let s = '';
      if (planet.surfaceType === 'craters' || planet.surfaceType === 'dunes') {
        s = '<ellipse cx="94" cy="316" rx="28" ry="8" fill="rgba(17,17,17,0.12)" stroke="#111111" stroke-width="1.8"/>' +
            '<ellipse cx="478" cy="322" rx="34" ry="9" fill="rgba(17,17,17,0.12)" stroke="#111111" stroke-width="1.8"/>';
      } else if (planet.surfaceType === 'earth') {
        // Tiny distant coconut tree silhouette callback!
        s = '<path d="M98 286 C 94 268, 96 250, 104 238" stroke="#111111" stroke-width="4" stroke-linecap="round"/>' +
            '<path d="M104 238 C 88 228, 76 238, 72 248 M104 238 C 122 228, 134 238, 136 250 M104 238 C 98 220, 86 218, 78 222" stroke="#18a558" stroke-width="4" stroke-linecap="round"/>';
      } else if (planet.surfaceType === 'bands' || planet.surfaceType === 'rings' || planet.surfaceType === 'clouds') {
        s = '<path d="M40 318 Q 100 302 156 320 M402 316 Q 460 300 526 318" stroke="rgba(255,255,255,0.55)" stroke-width="4" stroke-linecap="round"/>';
      } else if (planet.surfaceType === 'ice' || planet.surfaceType === 'storms') {
        s = '<path d="M62 326 l18-24 l18 24 M454 328 l16-28 l16 28" stroke="#111111" stroke-width="2" fill="rgba(255,255,255,0.55)"/>';
      }
      surface.innerHTML = s;
    }

    if (vibe) {
      if (planet.g < 4.5) vibe.textContent = 'Whoa — super bouncy!';
      else if (planet.g > 15) vibe.textContent = 'Oof! Knees feel heavy!';
      else if (planet.g > 10.2) vibe.textContent = 'Slightly heavier step!';
      else if (planet.id === 'earth') vibe.textContent = 'Feels just right!';
      else vibe.textContent = 'A little lighter than home!';
    }
  }

  function animateNumbers(targetN, targetKgf) {
    if (animRaf) cancelAnimationFrame(animRaf);
    const startN = displayedN;
    const startKgf = displayedKgf;
    const startTs = performance.now();
    const duration = 420;

    function tick(now) {
      const t = Math.min(1, (now - startTs) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      displayedN = startN + (targetN - startN) * ease;
      displayedKgf = startKgf + (targetKgf - startKgf) * ease;

      if (els.weightN) els.weightN.textContent = displayedN.toFixed(1);
      if (els.weightKgf) els.weightKgf.textContent = displayedKgf.toFixed(1);
      if (els.weightMirror) els.weightMirror.textContent = displayedN.toFixed(1);

      if (t < 1) {
        animRaf = requestAnimationFrame(tick);
      } else {
        displayedN = targetN;
        displayedKgf = targetKgf;
        animRaf = null;
      }
    }
    animRaf = requestAnimationFrame(tick);
  }

  function updateSpringAndVisuals(planet, weightN) {
    const ratio = planet.g / 9.81;
    // Compression depends gently on g ratio (clamped visually)
    const compression = Math.max(-4, Math.min(20, (ratio - 0.38) * 9.5));

    const platform = document.getElementById('s4-platform-group');
    const human = document.getElementById('s4-human-group');
    const springL = document.getElementById('s4-spring-l');
    const springR = document.getElementById('s4-spring-r');
    const needle = document.getElementById('s4-dial-needle');
    const mouth = document.getElementById('s4-mouth');
    const arrowShaft = document.getElementById('s4-arrow-shaft');
    const arrowHead = document.getElementById('s4-arrow-head');
    const arrowLabel = document.getElementById('s4-arrow-label');

    if (platform) platform.style.transform = 'translateY(' + compression.toFixed(1) + 'px)';
    if (human) {
      const squashY = 1 - Math.max(-0.02, Math.min(0.06, (ratio - 1) * 0.035));
      human.style.transform = 'translateY(' + compression.toFixed(1) + 'px) scaleY(' + squashY.toFixed(3) + ')';
    }
    const buildCoil = function (xLeft, xRight) {
      const topY = 254 + compression;
      const botY = 284;
      const steps = 5;
      let d = 'M' + xLeft + ' ' + botY;
      for (let i = 1; i <= steps; i++) {
        const y = botY - ((botY - topY) * i) / steps;
        const x = i % 2 === 1 ? xRight : xLeft;
        d += ' L' + x + ' ' + y.toFixed(1);
      }
      return d;
    };
    if (springL) springL.setAttribute('d', buildCoil(208, 228));
    if (springR) springR.setAttribute('d', buildCoil(332, 352));

    // Dial needle maps 0 .. 2500N (or scaled up if user enters huge mass)
    const maxScale = Math.max(1800, currentMass * 26);
    const frac = Math.max(0, Math.min(1, weightN / maxScale));
    const deg = -82 + frac * 164;
    if (needle) needle.style.transform = 'rotate(' + deg.toFixed(1) + 'deg)';

    if (mouth) {
      if (planet.g > 15) mouth.setAttribute('d', 'M273 116 Q 280 110 287 116'); // oof face on Jupiter!
      else if (planet.g < 4.5) mouth.setAttribute('d', 'M272 111 Q 280 122 288 111'); // huge grin on Mars/Mercury!
      else mouth.setAttribute('d', 'M273 113 Q 280 119 287 113');
    }

    const arrowLen = Math.max(24, Math.min(115, (planet.g / 24.79) * 105));
    if (arrowShaft) arrowShaft.setAttribute('y2', arrowLen.toFixed(1));
    if (arrowHead) arrowHead.setAttribute('d', 'M-9 ' + (arrowLen - 12).toFixed(1) + ' L0 ' + (arrowLen + 2).toFixed(1) + ' L9 ' + (arrowLen - 12).toFixed(1));
    if (arrowLabel) arrowLabel.textContent = 'g = ' + planet.g.toFixed(2);
  }

  function updateBars() {
    const maxG = 24.79;
    P.PLANETS.forEach(function (pl) {
      const w = currentMass * pl.g;
      const pct = Math.max(12, (pl.g / maxG) * 100);
      const valEl = document.querySelector('[data-bar-val="' + pl.id + '"]');
      const fillEl = document.querySelector('[data-bar-fill="' + pl.id + '"]');
      if (valEl) valEl.textContent = w >= 1000 ? (w / 1000).toFixed(2) + 'k N' : w.toFixed(0) + ' N';
      if (fillEl) fillEl.style.height = pct.toFixed(1) + '%';
    });

    if (els.bars) {
      els.bars.querySelectorAll('.ch4-bar-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.dataset.planet === currentPlanetId);
      });
    }
  }

  function updateAll() {
    const planet = P.PLANET_MAP[currentPlanetId] || P.PLANETS[2];
    const weightN = currentMass * planet.g;
    const weightKgf = weightN / P.EARTH_G;
    const ratio = planet.g / 9.81;

    if (els.planetBadge) {
      els.planetBadge.textContent = planet.name.toUpperCase() + ' · g = ' + planet.g.toFixed(2) + ' m/s²';
    }
    if (els.ratioBadge) {
      els.ratioBadge.textContent = ratio.toFixed(2) + '× Earth gravity';
    }
    if (els.massMirror) {
      els.massMirror.textContent = currentMass % 1 === 0 ? currentMass.toFixed(0) : currentMass.toFixed(1);
    }

    // Coconut equivalent: how many Earth-weight coconuts (1.5 × 9.81 = 14.715 N) equal this weight force?
    const coconutEq = weightN / (P.COCONUT_MASS * 9.81);
    if (els.coconutEq) {
      els.coconutEq.textContent = coconutEq.toFixed(1) + ' Earth coconuts';
    }

    // Standing jump height scales inversely with g: h = h_earth * (g_earth / g)
    const jumpH = 0.5 * (9.81 / planet.g);
    if (els.jumpHeight) {
      els.jumpHeight.textContent = jumpH.toFixed(2) + ' m (vs 0.50 m Earth)';
    }

    if (els.factTitle) els.factTitle.textContent = 'About ' + planet.name + ': ';
    if (els.factText) els.factText.textContent = planet.funFact;

    if (els.picker) {
      els.picker.querySelectorAll('.planet-chip').forEach(function (chip) {
        const active = chip.dataset.planet === currentPlanetId;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
    }

    renderPlanetEnvironment(planet);
    updateSpringAndVisuals(planet, weightN);
    animateNumbers(weightN, weightKgf);
    updateBars();
  }

  function selectPlanet(id) {
    if (!P.PLANET_MAP[id]) return;
    currentPlanetId = id;
    updateAll();
  }

  function setMass(val) {
    const num = Math.max(0.5, Math.min(500, parseFloat(val) || 60));
    currentMass = num;
    if (els.massInput && document.activeElement !== els.massInput) {
      els.massInput.value = num;
    }
    if (els.massSlider) {
      els.massSlider.value = Math.min(200, Math.max(1, num));
      updateSliderFill(els.massSlider);
    }
    updateAll();
  }

  function init() {
    const sceneWrap = document.getElementById('ch4-scene-wrap');
    if (sceneWrap) {
      sceneWrap.innerHTML = global.CoconutArt.buildCh4SceneSVG();
    }

    els.picker = document.getElementById('ch4-planet-picker');
    els.bars = document.getElementById('ch4-bars');
    els.planetBadge = document.getElementById('ch4-planet-badge');
    els.ratioBadge = document.getElementById('ch4-ratio-badge');
    els.weightN = document.getElementById('ch4-weight-n');
    els.weightKgf = document.getElementById('ch4-weight-kgf');
    els.massInput = document.getElementById('ch4-mass-input');
    els.massSlider = document.getElementById('ch4-mass-slider');
    els.massMirror = document.getElementById('ch4-mass-mirror');
    els.weightMirror = document.getElementById('ch4-weight-mirror');
    els.coconutEq = document.getElementById('ch4-coconut-eq');
    els.jumpHeight = document.getElementById('ch4-jump-height');
    els.factTitle = document.getElementById('ch4-fact-title');
    els.factText = document.getElementById('ch4-fact-text');

    buildPlanetPicker();
    buildBars();

    if (els.massInput) {
      els.massInput.addEventListener('input', function () {
        const v = parseFloat(els.massInput.value);
        if (Number.isFinite(v) && v >= 0.5) {
          setMass(v);
        }
      });
    }

    if (els.massSlider) {
      updateSliderFill(els.massSlider);
      els.massSlider.addEventListener('input', function () {
        updateSliderFill(els.massSlider);
        setMass(els.massSlider.value);
      });
    }

    document.querySelectorAll('.ch4-presets [data-mass]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMass(btn.dataset.mass);
        if (els.massInput) els.massInput.value = btn.dataset.mass;
      });
    });

    updateAll();

    global.CoconutRouter.registerChapter('page-4', {
      onEnter: function () {
        updateAll();
      }
    });
  }

  global.CoconutCh4 = { init: init };
})(window);
