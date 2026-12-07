(() => {
  for (const explorer of document.querySelectorAll('[data-portfolio-explorer]')) {
    const controls = explorer.querySelector('[data-explorer-controls]');
    const buttons = [...controls.querySelectorAll('button[data-show]')];
    const panels = [...explorer.querySelectorAll('[data-explorer-panel]')];

    const play = controls.querySelector('[data-play-sequence]');
    let sequenceTimer;
    let sequenceIndex = 0;

    function select(button) {
      explorer.dataset.state = button.dataset.show;
      for (const control of buttons) control.setAttribute('aria-pressed', String(control === button));
      for (const panel of panels) panel.hidden = panel.id !== button.dataset.show;
    }

    function stopSequence() {
      clearTimeout(sequenceTimer);
      if (play) play.textContent = 'Play sequence';
    }

    function playStep() {
      select(buttons[sequenceIndex++]);
      if (sequenceIndex === buttons.length) {
        stopSequence();
      } else {
        sequenceTimer = setTimeout(playStep, 1250);
      }
    }

    controls.addEventListener('click', event => {
      const button = event.target.closest('button[data-show]');
      if (button) {
        stopSequence();
        select(button);
      }
      if (play && event.target.closest('[data-play-sequence]') === play) {
        if (play.textContent === 'Pause') {
          stopSequence();
        } else {
          sequenceIndex = 0;
          play.textContent = 'Pause';
          playStep();
        }
      }
    });
    select(buttons[0]);
    controls.hidden = false;
  }

  for (const consolePanel of document.querySelectorAll('[data-robot-console]')) {
    const controls = consolePanel.querySelector('[data-robot-controls]');
    const screen = consolePanel.querySelector('[data-robot-status]');
    const stage = consolePanel.querySelector('[data-robot-stage]');
    const rows = [...consolePanel.querySelectorAll('[data-track]')];
    let selected = 0;
    let dancing = false;

    controls.addEventListener('click', event => {
      const button = event.target.closest('button[data-gesture]');
      if (!button) return;
      const gesture = button.dataset.gesture;
      if (gesture === 'touch') dancing = true;
      if (gesture === 'previous') selected = (selected + rows.length - 1) % rows.length;
      if (gesture === 'next') selected = (selected + 1) % rows.length;
      if (gesture === 'shuffle') {
        const pair = Math.floor(selected / 2);
        const candidates = rows.map((_, index) => index).filter(index => Math.floor(index / 2) !== pair);
        selected = candidates[Math.floor(Math.random() * candidates.length)];
      }

      for (const row of rows) row.classList.toggle('robot-track-selected', row === rows[selected]);
      const name = rows[selected].querySelector('[data-routine]').textContent;
      const track = rows[selected].dataset.track;
      const output = dancing ? 'Audio and choreography active' : 'Audio active · touch to enable choreography';
      screen.textContent = `Track ${track} · ${name}. ${output}.`;
      if (stage) {
        stage.style.setProperty('--robot-tempo', `${[950, 620, 870, 1100, 1000, 730][selected]}ms`);
        stage.classList.remove('portfolio-robot-in-motion');
        if (dancing) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => stage.classList.add('portfolio-robot-in-motion'));
          });
        }
      }
    });
    controls.hidden = false;
  }
  for (const demo of document.querySelectorAll('[data-aac-demo]')) {
    const controls = demo.querySelector('[data-aac-controls]');
    const current = demo.querySelector('[data-aac-current]');
    const response = demo.querySelector('[data-aac-response]');
    const buttons = [...controls.querySelectorAll('[data-aac-tone]')];
    const tones = {
      neutral: { name: 'Neutral', reply: 'Great. I’ll send you a few options.' },
      excited: { name: 'Excited', reply: 'I love that you’re excited too. Let’s pick something!' },
      thoughtful: { name: 'Thoughtful', reply: 'We can take a minute to think about what we’d like to try.' }
    };
    let selected = buttons[0];
    let playback;
    let turn = 0;

    controls.addEventListener('click', event => {
      const choice = event.target.closest('[data-aac-tone]');
      if (choice) {
        selected = choice;
        current.textContent = tones[selected.dataset.aacTone].name;
        for (const button of buttons) button.setAttribute('aria-pressed', String(button === choice));
        ++turn;
        response.replaceChildren();
        playback?.pause();
        return;
      }
      if (!event.target.closest('[data-aac-speak]')) return;

      const tone = tones[selected.dataset.aacTone];
      const active = ++turn;
      playback?.pause();
      playback = new Audio(selected.dataset.aacClip);
      function showReply(error) {
        if (active !== turn) return;
        const reply = document.createElement('div');
        reply.className = 'portfolio-message';
        const speaker = document.createElement('span');
        speaker.className = 'portfolio-message-speaker';
        speaker.textContent = 'Possible partner response';
        const text = document.createElement('p');
        text.textContent = tone.reply;
        reply.append(speaker, text);
        response.replaceChildren(reply);
        if (error) {
          const notice = document.createElement('p');
          notice.textContent = 'The audio clip could not play. Try Speak again.';
          response.prepend(notice);
        }
      }

      playback.addEventListener('ended', () => showReply(false), { once: true });
      playback.addEventListener('error', () => showReply(true), { once: true });
      response.textContent = 'Speaking…';
      playback.play().catch(() => showReply(true));
    });
    controls.hidden = false;
  }
})();

