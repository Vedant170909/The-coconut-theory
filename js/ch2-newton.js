/* ============================================================================
   Chapter 2 — What If Newton Sat Under a Coconut Tree?
   Choreographed 7-scene hand-drawn storybook sequence + replay/beat scrub
   ============================================================================ */

(function (global) {
  'use strict';

  const BEATS = [
    {
      delay: 1900,
      caption: 'Scene 1 · Woolsthorpe Manor, 1666. Everyone knows the apple tree…'
    },
    {
      delay: 2000,
      caption: 'Scene 2 · POOF! Let’s swap it for a coconut tree instead.'
    },
    {
      delay: 1850,
      caption: 'Scene 3 · Young Isaac Newton takes a peaceful seat in the shade.'
    },
    {
      delay: 1950,
      caption: 'Scene 4 · BONK! A falling coconut interrupts his afternoon nap!'
    },
    {
      delay: 2600,
      caption: 'Scene 5 · Dizzy with stars, Newton rubs his head — then tips flat onto the grass to think…'
    },
    {
      delay: 2300,
      caption: 'Scene 6 · His notebook appears and flips open: notes on falling things!'
    },
    {
      delay: 0,
      caption: 'Scene 7 · Another coconut drops! One huge question changes history.'
    }
  ];

  let timers = [];
  let svgEls = {};
  let uiEls = {};
  let currentBeat = 0;

  function clearTimers() {
    timers.forEach(function (t) { clearTimeout(t); });
    timers = [];
  }

  function later(fn, ms) {
    const id = setTimeout(fn, ms);
    timers.push(id);
    return id;
  }

  function setBeatUI(idx) {
    currentBeat = idx;
    if (uiEls.caption && BEATS[idx]) {
      uiEls.caption.textContent = BEATS[idx].caption;
    }
    if (uiEls.beatDots) {
      uiEls.beatDots.forEach(function (dot, i) {
        dot.classList.toggle('is-current', i === idx);
        dot.classList.toggle('is-done', i < idx);
      });
    }
  }

  function setOpacity(el, v) {
    if (el) el.setAttribute('opacity', String(v));
  }

  function applyBeat(idx, animateTransitions) {
    setBeatUI(idx);

    // Reset baseline visibility cleanly so jumping to ANY beat looks exact!
    const apple = svgEls.appleTree;
    const coconut = svgEls.coconutTree;
    const cloud = svgEls.eraserCloud;
    const newton = svgEls.newtonGroup;
    const newtonBody = svgEls.newtonBody;
    const wig = svgEls.wig;
    const armRub = svgEls.armRub;
    const eyes = svgEls.eyes;
    const mouth = svgEls.mouth;
    const stars = svgEls.stars;
    const bonk = svgEls.bonk;
    const speech = svgEls.speech;
    const fall1 = svgEls.fall1;
    const fall2 = svgEls.fall2;
    const book = svgEls.bookGroup;
    const cover = svgEls.bookCover;
    const wApple = svgEls.wordApple;
    const strike = svgEls.appleStrike;
    const wCoco = svgEls.wordCoconut;
    const focus = svgEls.focusRing;

    if (!apple) return;

    // Default clean state
    setOpacity(cloud, 0);
    setOpacity(bonk, 0);
    setOpacity(stars, 0);
    stars.classList.remove('is-spinning');
    setOpacity(speech, 0);
    setOpacity(fall1, 0);
    setOpacity(fall2, 0);
    setOpacity(armRub, 0);
    setOpacity(focus, 0);
    wig.style.transform = 'translateY(0)';
    newtonBody.style.transform = 'translate(0px, 0px) rotate(0deg)';
    mouth.setAttribute('d', 'M432 325 Q 437 329 442 324');
    eyes.innerHTML = '<circle cx="431" cy="313" r="2.2" fill="#111111"/><circle cx="441" cy="313" r="2.2" fill="#111111"/>';
    cover.style.transform = 'scaleX(1)';
    wCoco.style.transform = 'translate(0px, -10px)';
    fall1.style.transform = 'translate(426px, 178px) rotate(0deg)';
    fall2.style.transform = 'translate(216px, 178px) rotate(0deg)';

    if (uiEls.questionOverlay) {
      uiEls.questionOverlay.classList.toggle('is-visible', idx >= 6);
    }

    if (idx === 0) {
      setOpacity(apple, 1);
      setOpacity(coconut, 0);
      setOpacity(newton, 0);
      setOpacity(book, 0);
      setOpacity(wApple, 1);
      setOpacity(strike, 0);
      setOpacity(wCoco, 0);
    } else if (idx === 1) {
      setOpacity(wApple, 1);
      setOpacity(strike, 1);
      setOpacity(newton, 0);
      setOpacity(book, 0);
      if (animateTransitions) {
        setOpacity(cloud, 1);
        cloud.style.transform = 'scale(1.06)';
        later(function () {
          setOpacity(apple, 0);
          setOpacity(coconut, 1);
          setOpacity(wCoco, 1);
          wCoco.style.transform = 'translate(0px, 0px)';
        }, 280);
        later(function () {
          setOpacity(cloud, 0);
        }, 680);
      } else {
        setOpacity(apple, 0);
        setOpacity(coconut, 1);
        setOpacity(wCoco, 1);
        wCoco.style.transform = 'translate(0px, 0px)';
      }
    } else if (idx === 2) {
      setOpacity(apple, 0);
      setOpacity(coconut, 1);
      setOpacity(newton, 1);
      setOpacity(book, 0);
      setOpacity(wApple, 1);
      setOpacity(strike, 1);
      setOpacity(wCoco, 1);
      wCoco.style.transform = 'translate(0px, 0px)';
    } else if (idx === 3) {
      setOpacity(apple, 0);
      setOpacity(coconut, 1);
      setOpacity(newton, 1);
      setOpacity(book, 0);
      setOpacity(wApple, 0.45);
      setOpacity(strike, 1);
      setOpacity(wCoco, 1);
      wCoco.style.transform = 'translate(0px, 0px)';

      setOpacity(fall1, 1);
      const dropImpact = function () {
        fall1.style.transform = 'translate(426px, 286px) rotate(-18deg)';
        later(function () {
          setOpacity(bonk, 1);
          wig.style.transform = 'translateY(-14px) rotate(-8deg)';
          eyes.innerHTML = '<text x="427" y="317" fill="#111" font-size="11" font-weight="900">X</text><text x="437" y="317" fill="#111" font-size="11" font-weight="900">X</text>';
          mouth.setAttribute('d', 'M433 326 A 4.5 4.5 0 1 0 441 326 A 4.5 4.5 0 1 0 433 326');
          later(function () {
            fall1.style.transform = 'translate(486px, 395px) rotate(35deg)';
            setOpacity(bonk, 0);
            wig.style.transform = 'translateY(0)';
            setOpacity(stars, 1);
            stars.classList.add('is-spinning');
            setOpacity(armRub, 1);
          }, 520);
        }, animateTransitions ? 380 : 0);
      };

      if (animateTransitions) {
        later(dropImpact, 120);
      } else {
        dropImpact();
      }
    } else if (idx === 4) {
      setOpacity(apple, 0);
      setOpacity(coconut, 1);
      setOpacity(newton, 1);
      setOpacity(book, 0);
      setOpacity(wApple, 0);
      setOpacity(wCoco, 0);
      setOpacity(fall1, 1);
      fall1.style.transform = 'translate(486px, 395px) rotate(35deg)';
      setOpacity(stars, 1);
      stars.classList.add('is-spinning');
      setOpacity(armRub, 1);
      svgEls.speechText1.textContent = 'Ow! Way heavier than';
      svgEls.speechText2.textContent = 'an apple…';
      setOpacity(speech, 1);

      const lieDown = function () {
        setOpacity(armRub, 0);
        // Humorously tip Newton flat onto the grass!
        newtonBody.style.transform = 'translate(32px, -4px) rotate(-84deg)';
        eyes.innerHTML = '<circle cx="431" cy="313" r="2.2" fill="#111111"/><circle cx="441" cy="313" r="2.2" fill="#111111"/>';
        mouth.setAttribute('d', 'M433 324 Q 437 328 442 324');
        svgEls.speechText1.textContent = 'Actually… wait a second.';
        svgEls.speechText2.textContent = 'Hypothesis incoming!';
      };

      if (animateTransitions) {
        later(lieDown, 850);
      } else {
        lieDown();
      }
    } else if (idx === 5) {
      setOpacity(apple, 0);
      setOpacity(coconut, 1);
      setOpacity(newton, 1);
      setOpacity(wApple, 0);
      setOpacity(wCoco, 0);
      setOpacity(fall1, 1);
      fall1.style.transform = 'translate(486px, 395px) rotate(35deg)';
      newtonBody.style.transform = 'translate(32px, -4px) rotate(-84deg)';
      setOpacity(book, 1);

      // Animate book cover flipping open cleanly
      if (animateTransitions) {
        cover.style.transform = 'scaleX(1)';
        later(function () {
          cover.style.transform = 'scaleX(-0.98)';
        }, 420);
        later(function () {
          setOpacity(cover, 0);
        }, 980);
      } else {
        cover.style.transform = 'scaleX(-0.98)';
        setOpacity(cover, 0);
      }
    } else if (idx >= 6) {
      setOpacity(apple, 0);
      setOpacity(coconut, 1);
      setOpacity(newton, 1);
      setOpacity(wApple, 0);
      setOpacity(wCoco, 0);
      setOpacity(fall1, 1);
      fall1.style.transform = 'translate(486px, 395px) rotate(35deg)';
      newtonBody.style.transform = 'translate(32px, -4px) rotate(-84deg)';
      setOpacity(book, 1);
      cover.style.transform = 'scaleX(-0.98)';
      setOpacity(cover, 0);
      setOpacity(focus, 1);
      setOpacity(fall2, 1);

      if (animateTransitions) {
        fall2.style.transform = 'translate(216px, 178px) rotate(0deg)';
        later(function () {
          fall2.style.transform = 'translate(216px, 394px) rotate(-14deg)';
        }, 180);
      } else {
        fall2.style.transform = 'translate(216px, 394px) rotate(-14deg)';
      }
    }
  }

  function playFrom(startIdx) {
    clearTimers();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      applyBeat(6, false);
      return;
    }

    let elapsed = 0;
    for (let i = startIdx; i < BEATS.length; i++) {
      (function (beatIdx, wait) {
        if (wait === 0) {
          applyBeat(beatIdx, true);
        } else {
          later(function () {
            applyBeat(beatIdx, true);
          }, wait);
        }
      })(i, elapsed);
      elapsed += BEATS[i].delay;
    }
  }

  function cacheElements() {
    svgEls = {
      appleTree: document.getElementById('s2-apple-tree'),
      coconutTree: document.getElementById('s2-coconut-tree'),
      eraserCloud: document.getElementById('s2-eraser-cloud'),
      newtonGroup: document.getElementById('s2-newton-group'),
      newtonBody: document.getElementById('s2-newton-body'),
      wig: document.getElementById('s2-newton-wig'),
      armRub: document.getElementById('s2-newton-arm-rub'),
      eyes: document.getElementById('s2-newton-eyes'),
      mouth: document.getElementById('s2-newton-mouth'),
      stars: document.getElementById('s2-stars'),
      bonk: document.getElementById('s2-bonk'),
      speech: document.getElementById('s2-speech'),
      speechText1: document.getElementById('s2-speech-text'),
      speechText2: document.getElementById('s2-speech-text2'),
      fall1: document.getElementById('s2-falling-coconut'),
      fall2: document.getElementById('s2-second-coconut'),
      bookGroup: document.getElementById('s2-book-group'),
      bookCover: document.getElementById('s2-book-cover'),
      wordApple: document.getElementById('s2-word-apple'),
      appleStrike: document.getElementById('s2-apple-strike'),
      wordCoconut: document.getElementById('s2-word-coconut'),
      focusRing: document.getElementById('s2-focus-ring')
    };
  }

  function init() {
    const wrap = document.getElementById('ch2-stage-wrap');
    if (wrap) {
      wrap.innerHTML = global.CoconutArt.buildCh2SceneSVG();
    }
    cacheElements();

    uiEls = {
      caption: document.getElementById('ch2-caption'),
      replay: document.getElementById('ch2-replay-btn'),
      skip: document.getElementById('ch2-skip-btn'),
      questionOverlay: document.getElementById('ch2-question-overlay'),
      questionBtn: document.getElementById('ch2-question-btn'),
      beatDots: Array.from(document.querySelectorAll('.beat-dot'))
    };

    if (uiEls.replay) {
      uiEls.replay.addEventListener('click', function () {
        playFrom(0);
      });
    }

    if (uiEls.skip) {
      uiEls.skip.addEventListener('click', function () {
        clearTimers();
        applyBeat(6, true);
      });
    }

    if (uiEls.questionBtn) {
      uiEls.questionBtn.addEventListener('click', function () {
        global.CoconutRouter.goTo('page-3');
      });
    }

    uiEls.beatDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        clearTimers();
        const idx = parseInt(dot.dataset.beat, 10);
        applyBeat(idx, true);
      });
    });

    global.CoconutRouter.registerChapter('page-2', {
      onEnter: function () {
        playFrom(0);
      },
      onLeave: function () {
        clearTimers();
      }
    });
  }

  global.CoconutCh2 = { init: init };
})(window);
