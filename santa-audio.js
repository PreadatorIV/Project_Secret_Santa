
(function () {
  let audioContext;
  let soundEnabled = true;

  function unlockAudio() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }
  }

  function tone(frequency, duration, type = "sine", volume = 0.12, delay = 0) {
    if (!soundEnabled) return;
    unlockAudio();
    if (!audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + delay;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  const sounds = {
    click() {
      tone(650, 0.08, "sine", 0.07);
    },

    login() {
      tone(523, 0.18, "sine", 0.12, 0);
      tone(659, 0.18, "sine", 0.12, 0.15);
      tone(784, 0.35, "sine", 0.14, 0.3);
    },

    correct() {
      tone(659, 0.15, "sine", 0.12);
      tone(880, 0.3, "sine", 0.12, 0.13);
    },

    match() {
      tone(740, 0.12, "triangle", 0.10);
      tone(988, 0.16, "triangle", 0.10, 0.09);
    },

    combo() {
      tone(523, 0.14, "triangle", 0.10);
      tone(659, 0.14, "triangle", 0.10, 0.12);
      tone(784, 0.14, "triangle", 0.10, 0.24);
      tone(1047, 0.3, "triangle", 0.12, 0.36);
    },

    discover() {
      tone(880, 0.15, "sine", 0.10);
      tone(1175, 0.25, "sine", 0.12, 0.13);
    },

    hint() {
      tone(440, 0.12, "sine", 0.08);
      tone(660, 0.18, "sine", 0.08, 0.12);
    },

    place() {
      tone(420, 0.07, "triangle", 0.08);
      tone(620, 0.10, "triangle", 0.08, 0.07);
    },

    victory() {
      tone(523, 0.22, "triangle", 0.12, 0);
      tone(659, 0.22, "triangle", 0.12, 0.2);
      tone(784, 0.22, "triangle", 0.12, 0.4);
      tone(1047, 0.55, "triangle", 0.14, 0.6);
    },

    reveal() {
      tone(392, 0.35, "sine", 0.12, 0);
      tone(523, 0.35, "sine", 0.12, 0.3);
      tone(659, 0.35, "sine", 0.12, 0.6);
      tone(784, 0.7, "sine", 0.14, 0.9);
    }
  };

  function play(name) {
    if (!soundEnabled || !sounds[name]) return;
    unlockAudio();
    sounds[name]();
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    updateButton();

    if (soundEnabled) {
      unlockAudio();
      play("correct");
    }
  }

  function updateButton() {
    const button = document.getElementById("santaSoundToggle");
    if (button) {
      button.textContent = soundEnabled ? "🔊 SOUND ON" : "🔇 SOUND OFF";
    }
  }

  function createButton() {
    if (document.getElementById("santaSoundToggle")) return;

    const button = document.createElement("button");
    button.id = "santaSoundToggle";
    button.textContent = "🔊 SOUND ON";

    button.style.cssText = `
      position: fixed;
      top: 12px;
      right: 12px;
      z-index: 99999;
      padding: 10px 14px;
      border: 1px solid #ffd76a;
      border-radius: 22px;
      background: #071426;
      color: #ffd76a;
      font-weight: bold;
      font-size: 12px;
      cursor: pointer;
    `;

    button.addEventListener("click", function () {
      unlockAudio();
      toggleSound();
    });

    document.body.appendChild(button);
  }

  document.addEventListener("DOMContentLoaded", createButton);

  document.addEventListener("pointerdown", unlockAudio, { once: true });

  window.SantaAudio = {
    play,
    toggle: toggleSound,
    unlock: unlockAudio
  };
})();
