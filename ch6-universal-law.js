/* ============================================================================
   Chapter 6 — The Universal Law of Gravitation
   F = G × (m₁ × m₂) / r²
   4 live sliders, 5 real astronomical/coconut presets, interactive SVG diagram
   ============================================================================ */

(function (global) {
  'use strict';

  const P = global.CoconutPhysics;

  const PRESETS = {
    'earth-moon': {
      name: 'Earth & Moon',
      gMult: 1.0,
      m1: 5.9722e24,
      m2: 7.342e22,
      r: 3.844e8,
      label1: 'Earth',
      label2: 'Moon',
      color1: '#18a558',
      color2: '#d9d6cc',
      insight: 'Earth & Moon: gravity pulls with 1.98 × 10<sup>20</sup> N — strong enough to raise Earth’s ocean tides!'
    },
    'earth-coconut': {
      name: 'Earth & Coconut',
      gMult: 1.0,
      m1: 5.9722e24,
      m2: 1.5,
      r: 6.371e6,
      label1: 'Earth',
      label2: 'Coconut',
      color1: '#18a558',
      color2: '#8b5a2b',
      insight: 'Exact match with W = m × g! At Earth’s surface, Newton’s Law gives ~14.7 N on a 1.5 kg coconut.'
    },
    'sun-earth': {
      name: 'Sun & Earth',
      gMult: 1.0,
      m1: 1.9885e30,
      m2: 5.9722e24,
      r: 1.496e11,
      label1: 'Sun',
      label2: 'Earth',
      color1: '#ffe135',
      color2: '#0070ff',
      insight: 'Sun & Earth: 3.54 × 10<sup>22</sup> N across 150 million km keeps our planet swinging in a yearly orbit!'
    },
    'jupiter-europa': {
      name: 'Jupiter & Europa',
      gMult: 1.0,
      m1: 1.8982e27,
      m2: 4.800e22,
      r: 6.711e8,
      label1: 'Jupiter',
      label2: 'Europa',
      color1: '#e59a5b',
      color2: '#d6e9f5',
      insight: 'Jupiter’s enormous pull heats Europa’s icy interior through tidal flexing, hiding a vast ocean!'
    },
    'two-coconuts': {
      name: 'Two Coconuts',
      gMult: 1.0,
      m1: 1.5,
      m2: 1.5,
      r: 1.0,
      label1: 'Coconut 1',
      label2: 'Coconut 2',
      color1: '#8b5a2b',
      color2: '#a46b39',
      insight: 'Two coconuts 1 m apart DO attract each other — by just 1.5 × 10<sup>−10</sup> N (lighter than a speck of dust)!'
    }
  };

  let activePresetKey = 'earth-moon';
  let gMult = 1.0;
  let m1 = PRESETS['earth-moon'].m1;
  let m2 = PRESETS['earth-moon'].m2;
  let r = PRESETS['earth-moon'].r;
  let baseForce = calcForce(1.0, m1, m2, r);
  let hotVar = null;

  const els = {};

  function calcForce(gm, mass1, mass2, dist) {
    const G = P.G_STANDARD * gm;
    return (G * mass1 * mass2) / (dist * dist);
  }

  function updateSliderFill(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const val = parseFloat(input.value);
    input.style.setProperty('--slider-pct', (((val - min) / (max - min)) * 100) + '%');
  }

  function visualRadius(massKg) {
    // Log scale between 22px (1 kg coconut) and 66px (Sun)
    const exp = Math.max(0, Math.min(30.5, Math.log10(massKg)));
    return 22 + (exp / 30.5) * 44;
  }

  function renderStage(force) {
    if (!els.svg) return;
    const preset = PRESETS[activePresetKey] || PRESETS['earth-moon'];

    const r1 = visualRadius(m1);
    const r2 = visualRadius(m2);

    // Distance slider normalized [0..1] controls exact visual separation between centres!
    const distMinLog = 0;
    const distMaxLog = 11.5;
    const rNorm = (Math.log10(r) - distMinLog) / (distMaxLog - distMinLog);
    const minSep = r1 + r2 + 86;
    const maxSep = 740;
    const sep = Math.max(minSep, Math.min(maxSep, 210 + rNorm * 510));

    const midX = 480;
    const cy = 152;
    const x1 = midX - sep / 2;
    const x2 = midX + sep / 2;

    // Force arrow length scales perceptually across vast astronomical range using log10!
    let arrowLen = 0;
    let arrowStroke = 3;
    if (force > 0) {
      const fLog = Math.log10(force); // ~ -12 (two coconuts) to ~ +30 (supermassive)
      const norm = Math.max(0.08, Math.min(1, (fLog + 12) / 38));
      const maxAvail = Math.max(24, (sep - r1 - r2) * 0.44);
      arrowLen = Math.min(maxAvail, 20 + norm * 165);
      arrowStroke = 2.6 + norm * 6.5;
    }

    const gHighlight = hotVar === 'G';
    const m1Highlight = hotVar === 'm1';
    const m2Highlight = hotVar === 'm2';
    const rHighlight = hotVar === 'r';

    const ax1Start = x1 + r1 + 6;
    const ax1End = ax1Start + arrowLen;
    const ax2Start = x2 - r2 - 6;
    const ax2End = ax2Start - arrowLen;

    const arrowOpacity = force === 0 ? 0.16 : 1;
    const forceLabel = force === 0 ? 'F = 0 N (no gravity!)' : 'F = ' + P.formatSci(force, 3) + ' N';

    els.svg.innerHTML = `
      <defs>
        <pattern id="ch6-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#111111" stroke-width="1.1" opacity="0.16"/>
        </pattern>
      </defs>

      <!-- Gravitational Field Arcs between bodies -->
      <g opacity="${force === 0 ? 0.08 : (gHighlight ? 0.9 : 0.34)}" stroke="${gHighlight ? '#18a558' : '#0070ff'}" fill="none" stroke-dasharray="5 6">
        <path d="M ${x1} ${cy - r1 * 0.4} Q ${midX} ${cy - 92} ${x2} ${cy - r2 * 0.4}" stroke-width="${gHighlight ? 3 : 1.8}"/>
        <path d="M ${x1} ${cy + r1 * 0.4} Q ${midX} ${cy + 92} ${x2} ${cy + r2 * 0.4}" stroke-width="${gHighlight ? 3 : 1.8}"/>
      </g>

      <!-- Force Arrow 1 -> 2 (Body 1 pulled right) -->
      <g opacity="${arrowOpacity}">
        ${force > 0 ? `
          <line x1="${ax1Start}" y1="${cy}" x2="${ax1End}" y2="${cy}" stroke="#0070ff" stroke-width="${arrowStroke.toFixed(1)}" stroke-linecap="round"/>
          <path d="M ${ax1End - 12} ${cy - 10} L ${ax1End + 2} ${cy} L ${ax1End - 12} ${cy + 10}" stroke="#0070ff" stroke-width="${Math.max(2.6, arrowStroke * 0.72).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        ` : ''}
        <!-- Force Arrow 2 -> 1 (Body 2 pulled left — Newton's 3rd Law: equal & opposite!) -->
        ${force > 0 ? `
          <line x1="${ax2Start}" y1="${cy}" x2="${ax2End}" y2="${cy}" stroke="#0070ff" stroke-width="${arrowStroke.toFixed(1)}" stroke-linecap="round"/>
          <path d="M ${ax2End + 12} ${cy - 10} L ${ax2End - 2} ${cy} L ${ax2End + 12} ${cy + 10}" stroke="#0070ff" stroke-width="${Math.max(2.6, arrowStroke * 0.72).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        ` : ''}
      </g>

      <!-- Center Force Label Badge -->
      <g transform="translate(${midX}, ${cy - 54})">
        <rect x="-102" y="-18" width="204" height="30" rx="15" fill="${force === 0 ? '#ffe0d1' : '#ffe135'}" stroke="#111111" stroke-width="2.2"/>
        <text x="0" y="2" text-anchor="middle" fill="#111111" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700">${forceLabel}</text>
      </g>

      <!-- Body 1 -->
      <g transform="translate(${x1}, ${cy})">
        ${m1Highlight ? `<circle cx="0" cy="0" r="${r1 + 12}" fill="none" stroke="#ff5c1a" stroke-width="3.2" stroke-dasharray="7 6"/>` : ''}
        <circle cx="0" cy="0" r="${r1}" fill="${preset.color1}" stroke="#111111" stroke-width="3"/>
        <circle cx="0" cy="0" r="${r1}" fill="url(#ch6-hatch)"/>
        <circle cx="0" cy="0" r="4" fill="#111111" stroke="#ffffff" stroke-width="1.5"/>
        <text x="0" y="${-r1 - 16}" text-anchor="middle" fill="#111111" font-family="Fraunces, serif" font-size="16" font-weight="900">m₁ · ${preset.label1}</text>
        <text x="0" y="${r1 + 21}" text-anchor="middle" fill="#585852" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700">${P.formatSci(m1, 3)} kg</text>
      </g>

      <!-- Body 2 -->
      <g transform="translate(${x2}, ${cy})">
        ${m2Highlight ? `<circle cx="0" cy="0" r="${r2 + 12}" fill="none" stroke="#ffe135" stroke-width="4" stroke-dasharray="7 6"/>` : ''}
        <circle cx="0" cy="0" r="${r2}" fill="${preset.color2}" stroke="#111111" stroke-width="3"/>
        <circle cx="0" cy="0" r="${r2}" fill="url(#ch6-hatch)"/>
        <circle cx="0" cy="0" r="4" fill="#111111" stroke="#ffffff" stroke-width="1.5"/>
        <text x="0" y="${-r2 - 16}" text-anchor="middle" fill="#111111" font-family="Fraunces, serif" font-size="16" font-weight="900">m₂ · ${preset.label2}</text>
        <text x="0" y="${r2 + 21}" text-anchor="middle" fill="#585852" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700">${P.formatSci(m2, 3)} kg</text>
      </g>

      <!-- Exact Centre-to-Centre Distance Ruler (r) — starts below mass labels -->
      <g opacity="${rHighlight ? 1 : 0.85}">
        <line x1="${x1}" y1="${cy + r1 + 31}" x2="${x1}" y2="274" stroke="${rHighlight ? '#0070ff' : '#111111'}" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.48"/>
        <line x1="${x2}" y1="${cy + r2 + 31}" x2="${x2}" y2="274" stroke="${rHighlight ? '#0070ff' : '#111111'}" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.48"/>
        <line x1="${x1}" y1="268" x2="${x2}" y2="268" stroke="${rHighlight ? '#0070ff' : '#111111'}" stroke-width="${rHighlight ? 3.4 : 2.4}"/>
        <line x1="${x1}" y1="258" x2="${x1}" y2="278" stroke="${rHighlight ? '#0070ff' : '#111111'}" stroke-width="2.6"/>
        <line x1="${x2}" y1="258" x2="${x2}" y2="278" stroke="${rHighlight ? '#0070ff' : '#111111'}" stroke-width="2.6"/>
        <rect x="${midX - 96}" y="253" width="192" height="30" rx="8" fill="#d9ebff" stroke="#111111" stroke-width="2"/>
        <text x="${midX}" y="273" text-anchor="middle" fill="#111111" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700">r = ${P.formatSci(r, 3)} m</text>
      </g>
    `;
  }

  function updateAll() {
    const force = calcForce(gMult, m1, m2, r);
    const GVal = P.G_STANDARD * gMult;
    const preset = PRESETS[activePresetKey];

    if (els.forceVal) {
      els.forceVal.innerHTML = P.formatSciHTML(force, 3) + ' <small>N</small>';
    }

    if (els.compare) {
      const ratio = baseForce > 0 ? force / baseForce : 0;
      const pName = preset ? preset.name : 'baseline';
      if (force === 0) {
        els.compare.textContent = '0× (gravity OFF!)';
      } else if (Math.abs(ratio - 1) < 0.015) {
        els.compare.textContent = 'Real ' + pName;
      } else {
        els.compare.textContent = P.formatSci(ratio, 3) + '× ' + pName;
      }
    }

    if (els.liveSub) {
      els.liveSub.innerHTML =
        'F = (' + P.formatSciHTML(GVal, 4) + ') × (' +
        P.formatSciHTML(m1, 3) + ' × ' + P.formatSciHTML(m2, 3) + ') / (' +
        P.formatSciHTML(r, 3) + ')<sup>2</sup> = <strong>' +
        P.formatSciHTML(force, 3) + ' N</strong>';
    }

    if (els.valG) els.valG.textContent = P.formatSci(GVal, 4);
    if (els.noteG) els.noteG.textContent = gMult.toFixed(2) + '× real universal G₀';

    if (els.valM1) els.valM1.textContent = P.formatSci(m1, 3) + ' kg';
    if (els.noteM1) els.noteM1.textContent = P.compareMassLabel(m1);

    if (els.valM2) els.valM2.textContent = P.formatSci(m2, 3) + ' kg';
    if (els.noteM2) els.noteM2.textContent = P.compareMassLabel(m2);

    if (els.valR) els.valR.textContent = P.formatSci(r, 3) + ' m';
    if (els.noteR) els.noteR.textContent = P.formatDistance(r);

    if (els.insight) {
      if (force === 0) {
        els.insight.textContent = 'With G = 0, the formula produces zero pull — nothing would orbit, and coconuts would drift away!';
      } else if (preset && Math.abs(force - baseForce) / Math.max(baseForce, 1e-30) < 0.02) {
        els.insight.innerHTML = preset.insight;
      } else {
        const ratio = baseForce > 0 ? force / baseForce : 1;
        els.insight.innerHTML = ratio > 1
          ? 'Force increased to ' + P.formatSciHTML(ratio, 3) + '× the preset baseline! Notice how shrinking r explodes F by 1/r².'
          : 'Force dropped to ' + P.formatSciHTML(ratio, 3) + '× the preset baseline — distance weakens attraction rapidly!';
      }
    }

    renderStage(force);
  }

  function applyPreset(key) {
    const preset = PRESETS[key];
    if (!preset) return;
    activePresetKey = key;
    gMult = preset.gMult;
    m1 = preset.m1;
    m2 = preset.m2;
    r = preset.r;
    baseForce = calcForce(gMult, m1, m2, r);

    if (els.sliderG) {
      els.sliderG.value = gMult.toFixed(2);
      updateSliderFill(els.sliderG);
    }
    if (els.sliderM1) {
      els.sliderM1.value = Math.log10(m1).toFixed(3);
      updateSliderFill(els.sliderM1);
    }
    if (els.sliderM2) {
      els.sliderM2.value = Math.log10(m2).toFixed(3);
      updateSliderFill(els.sliderM2);
    }
    if (els.sliderR) {
      els.sliderR.value = Math.log10(r).toFixed(3);
      updateSliderFill(els.sliderR);
    }

    els.presetBtns.forEach(function (btn) {
      btn.classList.toggle('is-selected', btn.dataset.preset === key);
    });

    updateAll();
  }

  function setHotVar(v) {
    hotVar = v;
    document.querySelectorAll('.eq-sym').forEach(function (btn) {
      btn.classList.toggle('is-hot', btn.dataset.var === v);
    });
    document.querySelectorAll('.ch6-slider-card').forEach(function (card) {
      card.classList.toggle('is-hot', card.dataset.card === v);
    });
    if (els.tip) {
      const tips = {
        G: 'G scales the entire strength of gravity across the whole universe!',
        m1: 'Increasing m₁ multiplies gravitational force proportionally.',
        m2: 'Increasing m₂ multiplies gravitational force proportionally — and both bodies feel equal pull!',
        r: 'Inverse-square law: double r and force drops to one-quarter (¼)!'
      };
      els.tip.textContent = v && tips[v]
        ? tips[v]
        : 'Hover any formula symbol above or move a slider below — watch the force vectors respond!';
    }
    renderStage(calcForce(gMult, m1, m2, r));
  }

  function init() {
    els.svg = document.getElementById('ch6-stage-svg');
    els.tip = document.getElementById('ch6-stage-tip');
    els.forceVal = document.getElementById('ch6-force-value');
    els.compare = document.getElementById('ch6-force-compare');
    els.liveSub = document.getElementById('ch6-live-sub');
    els.insight = document.getElementById('ch6-insight');

    els.sliderG = document.getElementById('ch6-slider-g');
    els.sliderM1 = document.getElementById('ch6-slider-m1');
    els.sliderM2 = document.getElementById('ch6-slider-m2');
    els.sliderR = document.getElementById('ch6-slider-r');

    els.valG = document.getElementById('ch6-val-g');
    els.noteG = document.getElementById('ch6-note-g');
    els.valM1 = document.getElementById('ch6-val-m1');
    els.noteM1 = document.getElementById('ch6-note-m1');
    els.valM2 = document.getElementById('ch6-val-m2');
    els.noteM2 = document.getElementById('ch6-note-m2');
    els.valR = document.getElementById('ch6-val-r');
    els.noteR = document.getElementById('ch6-note-r');
    els.resetBtn = document.getElementById('ch6-reset-btn');
    els.presetBtns = Array.from(document.querySelectorAll('.ch6-presets [data-preset]'));

    if (els.sliderG) {
      els.sliderG.addEventListener('input', function () {
        gMult = parseFloat(els.sliderG.value);
        updateSliderFill(els.sliderG);
        updateAll();
      });
    }
    if (els.sliderM1) {
      els.sliderM1.addEventListener('input', function () {
        m1 = Math.pow(10, parseFloat(els.sliderM1.value));
        updateSliderFill(els.sliderM1);
        updateAll();
      });
    }
    if (els.sliderM2) {
      els.sliderM2.addEventListener('input', function () {
        m2 = Math.pow(10, parseFloat(els.sliderM2.value));
        updateSliderFill(els.sliderM2);
        updateAll();
      });
    }
    if (els.sliderR) {
      els.sliderR.addEventListener('input', function () {
        r = Math.pow(10, parseFloat(els.sliderR.value));
        updateSliderFill(els.sliderR);
        updateAll();
      });
    }

    els.presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPreset(btn.dataset.preset);
      });
    });

    if (els.resetBtn) {
      els.resetBtn.addEventListener('click', function () {
        applyPreset('earth-moon');
      });
    }

    // Hover/click interactive formula symbols
    document.querySelectorAll('.eq-sym').forEach(function (btn) {
      const v = btn.dataset.var;
      btn.addEventListener('mouseenter', function () { setHotVar(v); });
      btn.addEventListener('focus', function () { setHotVar(v); });
      btn.addEventListener('click', function () {
        setHotVar(hotVar === v ? null : v);
        const card = document.querySelector('.ch6-slider-card[data-card="' + v + '"] input');
        if (card) card.focus({ preventScroll: true });
      });
      btn.addEventListener('mouseleave', function () { setHotVar(null); });
      btn.addEventListener('blur', function () { setHotVar(null); });
    });

    applyPreset('earth-moon');

    global.CoconutRouter.registerChapter('page-6', {
      onEnter: updateAll
    });
  }

  global.CoconutCh6 = { init: init };
})(window);
