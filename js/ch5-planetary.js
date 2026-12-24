/* ============================================================================
   Chapter 5 — Understanding Planetary Gravity (Chalkboard Space Simulation)
   Interactive orbital gravity sandbox: mass M, radius R, g = GM/R²,
   field vector arrows, and clickable launchable test coconuts!
   ============================================================================ */

(function (global) {
  'use strict';

  const P = global.CoconutPhysics;
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let lastTs = 0;
  let width = 680;
  let height = 440;

  let activePlanet = P.PLANET_MAP.earth;
  let massEarth = 1.0;
  let radiusEarth = 1.0;
  let showField = true;
  let showPaths = true;

  let stars = [];
  let orbiter = { angle: 0, trail: [] };
  let projectiles = [];
  const els = {};

  function computePhysics() {
    const M = massEarth * P.EARTH_MASS;
    const R = radiusEarth * P.EARTH_RADIUS;
    const g = (P.G_STANDARD * M) / (R * R);
    const orbitR = R * 1.8;
    const vOrbit = Math.sqrt((P.G_STANDARD * M) / orbitR);
    const vEscape = Math.sqrt((2 * P.G_STANDARD * M) / R);
    return { M: M, R: R, g: g, gRatio: g / 9.81, vOrbit: vOrbit, vEscape: vEscape };
  }

  function planetPixelRadius() {
    // Smooth perceptual radius scaling between 26px and 84px
    return 28 + Math.pow((radiusEarth - 0.3) / 12.2, 0.58) * 52;
  }

  function updateSliderFill(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const val = parseFloat(input.value);
    input.style.setProperty('--slider-pct', (((val - min) / (max - min)) * 100) + '%');
  }

  function makeStars() {
    stars = [];
    for (let i = 0; i < 68; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() < 0.15 ? 2 : 1.1,
        a: 0.25 + Math.random() * 0.65
      });
    }
  }

  function resize() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width);
    height = Math.max(280, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildPicker() {
    if (!els.picker) return;
    els.picker.innerHTML = '';
    P.PLANETS.forEach(function (pl) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ch5-planet-pill' + (pl.id === activePlanet.id ? ' is-active' : '');
      btn.dataset.planet = pl.id;
      btn.innerHTML =
        '<span class="ch5-pill-dot" style="background:' + pl.color + ';"></span>' +
        '<span>' + pl.name + '</span>';
      btn.addEventListener('click', function () {
        loadPlanet(pl.id);
      });
      els.picker.appendChild(btn);
    });
  }

  function loadPlanet(id) {
    const pl = P.PLANET_MAP[id] || P.PLANET_MAP.earth;
    activePlanet = pl;
    massEarth = pl.massEarth;
    radiusEarth = pl.radiusEarth;
    projectiles = [];
    orbiter.trail = [];

    if (els.massSlider) {
      els.massSlider.value = Math.log10(massEarth).toFixed(2);
      updateSliderFill(els.massSlider);
    }
    if (els.radiusSlider) {
      els.radiusSlider.value = radiusEarth.toFixed(2);
      updateSliderFill(els.radiusSlider);
    }

    if (els.picker) {
      els.picker.querySelectorAll('.ch5-planet-pill').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.dataset.planet === pl.id);
      });
    }
    updateReadouts();
  }

  function updateReadouts() {
    const phys = computePhysics();
    if (els.planetLabel) {
      els.planetLabel.textContent =
        activePlanet.name.toUpperCase() +
        ' · M = ' + massEarth.toFixed(massEarth < 1 ? 2 : 1) + ' M⊕' +
        ' · R = ' + radiusEarth.toFixed(2) + ' R⊕';
    }
    if (els.gOut) els.gOut.textContent = phys.g.toFixed(2) + ' m/s²';
    if (els.gRatio) els.gRatio.textContent = '(' + phys.gRatio.toFixed(2) + '× Earth)';
    if (els.massVal) els.massVal.textContent = (massEarth < 1 ? massEarth.toFixed(3) : massEarth.toFixed(1)) + ' M⊕';
    if (els.radiusVal) els.radiusVal.textContent = radiusEarth.toFixed(2) + ' R⊕';
    if (els.orbitV) els.orbitV.textContent = (phys.vOrbit / 1000).toFixed(2) + ' km/s';
    if (els.escapeV) els.escapeV.textContent = (phys.vEscape / 1000).toFixed(2) + ' km/s';

    if (els.insightText) {
      if (activePlanet.id === 'saturn' && Math.abs(massEarth - activePlanet.massEarth) < 5) {
        els.insightText.innerHTML =
          '<strong>Saturn’s surprise!</strong> It holds 95× Earth’s mass — yet its surface gravity is almost the same as Earth’s because its radius is 9.45× wider (<em>÷ R²</em> shrinks it right back down!).';
      } else if (phys.g > 35) {
        els.insightText.innerHTML =
          'Whoa — <strong>super-dense pull!</strong> Packing ' + massEarth.toFixed(1) + ' M⊕ inside ' + radiusEarth.toFixed(2) + ' R⊕ creates extreme acceleration. Watch test coconuts whip around tightly!';
      } else if (phys.g < 4.5) {
        els.insightText.innerHTML =
          'Weak surface pull (<strong>' + phys.g.toFixed(2) + ' m/s²</strong>): objects orbit slowly and curve gently. Easy to escape into space!';
      } else {
        els.insightText.innerHTML =
          'More <strong>mass (M)</strong> strengthens pull linearly. Larger <strong>radius (R)</strong> moves the surface farther from the centre — weakening pull by <em>1 / R²</em>!';
      }
    }
  }

  function launchCoconut(startX, startY) {
    const cx = width / 2;
    const cy = height / 2;
    const pr = planetPixelRadius();
    const x = startX != null ? startX : cx - Math.min(width * 0.36, pr + 110);
    const y = startY != null ? startY : cy - Math.min(height * 0.28, pr + 62);

    // Launch tangentially-ish relative to planet center
    const dx = cx - x;
    const dy = cy - y;
    const dist = Math.hypot(dx, dy) || 1;
    // Perpendicular unit vector
    const tx = -dy / dist;
    const ty = dx / dist;

    // Reference orbital speed scaled to simulation units
    const mu = getSimMu();
    const speed = Math.sqrt(mu / dist) * (0.86 + Math.random() * 0.24);

    projectiles.push({
      x: x,
      y: y,
      vx: tx * speed,
      vy: ty * speed,
      trail: [{ x: x, y: y }],
      alive: true
    });
    if (projectiles.length > 6) projectiles.shift();
  }

  function getSimMu() {
    // Visual gravitational parameter proportional to M/R_ref so gravity changes read immediately!
    const gRatio = computePhysics().gRatio;
    const pr = planetPixelRadius();
    const refOrbit = pr + 76;
    return Math.max(12000, gRatio * refOrbit * refOrbit * 1.15);
  }

  function step(dt) {
    const cx = width / 2;
    const cy = height / 2;
    const pr = planetPixelRadius();
    const phys = computePhysics();

    // Orbiting moon/probe
    const orbitDist = pr + 74;
    const omega = Math.max(0.28, Math.min(2.6, Math.sqrt(phys.gRatio) * 0.72));
    orbiter.angle += omega * dt;
    const ox = cx + Math.cos(orbiter.angle) * orbitDist;
    const oy = cy + Math.sin(orbiter.angle) * orbitDist;
    orbiter.trail.push({ x: ox, y: oy });
    if (orbiter.trail.length > 90) orbiter.trail.shift();

    // Launched test coconuts under central inverse-square gravity!
    const mu = getSimMu();
    projectiles.forEach(function (proj) {
      if (!proj.alive) return;
      // Substep for accurate curved orbits
      const sub = 3;
      const sdt = dt / sub;
      for (let s = 0; s < sub; s++) {
        const dx = cx - proj.x;
        const dy = cy - proj.y;
        const dist2 = Math.max(400, dx * dx + dy * dy);
        const dist = Math.sqrt(dist2);
        if (dist <= pr + 7) {
          proj.alive = false;
          break;
        }
        const a = mu / dist2;
        proj.vx += (dx / dist) * a * sdt;
        proj.vy += (dy / dist) * a * sdt;
        proj.x += proj.vx * sdt;
        proj.y += proj.vy * sdt;
      }
      proj.trail.push({ x: proj.x, y: proj.y });
      if (proj.trail.length > 140) proj.trail.shift();
      if (proj.x < -120 || proj.x > width + 120 || proj.y < -120 || proj.y > height + 120) {
        proj.alive = false;
      }
    });
  }

  function drawChalkArrow(x1, y1, x2, y2, color) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2 - 7 * Math.cos(angle - 0.52), y2 - 7 * Math.sin(angle - 0.52));
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2 - 7 * Math.cos(angle + 0.52), y2 - 7 * Math.sin(angle + 0.52));
    ctx.stroke();
    ctx.restore();
  }

  function drawPlanet(cx, cy, pr) {
    ctx.save();
    ctx.translate(cx, cy);

    // Subtle gravity well glow ring
    const phys = computePhysics();
    const glowR = pr + 18 + Math.min(48, Math.sqrt(phys.gRatio) * 14);
    const grad = ctx.createRadialGradient(0, 0, pr * 0.7, 0, 0, glowR);
    grad.addColorStop(0, 'rgba(0, 112, 255, 0.34)');
    grad.addColorStop(1, 'rgba(0, 112, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, glowR, 0, Math.PI * 2);
    ctx.fill();

    // Saturn / Uranus back ring
    if (activePlanet.id === 'saturn') {
      ctx.save();
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(255, 225, 53, 0.75)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.72, pr * 0.42, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Main orb
    ctx.fillStyle = activePlanet.color;
    ctx.strokeStyle = '#f6f4ee';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(0, 0, pr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Surface texture accents
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, pr - 1, 0, Math.PI * 2);
    ctx.clip();

    if (activePlanet.id === 'jupiter') {
      ctx.fillStyle = 'rgba(17, 17, 17, 0.16)';
      ctx.fillRect(-pr, -pr * 0.42, pr * 2, pr * 0.18);
      ctx.fillRect(-pr, pr * 0.12, pr * 2, pr * 0.2);
      ctx.fillStyle = '#ff5c1a';
      ctx.beginPath();
      ctx.ellipse(pr * 0.25, pr * 0.2, pr * 0.22, pr * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (activePlanet.id === 'earth') {
      ctx.fillStyle = '#0070ff';
      ctx.beginPath();
      ctx.arc(-pr * 0.25, -pr * 0.1, pr * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#18a558';
      ctx.beginPath();
      ctx.ellipse(pr * 0.22, -pr * 0.15, pr * 0.34, pr * 0.42, 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (activePlanet.id === 'mars' || activePlanet.id === 'mercury') {
      ctx.fillStyle = 'rgba(17, 17, 17, 0.22)';
      ctx.beginPath();
      ctx.arc(-pr * 0.3, -pr * 0.22, pr * 0.18, 0, Math.PI * 2);
      ctx.arc(pr * 0.25, pr * 0.28, pr * 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (activePlanet.id === 'venus' || activePlanet.id === 'neptune') {
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-pr, -pr * 0.2);
      ctx.quadraticCurveTo(0, -pr * 0.4, pr, -pr * 0.12);
      ctx.moveTo(-pr, pr * 0.24);
      ctx.quadraticCurveTo(0, pr * 0.4, pr, pr * 0.18);
      ctx.stroke();
    }
    ctx.restore();

    // Saturn front ring
    if (activePlanet.id === 'saturn') {
      ctx.save();
      ctx.rotate(-0.28);
      ctx.strokeStyle = 'rgba(255, 225, 53, 0.9)';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.72, pr * 0.42, 0, 0, Math.PI);
      ctx.stroke();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.72, pr * 0.42, 0, 0, Math.PI);
      ctx.stroke();
      ctx.restore();
    } else if (activePlanet.id === 'uranus') {
      ctx.save();
      ctx.rotate(1.18);
      ctx.strokeStyle = 'rgba(246, 244, 238, 0.65)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.48, pr * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Center mark
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffe135';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Radius chalk label
    ctx.fillStyle = '#f6f4ee';
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(activePlanet.name, 0, pr + 17);

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    const pr = planetPixelRadius();
    const phys = computePhysics();

    // Stars
    stars.forEach(function (s) {
      ctx.fillStyle = 'rgba(246, 244, 238, ' + s.a + ')';
      ctx.beginPath();
      ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle chalk polar rings
    ctx.save();
    ctx.strokeStyle = 'rgba(246, 244, 238, 0.1)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 7]);
    [pr + 74, pr + 135].forEach(function (rad) {
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    // Gravitational field vectors pointing inward
    if (showField) {
      const rings = [pr + 46, pr + 114];
      rings.forEach(function (ringR, rIdx) {
        const count = rIdx === 0 ? 8 : 12;
        const baseLen = (rIdx === 0 ? 22 : 13) * Math.max(0.55, Math.min(2.05, Math.pow(phys.gRatio, 0.42)));
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + rIdx * 0.25;
          const sx = cx + Math.cos(ang) * (ringR + baseLen);
          const sy = cy + Math.sin(ang) * (ringR + baseLen);
          const ex = cx + Math.cos(ang) * Math.max(pr + 8, ringR);
          const ey = cy + Math.sin(ang) * Math.max(pr + 8, ringR);
          drawChalkArrow(sx, sy, ex, ey, rIdx === 0 ? '#5ca7ff' : 'rgba(92, 167, 255, 0.55)');
        }
      });
    }

    // Orbit trail
    if (showPaths && orbiter.trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 225, 53, 0.58)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(orbiter.trail[0].x, orbiter.trail[0].y);
      for (let i = 1; i < orbiter.trail.length; i++) {
        ctx.lineTo(orbiter.trail[i].x, orbiter.trail[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Launched test coconut trails
    projectiles.forEach(function (proj) {
      if (showPaths && proj.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = proj.alive ? '#ff5c1a' : 'rgba(255, 92, 26, 0.35)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(proj.trail[0].x, proj.trail[0].y);
        for (let i = 1; i < proj.trail.length; i++) {
          ctx.lineTo(proj.trail[i].x, proj.trail[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }
      if (proj.alive) {
        ctx.save();
        ctx.fillStyle = '#8b5a2b';
        ctx.strokeStyle = '#ffe135';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    });

    // Planet body
    drawPlanet(cx, cy, pr);

    // Orbiting moon/coconut marker
    const orbitDist = pr + 74;
    const ox = cx + Math.cos(orbiter.angle) * orbitDist;
    const oy = cy + Math.sin(orbiter.angle) * orbitDist;
    ctx.save();
    ctx.fillStyle = '#ffe135';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ox, oy, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Little tangent velocity arrow
    const tx = -Math.sin(orbiter.angle);
    const ty = Math.cos(orbiter.angle);
    drawChalkArrow(ox, oy, ox + tx * 24, oy + ty * 24, '#ffe135');
    ctx.restore();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.033, (ts - lastTs) / 1000);
    lastTs = ts;
    step(dt);
    render();
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (rafId) return;
    lastTs = 0;
    resize();
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function init() {
    canvas = document.getElementById('ch5-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    makeStars();

    els.picker = document.getElementById('ch5-planet-picker');
    els.planetLabel = document.getElementById('ch5-planet-label');
    els.gOut = document.getElementById('ch5-g-out');
    els.gRatio = document.getElementById('ch5-g-ratio');
    els.massSlider = document.getElementById('ch5-mass-slider');
    els.radiusSlider = document.getElementById('ch5-radius-slider');
    els.massVal = document.getElementById('ch5-mass-val');
    els.radiusVal = document.getElementById('ch5-radius-val');
    els.orbitV = document.getElementById('ch5-orbit-v');
    els.escapeV = document.getElementById('ch5-escape-v');
    els.insightText = document.getElementById('ch5-insight-text');
    els.launchBtn = document.getElementById('ch5-launch-btn');
    els.toggleField = document.getElementById('ch5-toggle-field');
    els.togglePaths = document.getElementById('ch5-toggle-paths');
    els.clearBtn = document.getElementById('ch5-clear-btn');
    els.resetBtn = document.getElementById('ch5-reset-btn');

    buildPicker();

    if (els.massSlider) {
      updateSliderFill(els.massSlider);
      els.massSlider.addEventListener('input', function () {
        massEarth = Math.pow(10, parseFloat(els.massSlider.value));
        updateSliderFill(els.massSlider);
        updateReadouts();
      });
    }

    if (els.radiusSlider) {
      updateSliderFill(els.radiusSlider);
      els.radiusSlider.addEventListener('input', function () {
        radiusEarth = parseFloat(els.radiusSlider.value);
        updateSliderFill(els.radiusSlider);
        orbiter.trail = [];
        updateReadouts();
      });
    }

    if (els.launchBtn) {
      els.launchBtn.addEventListener('click', function () {
        launchCoconut();
      });
    }

    if (els.toggleField) {
      els.toggleField.addEventListener('click', function () {
        showField = !showField;
        els.toggleField.setAttribute('aria-pressed', String(showField));
        els.toggleField.textContent = 'Field Arrows: ' + (showField ? 'ON' : 'OFF');
      });
    }

    if (els.togglePaths) {
      els.togglePaths.addEventListener('click', function () {
        showPaths = !showPaths;
        els.togglePaths.setAttribute('aria-pressed', String(showPaths));
        els.togglePaths.textContent = 'Curved Paths: ' + (showPaths ? 'ON' : 'OFF');
      });
    }

    if (els.clearBtn) {
      els.clearBtn.addEventListener('click', function () {
        projectiles = [];
        orbiter.trail = [];
      });
    }

    if (els.resetBtn) {
      els.resetBtn.addEventListener('click', function () {
        loadPlanet(activePlanet.id);
      });
    }

    canvas.addEventListener('click', function (e) {
      const rect = canvas.getBoundingClientRect();
      launchCoconut(e.clientX - rect.left, e.clientY - rect.top);
    });

    window.addEventListener('resize', resize);
    loadPlanet('earth');

    global.CoconutRouter.registerChapter('page-5', {
      onEnter: start,
      onLeave: stop
    });
  }

  global.CoconutCh5 = { init: init };
})(window);
