/**
 * AETHER // J.A.R.V.I.S. PERSONAL AI OS — WebGL GLSL Cinema & Interactive Visualizers
 * - #11 True WebGL GLSL Liquid Obsidian Plasma Shader (replaces/enhances #ambient-canvas cleanly)
 * - #12 Interactive 3D Syllabus Concept Knowledge Graph (drag-to-orbit + prerequisite arrows)
 * - #66 Interactive Neural Net & Gradient Descent Visual Playground
 * - #22 Forgetting Curve SVG Generator & #81 Earnings Trajectory SVG Chart
 */

window.AetherVisuals = (function () {
  /* ========================================================================
     #11: True WebGL GLSL Fluid Obsidian Plasma Background Shader
     ======================================================================== */
  function initWebGLPlasma() {
    const canvas = document.getElementById('webgl-plasma-canvas');
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return; // Falls back seamlessly to 2D constellation canvas

    const vsSrc = `
      attribute vec2 p;
      void main() { gl_Position = vec4(p, 0.0, 1.0); }
    `;
    const fsSrc = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform vec3 u_c1;
      uniform vec3 u_c2;

      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p){
        vec2 i = floor(p), f = fract(p);
        vec2 u = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), u.x),
                   mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), u.x), u.y);
      }
      float fbm(vec2 p){
        float v = 0.0, a = 0.5;
        for(int i=0;i<4;i++){ v += a*noise(p); p *= 2.02; a *= 0.5; }
        return v;
      }
      void main(){
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 p = uv * 2.4 - 1.2;
        p.x *= u_res.x / max(1.0, u_res.y);
        float t = u_time * 0.22;
        vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(3.1, -t*0.8)));
        vec2 m = (u_mouse - 0.5) * 0.7;
        float f = fbm(p + 1.8 * q + m + vec2(t*0.35, -t*0.25));
        float ribbon = smoothstep(0.46, 0.82, f);
        float glow = exp(-length(uv - u_mouse) * 3.4) * 0.26;
        vec3 col = mix(vec3(0.02, 0.022, 0.035), u_c1 * 0.20, ribbon * 0.65);
        col += u_c2 * smoothstep(0.62, 0.92, q.x) * 0.12;
        col += u_c1 * glow;
        gl_FragColor = vec4(col, 0.85);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uC1 = gl.getUniformLocation(prog, 'u_c1');
    const uC2 = gl.getUniformLocation(prog, 'u_c2');

    let mx = 0.5, my = 0.5;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX / Math.max(1, window.innerWidth);
      my = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    function resize() {
      const scale = 0.55; // Crisp silky shader at minimal GPU load
      canvas.width = Math.max(2, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener('resize', resize);

    function parseRGB(varName, fallback) {
      const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || fallback;
      const parts = raw.split(',').map((x) => parseFloat(x.trim()) / 255);
      return parts.length === 3 ? parts : [0.83, 1.0, 0.0];
    }

    let t = 0;
    function draw() {
      requestAnimationFrame(draw);
      if (window.AetherMotion?.isPaused()) return;
      t += 0.016;
      const c1 = parseRGB('--accent-rgb', '212, 255, 0');
      const c2 = parseRGB('--accent-2-rgb', '0, 240, 255');
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform3f(uC1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uC2, c2[0], c2[1], c2[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    draw();
  }

  /* ========================================================================
     #12 & #27: Interactive 3D Syllabus Concept Knowledge Graph
     ======================================================================== */
  let graphRaf = 0;
  function mountKnowledgeGraph3D(canvas, graphData, onSelect) {
    if (!canvas || !graphData) return;
    if (graphRaf) cancelAnimationFrame(graphRaf);

    const nodes = (graphData.nodes || []).map((n, i) => {
      const angle = (i / Math.max(1, graphData.nodes.length)) * Math.PI * 2;
      const ring = 0.65 + (n.subject_index % 3) * 0.25;
      const y = ((n.subject_index || 0) - 2) * 0.38 + ((n.topic_index || 0) % 2 - 0.5) * 0.22;
      return { ...n, x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
    });
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const edges = graphData.edges || [];

    let rotY = 0.3, rotX = 0.18, dragging = false, lx = 0, ly = 0;
    let projectedCache = [];

    canvas.onpointerdown = (e) => { dragging = true; lx = e.clientX; ly = e.clientY; };
    window.addEventListener('pointerup', () => { dragging = false; });
    canvas.onpointermove = (e) => {
      if (!dragging) return;
      rotY += (e.clientX - lx) * 0.008;
      rotX += (e.clientY - ly) * 0.008;
      lx = e.clientX; ly = e.clientY;
    };
    canvas.onclick = (e) => {
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left, cy = e.clientY - r.top;
      const hit = projectedCache.find((p) => Math.hypot(p.sx - cx, p.sy - cy) < 16);
      if (hit && onSelect) onSelect(hit.node);
    };

    const ctx = canvas.getContext('2d');
    function frame() {
      if (!canvas.isConnected) return;
      graphRaf = requestAnimationFrame(frame);
      if (!dragging && !window.AetherMotion?.isPaused()) rotY += 0.004;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      if (r.width < 20) return;
      if (canvas.width !== Math.floor(r.width * dpr)) {
        canvas.width = Math.floor(r.width * dpr);
        canvas.height = Math.floor(r.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = r.width, h = r.height;
      ctx.clearRect(0, 0, w, h);

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const scale = Math.min(w, h) * 0.36;

      const proj = {};
      projectedCache = [];
      for (const n of nodes) {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const p = 2.8 / (2.8 - z2);
        const pt = { sx: w / 2 + x1 * scale * p, sy: h / 2 + y2 * scale * p, z: z2, node: n };
        proj[n.id] = pt;
        projectedCache.push(pt);
      }

      // Draw Prerequisite Edges
      for (const ed of edges) {
        const a = proj[ed.from], b = proj[ed.to];
        if (!a || !b) continue;
        ctx.strokeStyle = ed.blocking ? 'rgba(255, 59, 107, 0.72)' : 'rgba(34, 229, 139, 0.45)';
        ctx.lineWidth = ed.blocking ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Draw Nodes back-to-front
      projectedCache.sort((a, b) => a.z - b.z);
      for (const p of projectedCache) {
        const n = p.node;
        const col = n.status === 'completed' ? '#22E58B'
          : (n.status === 'buggy' || n.status === 'weak') ? '#FF3B6B'
          : n.locked ? '#FFB020' : '#00F0FF';
        const rad = Math.max(6, (1.3 + p.z * 0.45) * 7.5);
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#F6F7FB';
        ctx.font = '600 10.5px "Space Grotesk", sans-serif';
        ctx.fillText(n.title.slice(0, 22), p.sx + rad + 5, p.sy + 3);
      }
    }
    frame();
  }

  /* ========================================================================
     #66: Interactive Gradient Descent & Learning Rate Playground
     ======================================================================== */
  function renderGradientDescentPlayground(canvas, lr = 0.15, steps = 14) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 440;
    const h = canvas.clientHeight || 200;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Loss curve L(w) = (w - 0)^2 on w in [-2.2, 2.2]
    const toX = (val) => ((val + 2.4) / 4.8) * w;
    const toY = (loss) => h - 22 - Math.min(1.05, loss / 5.5) * (h - 40);

    // Grid baseline
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.moveTo(0, toY(0)); ctx.lineTo(w, toY(0));
    ctx.moveTo(toX(0), 10); ctx.lineTo(toX(0), h - 10);
    ctx.stroke();

    // Parabola curve
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let px = 0; px <= w; px += 4) {
      const xv = (px / w) * 4.8 - 2.4;
      const yv = toY(xv * xv);
      if (px === 0) ctx.moveTo(px, yv); else ctx.lineTo(px, yv);
    }
    ctx.stroke();

    // Simulate GD steps: w_{t+1} = w_t - lr * 2 * w_t
    let wVal = -2.0;
    const pts = [{ w: wVal, l: wVal * wVal }];
    let exploded = false;
    for (let i = 0; i < steps; i++) {
      const grad = 2 * wVal;
      wVal = wVal - lr * grad;
      if (Math.abs(wVal) > 4.5) { exploded = true; break; }
      pts.push({ w: wVal, l: wVal * wVal });
    }

    // Draw trajectory
    ctx.strokeStyle = exploded ? '#FF3B6B' : '#D4FF00';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const x = toX(p.w), y = toY(p.l);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    pts.forEach((p, idx) => {
      ctx.fillStyle = idx === pts.length - 1 ? (exploded ? '#FF3B6B' : '#22E58B') : '#D4FF00';
      ctx.beginPath();
      ctx.arc(toX(p.w), toY(p.l), idx === pts.length - 1 ? 5.5 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    const finalLoss = pts[pts.length - 1].l;
    return {
      exploded,
      finalLoss: finalLoss.toFixed(4),
      verdict: exploded
        ? `💥 Gradient Explosion! (lr=${lr} > 1.0 overshoots parabola)`
        : (finalLoss < 0.01 ? `✅ Smooth Convergence to Global Min (Loss ${finalLoss.toFixed(4)})` : `⏳ Converging slowly — try slightly higher lr (0.2–0.4)`),
    };
  }

  /* ========================================================================
     #22 & #81: Crisp Inline SVG Line Charts (Forgetting Curve & Earnings)
     ======================================================================== */
  function buildSparklineSVG(points, color = '#D4FF00', maxVal = 100, minVal = 0) {
    if (!points || !points.length) return '';
    const w = 220, h = 64, pad = 6;
    const span = Math.max(0.01, maxVal - minVal);
    const coords = points.map((v, i) => {
      const x = pad + (i / Math.max(1, points.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - minVal) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:64px;display:block;">
        <polyline fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${coords.join(' ')}" />
      </svg>
    `;
  }

  window.addEventListener('DOMContentLoaded', () => {
    initWebGLPlasma();
  });

  return {
    mountKnowledgeGraph3D,
    renderGradientDescentPlayground,
    buildSparklineSVG,
  };
})();
