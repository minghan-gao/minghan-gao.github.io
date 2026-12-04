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
    const phrase = demo.querySelector('[data-aac-phrase]').textContent.trim();
    const current = demo.querySelector('[data-aac-current]');
    const response = demo.querySelector('[data-aac-response]');
    const buttons = [...controls.querySelectorAll('[data-aac-tone]')];
    const tones = {
      neutral: { name: 'Neutral', pitch: 1, rate: 1, reply: 'Great. I’ll send you a few options.' },
      excited: { name: 'Excited', pitch: 1.3, rate: 1.14, reply: 'I love that you’re excited too. Let’s pick something!' },
      thoughtful: { name: 'Thoughtful', pitch: 0.86, rate: 0.83, reply: 'We can take a minute to think about what we’d like to try.' }
    };
    let selected = 'neutral';
    let turn = 0;

    controls.addEventListener('click', event => {
      const choice = event.target.closest('[data-aac-tone]');
      if (choice) {
        selected = choice.dataset.aacTone;
        current.textContent = tones[selected].name;
        for (const button of buttons) button.setAttribute('aria-pressed', String(button === choice));
        ++turn;
        response.replaceChildren();
        window.speechSynthesis?.cancel();
        return;
      }
      if (!event.target.closest('[data-aac-speak]')) return;

      const tone = tones[selected];
      const active = ++turn;
      function showReply() {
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
      }

      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        showReply();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(phrase);
      utterance.lang = 'en-US';
      utterance.pitch = tone.pitch;
      utterance.rate = tone.rate;
      utterance.onend = showReply;
      utterance.onerror = showReply;
      response.textContent = 'Speaking…';
      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        showReply();
      }
    });
    controls.hidden = false;
  }
})();
