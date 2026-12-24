/* ============================================================================
   Chapter 3 — What Is Gravity?
   Live 2D Canvas physics sandbox: articulated human + loose objects
   Supports drag-and-toss, gravity ON (9.81 m/s²), and simulated ZERO-G!
   ============================================================================ */

(function (global) {
  'use strict';

  let canvas = null;
  let ctx = null;
  let arena = null;
  let rafId = null;
  let lastTs = 0;
  let width = 640;
  let height = 410;
  const GROUND_H = 54;

  let gravityOn = true;
  let timeSec = 0;
  let bodies = [];
  let dragged = null;
  let dragOffset = { x: 0, y: 0 };
  let lastPointer = { x: 0, y: 0, t: 0 };
  let pointerVel = { vx: 0, vy: 0 };

  const els = {};

  function groundY() {
    return height - GROUND_H;
  }

  function makeInitialBodies() {
    const gy = groundY();
    const cx = width * 0.48;
    return [
      {
        id: 'human', kind: 'human',
        x: cx, y: gy - 62, vx: 0, vy: 0,
        r: 28, halfH: 62, angle: 0, vAngle: 0,
        restitution: 0.22, dragAir: 0.012,
        grounded: true, squash: 1
      },
      {
        id: 'coconut', kind: 'coconut',
        x: width * 0.24, y: gy - 17, vx: 0, vy: 0,
        r: 17, halfH: 17, angle: 0.1, vAngle: 0,
        restitution: 0.34, dragAir: 0.008, grounded: true
      },
      {
        id: 'apple', kind: 'apple',
        x: width * 0.34, y: gy - 12, vx: 0, vy: 0,
        r: 12, halfH: 12, angle: -0.1, vAngle: 0,
        restitution: 0.42, dragAir: 0.01, grounded: true
      },
      {
        id: 'book', kind: 'book',
        x: width * 0.69, y: gy - 14, vx: 0, vy: 0,
        r: 18, halfH: 14, angle: 0, vAngle: 0,
        restitution: 0.2, dragAir: 0.016, grounded: true
      },
      {
        id: 'ball', kind: 'ball',
        x: width * 0.81, y: gy - 14, vx: 0, vy: 0,
        r: 14, halfH: 14, angle: 0, vAngle: 0,
        restitution: 0.78, dragAir: 0.006, grounded: true
      },
      {
        id: 'feather', kind: 'feather',
        x: width * 0.09, y: gy - 12, vx: 0, vy: 0,
        r: 15, halfH: 12, angle: -0.3, vAngle: 0,
        restitution: 0.05, dragAir: 0.095, grounded: true
      }
    ];
  }

  function resizeCanvas() {
    if (!arena || !canvas) return;
    const rect = arena.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(280, rect.width);
    height = Math.max(280, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Keep bodies inside resized bounds
    const gy = groundY();
    bodies.forEach(function (b) {
      b.x = Math.max(b.r + 8, Math.min(width - b.r - 8, b.x));
      if (b.y > gy - b.halfH) b.y = gy - b.halfH;
    });
  }

  function setGravity(on) {
    gravityOn = on;
    if (els.toggle) {
      els.toggle.setAttribute('aria-checked', String(on));
      els.toggle.classList.toggle('is-on', on);
      els.toggle.classList.toggle('is-off', !on);
    }
    if (els.statusPill) {
      els.statusPill.classList.toggle('is-on', on);
      els.statusPill.classList.toggle('is-off', !on);
    }
    if (els.statusText) {
      els.statusText.textContent = on
        ? 'GRAVITY: ON · ↓ 9.81 m/s²'
        : 'GRAVITY: OFF · 0.00 m/s²';
    }
    if (els.banner) {
      els.banner.classList.toggle('is-show', !on);
    }
    if (arena) {
      arena.classList.toggle('is-zerog', !on);
    }
    if (els.switchCaption) {
      els.switchCaption.innerHTML = on
        ? '<strong>ON:</strong> Earth pulls objects down; the floor pushes back up so you stay grounded.'
        : '<strong>OFF:</strong> No downward pull! Everyone and everything drifts freely at constant velocity.';
    }
    if (els.liveNote) {
      els.liveNote.textContent = on
        ? 'Everything accelerates downward toward Earth’s centre.'
        : 'Simulated zero-g: nudge an object and watch it keep drifting!';
    }

    // Give delightful gentle upward lift when gravity turns OFF!
    if (!on) {
      bodies.forEach(function (b, idx) {
        b.grounded = false;
        const spread = (idx % 2 === 0 ? 1 : -1);
        b.vy -= (b.kind === 'human' ? 78 : 95 + (idx * 18) % 60);
        b.vx += spread * (b.kind === 'human' ? 18 : 26 + idx * 8);
        b.vAngle += spread * (b.kind === 'human' ? 0.25 : 0.75 + idx * 0.14);
      });
    } else {
      bodies.forEach(function (b) {
        b.grounded = false;
        if (b.kind === 'human') {
          b.vAngle = 0;
        }
      });
    }
  }

  function givePush() {
    bodies.forEach(function (b, idx) {
      b.grounded = false;
      const dir = (idx % 2 === 0 ? 1 : -1);
      b.vy -= gravityOn ? (240 + (idx * 35) % 120) : (60 + idx * 14);
      b.vx += dir * (40 + (idx * 22) % 85);
      b.vAngle += dir * (gravityOn ? 1.4 : 0.85);
    });
  }

  function stepPhysics(dt) {
    timeSec += dt;
    const gy = groundY();
    const gPx = gravityOn ? 780 : 0; // visually crisp scaled 9.81 m/s²

    bodies.forEach(function (b) {
      if (b === dragged) return;

      b.vy += gPx * dt;

      // Air drag (noticeable for feather!)
      const damp = Math.pow(1 - (gravityOn ? b.dragAir : 0.002), dt * 60);
      b.vx *= damp;
      b.vy *= damp;

      // Subtle floating sway for feather while falling
      if (b.kind === 'feather' && gravityOn && !b.grounded && b.vy > 10) {
        b.vx += Math.sin(timeSec * 5) * 90 * dt;
        b.vy = Math.min(b.vy, 95);
      }

      // Gentle ambient drift in zero-g so chamber feels alive
      if (!gravityOn) {
        b.vx += Math.sin(timeSec * 0.7 + b.r) * 2.5 * dt;
        b.vy += Math.cos(timeSec * 0.6 + b.r * 2) * 2.2 * dt;
      }

      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.angle += b.vAngle * dt;

      // Keep human gently upright when gravity is ON
      if (b.kind === 'human' && gravityOn) {
        b.angle *= Math.pow(0.08, dt);
        b.vAngle *= 0.82;
      }

      // Soft wall collisions
      const minX = b.r + 8;
      const maxX = width - b.r - 8;
      if (b.x < minX) {
        b.x = minX;
        b.vx = Math.abs(b.vx) * (gravityOn ? 0.6 : 0.92);
        b.vAngle *= -0.7;
      } else if (b.x > maxX) {
        b.x = maxX;
        b.vx = -Math.abs(b.vx) * (gravityOn ? 0.6 : 0.92);
        b.vAngle *= -0.7;
      }

      // Ceiling collision
      const minY = b.halfH + 10;
      if (b.y < minY) {
        b.y = minY;
        b.vy = Math.abs(b.vy) * (gravityOn ? 0.5 : 0.92);
      }

      // Floor collision
      const maxY = gy - b.halfH;
      if (b.y >= maxY) {
        const impactVy = b.vy;
        b.y = maxY;
        if (!gravityOn) {
          b.vy = -Math.abs(b.vy) * 0.9;
        } else if (Math.abs(impactVy) > 55) {
          b.vy = -impactVy * b.restitution;
          b.vx *= 0.82;
          b.vAngle *= 0.6;
          if (b.kind === 'human') {
            b.squash = 0.86;
          }
        } else {
          b.vy = 0;
          b.vx *= 0.86;
          b.vAngle *= 0.72;
          b.grounded = true;
          if (b.kind === 'book') b.angle *= 0.75;
        }
      } else {
        b.grounded = false;
      }

      if (b.kind === 'human') {
        b.squash += (1 - b.squash) * Math.min(1, dt * 10);
      }
    });
  }

  function drawArrow(x, y, len, color, label) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + len);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - 5.5, y + len - 7);
    ctx.lineTo(x, y + len + 1);
    ctx.lineTo(x + 5.5, y + len - 7);
    ctx.stroke();

    if (label) {
      ctx.font = '700 12px "IBM Plex Mono", monospace';
      ctx.fillText(label, x + 8, y + len * 0.56);
    }
    ctx.restore();
  }

  function drawGround() {
    const gy = groundY();
    ctx.save();

    // Subtle sky doodles in zero-g
    if (!gravityOn) {
      ctx.strokeStyle = 'rgba(0, 112, 255, 0.28)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 6]);
      for (let i = 0; i < 4; i++) {
        const px = width * (0.15 + i * 0.23);
        const py = 74 + Math.sin(timeSec * 1.1 + i * 1.7) * 14;
        ctx.beginPath();
        ctx.arc(px, py, 14 + (i % 2) * 8, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }

    // Downward g force arrows across backdrop
    if (gravityOn) {
      const positions = [0.12, 0.36, 0.64, 0.88];
      positions.forEach(function (frac, idx) {
        const x = width * frac;
        const pulse = Math.sin(timeSec * 3.2 + idx * 0.9) * 5;
        ctx.globalAlpha = 0.28;
        drawArrow(x, 42 + pulse, 44, '#0070ff', idx === 0 ? 'g' : '');
      });
      ctx.globalAlpha = 1;
    }

    // Earth ground strip with diagonal ink hatching
    ctx.fillStyle = gravityOn ? '#dcefe1' : '#e6eef7';
    ctx.fillRect(0, gy, width, GROUND_H);

    ctx.strokeStyle = 'rgba(17, 17, 17, 0.14)';
    ctx.lineWidth = 1.4;
    for (let x = -20; x < width + 40; x += 18) {
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x - 18, height);
      ctx.stroke();
    }

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();

    // Small Earth center label
    ctx.fillStyle = '#111111';
    ctx.font = '700 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      gravityOn ? '↓ EARTH’S SURFACE (NORMAL FORCE PUSHES BACK UP)' : '— SURFACE (NO DOWNWARD GRAVITATIONAL PULL) —',
      width / 2,
      gy + 32
    );
    ctx.restore();
  }

  function drawHuman(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);
    ctx.scale(2 - b.squash, b.squash);

    // Shadow on ground when close
    if (gravityOn) {
      const dist = Math.max(0, groundY() - (b.y + b.halfH));
      const shadowScale = Math.max(0.25, 1 - dist / 280);
      ctx.save();
      ctx.rotate(-b.angle);
      ctx.fillStyle = 'rgba(17,17,17,0.16)';
      ctx.beginPath();
      ctx.ellipse(0, b.halfH + dist, 24 * shadowScale, 5.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const floating = !gravityOn || !b.grounded;
    const armWave = floating ? Math.sin(timeSec * 4) * 14 : 0;

    // Legs
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    if (floating) {
      ctx.beginPath();
      ctx.moveTo(-9, 20);
      ctx.lineTo(-18, 52);
      ctx.moveTo(9, 20);
      ctx.lineTo(16, 48);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-10, 20);
      ctx.lineTo(-13, 55);
      ctx.moveTo(10, 20);
      ctx.lineTo(13, 55);
      ctx.stroke();
    }

    // Sneakers
    ctx.fillStyle = '#ff5c1a';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2;
    const leftShoeX = floating ? -24 : -22;
    const rightShoeX = floating ? 12 : 6;
    const leftShoeY = floating ? 49 : 51;
    const rightShoeY = floating ? 45 : 51;
    ctx.fillRect(leftShoeX, leftShoeY, 17, 9);
    ctx.strokeRect(leftShoeX, leftShoeY, 17, 9);
    ctx.fillRect(rightShoeX, rightShoeY, 17, 9);
    ctx.strokeRect(rightShoeX, rightShoeY, 17, 9);

    // Scarf whipping upward when floating
    ctx.fillStyle = '#ffe135';
    ctx.beginPath();
    ctx.moveTo(-12, -19);
    ctx.lineTo(12, -19);
    ctx.lineTo(floating ? 34 : 18, floating ? -36 + Math.sin(timeSec * 5) * 6 : -4);
    ctx.lineTo(floating ? 24 : 8, floating ? -20 + Math.cos(timeSec * 4) * 5 : -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Torso sweater
    ctx.fillStyle = '#0070ff';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(-20, -18, 40, 44, 12);
    ctx.fill();
    ctx.stroke();

    // Arms
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(-19, -12);
    ctx.lineTo(floating ? -38 : -31, floating ? -26 + armWave : 14);
    ctx.moveTo(19, -12);
    ctx.lineTo(floating ? 38 : 31, floating ? -24 - armWave : 14);
    ctx.stroke();

    // Head
    ctx.fillStyle = '#fce7d2';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, -39, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hair
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(0, -44, 20, Math.PI * 0.96, Math.PI * 2.04);
    ctx.fill();

    // Face
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(-6, -38, 2.2, 0, Math.PI * 2);
    ctx.arc(6, -38, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    if (!gravityOn) {
      // Surprised happy O mouth in zero-g!
      ctx.arc(0, -29, 4.2, 0, Math.PI * 2);
    } else {
      ctx.arc(0, -33, 6, 0.2, Math.PI - 0.2);
    }
    ctx.stroke();

    ctx.restore();
  }

  function drawLooseObject(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);

    if (b.kind === 'coconut') {
      ctx.fillStyle = '#8b5a2b';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15.5, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#111111';
      ctx.beginPath();
      ctx.arc(-5, -4, 2, 0, Math.PI * 2);
      ctx.arc(5, -4, 2, 0, Math.PI * 2);
      ctx.arc(0, 4, 2.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'apple') {
      ctx.fillStyle = '#ff5c1a';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 1, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(3, -16);
      ctx.stroke();
      ctx.fillStyle = '#18a558';
      ctx.beginPath();
      ctx.ellipse(6, -12, 5, 2.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === 'book') {
      ctx.fillStyle = '#18a558';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.3;
      ctx.fillRect(-17, -12, 34, 24);
      ctx.strokeRect(-17, -12, 34, 24);
      ctx.fillStyle = '#faf8f2';
      ctx.fillRect(-12, -8, 24, 6);
      ctx.fillStyle = '#ffe135';
      ctx.fillRect(-17, -12, 6, 24);
      ctx.strokeRect(-17, -12, 6, 24);
    } else if (b.kind === 'ball') {
      ctx.fillStyle = '#ffe135';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 13.5, -0.7, 0.7);
      ctx.strokeStyle = '#0070ff';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    } else if (b.kind === 'feather') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-18, 0);
      ctx.lineTo(18, 0);
      ctx.stroke();
    }

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    drawGround();

    bodies.forEach(function (b) {
      if (b.kind === 'human') drawHuman(b);
      else drawLooseObject(b);

      // Small downward force vector attached near human when gravity is ON
      if (gravityOn && b.kind === 'human') {
        drawArrow(b.x + 48, b.y - 24, 48, '#0070ff', 'F = mg');
      }
    });
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.033, (ts - lastTs) / 1000);
    lastTs = ts;

    stepPhysics(dt);
    render();
    rafId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (rafId) return;
    lastTs = 0;
    resizeCanvas();
    if (bodies.length === 0) {
      bodies = makeInitialBodies();
    }
    rafId = requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function bindPointerEvents() {
    canvas.addEventListener('pointerdown', function (e) {
      const p = getPointerPos(e);
      for (let i = bodies.length - 1; i >= 0; i--) {
        const b = bodies[i];
        const hitR = Math.max(b.r, b.halfH * 0.72) + 8;
        const dx = p.x - b.x;
        const dy = p.y - b.y;
        if (dx * dx + dy * dy <= hitR * hitR) {
          dragged = b;
          dragOffset.x = b.x - p.x;
          dragOffset.y = b.y - p.y;
          lastPointer = { x: p.x, y: p.y, t: performance.now() };
          pointerVel = { vx: 0, vy: 0 };
          b.vx = 0;
          b.vy = 0;
          b.vAngle = 0;
          b.grounded = false;
          canvas.setPointerCapture(e.pointerId);
          break;
        }
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!dragged) return;
      const p = getPointerPos(e);
      const now = performance.now();
      const dt = Math.max(0.008, (now - lastPointer.t) / 1000);
      pointerVel.vx = Math.max(-900, Math.min(900, (p.x - lastPointer.x) / dt));
      pointerVel.vy = Math.max(-900, Math.min(900, (p.y - lastPointer.y) / dt));
      lastPointer = { x: p.x, y: p.y, t: now };

      dragged.x = Math.max(dragged.r + 8, Math.min(width - dragged.r - 8, p.x + dragOffset.x));
      dragged.y = Math.max(dragged.halfH + 8, Math.min(groundY() - dragged.halfH, p.y + dragOffset.y));
    });

    function release() {
      if (!dragged) return;
      dragged.vx = pointerVel.vx * (gravityOn ? 0.65 : 0.42);
      dragged.vy = pointerVel.vy * (gravityOn ? 0.65 : 0.42);
      dragged.vAngle = (pointerVel.vx / 260) * (dragged.kind === 'human' ? 0.5 : 1.5);
      dragged = null;
    }

    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  function init() {
    canvas = document.getElementById('ch3-canvas');
    arena = document.getElementById('ch3-arena');
    if (!canvas || !arena) return;
    ctx = canvas.getContext('2d');

    els.toggle = document.getElementById('ch3-gravity-toggle');
    els.statusPill = document.getElementById('ch3-status-pill');
    els.statusText = document.getElementById('ch3-status-text');
    els.banner = document.getElementById('ch3-zerog-banner');
    els.switchCaption = document.getElementById('ch3-switch-caption');
    els.liveNote = document.getElementById('ch3-live-note');
    els.tossBtn = document.getElementById('ch3-toss-btn');
    els.resetBtn = document.getElementById('ch3-reset-btn');

    if (els.toggle) {
      els.toggle.addEventListener('click', function () {
        setGravity(!gravityOn);
      });
    }
    if (els.tossBtn) {
      els.tossBtn.addEventListener('click', givePush);
    }
    if (els.resetBtn) {
      els.resetBtn.addEventListener('click', function () {
        resizeCanvas();
        bodies = makeInitialBodies();
        if (!gravityOn) setGravity(true);
      });
    }

    bindPointerEvents();
    window.addEventListener('resize', resizeCanvas);

    global.CoconutRouter.registerChapter('page-3', {
      onEnter: function () {
        startLoop();
      },
      onLeave: function () {
        stopLoop();
      }
    });
  }

  global.CoconutCh3 = { init: init };
})(window);
