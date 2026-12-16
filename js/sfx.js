/**
 * AETHER // J.A.R.V.I.S. PERSONAL AI OS
 * #16 Micro-Sound Design Engine (Web Audio SFX) + #1 Real Local Piper Neural Audio Player
 * + #5 Instant Barge-In Audio Stop + #77 Guided Box Breathing Halo Controller
 */
window.AetherAudio = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let piperEnabled = true;
  let currentSource = null;
  let speechAbort = null;

  function clearMediaSession() {
    try {
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = 'none';
      }
    } catch {}
  }

  function ensureCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function playTone(freq, dur = 0.08, type = 'sine', gainVal = 0.045, slideTo = null) {
    if (!sfxEnabled) return;
    try {
      const c = ensureCtx();
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + dur);
      g.gain.setValueAtTime(0.001, c.currentTime);
      g.gain.exponentialRampToValueAtTime(gainVal, c.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      osc.connect(g);
      g.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + dur + 0.02);
    } catch {}
  }

  const sfx = {
    click: () => playTone(620, 0.045, 'triangle', 0.028, 780),
    success: () => {
      playTone(523.25, 0.11, 'sine', 0.05);
      setTimeout(() => playTone(659.25, 0.12, 'sine', 0.05), 75);
      setTimeout(() => playTone(783.99, 0.18, 'sine', 0.055), 150);
    },
    warn: () => {
      playTone(440, 0.16, 'sawtooth', 0.04, 330);
      setTimeout(() => playTone(330, 0.22, 'sawtooth', 0.04, 260), 170);
    },
    chime: () => {
      playTone(440, 0.25, 'sine', 0.05);
      setTimeout(() => playTone(880, 0.35, 'sine', 0.045), 120);
    },
  };

  function stopAllSpeech() {
    if (speechAbort) {
      try { speechAbort.abort(); } catch {}
      speechAbort = null;
    }
    if (currentSource) {
      try { currentSource.onended = null; currentSource.stop(); currentSource.disconnect(); } catch {}
      currentSource = null;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    clearMediaSession();
    window.AetherMotion?.setOrbState('idle');
  }

  async function speakNeural(text, onStart, onEnd, rate = 1.03) {
    stopAllSpeech();
    const clean = String(text || '')
      .replace(/```[\s\S]*?```/g, ' code block ')
      .replace(/[#*`_~]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) {
      if (onEnd) onEnd();
      return;
    }

    // Play local Piper Neural TTS via Web Audio API (AudioBufferSourceNode) so macOS
    // NEVER registers Smit's Study OS in system "Now Playing" / Notch media controls!
    if (piperEnabled) {
      try {
        speechAbort = new AbortController();
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: clean.slice(0, 900) }),
          signal: speechAbort.signal,
        });
        if (res.ok && (res.headers.get('content-type') || '').includes('audio/')) {
          const arrBuf = await res.arrayBuffer();
          const c = ensureCtx();
          const audioBuf = await c.decodeAudioData(arrBuf.slice(0));
          const src = c.createBufferSource();
          src.buffer = audioBuf;
          src.playbackRate.value = Math.max(0.85, Math.min(1.3, rate));
          src.connect(c.destination);
          currentSource = src;
          clearMediaSession();
          window.AetherMotion?.setOrbState('speaking');
          if (onStart) onStart('piper-neural');
          src.onended = () => {
            if (currentSource === src) currentSource = null;
            clearMediaSession();
            window.AetherMotion?.setOrbState('idle');
            if (onEnd) onEnd();
          };
          src.start(0);
          return;
        }
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }
    speakBrowserFallback(clean, onStart, onEnd, rate);
  }

  function speakBrowserFallback(clean, onStart, onEnd, rate) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }
    const u = new SpeechSynthesisUtterance(clean.slice(0, 1200));
    const voices = window.speechSynthesis.getVoices() || [];
    const pref = ['Daniel', 'Samantha', 'Alex', 'Google UK English Male', 'Google US English'];
    for (const p of pref) {
      const f = voices.find((v) => v.name.includes(p));
      if (f) { u.voice = f; break; }
    }
    u.rate = rate;
    u.pitch = 0.98;
    u.onstart = () => { window.AetherMotion?.setOrbState('speaking'); if (onStart) onStart('browser-tts'); };
    u.onend = () => { window.AetherMotion?.setOrbState('idle'); if (onEnd) onEnd(); };
    u.onerror = () => { window.AetherMotion?.setOrbState('idle'); if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  return {
    sfx,
    setSfxEnabled: (v) => { sfxEnabled = Boolean(v); },
    isSfxEnabled: () => sfxEnabled,
    setPiperEnabled: (v) => { piperEnabled = Boolean(v); },
    isPiperEnabled: () => piperEnabled,
    speakNeural,
    stopAllSpeech,
  };
})();
