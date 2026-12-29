// Web Audio API synthesizer with unique sound effects per button and selectable profiles
window.CalcSound = (() => {
  let ctx = null;
  let muted = false;
  let profile = "unique";
  let noiseBuffer = null;

  const MARIMBA_SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];

  const UNIQUE_LABELS = {
    "0": "Boing Grave",
    "1": "Xilofone",
    "2": "Laser Pew",
    "3": "Gota d'Água",
    "4": "Moeda Retrô",
    "5": "Kalimba",
    "6": "Bolha Pop",
    "7": "Sino Cristal",
    "8": "Caixa / Snap",
    "9": "Arpejo Sci-Fi",
    "decimal": "Estalo Vinil",
    "add": "Power-Up +",
    "sub": "Slide Down −",
    "mul": "Triângulo ×",
    "div": "Madeira ÷",
    "percent": "Brilho %",
    "clear": "Whoosh AC",
    "backspace": "Rebobinar ⌫",
    "equals": "Fanfarra =",
    "error": "Alerta Erro"
  };

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (!noiseBuffer && ctx) {
      const length = Math.floor(ctx.sampleRate * 0.12);
      noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
      }
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, startDelay = 0, freqEnd = null) {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime + startDelay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  function playNoise(filterFreq, q, duration, volume, filterType = "bandpass") {
    const ac = ensureContext();
    if (!ac || !noiseBuffer) return;
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ac.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);
    filter.Q.setValueAtTime(q, now);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(now);
    src.stop(now + duration + 0.01);
  }

  function playUnique(keyId) {
    switch (keyId) {
      case "0": // Sub-bass boing
        playTone(150, 0.16, "sine", 0.28, 0, 72);
        playTone(95, 0.12, "triangle", 0.14, 0.04, 185);
        break;
      case "1": // Woodblock xylophone
        playTone(760, 0.075, "triangle", 0.24, 0, 690);
        playNoise(2400, 3.0, 0.02, 0.14);
        break;
      case "2": // Laser pew
        playTone(1450, 0.14, "sawtooth", 0.13, 0, 210);
        break;
      case "3": // Water droplet plop
        playTone(340, 0.09, "sine", 0.26, 0, 920);
        break;
      case "4": // Retro coin ding
        playTone(987.77, 0.065, "square", 0.1, 0);
        playTone(1318.51, 0.16, "square", 0.1, 0.065);
        break;
      case "5": // Kalimba thumb piano
        playTone(440, 0.22, "sine", 0.24);
        playTone(880, 0.1, "triangle", 0.08);
        playNoise(1800, 2.5, 0.018, 0.1);
        break;
      case "6": // Bubble pop
        playTone(260, 0.055, "sine", 0.24, 0, 680);
        playNoise(3200, 2.0, 0.025, 0.12);
        break;
      case "7": // Crystal bell chime
        playTone(1046.5, 0.24, "sine", 0.18);
        playTone(1567.98, 0.18, "sine", 0.1, 0.015);
        break;
      case "8": // Percussive snare / rimshot
        playNoise(1900, 1.0, 0.08, 0.24, "highpass");
        playTone(220, 0.055, "triangle", 0.22, 0, 110);
        break;
      case "9": // Sci-fi mini arpeggio
        playTone(523.25, 0.055, "triangle", 0.16, 0);
        playTone(659.25, 0.055, "triangle", 0.16, 0.045);
        playTone(987.77, 0.08, "sine", 0.16, 0.09);
        break;
      case "decimal": // Vinyl tick
        playNoise(4200, 4.0, 0.02, 0.22);
        playTone(1800, 0.02, "sine", 0.1);
        break;
      case "add": // Rising power-up
        playTone(330, 0.13, "triangle", 0.18, 0, 740);
        break;
      case "sub": // Falling slide
        playTone(680, 0.13, "triangle", 0.18, 0, 260);
        break;
      case "mul": // Metallic triangle ping
        playTone(1760, 0.18, "sine", 0.14);
        playTone(2637, 0.12, "triangle", 0.08);
        break;
      case "div": // Double wood clack
        playTone(580, 0.045, "triangle", 0.2, 0);
        playTone(430, 0.055, "triangle", 0.2, 0.055);
        break;
      case "percent": // Sparkle shimmer
        playTone(1174.66, 0.07, "sine", 0.14, 0);
        playTone(1567.98, 0.07, "sine", 0.14, 0.04);
        playTone(2093.0, 0.1, "sine", 0.12, 0.08);
        break;
      case "clear": // Soft whoosh down
        playNoise(900, 0.8, 0.11, 0.22, "lowpass");
        playTone(320, 0.12, "sine", 0.16, 0, 110);
        break;
      case "backspace": // Rewind blip
        playTone(540, 0.045, "sawtooth", 0.1, 0, 240);
        playNoise(2600, 2.0, 0.03, 0.14);
        break;
      case "equals": // Celebratory chord fanfare
        playTone(523.25, 0.22, "triangle", 0.18, 0);
        playTone(659.25, 0.22, "triangle", 0.16, 0.05);
        playTone(783.99, 0.24, "sine", 0.16, 0.1);
        playTone(1046.5, 0.28, "sine", 0.16, 0.15);
        break;
      default:
        playTone(480, 0.07, "sine", 0.16);
    }
  }

  function play(kind, value = "", keyId = "") {
    const label = profile === "unique" ? (UNIQUE_LABELS[keyId] || UNIQUE_LABELS[kind] || "Som único") : null;
    if (muted) return label;
    if (!ensureContext()) return label;

    if (kind === "error") {
      playTone(170, 0.14, "sawtooth", 0.14, 0, 120);
      playTone(145, 0.14, "sawtooth", 0.12, 0.1, 100);
      return UNIQUE_LABELS.error;
    }

    if (profile === "unique") {
      playUnique(keyId || value || kind);
      return label;
    }

    if (profile === "mechanical") {
      if (kind === "digit" || kind === "decimal") {
        const pitchJitter = ((parseInt(value, 10) || 5) - 5) * 8;
        playNoise(2200 + pitchJitter * 12, 1.8, 0.035, 0.22);
        playTone(210 + pitchJitter, 0.045, "triangle", 0.18, 0, 110);
      } else if (kind === "operator") {
        playNoise(1650, 1.8, 0.035, 0.25);
        playTone(300, 0.055, "triangle", 0.16, 0, 180);
      } else if (kind === "fn") {
        playNoise(1200, 1.8, 0.035, 0.24);
        playTone(185, 0.06, "sine", 0.17, 0, 105);
      } else if (kind === "equals") {
        playNoise(2600, 1.8, 0.035, 0.26);
        playTone(440, 0.07, "triangle", 0.18, 0, 520);
        playTone(660, 0.09, "sine", 0.14, 0.045, 720);
      }
    } else if (profile === "retro") {
      if (kind === "digit" || kind === "decimal") {
        const idx = parseInt(value, 10);
        const base = Number.isNaN(idx) ? 820 : 660 + idx * 28;
        playTone(base, 0.055, "square", 0.09);
      } else if (kind === "operator") {
        playTone(1040, 0.07, "square", 0.09);
      } else if (kind === "fn") {
        playTone(460, 0.075, "square", 0.09, 0, 340);
      } else if (kind === "equals") {
        playTone(880, 0.06, "square", 0.09, 0);
        playTone(1320, 0.1, "square", 0.09, 0.065);
      }
    } else if (profile === "marimba") {
      if (kind === "digit" || kind === "decimal") {
        const idx = Number.isNaN(parseInt(value, 10)) ? 4 : parseInt(value, 10);
        const note = MARIMBA_SCALE[idx % MARIMBA_SCALE.length];
        playTone(note, 0.16, "sine", 0.22);
        playTone(note * 2, 0.08, "triangle", 0.06);
      } else if (kind === "operator") {
        playTone(587.33, 0.14, "sine", 0.2);
        playTone(880, 0.08, "sine", 0.07);
      } else if (kind === "fn") {
        playTone(329.63, 0.12, "sine", 0.18, 0, 261.63);
      } else if (kind === "equals") {
        playTone(523.25, 0.18, "sine", 0.18, 0);
        playTone(659.25, 0.18, "sine", 0.16, 0.055);
        playTone(783.99, 0.22, "sine", 0.16, 0.11);
      }
    }
    return null;
  }

  return {
    play,
    setMuted(val) { muted = Boolean(val); },
    isMuted() { return muted; },
    setProfile(val) { profile = val; },
    getProfile() { return profile; }
  };
})();
