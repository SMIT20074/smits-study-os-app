/**
 * AETHER // J.A.R.V.I.S. STUDIO v4.0
 * Luminous Siri / Higgsfield Liquid Plasma Voice Core
 * Smooth layered translucent sine-wave aurora sphere (ZERO polka-dots!)
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = prefersReduced.matches;
  let orbState = 'idle'; // idle | listening | thinking | speaking
  let audioLevel = 0;

  window.AetherMotion = {
    isPaused: () => motionPaused,
    setPaused: (v) => { motionPaused = Boolean(v); },
    setOrbState: (s) => { orbState = s; },
    setAudioLevel: (lvl) => { audioLevel = Math.max(0, Math.min(1, lvl)); },
  };

  prefersReduced.addEventListener('change', (e) => { motionPaused = e.matches; });

  const orbCanvases = new Set();
  window.registerJarvisOrb = function (canvas) {
    if (canvas) orbCanvases.add(canvas);
  };

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    return {
      a1: cs.getPropertyValue('--accent-rgb').trim() || '139, 92, 246',
      a2: cs.getPropertyValue('--accent-2-rgb').trim() || '56, 189, 248',
    };
  }

  let t = 0;
  function render() {
    requestAnimationFrame(render);
    const speed = orbState === 'thinking' ? 0.065 : (orbState === 'speaking' ? 0.048 : (orbState === 'listening' ? 0.036 : 0.018));
    if (!motionPaused) t += speed;

    const { a1, a2 } = getColors();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    for (const canvas of orbCanvases) {
      if (!canvas.isConnected) { orbCanvases.delete(canvas); continue; }
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 12) continue;
      const cw = Math.floor(rect.width * dpr);
      const ch = Math.floor(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width, h = rect.height, cx = w / 2, cy = h / 2;
      const r = Math.min(w, h) * 0.34;
      ctx.clearRect(0, 0, w, h);

      const energy = orbState === 'speaking'
        ? 0.24 + 0.18 * Math.abs(Math.sin(t * 4.2))
        : orbState === 'listening'
          ? Math.max(0.16, audioLevel * 0.65)
          : orbState === 'thinking'
            ? 0.22 + 0.1 * Math.sin(t * 3.1)
            : 0.06 + 0.03 * Math.sin(t * 1.4);

      // Soft outer halo bloom
      const bloom = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * (1.75 + energy * 0.4));
      bloom.addColorStop(0, `rgba(${a1}, ${0.38 + energy * 0.25})`);
      bloom.addColorStop(0.5, `rgba(${a2}, ${0.14 + energy * 0.15})`);
      bloom.addColorStop(1, 'transparent');
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Clip into luminous glass sphere & draw 4 flowing liquid aurora ribbons
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      const baseFill = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.05, cx, cy, r * 1.15);
      baseFill.addColorStop(0, `rgba(${a2}, 0.92)`);
      baseFill.addColorStop(0.45, `rgba(${a1}, 0.85)`);
      baseFill.addColorStop(1, 'rgba(9, 9, 15, 0.96)');
      ctx.fillStyle = baseFill;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

      // Smooth flowing plasma waves inside the sphere
      ctx.globalCompositeOperation = 'lighter';
      for (let layer = 0; layer < 4; layer++) {
        ctx.beginPath();
        const phase = t * (1.1 + layer * 0.35) + layer * 1.6;
        const amp = r * (0.16 + energy * 0.42);
        const yOff = cy + (layer - 1.5) * r * 0.22;
        ctx.moveTo(cx - r, cy + r);
        for (let px = -r; px <= r; px += 4) {
          const norm = px / r;
          const wave = Math.sin(norm * (2.6 + layer * 0.5) + phase) * amp * Math.cos(norm * 1.1);
          ctx.lineTo(cx + px, yOff + wave);
        }
        ctx.lineTo(cx + r, cy + r);
        ctx.closePath();
        const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
        grad.addColorStop(0, `rgba(${layer % 2 === 0 ? a1 : a2}, 0.34)`);
        grad.addColorStop(1, `rgba(${layer % 2 === 0 ? a2 : a1}, 0.06)`);
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.restore();

      // Glossy top-left glass specular highlight
      const spec = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.38, 1, cx - r * 0.28, cy - r * 0.32, r * 0.55);
      spec.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
      spec.addColorStop(1, 'transparent');
      ctx.fillStyle = spec;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Crisp orbital energy waves around the sphere
      for (let k = 0; k < 2; k++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (k === 0 ? 0.55 : -0.75) + k * 1.2);
        ctx.beginPath();
        const rr = r * (1.16 + k * 0.14 + energy * 0.18);
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.12) {
          const wobble = Math.sin(a * (3 + k) + t * 2.8) * (3 + energy * 10);
          const x = Math.cos(a) * (rr + wobble);
          const y = Math.sin(a) * (rr * 0.88 + wobble);
          if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(${k === 0 ? a1 : a2}, ${0.42 + energy * 0.35})`;
        ctx.lineWidth = k === 0 ? 1.6 : 1.1;
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  window.addEventListener('DOMContentLoaded', render);
})();