(() => {
  const demo = document.getElementById('voice-morph-demo');
  if (!demo) return;

  const el = id => document.getElementById(id);
  const map = el('voice-morph-map');
  const slider = el('vm-weight');
  const initial = { a: {x: 18, y: 65}, b: {x: 82, y: 35} };
  const points = { a: {...initial.a}, b: {...initial.b} };
  let pinned = null;
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const rounded = value => Number(value.toFixed(1));
  const pointAt = percent => {
    const t = percent / 100;
    return {
      x: (1 - t) * points.a.x + t * points.b.x,
      y: (1 - t) * points.a.y + t * points.b.y
    };
  };

  function place(id, point) {
    el(id).style.left = point.x + '%';
    el(id).style.top = point.y + '%';
  }

  function render() {
    const weight = Number(slider.value);
    const source = rounded(100 - weight);
    place('vm-a', points.a);
    place('vm-b', points.b);
    place('vm-mix-dot', pointAt(weight));
    el('vm-mix-dot').hidden = weight === 0 || weight === 100;
    const path = el('vm-track');
    for (const [key, value] of Object.entries({x1: points.a.x, y1: points.a.y, x2: points.b.x, y2: points.b.y})) {
      path.setAttribute(key, value + '%');
    }
    el('vm-value').textContent = weight + '%';
    const coefficient = percent => (percent / 100).toFixed(percent % 1 ? 3 : 2);
    el('vm-equation').textContent = 'C = ' + coefficient(source) + ' × A + ' + coefficient(weight) + ' × B';
    slider.setAttribute('aria-valuetext', weight + '% target, ' + source + '% source');

    const compare = el('vm-compare');
    compare.hidden = pinned === null;
    el('vm-pinned').hidden = pinned === null || pinned === weight || pinned === 0 || pinned === 100;
    if (pinned !== null) {
      place('vm-pinned', pointAt(pinned));
      const difference = rounded(Math.abs(weight - pinned));
      const message = difference === 0 ? 'current mix matches' :
        difference + ' points ' + (weight > pinned ? 'more' : 'less') + ' target in C';
      const text = 'Pinned: ' + pinned + '% target · ' + message;
      if (compare.textContent !== text) compare.textContent = text;
    }
  }

  function move(key, x, y) {
    points[key] = {x: clamp(x, 7, 93), y: clamp(y, 13, 87)};
    render();
  }

  for (const key of ['a', 'b']) {
    const handle = el('vm-' + key);
    handle.addEventListener('pointerdown', event => {
      if (event.button === 0) handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (!handle.hasPointerCapture(event.pointerId)) return;
      const box = map.getBoundingClientRect();
      move(key, 100 * (event.clientX - box.left) / box.width, 100 * (event.clientY - box.top) / box.height);
    });
    handle.addEventListener('keydown', event => {
      const offset = {ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2]}[event.key];
      if (!offset) return;
      event.preventDefault();
      move(key, points[key].x + offset[0], points[key].y + offset[1]);
    });
  }

  slider.addEventListener('input', render);
  el('vm-estimate').addEventListener('click', () => { slider.value = 35.2; render(); });
  el('vm-pin').addEventListener('click', () => { pinned = Number(slider.value); render(); });
  el('vm-reset').addEventListener('click', () => {
    points.a = {...initial.a};
    points.b = {...initial.b};
    pinned = null;
    slider.value = 35;
    render();
  });
  render();
})();
