// Interactive Tutorial, Reactive Keycaps & Device-Aware Controls Reference
(() => {
  const $ = id => document.getElementById(id);
  const STORAGE_KEY = 'cgTutorialDone';

  let active = false;
  let step = 0;
  let progress = 0;
  let completeTimer = 0;
  let lastTick = performance.now();
  let isTouch = false;
  let lastRefTouch = null;

  const touchQuery = matchMedia('(pointer:coarse),(max-height:560px),(max-width:850px)');
  const checkTouch = () => touchQuery.matches;

  const STEPS = [
    {
      id: 'gas',
      desktop: {
        title: 'Sal de la parrilla',
        desc: 'Mantén W o la flecha arriba para acelerar el auto.',
        keys: ['W', '↑'],
      },
      touch: {
        title: 'Sal de la parrilla',
        desc: 'Mantén presionado el pedal GAS a la derecha para acelerar.',
        keys: ['PEDAL GAS'],
        spot: ['throttle'],
      },
    },
    {
      id: 'steer',
      desktop: {
        title: 'Traza las curvas',
        desc: 'Gira con A / D o ← / →. Arrastra el ratón para rotar la cámara.',
        keys: ['A', 'D', '←', '→'],
      },
      touch: {
        title: 'Traza las curvas',
        desc: 'Desliza el volante izquierdo (o arrastra sobre el freno) para girar.',
        keys: ['VOLANTE'],
        spot: ['stick'],
      },
    },
    {
      id: 'brake',
      desktop: {
        title: 'Freno y derrape',
        desc: 'Curva cerrada: suelta W y pulsa S + A o S + D a la vez. Espacio activa el freno de mano.',
        keys: ['S', '↓', 'ESPACIO'],
      },
      touch: {
        title: 'Freno y derrape',
        desc: 'Curva cerrada: suelta el gas, pulsa el freno y desliza ese dedo hacia el giro. Suelta al salir.',
        keys: ['FRENO / R', 'MANO'],
        spot: ['stop', 'drift'],
      },
    },
    {
      id: 'cam',
      desktop: {
        title: 'Cámara y atajos',
        desc: 'Pulsa C para vista de capó, mantén V para mirar atrás, 1–5 para clima, R para reiniciar y ESC para pausa.',
        keys: ['C', '1–5', 'R', 'ESC'],
        button: '¡Listo, a correr!',
      },
      touch: {
        title: 'Cámara y ajustes',
        desc: 'Usa Cámara arriba para vista de capó, ↻ para reiniciar y ☰ para clima y sensibilidad.',
        keys: ['CÁMARA', '↻', '☰'],
        spot: ['cam'],
        button: '¡Listo, a correr!',
      },
    },
  ];

  function clearSpotlights() {
    document.querySelectorAll('.tut-highlight').forEach(el => el.classList.remove('tut-highlight'));
  }

  function setSpotlights(ids = []) {
    clearSpotlights();
    for (const id of ids) {
      const el = $(id);
      if (el) el.classList.add('tut-highlight');
    }
  }

  function renderStep() {
    const box = $('tutorial');
    if (!box) return;
    isTouch = checkTouch();

    if (!active) {
      box.hidden = true;
      clearSpotlights();
      return;
    }

    box.hidden = false;
    box.classList.remove('tut-complete');

    if (step >= STEPS.length) {
      box.classList.add('tut-complete');
      $('tutStepNum').textContent = 'LISTO';
      $('tutTitle').textContent = '¡A por el récord!';
      $('tutDesc').textContent = 'Completa tu primera vuelta limpia para registrar tu mejor tiempo.';
      $('tutKeys').innerHTML = '';
      $('tutFill').style.width = '100%';
      setSpotlights([]);
      renderDots(STEPS.length);
      return;
    }

    const cfg = isTouch ? STEPS[step].touch : STEPS[step].desktop;
    $('tutStepNum').textContent = `0${step + 1} / 0${STEPS.length}`;
    $('tutTitle').textContent = cfg.title;
    $('tutDesc').textContent = cfg.desc;
    $('tutFill').style.width = `${Math.round(progress * 100)}%`;

    const keysEl = $('tutKeys');
    keysEl.innerHTML = cfg.keys
      .map(k => `<span class="tut-key" data-tut-key="${k}">${k}</span>`)
      .join('');

    if (cfg.button) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tut-action-btn';
      btn.textContent = cfg.button;
      btn.onclick = finishTutorial;
      keysEl.appendChild(btn);
    }

    setSpotlights(cfg.spot || []);
    renderDots(step);
  }

  function renderDots(current) {
    const dots = $('tutDots');
    if (!dots) return;
    dots.innerHTML = STEPS.map((_, i) => {
      const cls = i < current ? 'done' : i === current ? 'current' : '';
      return `<i class="${cls}"></i>`;
    }).join('');
  }

  function markDone() {
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch {}
  }

  function finishTutorial() {
    step = STEPS.length;
    progress = 1;
    completeTimer = 2.4;
    markDone();
    renderStep();
  }

  function skipTutorial() {
    active = false;
    markDone();
    renderStep();
  }

  function startTutorial(force = false) {
    let alreadyDone = false;
    try { alreadyDone = localStorage.getItem(STORAGE_KEY) === '1'; } catch {}
    if (!force && alreadyDone) return;
    active = true;
    step = 0;
    progress = 0;
    completeTimer = 0;
    lastTick = performance.now();
    renderStep();
  }

  function updateControlsRef(force = false) {
    const ref = $('ctrlRef');
    if (!ref) return;
    const touch = checkTouch();
    if (!force && touch === lastRefTouch) return;
    lastRefTouch = touch;

    const rows = touch
      ? [
          ['Acelerar', 'Pedal derecho (GAS)'],
          ['Girar', 'Desliza el volante o el freno'],
          ['Freno y reversa', 'Mantén FRENO / R'],
          ['Launch Control (1 uso)', 'Botón morado LAUNCH (2.5s)'],
          ['Cámara / Reiniciar', 'Barra superior / ↻'],
        ]
      : [
          ['Conducir', 'W A S D  o  ↑ ↓ ← →'],
          ['Launch Control (1 uso)', 'L o Shift (2.5s)'],
          ['Freno de mano', 'Espacio'],
          ['Cámara (Capó)', 'C'],
          ['Mirar alrededor', 'Arrastrar ratón'],
          ['Clima / Pausa', '1–5  ·  ESC  ·  M Audio  ·  R Reiniciar'],
        ];

    ref.innerHTML =
      `<strong>${touch ? 'Controles táctiles' : 'Controles de teclado'}</strong>` +
      rows
        .map(([label, val]) => `<div class="ctrl-ref-row"><span>${label}</span><span>${val}</span></div>`)
        .join('');
  }

  // Reactive Desktop Keycaps
  const KEY_MAP = {
    KeyW: 'W', ArrowUp: 'W',
    KeyA: 'A', ArrowLeft: 'A',
    KeyS: 'S', ArrowDown: 'S',
    KeyD: 'D', ArrowRight: 'D',
    Space: 'SPACE',
    ShiftLeft: 'SHIFT', ShiftRight: 'SHIFT', KeyL: 'SHIFT',
    KeyC: 'C',
    KeyR: 'R',
    KeyM: 'M',
    Escape: 'ESC',
    Digit1: '1-5', Digit2: '1-5', Digit3: '1-5', Digit4: '1-5', Digit5: '1-5',
  };

  function setKeyState(code, on) {
    const k = KEY_MAP[code];
    if (!k) return;
    document.querySelectorAll(`#controlsHud kbd[data-k="${k}"]`).forEach(el => {
      el.classList.toggle('on', on);
    });
  }

  addEventListener('keydown', e => {
    setKeyState(e.code, true);
    if (e.code === 'KeyH' && !e.repeat) {
      const hud = $('controlsHud');
      if (hud && !document.body.classList.contains('lobby')) {
        hud.classList.toggle('collapsed');
      }
    }
    if (active && step === 3 && e.code === 'KeyC' && !e.repeat) {
      finishTutorial();
    }
  });

  addEventListener('keyup', e => setKeyState(e.code, false));
  addEventListener('blur', () => {
    document.querySelectorAll('#controlsHud kbd.on').forEach(el => el.classList.remove('on'));
  });

  // Wire UI buttons once DOM is ready
  function initBindings() {
    const skipBtn = $('tutSkip');
    if (skipBtn) skipBtn.onclick = skipTutorial;

    const ctrlToggle = $('ctrlToggle');
    if (ctrlToggle) {
      ctrlToggle.onclick = () => $('controlsHud')?.classList.toggle('collapsed');
    }

    const tutBtn = $('tutBtn');
    if (tutBtn) {
      tutBtn.onclick = () => window.cgTutorial.replay();
    }

    const replayBtn = $('replayTut');
    if (replayBtn) {
      replayBtn.onclick = () => {
        const doneBtn = $('done');
        if (doneBtn) doneBtn.click();
        window.cgTutorial.replay();
      };
    }

    // Settings sub-menu tabs
    const tabs = document.querySelectorAll('#optTabs [data-tab]');
    const panes = document.querySelectorAll('#options .opt-pane[data-pane]');
    tabs.forEach(tab => {
      tab.onclick = () => {
        const name = tab.dataset.tab;
        tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
        panes.forEach(p => {
          const on = p.dataset.pane === name;
          p.hidden = !on;
          p.classList.toggle('active', on);
        });
      };
    });

    // Sensitivity presets & live slider sync
    const sens = $('sens');
    const presets = document.querySelectorAll('#sensPresets [data-sens]');
    function syncPresets() {
      if (!sens) return;
      const val = Number(sens.value);
      const min = Number(sens.min || 55), max = Number(sens.max || 145);
      sens.style.setProperty('--val', `${Math.round(((val - min) / (max - min)) * 100)}%`);
      presets.forEach(btn => {
        btn.classList.toggle('active', Math.abs(Number(btn.dataset.sens) - val) <= 4);
      });
    }
    if (sens) {
      sens.addEventListener('input', syncPresets);
      presets.forEach(btn => {
        btn.onclick = () => {
          sens.value = btn.dataset.sens;
          sens.dispatchEvent(new Event('input', { bubbles: true }));
        };
      });
      syncPresets();
    }

    updateControlsRef(true);
    addEventListener('resize', () => updateControlsRef(false));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBindings);
  } else {
    initBindings();
  }

  window.cgTutorial = {
    onStart() {
      updateControlsRef(true);
      startTutorial(false);
    },
    onLobby() {
      active = false;
      renderStep();
    },
    onReset() {
      if (active && step < STEPS.length) {
        renderStep();
      }
    },
    onPause(paused) {
      if (paused) updateControlsRef(true);
      if (active) {
        const box = $('tutorial');
        if (box) box.hidden = paused;
        if (paused) clearSpotlights();
        else renderStep();
      }
    },
    replay() {
      startTutorial(true);
    },
    isActive() {
      return active;
    },
    update(state) {
      const now = performance.now();
      const dt = Math.min(0.1, (now - lastTick) / 1000);
      lastTick = now;

      if (!active || state.lobby || state.paused) return;

      if (checkTouch() !== isTouch) {
        renderStep();
      }

      if (step >= STEPS.length) {
        completeTimer -= dt;
        if (completeTimer <= 0) {
          active = false;
          renderStep();
        }
        return;
      }

      let inc = 0;
      if (step === 0 && (state.gas || state.speedKph > 14)) {
        inc = dt * 1.45;
      } else if (step === 1 && Math.abs(state.turn) > 0.15) {
        inc = dt * 1.65;
      } else if (step === 2 && (state.back || state.hand)) {
        inc = dt * 2.1;
      } else if (step === 3) {
        inc = dt * 0.16;
      }

      if (inc > 0) {
        progress = Math.min(1, progress + inc);
        const fill = $('tutFill');
        if (fill) fill.style.width = `${Math.round(progress * 100)}%`;

        if (progress >= 1) {
          if (step === 3) {
            finishTutorial();
          } else {
            step++;
            progress = 0;
            renderStep();
          }
        }
      }
    },
  };
})();
