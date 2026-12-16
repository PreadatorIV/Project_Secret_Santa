
(() => {
  let ctx;
  let playing = false;
  let timer = null;
  let nextNote = 0;
  let step = 0;

  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.00, 698.46,
    523.25, 659.25, 783.99, 1046.5,
    880.00, 783.99, 659.25, 587.33
  ];

  function note(freq, start, duration, volume, type) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.3);
    gain.gain.exponentialRampToValueAtTime(
      0.001, start + duration
    );

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.1);
  }

  function scheduleMusic() {
    while (nextNote < ctx.currentTime + 1) {
      const t = nextNote;
      const n = step % melody.length;

      // Soft bell melody
      note(melody[n], t, 2.4, 0.035, "sine");

      // Gentle lower piano-like harmony
      if (step % 4 === 0) {
        const chords = [261.63, 329.63, 392.00, 349.23];
        const chord = chords[Math.floor(step / 4) % 4];

        note(chord, t, 3.5, 0.018, "triangle");
        note(chord * 1.5, t, 3.2, 0.009, "sine");
      }

      nextNote += 0.75;
      step++;
    }
  }

  function updateButton() {
    const button = document.getElementById("santaSoundToggle");
    if (button) {
      button.textContent = playing ? "🔊 MUSIC ON" : "🔇 MUSIC OFF";
    }
  }

  function startMusic() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;

    if (!ctx) ctx = new Audio();

    ctx.resume().then(() => {
      if (playing) return;

      playing = true;
      nextNote = ctx.currentTime + 0.1;
      timer = setInterval(scheduleMusic, 200);
      scheduleMusic();
      updateButton();
    });
  }

  function stopMusic() {
    playing = false;
    if (timer) clearInterval(timer);
    timer = null;

    if (ctx && ctx.state === "running") {
      ctx.suspend();
    }

    updateButton();
  }

  function createButton() {
    if (document.getElementById("santaSoundToggle")) return;

    const button = document.createElement("button");
    button.id = "santaSoundToggle";
    button.textContent = "🔇 MUSIC OFF";

    button.style.cssText = `
      position:fixed;
      top:12px;
      right:12px;
      z-index:99999;
      padding:11px 15px;
      border:1px solid #ffe08a;
      border-radius:25px;
      background:#071426;
      color:#ffe08a;
      font-weight:bold;
      cursor:pointer;
    `;

    button.addEventListener("click", () => {
      if (playing) stopMusic();
      else startMusic();
    });

    document.body.appendChild(button);
  }

  document.addEventListener("DOMContentLoaded", createButton);
  window.SantaMusic = { start: startMusic, stop: stopMusic };
})();
