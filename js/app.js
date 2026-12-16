/**
 * AETHER // J.A.R.V.I.S. PERSONAL AI OS v3.0 — Master Frontend Controller (All 100 Superpowers)
 * Wires Piper Neural TTS, Barge-In Voice Core, Wake-Word ("Hey Aether"), Command Palette (Cmd+J),
 * Split-Screen Co-Pilot, Exam War Room, KaTeX + Mermaid, 3D Syllabus Graph, Gradient Descent,
 * Sandbox Python/C/C++ Runner, PDF/YouTube RAG, Math-Lock, Boardroom Council, Vision, & PWA!
 */

(function () {
  const UI = {
    view: 'command',
    mobileSimpleMode: window.innerWidth <= 768,
    mobileTab: 'today',
    subTabs: { plan: 'checkin', jarvis: 'chat', syllabus: 'subjects', coding: 'sandbox', portfolio: 'lab', work: 'consultant', radar: 'contests', analytics: 'matrix' },
    subjectChartMode: 'bar',
    dashboard: null,
    opportunities: null,
    chatMode: 'assistant',
    chatModel: 'auto',
    webSearch: false,
    deepThink: false,
    loraJob: null,
    chatMessages: [],
    streaming: false,
    recallTab: 'quiz',
    activeQuiz: null,
    quizAnswers: {},
    activeViva: null,
    feynmanResult: '',
    codeReviewResult: '',
    labRecordMd: '',
    paperResult: '',
    voiceMode: 'voice',
    // v3 state containers
    visionImageB64: '',
    visionResult: '',
    councilResult: null,
    sandboxCode: "arr = [2, 7, 11, 15]\ntotal = 0\nfor i in range(len(arr)):\n    total += arr[i]\nprint('Sum:', total)",
    sandboxResult: null,
    bigoResult: null,
    codingCoachOut: '',
    ragAnswer: '',
    recallSuperOut: '',
    mermaidCode: '',
    gitRepos: [],
    goodFirstIssues: [],
    csvInspectResult: null,
    portfolioToolOut: '',
    workToolOut: '',
    hackPackOut: '',
    systemToolOut: '',
    skillOut: '',
    toolResults: {},
    matrixFilter: '',
    mathLockData: null,
    mathLockRuleId: null,
    breathingTimer: null,
    pomodoro: {
      running: false,
      totalSec: 50 * 60,
      remainingSec: 50 * 60,
      subject: 'Linear Algebra',
      distractions: 0,
    },
    lastAlertTs: '',
  };

  /* ========================================================================
     Modern Web Guidance: Top-Layer Dialog Close Animation Helper
     ======================================================================== */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  async function closeDialogAnimated(dialog) {
    if (!dialog || !dialog.open) return;
    if (dialog.id === 'voice-dialog') {
      stopVoiceRecognition();
      stopSpeaking();
    }
    const supportsNativeExit = window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
    if (!supportsNativeExit) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length) {
        await Promise.race([Promise.allSettled(anims.map((a) => a.finished)), new Promise((r) => setTimeout(r, 380))]);
      }
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  /* ========================================================================
     Toasts, API Helpers & KaTeX / Mermaid Post-Renderers (#37, #53)
     ======================================================================== */
  function toast(msg, type = 'info') {
    if (type === 'bad' || type === 'warn') window.AetherAudio?.sfx?.warn();
    else window.AetherAudio?.sfx?.click();
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 250ms ease';
      setTimeout(() => el.remove(), 260);
    }, 4200);
  }

  async function apiGet(url) {
    if (window.AetherCloud?.isCloudMode()) return window.AetherCloud.handleCloudGet(url);
    const r = await fetch(url);
    const data = await r.json();
    if (r.status === 401 && data.auth_required) openPinLockModal();
    return data;
  }

  async function apiPost(url, payload) {
    if (window.AetherCloud?.isCloudMode()) return window.AetherCloud.handleCloudPost(url, payload);
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload || {}),
    });
    const data = await r.json();
    if (r.status === 401 && data.auth_required) openPinLockModal();
    return data;
  }

  function openPinLockModal() {
    const dlg = document.getElementById('pin-dialog');
    if (dlg && !dlg.open) dlg.showModal();
  }

  async function renderPhoneConnectModal() {
    const body = document.getElementById('phone-connect-body');
    if (!body || !UI.dashboard) return;
    const esc = window.AetherViews.esc;
    const comp = UI.dashboard.computed || {};
    const pt = comp.phone_tunnel || {};
    const cs = comp.cloud_sync || {};
    const lanUrl = comp.lan_url || 'http://192.168.100.177:8899';
    const httpsUrl = pt.https_url || '';
    const cloudUrl = cs.cloud_hosting_url || 'https://smit20074.github.io/smits-study-os-app/';

    let magicUrl = '';
    if (!window.AetherCloud?.isCloudMode()) {
      try {
        const m = await apiGet('/api/phone/magic_link');
        if (m.ok && m.url) magicUrl = m.url;
      } catch {}
    }

    const activeUrl = magicUrl || cloudUrl || httpsUrl || lanUrl;
    const qrImg = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&bgcolor=09090B&color=8B5CF6&data=${encodeURIComponent(activeUrl)}`;
    const macroUrl = `${httpsUrl || lanUrl}/api/phone/app_event?app=Instagram&event=open&pin=${pt.pin || 'PIN'}`;

    body.innerHTML = `
      <div class="grid-2" style="align-items:start;">
        <div class="list-stack">
          <div class="item-row col" style="border-color:rgba(var(--accent-rgb),0.55);background:rgba(var(--accent-rgb),0.08);">
            <span class="tag tag-accent">⚡ 1-TAP AUTO-CONNECT LINK (MAC + PHONE · $0 FOREVER)</span>
            <div class="muted" style="font-size:12px;">Send this private link to your own phone (WhatsApp "Message Yourself") or scan the QR — it <strong>automatically pairs your phone with your MacBook &amp; 24/7 Cloud Sync</strong> with zero typing!</div>
            <div class="mono good" style="font-size:11px;">Mac Sync: ${esc(cs.last_sync_status || 'Active ($0)')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              ${magicUrl ? `<button type="button" class="btn btn-sm btn-primary" data-action="copy-text" data-text="${esc(magicUrl)}">📋 Copy 1-Tap Auto-Connect Link</button>` : ''}
              <button type="button" class="btn btn-xs btn-soft" data-action="mac-cloud-sync-now">↻ Sync Now</button>
            </div>
            <div class="dim" style="font-size:10.5px;">🔒 Private personal link — only send to your own phone (auto-erases from URL bar after pairing).</div>
          </div>

          <div class="item-row col">
            <span class="tag tag-cyan">🏠 HOME WI-FI &amp; HTTPS TUNNEL (LOCAL M5 PRO OLLAMA)</span>
            <strong class="mono accent" style="font-size:12px;word-break:break-all;">${esc(lanUrl)}</strong>
            ${httpsUrl ? `
              <strong class="mono good" style="font-size:11.5px;word-break:break-all;">${esc(httpsUrl)}</strong>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-xs btn-soft" data-action="copy-text" data-text="${esc(httpsUrl)}">📋 Copy</button>
                <button type="button" class="btn btn-xs btn-danger" data-action="phone-tunnel-stop">⏹ Stop</button>
              </div>
            ` : `<button type="button" class="btn btn-xs btn-soft" data-action="phone-tunnel-start">🚀 Start HTTPS Tunnel</button>`}
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
              <span class="mono" style="font-size:12px;">PIN: <strong class="accent">${esc(pt.pin || '------')}</strong></span>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-xs" data-action="phone-pin-rotate">↻ PIN</button>
                <button type="button" class="btn btn-xs ${pt.keep_awake ? 'btn-primary' : ''}" data-action="toggle-keep-awake" data-val="${pt.keep_awake ? '0' : '1'}">☕ ${pt.keep_awake ? 'Awake ON' : 'Keep Awake'}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="list-stack">
          <div style="text-align:center;">
            <div class="mono accent" style="font-size:10.5px;font-weight:700;margin-bottom:6px;">${magicUrl ? 'SCAN QR WITH ANDROID CAMERA → AUTO-CONNECTS!' : 'SCAN ON ANDROID CHROME → INSTALL APP'}</div>
            <img src="${qrImg}" alt="Scan QR Code to auto-connect Smit's Study OS on Android" width="180" height="180" style="border-radius:14px;border:1px solid rgba(var(--accent-rgb),0.45);background:#09090B;padding:6px;">
            <div class="muted" style="font-size:11px;margin-top:6px;">In Android Chrome: <strong>Menu (⋮) → Install app</strong></div>
          </div>

          <div class="item-row col">
            <span class="tag tag-good">🤖 ANDROID APP TRACKER (MACRODROID)</span>
            <div class="muted" style="font-size:11px;">Track Instagram/YouTube on Android &amp; cut off at 10m + 5m:</div>
            <button type="button" class="btn btn-xs btn-soft" data-action="copy-text" data-text="${esc(macroUrl)}">📋 Copy Instagram Webhook URL</button>
          </div>

          <div class="item-row col">
            <span class="tag">✈️ PRIVATE TELEGRAM BOT (OPTIONAL)</span>
            <form id="mac-telegram-form" style="display:flex;flex-direction:column;gap:5px;margin-top:4px;">
              <input id="tg-token-inp" type="password" class="input" style="height:32px;font-size:11.5px;" placeholder="BotFather Token (${cs.telegram_configured ? 'Saved ✓' : 'optional'})">
              <input id="tg-chat-inp" class="input" style="height:32px;font-size:11.5px;" placeholder="Your Telegram Chat ID">
              <div style="display:flex;gap:6px;">
                <button type="submit" class="btn btn-xs btn-soft">💾 Save Bot</button>
                <button type="button" class="btn btn-xs" data-action="mac-telegram-test">📨 Test Ping</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  function openPhoneModal() {
    if (window.AetherCloud?.isCloudMode()) {
      UI.mobileSimpleMode = true;
      UI.mobileTab = 'log';
      renderCurrentView();
      document.getElementById('workspace-stage')?.scrollTo({ top: 9999, behavior: 'smooth' });
      return;
    }
    renderPhoneConnectModal();
    document.getElementById('phone-dialog')?.showModal();
  }

  function enhanceRenderedMathAndDiagrams() {
    const root = document.getElementById('view-root');
    if (!root) return;
    // #37 KaTeX Auto-Render
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
          ],
          throwOnError: false,
        });
      } catch {}
    }
    // #53 Mermaid Auto-Render
    if (window.mermaid && root.querySelector('.mermaid')) {
      try {
        window.mermaid.initialize({ startOnLoad: false, theme: 'dark' });
        window.mermaid.run({ nodes: root.querySelectorAll('.mermaid') });
      } catch {}
    }
  }

  /* ========================================================================
     #1 Piper Neural Voice + #2 Wake-Word + #5 Barge-In + #14 Voice Subtitles
     ======================================================================== */
  let activeRec = null;
  let mediaRecorder = null;
  let mediaChunks = [];
  let silenceTimer = null;
  let wakeRec = null;
  let micStream = null;
  let audioCtx = null;
  let audioRaf = 0;

  function speakText(text, onDone) {
    const rate = Number(UI.dashboard?.state?.profile?.voice_rate || 1.03);
    window.AetherAudio.speakNeural(
      text,
      (engine) => setVoiceStatus(`JARVIS SPEAKING (${engine.toUpperCase()})`),
      () => {
        setVoiceStatus('READY · TAP ORB TO SPEAK');
        if (onDone) onDone();
      },
      rate,
    );
  }

  function stopSpeaking() {
    window.AetherAudio?.stopAllSpeech();
  }

  function setVoiceStatus(txt) {
    const el1 = document.getElementById('voice-modal-status');
    const el2 = document.getElementById('hero-orb-label');
    if (el1) el1.textContent = txt;
    if (el2) el2.textContent = txt;
  }

  async function startMicVisualizer() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const bins = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        if (!micStream) return;
        analyser.getByteFrequencyData(bins);
        let sum = 0;
        for (let i = 0; i < bins.length; i++) sum += bins[i];
        window.AetherMotion?.setAudioLevel(Math.min(1, sum / (bins.length * 72)));
        audioRaf = requestAnimationFrame(tick);
      };
      tick();
    } catch {}
  }

  function stopMicVisualizer() {
    if (audioRaf) cancelAnimationFrame(audioRaf);
    audioRaf = 0;
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
    window.AetherMotion?.setAudioLevel(0);
  }

  function stopVoiceRecognition() {
    if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch {}
    }
    if (activeRec) { try { activeRec.stop(); } catch {} activeRec = null; }
    stopMicVisualizer();
    const micBtn = document.getElementById('btn-voice-mic');
    if (micBtn) micBtn.textContent = '🎙 Start / Barge-In';
  }

  // #2 Wake-Word Listener ("Hey Aether" / "Hey Jarvis")
  function toggleWakeWord(enable) {
    if (wakeRec) { try { wakeRec.stop(); } catch {} wakeRec = null; }
    if (!enable) return toast('Wake-word listener stopped.');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast('Wake-word needs Chrome or Safari SpeechRecognition.', 'warn');
    const rec = new SR();
    wakeRec = rec;
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.onresult = (ev) => {
      const latest = ev.results[ev.results.length - 1][0].transcript.toLowerCase();
      if (latest.includes('hey aether') || latest.includes('hey jarvis') || latest.includes('wake up jarvis')) {
        window.AetherAudio?.sfx?.chime();
        try { rec.stop(); } catch {}
        openVoiceModal('voice');
        setTimeout(startJarvisVoiceLoop, 300);
      }
    };
    rec.onend = () => {
      if (document.getElementById('voice-wakeword-chk')?.checked && !activeRec) {
        setTimeout(() => { try { rec.start(); } catch {} }, 600);
      }
    };
    rec.start();
    toast('🎙 Wake-Word Armed — say "Hey Aether" or "Hey Jarvis" anytime!');
  }

  function startOneShotDictation(onTranscript) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast('Voice dictation needs Chrome, Edge, or Safari.', 'warn');
    stopVoiceRecognition();
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.onstart = () => toast('🎙 Listening — speak clearly...');
    rec.onresult = (ev) => { const t = ev.results?.[0]?.[0]?.transcript || ''; if (t) onTranscript(t); };
    rec.onerror = (e) => toast(`Mic error: ${e.error}`, 'warn');
    rec.start();
  }

  async function startWhisperRecording(onTranscript) {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      return;
    }
    stopSpeaking();
    const micBtn = document.getElementById('btn-voice-mic');
    const liveBox = document.getElementById('voice-live-text');
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      mediaRecorder = mime ? new MediaRecorder(micStream, { mimeType: mime }) : new MediaRecorder(micStream);
      mediaChunks = [];

      // Real-time Web Audio orb pulse + automatic silence auto-stop (2.2s quiet after speech!)
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(micStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const bins = new Uint8Array(analyser.frequencyBinCount);
      let heardSpeech = false;
      let quietSince = 0;

      const tick = () => {
        if (!micStream || !mediaRecorder || mediaRecorder.state !== 'recording') return;
        analyser.getByteFrequencyData(bins);
        let sum = 0;
        for (let i = 0; i < bins.length; i++) sum += bins[i];
        const lvl = Math.min(1, sum / (bins.length * 64));
        window.AetherMotion?.setAudioLevel(lvl);
        if (lvl > 0.14) {
          heardSpeech = true;
          quietSince = 0;
        } else if (heardSpeech) {
          if (!quietSince) quietSince = Date.now();
          else if (Date.now() - quietSince > 1900 && mediaRecorder.state === 'recording') {
            mediaRecorder.stop();
            return;
          }
        }
        audioRaf = requestAnimationFrame(tick);
      };

      mediaRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) mediaChunks.push(ev.data); };
      mediaRecorder.onstop = async () => {
        stopMicVisualizer();
        if (micBtn) micBtn.textContent = '🎙 Start / Barge-In';
        const blob = new Blob(mediaChunks, { type: mediaRecorder.mimeType || 'audio/webm' });
        if (blob.size < 400) {
          window.AetherMotion?.setOrbState('idle');
          setVoiceStatus('TAP ORB TO SPEAK');
          return;
        }
        window.AetherMotion?.setOrbState('thinking');
        setVoiceStatus('WHISPER METAL TRANSCRIBING...');
        if (liveBox) liveBox.innerHTML = '<span class="accent mono" style="font-size:11px;">LOCAL WHISPER METAL GPU:</span> Transcribing speech offline...';
        try {
          const b64 = await readFileAsBase64(blob);
          const res = await apiPost('/api/stt', { audio_b64: b64, mime_type: blob.type });
          if (res.ok && res.text) {
            if (liveBox) liveBox.innerHTML = `<span class="accent mono" style="font-size:11px;">YOU (${res.ms}ms offline):</span> ${window.AetherViews.esc(res.text)}`;
            onTranscript(res.text);
          } else {
            window.AetherMotion?.setOrbState('idle');
            setVoiceStatus('NO SPEECH DETECTED · TAP TO TRY AGAIN');
            if (res.error) toast(`Whisper: ${res.error}`, 'warn');
          }
        } catch (err) {
          window.AetherMotion?.setOrbState('idle');
          toast(`STT error: ${err.message}`, 'bad');
        }
      };

      mediaRecorder.start();
      window.AetherMotion?.setOrbState('listening');
      setVoiceStatus('LISTENING (WHISPER METAL · TAP STOP WHEN DONE)');
      if (micBtn) micBtn.textContent = '⏹ Stop & Transcribe';
      if (liveBox) liveBox.innerHTML = '<span class="good mono" style="font-size:11px;">🎙 RECORDING OFFLINE:</span> Speak clearly — auto-stops after pause, or tap Stop.';
      tick();
    } catch (e) {
      toast(`Mic unavailable: ${e.message}. Falling back to browser speech or text input.`, 'warn');
      window.AetherMotion?.setOrbState('idle');
    }
  }

  function startJarvisVoiceLoop() {
    const useWhisper = document.getElementById('voice-whisper-chk')?.checked && UI.dashboard?.computed?.whisper_ready && typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia;
    if (useWhisper) {
      return startWhisperRecording((text) => sendVoiceTurn(text));
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return toast('Enable Microphone permission or type below!', 'warn');
    // #5 Real-Time Barge-In: immediately cut Jarvis speech if speaking!
    stopSpeaking();
    if (activeRec) {
      stopVoiceRecognition();
      setVoiceStatus('PAUSED · TAP ORB TO SPEAK');
      window.AetherMotion?.setOrbState('idle');
      return;
    }
    const rec = new SR();
    activeRec = rec;
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;

    const micBtn = document.getElementById('btn-voice-mic');
    const liveBox = document.getElementById('voice-live-text');

    rec.onstart = () => {
      window.AetherMotion?.setOrbState('listening');
      setVoiceStatus('LISTENING TO YOU...');
      if (micBtn) micBtn.textContent = '⏹ Stop Listening';
      startMicVisualizer();
    };

    let finalText = '';
    rec.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const t = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) finalText += t + ' ';
        else interim += t;
      }
      if (liveBox) liveBox.innerHTML = `<span class="accent mono" style="font-size:11px;">YOU:</span> ${window.AetherViews.esc(finalText + interim)}`;
    };

    rec.onend = () => {
      activeRec = null;
      stopMicVisualizer();
      if (micBtn) micBtn.textContent = '🎙 Start / Barge-In';
      const cleaned = finalText.trim();
      if (cleaned) sendVoiceTurn(cleaned);
      else { window.AetherMotion?.setOrbState('idle'); setVoiceStatus('TAP ORB OR MIC TO SPEAK'); }
    };
    rec.onerror = (e) => { activeRec = null; stopMicVisualizer(); window.AetherMotion?.setOrbState('idle'); setVoiceStatus(`MIC: ${e.error}`); };
    rec.start();
  }

  async function sendVoiceTurn(transcript) {
    const liveBox = document.getElementById('voice-live-text');
    const handsfree = document.getElementById('voice-handsfree')?.checked;
    const dialog = document.getElementById('voice-dialog');

    window.AetherMotion?.setOrbState('thinking');
    setVoiceStatus('JARVIS THINKING...');

    if (UI.voiceMode === 'plan' || UI.voiceMode === 'nightly') {
      const res = await apiPost('/api/checkin', { raw_text: transcript });
      if (res.dashboard) { UI.dashboard = res.dashboard; renderCurrentView(); }
      const blocks = res.plan?.blocks || [];
      const spoken = `Updated your Single Study State and built your ${res.plan?.available_hours || 2.5}-hour ${res.plan?.energy_mode || 'high'}-energy plan. ` +
        blocks.slice(0, 3).map((b) => `${b.label}, ${b.duration_min} minutes: ${b.title}.`).join(' ');
      if (liveBox) liveBox.innerHTML = `<span class="good mono" style="font-size:11px;">JARVIS:</span> ${window.AetherViews.esc(spoken)}`;
      speakText(spoken, () => { if (handsfree && dialog?.open) setTimeout(startJarvisVoiceLoop, 450); });
      return;
    }

    const aiMode = UI.voiceMode === 'debate' ? 'debate' : 'voice';
    const extraPrefix = UI.voiceMode === 'flashcards'
      ? '[VOICE FLASHCARD COMMUTE MODE: Grade the student answer briefly in 1 sentence, then immediately ask ONE crisp spoken formula/concept/viva flashcard question from their weak topics.] '
      : '';
    let reply = '';
    if (liveBox) liveBox.innerHTML = `<span class="good mono" style="font-size:11px;">JARVIS:</span> <span id="voice-stream-span">…</span>`;

    try {
      await streamChatRequest({
        message: extraPrefix + transcript,
        mode: aiMode,
        model: aiMode === 'voice' ? 'auto' : UI.chatModel,
        history: UI.chatMessages.slice(-8),
        onToken: (tok) => {
          reply += tok;
          const sp = document.getElementById('voice-stream-span');
          if (sp) sp.textContent = reply;
        },
        onDone: async (meta) => {
          UI.chatMessages.push({ role: 'user', content: transcript });
          UI.chatMessages.push({ role: 'assistant', content: reply, model: meta.model, actions: meta.actions });
          if (meta.actions?.length) { toast(`⚡ Jarvis executed ${meta.actions.length} OS update(s)`); await refreshDashboard(); }
          speakText(reply, () => { if (handsfree && dialog?.open) setTimeout(startJarvisVoiceLoop, 450); });
        },
      });
    } catch (e) {
      setVoiceStatus('STREAM ERROR');
      toast(`Voice error: ${e.message}`, 'bad');
    }
  }

  /* ========================================================================
     SSE Streaming Chat + #17 Split-Screen Co-Pilot
     ======================================================================== */
  async function streamChatRequest({ message, mode, model, history, webSearch = false, deepThink = false, onMeta, onThinking, onToken, onDone }) {
    if (window.AetherCloud?.isCloudMode()) {
      return window.AetherCloud.streamCloudChat({ message, mode, history, webSearch, deepThink, onMeta, onThinking, onToken, onDone });
    }
    const persona = UI.dashboard?.state?.profile?.persona || 'default';
    const res = await fetch('/api/chat_stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, mode, model, persona, history, web_search: Boolean(webSearch), deep_think: Boolean(deepThink) }),
    });
    if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = '';
    let finalMeta = {};
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const parts = buf.split('\n\n');
      buf = parts.pop() || '';
      for (const part of parts) {
        const line = part.trim();
        if (!line.startsWith('data:')) continue;
        try {
          const obj = JSON.parse(line.slice(5).trim());
          if (obj.meta && onMeta) onMeta(obj.meta);
          if (obj.thinking && onThinking) onThinking(obj.thinking);
          if (obj.token && onToken) onToken(obj.token);
          if (obj.done) finalMeta = obj;
        } catch {}
      }
    }
    if (onDone) await onDone(finalMeta);
  }

  function renderStreamingBubble(aiMsg, splitMode) {
    const box = document.getElementById(splitMode ? 'split-chat-log' : 'chat-stream-box');
    const last = box?.lastElementChild;
    if (!last) return;
    const esc = window.AetherViews.esc;
    const thinkHtml = aiMsg.thinking
      ? `<details class="think-trace" open><summary>🧠 Reasoning Trace (${aiMsg.thinking.length} chars)</summary><div class="think-trace-body">${esc(aiMsg.thinking)}</div></details>`
      : '';
    const srcHtml = aiMsg.sources?.length
      ? `<div class="source-pills">${aiMsg.sources.map((s, idx) => `<a class="source-pill" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">[${idx + 1}] ${esc(s.title)}</a>`).join('')}</div>`
      : '';
    last.innerHTML = `<div class="msg-meta"><span>${esc(aiMsg.model)}</span>${aiMsg.sources?.length ? `<span class="tag tag-cyan">🌐 ${aiMsg.sources.length} sources</span>` : ''}</div>${thinkHtml}<div>${window.AetherViews.formatRichText(aiMsg.content || (aiMsg.thinking ? 'Thinking…' : '…'))}</div>${srcHtml}`;
    box.scrollTop = box.scrollHeight;
  }

  async function sendChatMessage(text, splitMode = false) {
    const msg = text.trim();
    if (!msg || UI.streaming) return;
    UI.streaming = true;
    UI.chatMessages.push({ role: 'user', content: msg });
    const aiMsg = { role: 'assistant', content: '', thinking: '', sources: [], model: UI.webSearch ? 'searching web…' : 'streaming…', actions: [] };
    UI.chatMessages.push(aiMsg);
    if (!splitMode) renderCurrentView();
    renderSplitChat();
    window.AetherMotion?.setOrbState('thinking');

    try {
      await streamChatRequest({
        message: msg,
        mode: splitMode ? 'assistant' : UI.chatMode,
        model: UI.chatModel,
        webSearch: UI.webSearch,
        deepThink: UI.deepThink,
        history: UI.chatMessages.slice(-12, -2),
        onMeta: (m) => {
          aiMsg.model = m.model || 'aether-jarvis';
          aiMsg.actions = m.actions || [];
          aiMsg.sources = m.sources || [];
          renderStreamingBubble(aiMsg, splitMode);
        },
        onThinking: (th) => {
          aiMsg.thinking += th;
          renderStreamingBubble(aiMsg, splitMode);
        },
        onToken: (tok) => {
          aiMsg.content += tok;
          renderStreamingBubble(aiMsg, splitMode);
        },
        onDone: async (meta) => {
          UI.streaming = false;
          aiMsg.model = meta.model || aiMsg.model;
          if (meta.actions?.length) { toast(`⚡ Jarvis updated your OS: ${meta.actions[0]}`); await refreshDashboard(false); }
          window.AetherMotion?.setOrbState('idle');
          if (!splitMode) renderCurrentView();
          renderSplitChat();
          window.AetherAudio?.sfx?.success();
        },
      });
    } catch (e) {
      UI.streaming = false;
      aiMsg.content = `Stream error: ${e.message}`;
      window.AetherMotion?.setOrbState('idle');
      renderCurrentView();
    }
  }

  function renderSplitChat() {
    const box = document.getElementById('split-chat-log');
    if (!box) return;
    box.innerHTML = UI.chatMessages.slice(-10).map((m) => `
      <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}" style="max-width:96%;padding:8px 10px;font-size:12px;">
        <div class="msg-meta"><span>${m.role === 'user' ? 'YOU' : window.AetherViews.esc(m.model || 'JARVIS')}</span></div>
        <div>${window.AetherViews.formatRichText(m.content)}</div>
      </div>
    `).join('') || '<div class="muted">Split-screen Jarvis ready!</div>';
    box.scrollTop = box.scrollHeight;
  }

  /* ========================================================================
     #13 Holographic Command Palette (Cmd/Ctrl + J)
     ======================================================================== */
  function openCommandPalette() {
    const dlg = document.getElementById('cmd-dialog');
    if (!dlg) return;
    renderCmdResults('');
    dlg.showModal();
    const inp = document.getElementById('cmd-search-input');
    if (inp) { inp.value = ''; inp.focus(); }
  }

  function renderCmdResults(query) {
    const list = document.getElementById('cmd-results-list');
    if (!list) return;
    const q = (query || '').toLowerCase().trim();
    const items = (window.AetherV3?.ALL_100_FEATURES || []).filter(([, name]) => !q || name.toLowerCase().includes(q)).slice(0, 20);
    list.innerHTML = items.map(([num, name, target]) => `
      <button type="button" class="cmd-item" data-action="jump-feature" data-target="${target}">
        <span><strong class="accent mono">#${num}</strong> ${window.AetherViews.esc(name)}</span>
        <span class="tag">${target}</span>
      </button>
    `).join('') || '<div class="muted" style="padding:10px;">No matching command.</div>';
  }

  function jumpToFeature(target) {
    closeDialogAnimated(document.getElementById('cmd-dialog'));
    if (target === 'voice') return openVoiceModal('voice');
    if (target === 'cmd') return openCommandPalette();
    if (target === 'split') {
      document.body.classList.toggle('split-screen-on');
      renderSplitChat();
      return;
    }
    if (target === 'warroom') {
      document.body.classList.toggle('layout-warroom');
      return;
    }
    UI.mobileSimpleMode = false;
    switchView(target);
  }

  /* ========================================================================
     Rendering, Post-Mount Canvas Visualizers & Mood Atmosphere (#15)
     ======================================================================== */
  const VIEW_TITLES = {
    command: 'Home & Today',
    plan: 'Daily Plan & To-Do',
    jarvis: 'Ask Jarvis & Debate',
    syllabus: 'Subjects & Revision',
    coding: 'Coding & DSA',
    recall: 'Quizzes & Viva Prep',
    focus: 'Distraction Blocker',
    portfolio: 'Projects & GitHub',
    work: 'Work & Earnings',
    radar: 'Hackathons & Contests',
    analytics: 'All Tools & Settings',
  };

  function renderHeaderAndTicker() {
    if (!UI.dashboard) return;
    const { state, computed } = UI.dashboard;

    const rawTheme = state.profile?.theme || 'indigo';
    const theme = ['indigo', 'higgsfield', 'carbon', 'rose'].includes(rawTheme) ? rawTheme : 'indigo';
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-pick]').forEach((d) => d.classList.toggle('active', d.dataset.themePick === theme));

    const anyWarn = (state.focus_shield?.rules || []).some((r) => r.warned || r.paused_for_day);
    document.documentElement.setAttribute('data-mood', anyWarn ? 'alert' : 'normal');

    const pillLabel = document.getElementById('ollama-label');
    const pillDot = document.getElementById('ollama-dot');
    if (computed.ollama?.online) {
      if (pillLabel) pillLabel.textContent = `Ollama (${computed.ollama.count} models)`;
      if (pillDot) pillDot.style.background = 'var(--good)';
    } else {
      if (pillLabel) pillLabel.textContent = 'Ollama Offline';
      if (pillDot) pillDot.style.background = 'var(--warn)';
    }

    // Live Sidebar Badges
    const blocks = (state.daily_plan?.blocks || []).filter((b) => b.energy !== 'rest');
    const doneB = blocks.filter((b) => b.completed).length;
    const bp = document.getElementById('nav-badge-plan');
    if (bp) bp.textContent = `${doneB}/${blocks.length}`;
    const bs = document.getElementById('nav-badge-srs');
    if (bs) bs.textContent = String((computed.due_spaced_reviews || []).length);
    const bu = document.getElementById('nav-badge-usd');
    if (bu) bu.textContent = `$${Number(computed.consultant_live?.earned_usd || 0).toFixed(0)}`;

    const alerts = state.focus_shield?.alerts_log || [];
    if (alerts.length && alerts[0].timestamp !== UI.lastAlertTs) {
      const isInit = !UI.lastAlertTs;
      UI.lastAlertTs = alerts[0].timestamp;
      if (!isInit) {
        toast(`🛡️ ${alerts[0].message}`, alerts[0].type === 'paused' ? 'bad' : 'warn');
        speakText(alerts[0].message);
      }
    }
  }

  function mountActiveCharts() {
    if (!UI.dashboard || !window.AetherCharts) return;
    window.AetherCharts.destroyAll();
    const { state, computed } = UI.dashboard;

    const vel = document.getElementById('chart-study-velocity');
    if (vel) window.AetherCharts.mountStudyVelocityChart(vel, UI.dashboard);

    const subj = document.getElementById('chart-subject-mastery');
    if (subj) window.AetherCharts.mountSubjectChart(subj, UI.dashboard, UI.subjectChartMode || 'bar');

    const eMini = document.getElementById('chart-earnings-mini');
    if (eMini) window.AetherCharts.mountEarningsChart(eMini, UI.dashboard, 'earnings-mini');

    const eMain = document.getElementById('chart-earnings-main');
    if (eMain) window.AetherCharts.mountEarningsChart(eMain, UI.dashboard, 'earnings-main');

    const forg = document.getElementById('chart-forgetting-curves');
    if (forg) window.AetherCharts.mountForgettingChart(forg, UI.dashboard);

    const foc = document.getElementById('chart-focus-donut');
    if (foc) {
      const st = state.screen_time || { productive_min: 0, distraction_min: 0 };
      if ((st.productive_min || 0) + (st.distraction_min || 0) > 0) {
        window.AetherCharts.mountDoughnut('focus-donut', foc, ['Deep Focus (min)', 'Distraction (min)'], [st.productive_min, st.distraction_min], ['#10B981', '#F43F5E']);
      }
    }

    const cod = document.getElementById('chart-coding-topics');
    if (cod) {
      const counts = {};
      for (const p of (state.coding_tracker?.problems || [])) counts[p.topic || 'DSA'] = (counts[p.topic || 'DSA'] || 0) + 1;
      const entries = Object.entries(counts);
      if (entries.length) {
        window.AetherCharts.mountDoughnut('coding-topics', cod, entries.map((e) => e[0]), entries.map((e) => e[1]), ['#8B5CF6', '#38BDF8', '#10B981', '#F59E0B', '#F43F5E', '#A78BFA']);
      }
    }

    const roi = document.getElementById('chart-time-roi');
    if (roi && computed.time_roi) {
      const entries = Object.entries(computed.time_roi);
      window.AetherCharts.mountDoughnut('time-roi', roi, entries.map((e) => e[0]), entries.map((e) => e[1]), ['#8B5CF6', '#38BDF8', '#10B981', '#F59E0B']);
    }

    const appSt = document.getElementById('chart-app-screentime');
    if (appSt) window.AetherCharts.mountAppScreenTimeBar(appSt, UI.dashboard);
  }

  function renderCurrentView() {
    if (!UI.dashboard) return;
    const root = document.getElementById('view-root');
    if (!root) return;

    document.body.classList.toggle('mobile-simple-mode', Boolean(UI.mobileSimpleMode));
    const simpleBtn = document.getElementById('btn-toggle-simple-mobile');
    if (simpleBtn) simpleBtn.textContent = UI.mobileSimpleMode ? '🖥️ Full' : '📱 Simple';

    if (UI.mobileSimpleMode && window.AetherMobile) {
      document.body.classList.remove('mobile-nav-open');
      root.innerHTML = window.AetherMobile.renderSimplePhoneView(UI.dashboard, UI);
      const titleEl = document.getElementById('topbar-page-title');
      const mTitles = { today: 'Today · Study OS', jarvis: 'Jarvis Mobile AI', focus: 'Focus & Android Shield', log: 'Quick Log & Cloud Sync' };
      if (titleEl) titleEl.textContent = mTitles[UI.mobileTab] || "Smit's Study OS";
      document.querySelectorAll('#mobile-bottom-nav .m-nav-btn').forEach((b) => {
        const active = b.dataset.mtab === UI.mobileTab;
        b.classList.toggle('active', active);
        if (active) b.setAttribute('aria-current', 'page');
        else b.removeAttribute('aria-current');
      });
      enhanceRenderedMathAndDiagrams();
      return;
    }

    const map = {
      command: window.AetherViews.renderCommand,
      plan: window.AetherViews.renderPlan,
      jarvis: window.AetherViews.renderJarvis,
      syllabus: window.AetherViews.renderSyllabus,
      coding: window.AetherViews.renderCoding,
      recall: window.AetherViews.renderRecall,
      focus: window.AetherViews.renderFocus,
      portfolio: window.AetherViews.renderPortfolio,
      work: window.AetherViews.renderWork,
      radar: window.AetherViews.renderRadar,
      analytics: window.AetherViews.renderAnalytics,
    };

    root.innerHTML = (map[UI.view] || window.AetherViews.renderCommand)(UI.dashboard, UI);

    const titleEl = document.getElementById('topbar-page-title');
    if (titleEl) titleEl.textContent = VIEW_TITLES[UI.view] || 'AETHER Studio';

    const heroOrb = document.getElementById('hero-orb-canvas');
    if (heroOrb) window.registerJarvisOrb?.(heroOrb);

    // Mount all interactive Chart.js graphs for the active view
    mountActiveCharts();

    // Mount 3D Syllabus Knowledge Graph if present
    const kgCanvas = document.getElementById('knowledge-graph-3d');
    if (kgCanvas && UI.dashboard.computed?.skill_tree) {
      window.AetherVisuals?.mountKnowledgeGraph3D(kgCanvas, UI.dashboard.computed.skill_tree, (node) => {
        const info = document.getElementById('graph-node-info');
        if (info) {
          info.innerHTML = `<strong class="accent">${window.AetherViews.esc(node.title)}</strong> (${window.AetherViews.esc(node.subject)}) · Status: <strong>${node.status}</strong> · Mastery: <strong>${node.mastery}</strong>` +
            (node.missing_prereqs?.length ? ` · <span class="bad">Blocked by: ${window.AetherViews.esc(node.missing_prereqs.join(', '))}</span>` : ' · <span class="good">Unlocked ✓</span>');
        }
      });
    }

    // Mount Gradient Descent Playground if present
    const gdCanvas = document.getElementById('gd-playground-canvas');
    if (gdCanvas) {
      const slider = document.getElementById('gd-lr-slider');
      const res = window.AetherVisuals?.renderGradientDescentPlayground(gdCanvas, Number(slider?.value || 0.15));
      const vEl = document.getElementById('gd-verdict');
      if (vEl && res) vEl.textContent = res.verdict;
    }

    enhanceRenderedMathAndDiagrams();

    // Bottom nav highlight when browsing a Full Mac Module on Android
    document.querySelectorAll('#mobile-bottom-nav .m-nav-btn').forEach((b) => {
      const active = b.dataset.mtab === 'apps';
      b.classList.toggle('active', active);
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });

    // Sidebar Active State
    document.querySelectorAll('#app-sidebar .nav-item').forEach((btn) => {
      const active = btn.dataset.view === UI.view;
      btn.classList.toggle('active', active);
    });
    document.body.classList.remove('mobile-nav-open');
  }

  function switchView(nextView) {
    const wasSimple = UI.mobileSimpleMode;
    UI.mobileSimpleMode = false;
    if (nextView === UI.view && !wasSimple) return;
    window.AetherAudio?.sfx?.click();
    UI.view = nextView;
    const doSwap = () => { renderCurrentView(); document.getElementById('workspace-stage')?.scrollTo({ top: 0 }); };
    if (document.startViewTransition && !window.AetherMotion?.isPaused()) document.startViewTransition(doSwap);
    else doSwap();
  }

  async function refreshDashboard(render = true) {
    try {
      UI.dashboard = await apiGet('/api/dashboard');
      if (!UI.chatMessages.length && UI.dashboard.state?.chat_history?.length) UI.chatMessages = UI.dashboard.state.chat_history.slice(-16);
      renderHeaderAndTicker();
      if (render) renderCurrentView();
    } catch {
      toast('Could not connect to Aether server on port 8899', 'bad');
    }
  }

  async function refreshOpportunities(force = false) {
    try {
      UI.opportunities = await apiGet(`/api/opportunities?force=${force ? '1' : '0'}`);
      renderHeaderAndTicker();
      if (UI.view === 'radar' || UI.view === 'portfolio') renderCurrentView();
    } catch {}
  }

  function openVoiceModal(mode = 'voice') {
    UI.voiceMode = mode;
    document.querySelectorAll('#voice-mode-pills .pill-tab').forEach((b) => b.classList.toggle('active', b.dataset.vmode === mode));
    const dialog = document.getElementById('voice-dialog');
    if (dialog && !dialog.open) {
      dialog.showModal();
      const canvas = document.getElementById('modal-orb-canvas');
      if (canvas) window.registerJarvisOrb?.(canvas);
    }
    if (mode === 'nightly') {
      const q = 'Nightly accountability check-in: Tell me three things — what you finished today, where you got stuck, and how many hours and energy you have tomorrow.';
      document.getElementById('voice-live-text').textContent = q;
      speakText(q);
    } else if (mode === 'flashcards') {
      const q = 'Voice Flashcards ready! First question: In C programming, what is the key difference between malloc and calloc? Speak your answer!';
      document.getElementById('voice-live-text').textContent = q;
      speakText(q);
    }
  }

  function speakStatusBriefing() {
    if (!UI.dashboard) return;
    const { state, computed } = UI.dashboard;
    const rem = (state.daily_plan?.blocks || []).filter((b) => !b.completed && b.energy !== 'rest');
    const co = (state.carryover_queue || []).filter((c) => !c.done);
    const srs = computed.due_spaced_reviews || [];
    const cons = computed.consultant_live || {};
    const brief = `Morning executive briefing for ${state.profile?.name?.split(' ')[0] || 'Smit'}. ` +
      `You have ${rem.length} strategic blocks left today, ${co.length} carryover items, and ${srs.length} spaced reviews due. ` +
      (rem[0] ? `Top priority next is ${rem[0].label}: ${rem[0].title}. ` : 'All blocks completed! ') +
      `Live consultant earnings are ${Number(cons.earned_usd || 0).toFixed(2)} dollars, and burnout risk is ${computed.burnout?.burnout_score || 20} out of 100.`;
    toast('🔊 Playing Neural Executive Audio Briefing (#6)');
    speakText(brief);
  }

  // #77 Box Breathing 4-4-4-4 Loop
  function toggleBoxBreathing() {
    const halo = document.getElementById('breath-halo');
    const btn = document.getElementById('btn-breath-toggle');
    if (UI.breathingTimer) {
      clearInterval(UI.breathingTimer);
      UI.breathingTimer = null;
      if (halo) { halo.className = 'breath-halo'; halo.textContent = 'READY'; }
      if (btn) btn.textContent = '▶ Start 4-4-4-4 Break Reset';
      return;
    }
    const phases = [['inhale', 'INHALE 4s'], ['hold', 'HOLD 4s'], ['exhale', 'EXHALE 4s'], ['hold', 'HOLD 4s']];
    let idx = 0;
    const step = () => {
      const h = document.getElementById('breath-halo');
      if (!h) { clearInterval(UI.breathingTimer); UI.breathingTimer = null; return; }
      const [cls, txt] = phases[idx % 4];
      h.className = `breath-halo ${cls}`;
      h.textContent = txt;
      idx++;
    };
    step();
    UI.breathingTimer = setInterval(step, 4000);
    if (btn) btn.textContent = '⏹ Stop Breathing Reset';
  }

  // #72 Math-Lock Friction Challenge Modal
  async function openMathLock(ruleId = null) {
    UI.mathLockRuleId = ruleId;
    UI.mathLockData = await apiGet('/api/focus/mathlock');
    const box = document.getElementById('mathlock-questions');
    if (box) {
      box.innerHTML = (UI.mathLockData.questions || []).map((q, i) => `
        <div class="field">
          <label for="ml-ans-${i}">${window.AetherViews.esc(q.prompt)}</label>
          <input id="ml-ans-${i}" data-expected="${window.AetherViews.esc(q.answer)}" class="input" required autocomplete="off" placeholder="Enter exact number...">
        </div>
      `).join('');
    }
    document.getElementById('mathlock-dialog')?.showModal();
  }

  /* ========================================================================
     Live Clock, Pomodoro & Focus Poll
     ======================================================================== */
  setInterval(() => {
    const now = new Date();
    const ct = document.getElementById('clock-time');
    const cd = document.getElementById('clock-date');
    if (ct) ct.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (cd) cd.textContent = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

    if (UI.pomodoro.running) {
      UI.pomodoro.remainingSec = Math.max(0, UI.pomodoro.remainingSec - 1);
      const clock = document.getElementById('pomodoro-clock');
      if (clock) {
        const m = Math.floor(UI.pomodoro.remainingSec / 60);
        const s = UI.pomodoro.remainingSec % 60;
        clock.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
      if (UI.pomodoro.remainingSec === 0) {
        UI.pomodoro.running = false;
        window.AetherAudio?.sfx?.chime();
        speakText('Deep work block complete! Take a screen-free break and try the 5-minute Box Breathing reset.');
        savePomodoroSession();
      }
    }
  }, 1000);

  async function savePomodoroSession() {
    const mins = Math.max(1, Math.round((UI.pomodoro.totalSec - UI.pomodoro.remainingSec) / 60) || Math.round(UI.pomodoro.totalSec / 60));
    const res = await apiPost('/api/focus', { action: 'log_pomodoro', subject: UI.pomodoro.subject, duration_min: mins, distractions: UI.pomodoro.distractions, hour: new Date().getHours() });
    UI.pomodoro.distractions = 0;
    UI.pomodoro.remainingSec = UI.pomodoro.totalSec;
    if (res.dashboard) { UI.dashboard = res.dashboard; renderCurrentView(); }
    toast(`✅ Saved ${mins}m Deep Work block for ${UI.pomodoro.subject}`);
  }

  let _lastLiveSig = '';
  function computeLiveSig(dash) {
    if (!dash) return '';
    const st = dash.state || {};
    const c = dash.computed || {};
    const cons = c.consultant_live || {};
    return [
      st.updated_at || '',
      cons.earned_usd ?? '',
      cons.daily_avg_usd ?? '',
      st.screen_time?.productive_min ?? 0,
      st.screen_time?.distraction_min ?? 0,
      (st.daily_plan?.blocks || []).filter((b) => b.completed).length,
      (st.tasks || []).length,
      (st.syllabus || []).length,
    ].join('|');
  }

  setInterval(async () => {
    if (UI.streaming || document.hidden) return;
    try {
      if (!window.AetherCloud?.isCloudMode()) {
        const fresh = await apiGet('/api/dashboard');
        const sig = computeLiveSig(fresh);
        if (sig && sig !== _lastLiveSig) {
          _lastLiveSig = sig;
          UI.dashboard = fresh;
          renderHeaderAndTicker();
          const activeTag = (document.activeElement?.tagName || '').toUpperCase();
          const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag);
          if (!isTyping) renderCurrentView();
        }
      }
    } catch {}
    if (UI.loraJob?.running) {
      try {
        UI.loraJob = await apiGet('/api/lora/status');
        if (UI.view === 'analytics') renderCurrentView();
        if (!UI.loraJob.running) toast(`⚡ MLX LoRA job finished: ${UI.loraJob.status}`);
      } catch {}
    }
  }, 5000);

  /* ========================================================================
     Master Click Delegation (All v2 + v3 Actions)
     ======================================================================== */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action], [data-theme-pick], .nav-item, #btn-mobile-menu, #mobile-backdrop, #btn-open-voice, #btn-close-voice, #btn-open-phone, #btn-close-phone, #btn-open-cmd, #btn-close-cmd, #btn-toggle-split, #btn-close-split, #btn-evolve-ai, #btn-voice-mic, #btn-voice-stop-tts, #btn-voice-send, #modal-orb-stage, #btn-cancel-mathlock, [data-vmode]');
    if (!btn) return;

    if (btn.id === 'btn-mobile-menu') { document.body.classList.toggle('mobile-nav-open'); return; }
    if (btn.id === 'mobile-backdrop') { document.body.classList.remove('mobile-nav-open'); return; }
    if (btn.dataset.themePick) {
      const th = btn.dataset.themePick;
      document.documentElement.setAttribute('data-theme', th);
      document.querySelectorAll('[data-theme-pick]').forEach((d) => d.classList.toggle('active', d === btn));
      await apiPost('/api/profile', { theme: th });
      if (UI.dashboard?.state?.profile) UI.dashboard.state.profile.theme = th;
      mountActiveCharts();
      return;
    }
    if (btn.classList.contains('nav-item') && btn.dataset.view) return switchView(btn.dataset.view);
    if (btn.id === 'btn-open-voice') return openVoiceModal('voice');
    if (btn.id === 'btn-close-voice') return closeDialogAnimated(document.getElementById('voice-dialog'));
    if (btn.id === 'btn-open-phone') return openPhoneModal();
    if (btn.id === 'btn-close-phone') return closeDialogAnimated(document.getElementById('phone-dialog'));
    if (btn.id === 'btn-open-cmd') return openCommandPalette();
    if (btn.id === 'btn-close-cmd') return closeDialogAnimated(document.getElementById('cmd-dialog'));
    if (btn.id === 'btn-cancel-mathlock') return closeDialogAnimated(document.getElementById('mathlock-dialog'));
    if (btn.id === 'btn-toggle-split' || btn.id === 'btn-close-split') {
      document.body.classList.toggle('split-screen-on');
      renderSplitChat();
      return;
    }
    if (btn.id === 'btn-toggle-warroom') {
      document.body.classList.toggle('layout-warroom');
      return toast(document.body.classList.contains('layout-warroom') ? '⚔️ Exam War Room Density Active' : 'Standard Studio Layout Restored');
    }
    if (btn.id === 'btn-toggle-sfx') {
      const next = !window.AetherAudio.isSfxEnabled();
      window.AetherAudio.setSfxEnabled(next);
      btn.textContent = next ? '🔊 SFX' : '🔇 SFX';
      return;
    }
    if (btn.id === 'btn-pause-motion') {
      const next = !window.AetherMotion.isPaused();
      window.AetherMotion.setPaused(next);
      btn.textContent = next ? 'Resume Motion' : 'Pause Motion';
      return;
    }
    if (btn.id === 'btn-evolve-ai' || btn.dataset.action === 'evolve-ai') {
      toast('⚡ Retraining local Ollama models (aether-jarvis, fast, coder)...');
      const res = await apiPost('/api/train', {});
      toast(res.ok ? `✅ Trained ${res.models?.length || 3} local Jarvis models!` : 'Retrain completed with notes.', res.ok ? 'info' : 'warn');
      await refreshDashboard();
      return;
    }
    if (btn.dataset.vmode) return openVoiceModal(btn.dataset.vmode);
    if (btn.id === 'btn-voice-mic' || btn.id === 'modal-orb-stage') return startJarvisVoiceLoop();
    if (btn.id === 'btn-voice-stop-tts') return stopSpeaking();
    if (btn.id === 'btn-voice-send') {
      const inp = document.getElementById('voice-text-fallback');
      if (inp?.value.trim()) { const t = inp.value.trim(); inp.value = ''; sendVoiceTurn(t); }
      return;
    }

    const act = btn.dataset.action;
    if (!act) return;

    if (act === 'jump-feature') return jumpToFeature(btn.dataset.target);
    if (act === 'install-pwa') {
      const ev = window.__SMIT_INSTALL_PROMPT;
      if (ev) {
        ev.prompt();
        const choice = await ev.userChoice;
        window.__SMIT_INSTALL_PROMPT = null;
        renderCurrentView();
        return toast(choice?.outcome === 'accepted' ? '✅ Installing Smit\'s Study OS on your home screen!' : 'You can install anytime from Chrome Menu → Add to Home screen.');
      }
      return toast('Tap Chrome Menu (⋮) → Add to Home screen → Install!');
    }
    if (act === 'open-cmd-palette') return openCommandPalette();
    if (act === 'open-mobile-full-module') {
      UI.view = btn.dataset.view || 'command';
      UI.mobileSimpleMode = false;
      renderCurrentView();
      document.getElementById('workspace-stage')?.scrollTo({ top: 0 });
      return;
    }
    if (act === 'toggle-mobile-simple') {
      UI.mobileSimpleMode = !UI.mobileSimpleMode;
      renderCurrentView();
      return;
    }
    if (act === 'set-mobile-tab') {
      UI.mobileTab = btn.dataset.mtab || 'today';
      UI.mobileSimpleMode = true;
      renderCurrentView();
      document.getElementById('workspace-stage')?.scrollTo({ top: 0 });
      return;
    }
    if (act === 'open-phone-modal') return openPhoneModal();
    if (act === 'cloud-google-signin') {
      const r = await window.AetherCloud.signInGoogle();
      toast(r.ok ? '✅ Signed in with Google — Cloud Sync live!' : (r.error || 'Sign-in cancelled'), r.ok ? 'info' : 'warn');
      await refreshDashboard(true);
      return;
    }
    if (act === 'cloud-push-now') {
      await window.AetherCloud.pushNow();
      return toast('☁️ Synced latest state to Cloud Firestore!');
    }
    if (act === 'cloud-signout') {
      await window.AetherCloud.signOutCloud();
      await refreshDashboard(true);
      return toast('Signed out of Cloud Sync.');
    }
    if (act === 'mac-cloud-sync-now') {
      toast('↻ Syncing Mac ↔ Cloud Firestore...');
      const r = await apiPost('/api/cloud/sync_now', {});
      if (r.dashboard) UI.dashboard = r.dashboard;
      renderPhoneConnectModal();
      renderCurrentView();
      return toast(r.ok ? `✅ Cloud sync done (${r.direction})!` : (r.error || 'Sync failed'), r.ok ? 'info' : 'warn');
    }
    if (act === 'mac-telegram-test') {
      const r = await apiPost('/api/cloud/telegram_test', {});
      return toast(r.message || (r.ok ? 'Sent!' : 'Configure bot first'), r.ok ? 'info' : 'warn');
    }
    if (act === 'set-subtab') {
      UI.subTabs[btn.dataset.group] = btn.dataset.tab;
      return renderCurrentView();
    }
    if (act === 'set-subj-chart') {
      UI.subjectChartMode = btn.dataset.mode;
      return renderCurrentView();
    }
    if (act === 'step-chapter') {
      const r = await apiPost('/api/syllabus/chapters', {
        subject_id: btn.dataset.sub,
        completed_chapters: Number(btn.dataset.done),
        total_chapters: Number(btn.dataset.total),
      });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      return toast(`📘 ${r.subject}: ${r.completed_chapters}/${r.total_chapters} chapters (${r.remaining_chapters} carried over)`);
    }
    if (act === 'delete-subject') {
      const r = await apiPost('/api/syllabus/subject', { action: 'delete', subject_id: btn.dataset.sub });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      return toast('🗑 Subject removed from syllabus.');
    }
    if (act === 'delete-topic') {
      const r = await apiPost('/api/syllabus/topic', { action: 'delete', subject_id: btn.dataset.sub, topic_id: btn.dataset.top });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      return toast('✕ Topic removed.');
    }
    if (act === 'phone-tunnel-start') {
      toast('🚀 Starting secure Cloudflare HTTPS Phone Tunnel...');
      const r = await apiPost('/api/phone/tunnel/start', {});
      await refreshDashboard(false);
      renderPhoneConnectModal();
      return toast(r.ok ? `✅ HTTPS Phone URL ready: ${r.https_url}` : (r.error || 'Starting tunnel...'), r.ok ? 'info' : 'warn');
    }
    if (act === 'phone-tunnel-stop') {
      await apiPost('/api/phone/tunnel/stop', {});
      await refreshDashboard(false);
      renderPhoneConnectModal();
      return toast('⏹ HTTPS Phone Tunnel stopped.');
    }
    if (act === 'phone-pin-rotate') {
      const r = await apiPost('/api/phone/pin/rotate', {});
      await refreshDashboard(false);
      renderPhoneConnectModal();
      return toast(`🔐 Rotated Phone Security PIN → ${r.pin}`);
    }
    if (act === 'toggle-keep-awake') {
      const r = await apiPost('/api/phone/keep_awake', { enable: btn.dataset.val === '1' });
      if (r.dashboard) UI.dashboard = r.dashboard;
      renderPhoneConnectModal();
      return toast(r.keep_awake ? '☕ Mac Keep-Awake (caffeinate) ON — Phone can reach Jarvis all day!' : 'Mac Keep-Awake OFF.');
    }
    if (act === 'delete-timetable') {
      const r = await apiPost('/api/college', { action: 'delete_timetable', id: btn.dataset.id });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast('Removed class from timetable.');
    }
    if (act === 'test-reminder-ping') {
      await apiPost('/api/reminders', { action: 'test_ping', kind: btn.dataset.kind || 'morning' });
      return toast(`🔔 Fired native macOS ${btn.dataset.kind} accountability notification!`);
    }
    if (act === 'open-voice') return openVoiceModal('voice');
    if (act === 'open-guide') { document.getElementById('guide-dialog')?.showModal?.(); return; }
    if (act === 'close-guide') { document.getElementById('guide-dialog')?.close?.(); return; }
    if (act === 'open-pet-modal') {
      const dlg = document.getElementById('pet-dialog');
      const body = document.getElementById('pet-modal-body');
      if (body && UI.dashboard) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      dlg?.showModal?.();
      return;
    }
    if (act === 'close-pet-modal') { document.getElementById('pet-dialog')?.close?.(); return; }
    if (act === 'pet-poke') {
      spawnSparkleBurst(btn);
      window.AetherAudio?.sfx?.click?.();
      const r = await apiPost('/api/pet', { action: 'poke' });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return;
    }
    if (act === 'pet-bored') {
      spawnSparkleBurst(btn);
      window.AetherAudio?.sfx?.chime?.();
      const r = await apiPost('/api/pet', { action: 'bored_spark' });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast(`🎲 ${r.spark?.title || 'Mini-Challenge ready!'}`);
    }
    if (act === 'pet-attack-boss') {
      spawnSparkleBurst(btn);
      window.AetherAudio?.sfx?.success?.();
      const r = await apiPost('/api/pet', { action: 'attack_boss', id: btn.dataset.id, damage: 150 });
      if (r.dashboard) {
        UI.dashboard = r.dashboard;
        renderCurrentView();
        const body = document.getElementById('pet-modal-body');
        if (body) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      }
      return toast('⚔️ Dealt 150 damage to Boss!');
    }
    if (act === 'pet-del-boss') {
      const r = await apiPost('/api/pet', { action: 'delete_boss', id: btn.dataset.id });
      if (r.dashboard) {
        UI.dashboard = r.dashboard;
        renderCurrentView();
        const body = document.getElementById('pet-modal-body');
        if (body) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      }
      return;
    }
    if (act === 'pet-buy-skin') {
      const r = await apiPost('/api/pet', { action: 'buy_skin', skin_id: btn.dataset.skin });
      if (!r.ok) return toast(`🪙 ${r.error || 'Need more Study Coins!'}`);
      spawnSparkleBurst(btn);
      window.AetherAudio?.sfx?.success?.();
      if (r.dashboard) {
        UI.dashboard = r.dashboard;
        renderCurrentView();
        const body = document.getElementById('pet-modal-body');
        if (body) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      }
      return toast('✨ Companion skin updated!');
    }
    if (act === 'focus-el') {
      const target = document.getElementById(btn.dataset.target || '');
      if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => target.focus(), 180); }
      return;
    }
    if (act === 'goto-view') return switchView(btn.dataset.view);
    if (act === 'speak-briefing') return speakStatusBriefing();
    if (act === 'speak-text') return speakText(btn.dataset.text || '');
    if (act === 'copy-text') { navigator.clipboard?.writeText(btn.dataset.text || ''); return toast('📋 Copied!'); }
    if (act === 'print-pdf') { window.print(); return; }

    // Command Center v2 + v3 actions
    if (act === 'prefill-plan') {
      const inp = document.getElementById('overview-quick-plan-inp');
      if (inp) { inp.value = btn.dataset.text || ''; inp.focus(); }
      return;
    }
    if (act === 'set-energy') {
      const synth = document.getElementById('plan-synth-bar');
      const smsg = document.getElementById('plan-synth-msg');
      if (synth) { if (smsg) smsg.textContent = `Synthesizing ${btn.dataset.energy.toUpperCase()} energy plan...`; synth.classList.add('active'); }
      const [r] = await Promise.all([apiPost('/api/plan/generate', { energy: btn.dataset.energy }), new Promise((res) => setTimeout(res, 420))]);
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      const cnt = (r.dashboard?.state?.daily_plan?.blocks || []).length;
      if (cnt === 0) {
        switchView('plan');
        return toast('📅 Your plan is empty — add items here or speak your plan to Jarvis!');
      }
      window.AetherAudio?.sfx?.success?.();
      return toast(`⚡ Re-matched for ${btn.dataset.energy.toUpperCase()} energy.`);
    }
    if (act === 'block-start' || act === 'block-done' || act === 'block-delete') {
      const p = { id: btn.dataset.id };
      if (act === 'block-delete') p.action = 'delete';
      else if (act === 'block-start') p.started = btn.dataset.val === '1';
      else p.completed = btn.dataset.val === '1';
      if (act === 'block-done' && p.completed) { spawnSparkleBurst(btn); window.AetherAudio?.sfx?.success?.(); }
      const r = await apiPost('/api/plan/block', p);
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      if (act === 'block-start') toast(p.started ? '▶ Live! Timer is counting up in your top window.' : '⏸ Timer paused.');
      return;
    }
    if (act === 'rollover-plan') { const r = await apiPost('/api/plan/rollover', {}); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(`↪ Carried over ${r.added || 0} unfinished block(s).`); }
    if (act === 'rebalance-lost') { const r = await apiPost('/api/plan/rebalance', { lost_hours: Number(btn.dataset.hrs || 1.5) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(`🔄 Rebalanced (-${btn.dataset.hrs}h): deferred ${r.deferred_count || 0} low-priority block(s).`); }
    if (act === 'activate-comeback') { const r = await apiPost('/api/plan/comeback', {}); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🩹 Guilt-Free 30-Min Comeback Protocol activated — streak protected!'); }
    if (act === 'fill-example-checkin') {
      document.getElementById('chk-finished').value = 'Completed 2 lectures';
      document.getElementById('chk-stuck').value = '';
      document.getElementById('chk-raw').value = '2.5 hours free tomorrow';
      document.getElementById('chk-hours').value = '2.5';
      document.getElementById('chk-energy').value = 'high';
      return toast('Ready — edit with your real day!');
    }
    if (act === 'dictate-checkin') return startOneShotDictation((t) => { const el = document.getElementById('chk-raw'); if (el) el.value = t; toast(`🎙 "${t}"`); });
    if (act === 'complete-carryover') { const r = await apiPost('/api/tasks', { action: 'complete_carryover', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (act === 'task-start' || act === 'task-done') { const p = { action: 'toggle', id: btn.dataset.id }; if (act === 'task-start') p.started = btn.dataset.val === '1'; else p.done = btn.dataset.val === '1'; const r = await apiPost('/api/tasks', p); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (act === 'run-reality-trim') { const r = await apiPost('/api/analytics/reality_check', { auto_trim: true }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(`⚖️ ${r.reality?.verdict}`); }

    // Chat Studio + Super-Intelligence Toggles + Vocab
    if (act === 'set-chat-mode') { UI.chatMode = btn.dataset.mode; return renderCurrentView(); }
    if (act === 'toggle-web-search') { UI.webSearch = !UI.webSearch; toast(UI.webSearch ? '🌐 Live Web Search ON (DuckDuckGo + Wikipedia citations)' : '🌐 Live Web Search OFF'); return renderCurrentView(); }
    if (act === 'toggle-deep-think') { UI.deepThink = !UI.deepThink; toast(UI.deepThink ? '🧠 Deep-Think Reasoning Trace ON (Qwen3)' : '🧠 Deep-Think OFF (Fast mode)'); return renderCurrentView(); }
    if (act === 'clear-chat') { UI.chatMessages = []; return renderCurrentView(); }
    if (act === 'chat-chip') return sendChatMessage(btn.dataset.prompt || '');
    if (act === 'chat-mic') return startOneShotDictation((t) => sendChatMessage(t));
    if (act === 'toggle-vocab') { const r = await apiPost('/api/career', { action: 'toggle_vocab', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }

    // Syllabus FSRS & College Attendance
    if (act === 'complete-srs') { const r = await apiPost('/api/syllabus/topic', { action: 'complete_srs', subject_id: btn.dataset.sub, topic_id: btn.dataset.top }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('✅ FSRS review logged!'); }
    if (act === 'fsrs-rate') { const r = await apiPost('/api/fsrs/review', { topic_id: btn.dataset.top, rating: Number(btn.dataset.rating) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(`📉 FSRS updated (Next due ${r.card?.next_due}, Stability ${r.card?.stability}d)`); }
    if (act === 'college-attend') { const r = await apiPost('/api/college', { action: 'attend', id: btn.dataset.id, present: btn.dataset.present === '1' }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }

    // Coding Sandbox, Tracer, Big-O & Coaches
    if (act === 'sandbox-run') {
      UI.sandboxCode = document.getElementById('sb-code')?.value || '';
      toast('⚡ Running locally in sandbox...');
      UI.sandboxResult = await apiPost('/api/code/run', { language: document.getElementById('sb-lang')?.value || 'python', code: UI.sandboxCode, stdin: document.getElementById('sb-stdin')?.value || '', trace: btn.dataset.trace === '1' });
      UI.bigoResult = null;
      return renderCurrentView();
    }
    if (act === 'sandbox-bigo') {
      UI.sandboxCode = document.getElementById('sb-code')?.value || '';
      toast('📈 Profiling empirical Big-O across n = 50..1500...');
      UI.bigoResult = await apiPost('/api/code/bigo', { code: UI.sandboxCode });
      return renderCurrentView();
    }
    if (act === 'complete-dsa-srs') { const r = await apiPost('/api/dsa_sheet', { action: 'complete_dsa_srs', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🔥 DSA spaced repetition advanced!'); }
    if (act === 'run-ai-tool') {
      toast('🤖 Running local AI Coding Coach...');
      const r = await apiPost('/api/ai/tool', { tool: btn.dataset.tool, code: document.getElementById('sb-code')?.value || '', topic: 'Arrays, Loops & Linear Algebra' });
      UI.codingCoachOut = r.text || r.error || '';
      return renderCurrentView();
    }

    // Recall & Viva Suite
    if (act === 'set-recall-tab') { UI.recallTab = btn.dataset.tab; return renderCurrentView(); }
    if (act === 'save-note-vault') { const c = document.getElementById('quiz-notes-input')?.value || ''; const s = document.getElementById('quiz-subject')?.value || 'General'; if (!c.trim()) return; const r = await apiPost('/api/notes', { title: `${s} Notes`, subject: s, content: c }); if (r.dashboard) UI.dashboard = r.dashboard; return toast('💾 Saved & indexed into Local RAG!'); }
    if (act === 'pick-quiz-opt') { UI.quizAnswers[Number(btn.dataset.qi)] = Number(btn.dataset.oi); return renderCurrentView(); }
    if (act === 'dictate-feynman') return startOneShotDictation((t) => { const el = document.getElementById('feyn-explanation'); if (el) el.value = (el.value ? el.value + ' ' : '') + t; });
    if (act === 'toggle-deadline') { const r = await apiPost('/api/deadlines', { action: 'toggle_done', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (act === 'gen-cheatsheet') {
      toast('📐 Generating 1-Page LaTeX Formula Cheat Sheet...');
      const txt = document.getElementById('recall-super-inp')?.value || 'Linear Algebra & Calculus';
      const r = await apiPost('/api/ai/cheatsheet', { subject: txt.slice(0, 60), topics: txt });
      UI.recallSuperOut = r.markdown || '';
      return renderCurrentView();
    }
    if (act === 'gen-flowchart') {
      toast('🔀 Generating Mermaid Flowchart from code...');
      const code = document.getElementById('recall-super-inp')?.value || document.getElementById('viva-code-input')?.value || 'for i in range(n): sum += i';
      const r = await apiPost('/api/ai/flowchart', { code });
      UI.mermaidCode = r.mermaid || '';
      return renderCurrentView();
    }
    if (act === 'run-recall-tool') {
      toast('⚡ Running Academic Specialist AI...');
      const txt = document.getElementById('recall-super-inp')?.value || '';
      const r = await apiPost('/api/ai/tool', { tool: btn.dataset.tool, text: txt, subject: txt.slice(0, 40) || 'Linear Algebra', details: txt });
      UI.recallSuperOut = r.exam ? JSON.stringify(r.exam, null, 2) : (r.text || r.error || '');
      return renderCurrentView();
    }
    if (act === 'run-pitch-coach') {
      const txt = document.getElementById('recall-super-inp')?.value || 'Hi judges, we built Aether Personal AI OS to solve student study drift with 100% free local Ollama models.';
      const r = await apiPost('/api/ai/pitch', { transcript: txt, duration_sec: 45 });
      UI.recallSuperOut = `**Pace:** ${r.wpm} WPM (${r.pace_verdict})\n**Filler Words:** ${JSON.stringify(r.filler_words)}\n\n${r.feedback}`;
      return renderCurrentView();
    }
    if (act === 'gen-citation') {
      const txt = document.getElementById('recall-super-inp')?.value || 'Vaswani et al., Attention Is All You Need';
      const r = await apiPost('/api/ai/citation', { author: 'Author', title: txt, year: '2026', source: 'ArXiv / Technical Reference' });
      UI.recallSuperOut = `**IEEE:**\n${r.ieee}\n\n**APA:**\n${r.apa}`;
      return renderCurrentView();
    }

    // Focus Shield, Math-Lock, DND, Box Breathing & Pomodoro
    if (act === 'fs-toggle-timer') { const r = await apiPost('/api/focus', { action: 'toggle_timer', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (act === 'fs-fast-forward') { const r = await apiPost('/api/focus', { action: 'tick', id: btn.dataset.id, delta_sec: Number(btn.dataset.sec || 300) }); if (r.event) { toast(`🛡️ ${r.event.message}`, r.event.type === 'paused' ? 'bad' : 'warn'); speakText(r.event.message); } if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); } return; }
    if (act === 'fs-reset') {
      const rule = (UI.dashboard?.state?.focus_shield?.rules || []).find((x) => x.id === btn.dataset.id);
      if (rule?.paused_for_day) return openMathLock(btn.dataset.id);
      const r = await apiPost('/api/focus', { action: 'reset_rule', id: btn.dataset.id });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      return toast('↺ Rule reset.');
    }
    if (act === 'open-mathlock') return openMathLock(null);
    if (act === 'trigger-dnd') { const r = await apiPost('/api/focus/dnd', { enable: true }); return toast(`🌙 ${r.message || 'macOS Focus armed!'}`); }
    if (act === 'toggle-breathing') return toggleBoxBreathing();
    if (act === 'pom-preset') { const m = Number(btn.dataset.min || 50); UI.pomodoro.running = false; UI.pomodoro.totalSec = m * 60; UI.pomodoro.remainingSec = m * 60; return renderCurrentView(); }
    if (act === 'pom-toggle') { UI.pomodoro.running = !UI.pomodoro.running; if (UI.pomodoro.running) apiPost('/api/focus/dnd', { enable: true }); return renderCurrentView(); }
    if (act === 'pom-distraction') { UI.pomodoro.distractions += 1; toast('Distraction logged!', 'warn'); return renderCurrentView(); }
    if (act === 'pom-complete') return savePomodoroSession();

    // Portfolio: Git Scan, Good-First-Issues, AI Generators
    if (act === 'log-github-push') { const r = await apiPost('/api/portfolio', { action: 'log_github_push' }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🐙 Weekly GitHub push logged!'); }
    if (act === 'scan-git-repos') { toast('🔍 Scanning local Mac git repositories...'); const r = await apiGet('/api/git/scan'); UI.gitRepos = r.repos || []; return renderCurrentView(); }
    if (act === 'fetch-gfi') { toast('🌍 Searching live GitHub Python good-first-issues...'); const r = await apiGet('/api/github/issues?topic=python'); UI.goodFirstIssues = r.issues || []; return renderCurrentView(); }
    if (act === 'run-portfolio-tool') {
      toast('✨ Generating portfolio artifact...');
      const r = await apiPost('/api/ai/tool', { tool: btn.dataset.tool, title: 'Aether Personal AI OS', details: '1st-year CS/AI-ML portfolio: Linear Algebra NumPy engine, Kaggle Housing Regression (RMSE 0.148), Local Ollama Jarvis OS' });
      UI.portfolioToolOut = r.text || r.error || '';
      return renderCurrentView();
    }

    // Work, Consultant Engine, CRM, Standup
    if (act === 'start-consultant-engine') { toast('▶ Triggering Consultant Engine (8787)...'); const r = await apiPost('/api/work', { action: 'start_consultant_engine', mode: btn.dataset.mode || 'asi' }); return toast(r.ok ? '✅ Consultant Engine triggered!' : (r.message || 'Quant Studio standby.'), r.ok ? 'info' : 'warn'); }
    if (act === 'move-crm') { const r = await apiPost('/api/career', { action: 'move_crm', id: btn.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (act === 'run-work-tool') { toast('📋 Generating daily standup...'); const r = await apiPost('/api/ai/tool', { tool: btn.dataset.tool }); UI.workToolOut = r.text || ''; return renderCurrentView(); }

    // Radar & War-Room
    if (act === 'refresh-opportunities') { toast('↻ Syncing Codeforces, LeetCode, AtCoder, CodeChef & ArXiv...'); await refreshOpportunities(true); return toast('✅ All live feeds updated!'); }
    if (act === 'add-opp-deadline') { const r = await apiPost('/api/deadlines', { action: 'add', title: btn.dataset.title, subject: 'Contest / Career', category: btn.dataset.cat || 'Contest', due_date: btn.dataset.date, buffer_days: 1, weightage: 15 }); if (r.dashboard) UI.dashboard = r.dashboard; return toast(`📅 Tracked '${btn.dataset.title}'!`); }
    if (act === 'gen-hack-pack') {
      toast('🔥 Generating 48h Hackathon Pitch & Devpost Pack...');
      const r = await apiPost('/api/ai/tool', { tool: 'hackathon_pack', name: document.getElementById('hack-proj-inp')?.value || 'Aether AI', details: document.getElementById('hack-proj-inp')?.value || '' });
      UI.hackPackOut = r.text || '';
      return renderCurrentView();
    }

    // System OS Tools: Backup, MLX LoRA Training, Embeddings, Private GitHub Sync, Skills, JSON
    if (act === 'backfill-embeddings') {
      toast('🧬 Computing 768-dim neural vectors via nomic-embed-text...');
      const r = await apiPost('/api/rag/backfill', { max_chunks: 80 });
      return toast(`✅ Embedded ${r.embedded || 0} RAG chunks locally!`);
    }
    if (act === 'start-lora-train') {
      const model = document.getElementById('lora-model-sel')?.value || 'mlx-community/Qwen2.5-3B-Instruct-4bit';
      const iters = Number(document.getElementById('lora-iters-inp')?.value || 30);
      toast(`⚡ Launching real Apple Silicon MLX LoRA (${iters} iters)...`);
      const r = await apiPost('/api/lora/train', { model, iters });
      UI.loraJob = r.job || null;
      UI.systemToolOut = r.ok ? `🚀 Training started on ${model} (${iters} iters)` : (r.error || 'Could not start LoRA');
      renderCurrentView();
      return;
    }
    if (act === 'sync-github') {
      toast('☁️ Pushing Smit\'s Study OS to private GitHub repo...');
      const r = await apiPost('/api/system/git_sync', {});
      UI.systemToolOut = r.ok ? `✅ Synced to ${r.repo}\n${r.output}` : `⚠️ Sync issue: ${r.output || r.error}`;
      toast(r.ok ? '✅ Pushed cleanly to private GitHub repo!' : 'GitHub sync had a notice — see output.', r.ok ? 'info' : 'warn');
      return renderCurrentView();
    }
    if (act === 'create-backup') { const r = await apiPost('/api/system/backup', {}); UI.systemToolOut = `✅ Backup saved: ${r.filename} (${r.total_backups} total snapshots)`; return renderCurrentView(); }
    if (act === 'export-lora') { const r = await apiPost('/api/system/export_lora', {}); UI.systemToolOut = `✅ Exported ${r.examples_count} instruction pairs → ${r.file}\nRun: ${r.mlx_command}`; return renderCurrentView(); }
    if (act === 'run-skill') { const r = await apiPost('/api/skills', { id: btn.dataset.id }); UI.skillOut = r.output?.summary || JSON.stringify(r.output, null, 2); return renderCurrentView(); }
    if (act === 'download-json') { const b = new Blob([JSON.stringify(UI.dashboard.state, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `aether_state_${new Date().toISOString().slice(0, 10)}.json`; a.click(); return toast('⬇ JSON downloaded!'); }
    if (act === 'save-json-state') { try { const parsed = JSON.parse(document.getElementById('single-json-editor').value); const r = await apiPost('/api/state/import', parsed); if (r.ok && r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); toast('💾 Single Study State saved!'); } } catch (err) { toast(`JSON Error: ${err.message}`, 'bad'); } return; }
  });

  /* ========================================================================
     Master Form Submissions
     ======================================================================== */
  document.addEventListener('submit', async (e) => {
    const form = e.target;
    if (!form) return;
    e.preventDefault();

    if (form.id === 'mobile-quick-task-form') {
      const inp = document.getElementById('mq-task-title');
      const r = await apiPost('/api/tasks', { action: 'add', title: inp.value, category: 'Study', energy: 'medium' });
      inp.value = '';
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast('✅ Task added & synced!');
    }
    if (form.id === 'mobile-quick-code-form') {
      const inp = document.getElementById('mq-code-title');
      const r = await apiPost('/api/coding', {
        action: 'add_problem',
        title: inp.value,
        platform: document.getElementById('mq-code-plat').value,
        difficulty: document.getElementById('mq-code-diff').value,
      });
      inp.value = '';
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast('🔥 Coding problem logged & streak updated!');
    }
    if (form.id === 'gh-cloud-sync-form') {
      window.AetherCloud.saveGithubSyncConfig({
        repo: document.getElementById('gh-sync-repo').value.trim(),
        token: document.getElementById('gh-sync-token').value.trim(),
      });
      toast('☁️ Syncing with your private GitHub repo...');
      const r = await window.AetherCloud.pullStateFromGithub(true);
      await refreshDashboard(true);
      return toast(r.ok ? `✅ Synced cleanly (${r.direction})!` : (r.error || 'Check token permissions'), r.ok ? 'info' : 'bad');
    }
    if (form.id === 'cloud-ai-form') {
      window.AetherCloud.saveCloudAiConfig({
        provider: document.getElementById('cloud-ai-provider').value,
        apiKey: document.getElementById('cloud-ai-key').value.trim(),
      });
      await refreshDashboard(true);
      return toast('✨ Saved Free Cloud AI key locally on this device!');
    }
    if (form.id === 'cloud-signin-form') {
      const r = await window.AetherCloud.signInEmailPassword(
        document.getElementById('cs-email').value.trim(),
        document.getElementById('cs-pass').value,
        true,
      );
      toast(r.ok ? '🔓 Cloud Sync connected!' : (r.error || 'Sign-in failed'), r.ok ? 'info' : 'bad');
      await refreshDashboard(true);
      return;
    }
    if (form.id === 'mac-cloud-config-form') {
      const r = await apiPost('/api/cloud/config', {
        firebase_project_id: document.getElementById('fb-proj-inp').value.trim(),
        firebase_api_key: document.getElementById('fb-key-inp').value.trim(),
        firebase_app_id: document.getElementById('fb-appid-inp').value.trim(),
      });
      if (r.dashboard) UI.dashboard = r.dashboard;
      renderPhoneConnectModal();
      return toast('☁️ Saved Firebase config & generated firebase_config.js!');
    }
    if (form.id === 'mac-cloud-signin-form') {
      toast('🔓 Linking Mac sync daemon to Firebase...');
      const r = await apiPost('/api/cloud/signin', {
        email: document.getElementById('fb-email-inp').value.trim(),
        password: document.getElementById('fb-pass-inp').value,
        create_if_missing: true,
      });
      if (r.dashboard) UI.dashboard = r.dashboard;
      renderPhoneConnectModal();
      return toast(r.ok ? '✅ Mac ↔ Cloud Firestore 2-way sync ACTIVE!' : (r.error || 'Sign-in failed'), r.ok ? 'info' : 'bad');
    }
    if (form.id === 'mac-telegram-form') {
      const r = await apiPost('/api/cloud/config', {
        telegram_bot_token: document.getElementById('tg-token-inp').value.trim(),
        telegram_chat_id: document.getElementById('tg-chat-inp').value.trim(),
      });
      if (r.dashboard) UI.dashboard = r.dashboard;
      renderPhoneConnectModal();
      return toast('✈️ Private Telegram Bot saved! Tap Test Ping to verify.');
    }
    if (form.id === 'pin-unlock-form') {
      const errEl = document.getElementById('pin-unlock-err');
      const r = await apiPost('/api/auth/unlock', { pin: document.getElementById('pin-unlock-input').value });
      if (r.ok) {
        if (errEl) errEl.textContent = '';
        document.getElementById('pin-dialog')?.close();
        toast('🔓 Unlocked AETHER Personal AI OS!');
        await refreshDashboard(true);
        refreshOpportunities(false);
      } else if (errEl) {
        errEl.textContent = r.error || 'Wrong PIN';
      }
      return;
    }
    if (form.id === 'add-timetable-form') {
      const r = await apiPost('/api/college', {
        action: 'add_timetable',
        day: document.getElementById('tt-day').value,
        start: document.getElementById('tt-start').value,
        end: document.getElementById('tt-end').value,
        label: document.getElementById('tt-label').value,
      });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast('📅 Class slot added & free study windows updated!');
    }
    if (form.id === 'reminders-form') {
      const r = await apiPost('/api/reminders', {
        enabled: true,
        morning_time: document.getElementById('rem-morning').value,
        evening_time: document.getElementById('rem-evening').value,
      });
      if (r.dashboard) UI.dashboard = r.dashboard;
      return toast(`🔔 Saved macOS daily pings (${r.reminders?.morning_time} & ${r.reminders?.evening_time})!`);
    }
    if (form.id === 'split-chat-form') { const i = document.getElementById('split-chat-input'); const t = i.value; i.value = ''; return sendChatMessage(t, true); }
    if (form.id === 'mathlock-form') {
      const inputs = [...form.querySelectorAll('input[data-expected]')];
      const allRight = inputs.every((inp) => inp.value.trim() === inp.dataset.expected);
      if (!allRight) return toast('❌ Incorrect math answer! Stay locked in and try again.', 'bad');
      closeDialogAnimated(document.getElementById('mathlock-dialog'));
      if (UI.mathLockRuleId) {
        const r = await apiPost('/api/focus', { action: 'reset_rule', id: UI.mathLockRuleId });
        if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      }
      return toast('✅ Math-Lock passed! Unlocked.');
    }
    if (form.id === 'goal-filter-form') {
      toast('⚖️ Scoring goal ROI...');
      const r = await apiPost('/api/ai/tool', { tool: 'goal_filter', idea: document.getElementById('gf-idea').value });
      UI.toolResults.goal_filter = r.text || '';
      return renderCurrentView();
    }
    if (form.id === 'vision-form') {
      if (!UI.visionImageB64) return toast('Upload a screenshot/image first!', 'warn');
      toast('👁️ Analyzing image with local Gemma4 multimodal vision...');
      const r = await apiPost('/api/ai/vision', { image: UI.visionImageB64, prompt: document.getElementById('vision-prompt').value });
      UI.visionResult = r.ok ? r.text : (r.error || 'Vision error');
      return renderCurrentView();
    }
    if (form.id === 'council-form') {
      toast('🏛️ Convening 3-Agent Boardroom Council (Strategist · Critic · Professor)...');
      UI.councilResult = await apiPost('/api/ai/council', { topic: document.getElementById('council-topic').value });
      return renderCurrentView();
    }
    if (form.id === 'yt-rag-form') {
      toast('▶ Fetching YouTube lecture captions & indexing into RAG...');
      const r = await apiPost('/api/rag/youtube', { url: document.getElementById('yt-url-inp').value });
      UI.ragAnswer = r.ok ? `**Indexed: ${r.video?.title}**\n\n${r.summary}` : (r.error || 'Could not fetch video');
      if (r.dashboard) UI.dashboard = r.dashboard;
      return renderCurrentView();
    }
    if (form.id === 'rag-query-form') {
      toast('🔍 Searching indexed PDFs, notes & transcripts...');
      const r = await apiPost('/api/rag/query', { query: document.getElementById('rag-q-inp').value });
      UI.ragAnswer = r.answer || (r.hits?.length ? r.hits.map((h) => `[${h.title} p.${h.page}] ${h.text}`).join('\n\n') : 'No matching chunks yet — upload a PDF or save notes first!');
      return renderCurrentView();
    }
    if (form.id === 'calibration-form') {
      const r = await apiPost('/api/calibration', { subject: document.getElementById('cal-subj').value, predicted_pct: Number(document.getElementById('cal-pred').value), actual_pct: Number(document.getElementById('cal-act').value) });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast(`⚖️ ${r.entry?.verdict}`);
    }
    if (form.id === 'sleep-log-form') {
      const r = await apiPost('/api/habits', { action: 'log_sleep', hours: Number(document.getElementById('sleep-hrs').value), wake_time: document.getElementById('sleep-wake').value });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast('😴 Sleep synced with Burnout & Circadian Engine!');
    }
    if (form.id === 'cashflow-form') {
      const r = await apiPost('/api/career', { action: 'add_cashflow', type: document.getElementById('cf-type').value, amount_usd: Number(document.getElementById('cf-amt').value), note: document.getElementById('cf-note').value });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return;
    }
    if (form.id === 'crm-add-form') {
      const r = await apiPost('/api/career', { action: 'add_crm', company: document.getElementById('crm-co').value, role: document.getElementById('crm-role').value });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return;
    }
    if (form.id === 'startup-val-form') {
      toast('🧪 Running YC Partner Startup Stress-Test...');
      const r = await apiPost('/api/ai/tool', { tool: 'startup_validator', idea: document.getElementById('sv-idea').value });
      UI.workToolOut = r.text || '';
      return renderCurrentView();
    }

    // Core v2 Forms
    if (form.id === 'checkin-form') {
      const r = await apiPost('/api/checkin', { finished: document.getElementById('chk-finished').value, stuck: document.getElementById('chk-stuck').value, raw_text: document.getElementById('chk-raw').value, hours: Number(document.getElementById('chk-hours').value || 2.5), energy: document.getElementById('chk-energy').value });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast(`⚡ Strategic Plan generated!`);
    }
    if (form.id === 'pet-strategize-form') {
      const inp = document.getElementById('pet-goal-inp');
      const goal = (inp?.value || '').trim();
      if (inp) inp.value = '';
      toast('⚡ NOVA is crafting your study strategy...');
      const r = await apiPost('/api/pet', { action: 'strategize', goal, add_to_plan: Boolean(goal) });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      window.AetherAudio?.sfx?.success?.();
      return toast(r.added_blocks ? `✅ NOVA added ${r.added_blocks} block(s) & strategized your day!` : '⚡ Strategy updated!');
    }
    if (form.id === 'pet-customize-form') {
      const r = await apiPost('/api/pet', {
        action: 'rename',
        name: document.getElementById('pet-name-inp')?.value || 'NOVA',
        style: document.getElementById('pet-style-sel')?.value || 'cyber_bot',
      });
      if (r.dashboard) {
        UI.dashboard = r.dashboard;
        renderCurrentView();
        const body = document.getElementById('pet-modal-body');
        if (body) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      }
      return toast('✨ Companion updated!');
    }
    if (form.id === 'pet-boss-form') {
      const inp = document.getElementById('pet-boss-title');
      const hp = document.getElementById('pet-boss-hp')?.value || 1000;
      const r = await apiPost('/api/pet', { action: 'add_boss', title: inp?.value || '', max_hp: Number(hp) });
      if (inp) inp.value = '';
      if (r.dashboard) {
        UI.dashboard = r.dashboard;
        renderCurrentView();
        const body = document.getElementById('pet-modal-body');
        if (body) body.innerHTML = window.AetherPet?.renderPetModalBody(UI.dashboard) || '';
      }
      window.AetherAudio?.sfx?.chime?.();
      return toast('⚔️ New Boss spawned — crush your study blocks to defeat it!');
    }
    if (form.id === 'overview-quick-plan-form') {
      const inp = document.getElementById('overview-quick-plan-inp');
      const dur = document.getElementById('overview-quick-plan-dur')?.value || '0';
      const txt = (inp?.value || '').trim();
      if (!txt) return;
      inp.value = '';
      const synth = document.getElementById('plan-synth-bar');
      const smsg = document.getElementById('plan-synth-msg');
      const durNote = Number(dur) > 0 ? ` for ${dur} minutes` : '';
      if (synth) { if (smsg) smsg.textContent = `Adding "${txt}"...`; synth.classList.add('active'); }
      const [r] = await Promise.all([
        apiPost('/api/checkin', { raw_text: `Today I want to ${txt}${durNote}` }),
        new Promise((res) => setTimeout(res, 380)),
      ]);
      if (r.dashboard) { UI.dashboard = r.dashboard; renderHeaderAndTicker(); renderCurrentView(); }
      window.AetherAudio?.sfx?.success?.();
      return toast(`✅ Added "${txt}" to today's plan!`);
    }
    if (form.id === 'quick-task-form') { const i = document.getElementById('quick-task-title'); const r = await apiPost('/api/tasks', { action: 'add', title: i.value, energy: document.getElementById('quick-task-energy').value }); i.value = ''; if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (form.id === 'chat-form') { const i = document.getElementById('chat-input'); const t = i.value; i.value = ''; return sendChatMessage(t); }
    if (form.id === 'add-memory-form') { const i = document.getElementById('mem-fact-input'); const r = await apiPost('/api/memory/add', { fact: i.value, category: 'personal' }); i.value = ''; if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🧬 Memory saved!'); }
    if (form.classList.contains('chapter-update-form')) { const r = await apiPost('/api/syllabus/chapters', { subject_id: form.dataset.subId, completed_chapters: Number(form.querySelector('[name="done"]').value), total_chapters: Number(form.querySelector('[name="total"]').value) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(`📘 Remaining ${r.remaining_chapters} chapter(s) carried over!`); }
    if (form.classList.contains('add-topic-form')) { const r = await apiPost('/api/syllabus/topic', { action: 'add', subject_id: form.dataset.subId, title: form.querySelector('[name="title"]').value, chapter: form.querySelector('[name="chapter"]').value, prerequisites: form.querySelector('[name="prerequisites"]').value, resource_url: form.querySelector('[name="resource_url"]').value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🧭 Topic added!'); }
    if (form.id === 'add-subject-form') { const r = await apiPost('/api/syllabus/subject', { name: document.getElementById('sub-name').value, code: document.getElementById('sub-code').value, total_chapters: Number(document.getElementById('sub-chapters').value || 10), exam_weightage: Number(document.getElementById('sub-weight').value || 20) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('📚 Subject added!'); }
    if (form.id === 'code-review-form') { const r = await apiPost('/api/ai/code_review', { language: document.getElementById('cr-lang').value, problem: document.getElementById('cr-problem').value, code: document.getElementById('cr-code').value }); UI.codeReviewResult = r.ok ? r.text : (r.error || 'Offline'); return renderCurrentView(); }
    if (form.id === 'add-problem-form') { const r = await apiPost('/api/coding', { action: 'add_problem', title: document.getElementById('prb-title').value, platform: document.getElementById('prb-platform').value, topic: document.getElementById('prb-topic').value, difficulty: document.getElementById('prb-diff').value, time_min: Number(document.getElementById('prb-time').value || 25), notes: document.getElementById('prb-notes').value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🔥 Problem logged!'); }
    if (form.id === 'add-bug-form') { const r = await apiPost('/api/coding', { action: 'add_bug', title: document.getElementById('bug-title').value, language: document.getElementById('bug-lang').value, root_cause: document.getElementById('bug-cause').value, fix_lesson: document.getElementById('bug-fix').value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🐞 Saved to Bug Journal!'); }
    if (form.id === 'quiz-gen-form') { const r = await apiPost('/api/ai/quiz', { subject: document.getElementById('quiz-subject').value, notes: document.getElementById('quiz-notes-input').value, count: 5 }); UI.activeQuiz = r.quiz; UI.quizAnswers = {}; return renderCurrentView(); }
    if (form.id === 'feynman-form') { const r = await apiPost('/api/ai/feynman', { concept: document.getElementById('feyn-concept').value, explanation: document.getElementById('feyn-explanation').value }); UI.feynmanResult = r.ok ? r.text : (r.error || ''); return renderCurrentView(); }
    if (form.id === 'viva-gen-form') { const r = await apiPost('/api/ai/viva', { language: document.getElementById('viva-lang').value, code: document.getElementById('viva-code-input').value }); UI.activeViva = r.viva; return renderCurrentView(); }
    if (form.id === 'lab-format-form') { const r = await apiPost('/api/ai/lab_format', { title: document.getElementById('lab-title').value, code: document.getElementById('lab-code').value, output: document.getElementById('lab-output').value, observations: document.getElementById('lab-obs').value }); UI.labRecordMd = r.markdown || ''; return renderCurrentView(); }
    if (form.id === 'add-deadline-form') { const r = await apiPost('/api/deadlines', { action: 'add', title: document.getElementById('dl-title').value, subject: document.getElementById('dl-subject').value, category: document.getElementById('dl-cat').value, due_date: document.getElementById('dl-date').value, buffer_days: Number(document.getElementById('dl-buffer').value || 1), weightage: Number(document.getElementById('dl-weight').value || 15) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('⏳ Deadline split into milestones!'); }
    if (form.id === 'add-focus-rule-form') { const r = await apiPost('/api/focus', { action: 'add_rule', app_name: document.getElementById('fs-app').value, limit_min: Number(document.getElementById('fs-limit').value || 10), grace_min: Number(document.getElementById('fs-grace').value || 5) }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🛡️ Added Focus Shield rule!'); }
    if (form.id === 'add-exp-form') { const r = await apiPost('/api/portfolio', { action: 'add_experiment', title: document.getElementById('exp-title').value, dataset: document.getElementById('exp-dataset').value, metric_label: document.getElementById('exp-mlabel').value, metric_value: document.getElementById('exp-mval').value, what_worked: document.getElementById('exp-worked').value, what_failed: document.getElementById('exp-failed').value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast('🧪 ML Experiment logged!'); }
    if (form.id === 'paper-explain-form') { const r = await apiPost('/api/ai/paper', { title: document.getElementById('pap-title').value, text: document.getElementById('pap-text').value }); UI.paperResult = r.markdown || ''; await refreshDashboard(); return; }
    if (form.id === 'add-consultant-task-form') { const i = document.getElementById('wq-task-input'); const r = await apiPost('/api/work', { action: 'update_consultant', add_task: i.value }); i.value = ''; if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (form.id === 'add-intern-task-form') { const i = document.getElementById('intern-task-input'); const r = await apiPost('/api/work', { action: 'add_internship_task', title: i.value }); i.value = ''; if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (form.id === 'add-startup-task-form') { const i = document.getElementById('startup-task-input'); const r = await apiPost('/api/work', { action: 'add_startup_task', title: i.value }); i.value = ''; if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (form.id === 'handles-form') { await apiPost('/api/coding', { action: 'set_handles', codeforces_handle: document.getElementById('cf-handle-inp').value, leetcode_username: document.getElementById('lc-user-inp').value }); await refreshDashboard(false); await refreshOpportunities(true); renderCurrentView(); return toast('⚡ Synced Codeforces & LeetCode handles!'); }
  });

  /* ========================================================================
     Change & Input Listeners (File Uploads, Sliders, Toggles, Palette Search)
     ======================================================================== */
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'cmd-search-input') return renderCmdResults(el.value);
    if (el.id === 'matrix-filter-inp') { UI.matrixFilter = el.value; return renderCurrentView(); }
    if (el.id === 'gd-lr-slider') {
      const valEl = document.getElementById('gd-lr-val');
      if (valEl) valEl.textContent = Number(el.value).toFixed(2);
      const canvas = document.getElementById('gd-playground-canvas');
      const res = window.AetherVisuals?.renderGradientDescentPlayground(canvas, Number(el.value));
      const vEl = document.getElementById('gd-verdict');
      if (vEl && res) vEl.textContent = res.verdict;
    }
  });

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = reject;
      fr.readAsDataURL(file);
    });
  }

  document.addEventListener('change', async (e) => {
    const el = e.target;
    if (!el) return;

    if (el.id === 'theme-switcher') { document.documentElement.setAttribute('data-theme', el.value); await apiPost('/api/profile', { theme: el.value }); return; }
    if (el.id === 'persona-sel') { await apiPost('/api/profile', { persona: el.value }); await refreshDashboard(false); return toast(`🎭 Switched persona to ${el.options[el.selectedIndex].text}`); }
    if (el.id === 'chat-model-select') { UI.chatModel = el.value; return; }
    if (el.id === 'pom-subject-sel') { UI.pomodoro.subject = el.value; return renderCurrentView(); }
    if (el.id === 'voice-piper-chk') { window.AetherAudio?.setPiperEnabled(el.checked); return toast(el.checked ? '🔊 Local Piper Neural Voice ON' : 'Browser Web Speech Voice ON'); }
    if (el.id === 'voice-wakeword-chk') return toggleWakeWord(el.checked);

    // File uploads: Vision Image, Syllabus PDF, RAG PDF, CSV Dataset, Quiz Notes
    if (el.id === 'vision-file' && el.files?.[0]) { UI.visionImageB64 = await readFileAsBase64(el.files[0]); return toast(`📷 Loaded ${el.files[0].name} — click Analyze!`); }
    if ((el.id === 'syllabus-pdf-upload' || el.id === 'rag-pdf-upload') && el.files?.[0]) {
      const f = el.files[0];
      toast(`📄 Extracting PDF with macOS PDFKit (${f.name})...`);
      const b64 = await readFileAsBase64(f);
      const r = await apiPost('/api/rag/upload_pdf', { title: f.name, pdf_base64: b64, import_as_syllabus: el.id === 'syllabus-pdf-upload' });
      if (r.dashboard) UI.dashboard = r.dashboard;
      UI.ragAnswer = r.ok ? `Indexed ${f.name} (${r.page_count} pages, ${r.doc?.chunks} chunks).\n\nPreview:\n${r.preview}` : (r.error || 'PDF parse failed');
      renderCurrentView();
      return toast(r.ok ? `✅ Indexed ${f.name} (${r.page_count} pages)!` : 'PDF error', r.ok ? 'info' : 'bad');
    }
    if (el.id === 'ics-file-upload' && el.files?.[0]) {
      const txt = await el.files[0].text();
      const r = await apiPost('/api/college/import_ics', { ics_text: txt });
      if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); }
      return toast(r.ok ? `📅 Imported ${r.added_classes} class slot(s) & ${r.added_deadlines} deadline(s) from .ics!` : (r.error || 'ICS parse failed'));
    }
    if (el.id === 'csv-inspect-upload' && el.files?.[0]) {
      const txt = await el.files[0].text();
      UI.csvInspectResult = await apiPost('/api/csv/inspect', { filename: el.files[0].name, csv: txt });
      return renderCurrentView();
    }
    if (el.id === 'quiz-file-upload' && el.files?.[0]) { const txt = await el.files[0].text(); const box = document.getElementById('quiz-notes-input'); if (box) box.value = txt; return toast(`📂 Loaded ${el.files[0].name}`); }

    // Inline Checkboxes & Selects
    if (el.classList.contains('topic-status-sel')) { const r = await apiPost('/api/syllabus/topic', { action: 'update', subject_id: el.dataset.sub, topic_id: el.dataset.top, status: el.value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.classList.contains('topic-mastery-sel')) { const r = await apiPost('/api/syllabus/topic', { action: 'update', subject_id: el.dataset.sub, topic_id: el.dataset.top, mastery: el.value }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-milestone') { const r = await apiPost('/api/deadlines', { action: 'toggle_milestone', deadline_id: el.dataset.dl, milestone_id: el.dataset.ms }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-micro-habit') { const r = await apiPost('/api/habits', { action: 'toggle_micro', id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-dsa-sheet') { const r = await apiPost('/api/dsa_sheet', { action: 'toggle', sheet: el.dataset.sheet, id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-warroom-item') { const r = await apiPost('/api/warroom', { action: 'toggle_item', id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-auto-screentime') { const r = await apiPost('/api/focus', { action: 'toggle_auto_screentime', auto_screentime: el.checked }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(el.checked ? '📊 Auto Mac Screen-Time ON!' : 'Auto Mac Screen-Time paused.'); }
    if (el.dataset.action === 'toggle-macos-shield') { const r = await apiPost('/api/focus', { action: 'toggle_macos', macos_enforcement: el.checked }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return toast(el.checked ? '🛡️ macOS App/Tab Blocker ARMED!' : 'Web-Only Shield.'); }
    if (el.dataset.action === 'toggle-consultant-task') { const r = await apiPost('/api/work', { action: 'update_consultant', toggle_task_id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-intern-task') { const r = await apiPost('/api/work', { action: 'toggle_internship_task', task_id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
    if (el.dataset.action === 'toggle-startup-task') { const r = await apiPost('/api/work', { action: 'toggle_startup_task', task_id: el.dataset.id }); if (r.dashboard) { UI.dashboard = r.dashboard; renderCurrentView(); } return; }
  });

  /* Keyboard Shortcuts: Cmd+K Voice Core, Cmd+J Command Palette */
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openVoiceModal('voice'); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') { e.preventDefault(); openCommandPalette(); }
    if (e.target?.id === 'voice-text-fallback' && e.key === 'Enter') { e.preventDefault(); document.getElementById('btn-voice-send')?.click(); }
    if (e.target?.id === 'chat-input' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); document.getElementById('chat-form')?.requestSubmit(); }
  });

  // Animated native dialog cancel & light-dismiss fallback
  for (const id of ['voice-dialog', 'cmd-dialog', 'mathlock-dialog', 'phone-dialog']) {
    const dlg = document.getElementById(id);
    if (!dlg) continue;
    dlg.addEventListener('cancel', (ev) => { ev.preventDefault(); closeDialogAnimated(dlg); });
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let outside = false;
      const checkOut = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
      dlg.addEventListener('pointerdown', (ev) => { outside = checkOut(ev); });
      dlg.addEventListener('pointerup', (ev) => { if (outside && checkOut(ev)) closeDialogAnimated(dlg); });
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__SMIT_INSTALL_PROMPT = e;
    renderCurrentView();
  });
  window.addEventListener('appinstalled', () => {
    window.__SMIT_INSTALL_PROMPT = null;
    renderCurrentView();
    toast('✅ Smit\'s Study OS installed on your Android home screen!');
  });

  /* Boot Smit's Study OS v4.5: Register callback first, detect Local Mac vs 24/7 Cloud Mode */
  window.addEventListener('DOMContentLoaded', async () => {
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});

    window.AetherCloud.state.onStateUpdate = () => refreshDashboard(true);
    const mode = await window.AetherCloud.detectRuntimeMode();

    if (mode === 'local') {
      try {
        const auth = await (await fetch('/api/auth/status')).json();
        if (auth.remote && !auth.authenticated) {
          openPinLockModal();
          return;
        }
      } catch {}
    }

    await refreshDashboard(true);
    if (window.AetherCloud.state.justPaired) {
      toast('✅ Auto-connected to Smit\'s MacBook & 24/7 Cloud Sync!');
      window.AetherCloud.state.justPaired = false;
    }
    refreshOpportunities(false);

  function spawnSparkleBurst(el) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const colors = ['#8B5CF6', '#38BDF8', '#34D399', '#FBBF24', '#F472B6'];
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement('div');
      dot.className = 'sparkle-dot';
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
      const dist = 26 + Math.random() * 44;
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 650);
    }
  }

  // Smooth Higgsfield-style cursor spotlight tracking on cards
  document.addEventListener('pointermove', (e) => {
    const card = e.target?.closest?.('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

    // If running inside native Android Capacitor APK, sync real UsageStatsManager screen time
    window.AetherCloud.syncNativeAndroidUsage(apiPost).catch(() => {});
  });
})();
