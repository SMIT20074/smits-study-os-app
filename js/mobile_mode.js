/**
 * SMIT'S STUDY OS — Ultra-Simple 4-Tab Android Phone Mode (v4.3)
 * Follows Modern Web Guidance (`form-factor-adaptation`, `content-first-noise-reduction`):
 * - 4 big thumb-friendly bottom tabs: Today · Jarvis · Focus · + Log
 * - >= 44x44px touch targets, safe-area inset padding, zero horizontal overflow
 * - Works identically on Local Mac Wi-Fi AND 24/7 Cloud Mode (when Mac is closed!)
 */
window.AetherMobile = (function () {
  const esc = (s) => window.AetherViews.esc(s);
  const fmt = (s) => window.AetherViews.formatRichText(s);

  function renderSimplePhoneView(data, ui) {
    const tab = ui.mobileTab || 'today';
    const { state, computed } = data;
    const isCloud = window.AetherCloud?.isCloudMode();
    const cloudInfo = computed.cloud_sync || {};
    const syncLabel = isCloud
      ? (computed.cloud_signed_in ? '☁️ Cloud Synced (Mac Off)' : '☁️ Offline Phone Cache')
      : (cloudInfo.signed_in ? '⚡ Mac M5 Pro · Cloud Synced' : '⚡ Mac M5 Pro Local');

    if (tab === 'today') return renderMobileToday(state, computed, syncLabel);
    if (tab === 'jarvis') return renderMobileJarvis(state, computed, ui, isCloud, syncLabel);
    if (tab === 'focus') return renderMobileFocus(state, computed, ui, syncLabel);
    if (tab === 'apps') return renderMobileApps(state, computed, syncLabel);
    return renderMobileQuickLog(state, computed, ui, isCloud, syncLabel);
  }

  function renderMobileApps(state, computed, syncLabel) {
    const tiles = [
      ['command', '📊', 'Overview & Charts', 'Donuts, Mastery Radar, Heatmap & Earnings'],
      ['plan', '📅', 'Study Plan & Check-In', 'Evening Check-In, Rebalance & Reality Check'],
      ['jarvis', '🏛️', 'Debate, Council & Vision', '3-Agent Council, Camera Solver & Memory'],
      ['syllabus', '🧭', 'Syllabus, FSRS & 3D', 'Forgetting Curves, 3D Graph, CGPA & Attendance'],
      ['coding', '💻', 'Coding Lab & DSA', 'Code Runner, Big-O, Blind-75 & Bug Journal'],
      ['recall', '🧪', 'Quizzes, Viva & Lab', '5-Q Quiz, Oral Viva, Lab Formatter & Feynman'],
      ['focus', '🛡️', 'Focus Shield & Detox', '10m+5m Cutoff, Box Breathing & Math-Lock'],
      ['portfolio', '🧠', 'AI/ML & GitHub', 'Experiments, Paper Reader, CSV & GD Lab'],
      ['work', '💼', 'Work & Earnings', 'Consultant Live, Internships, Startup & CRM'],
      ['radar', '🚀', 'Hackathons & CF', 'Live Codeforces, SIH/GATE & 48h War-Room'],
      ['analytics', '⚡', 'All 100 Superpowers', '100-Tool Matrix, Monthly Retro & Backup'],
    ];

    return `
      <section class="m-hero-card" style="padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <div style="font-size:16px;font-weight:800;">⚡ All Mac Features on Android</div>
            <div class="dim" style="font-size:11.5px;margin-top:2px;">Every single study, coding, AI &amp; career module — synced 24/7</div>
          </div>
          <span class="tag tag-accent">${esc(syncLabel)}</span>
        </div>
        <button type="button" class="btn btn-primary m-touch-btn" style="width:100%;margin-top:10px;" data-action="open-cmd-palette">🔍 Search All 100 Superpowers</button>
      </section>

      <div class="m-apps-grid">
        ${tiles.map(([view, ico, title, sub]) => `
          <button type="button" class="m-app-tile" data-action="open-mobile-full-module" data-view="${esc(view)}">
            <div class="m-app-ico">${ico}</div>
            <div class="m-app-title">${esc(title)}</div>
            <div class="m-app-sub">${esc(sub)}</div>
          </button>
        `).join('')}
      </div>
    `;
  }

  function renderMobileToday(state, computed, syncLabel) {
    const dp = state.daily_plan || {};
    const blocks = dp.blocks || [];
    const studyBlocks = blocks.filter((b) => b.energy !== 'rest');
    const doneBlocks = studyBlocks.filter((b) => b.completed).length;
    const pct = studyBlocks.length ? Math.round((doneBlocks / studyBlocks.length) * 100) : 0;
    const subs = state.syllabus || [];
    const carryover = (state.carryover_queue || []).filter((c) => !c.done);
    const tasks = (state.tasks || []).filter((t) => !t.done);
    const deadlines = (state.deadlines || []).filter((d) => !d.completed).sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)));
    const nextDl = deadlines[0];

    return `
      <section class="m-hero-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="tag tag-accent">${esc(syncLabel)}</span>
          <div style="display:flex;gap:6px;align-items:center;">
            ${window.__SMIT_INSTALL_PROMPT ? '<button type="button" class="btn btn-xs btn-primary" data-action="install-pwa">📲 Install App</button>' : ''}
            <button type="button" class="btn btn-xs" data-action="toggle-mobile-simple">🖥️ Full View</button>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:10px;">
          <div>
            <div class="dim" style="font-size:12px;">Today's Study Execution</div>
            <div style="font-size:28px;font-weight:800;letter-spacing:-0.03em;">${doneBlocks}/${studyBlocks.length} <span class="accent" style="font-size:16px;">(${pct}%)</span></div>
          </div>
          <div style="text-align:right;">
            <div class="dim" style="font-size:11px;">Coding Streak</div>
            <div class="mono good" style="font-size:18px;font-weight:800;">🔥 ${state.coding_tracker?.streak_days || 0}d</div>
          </div>
        </div>
        <div class="bar-track" style="margin-top:10px;height:8px;"><div class="bar-fill" style="width:${pct}%;"></div></div>
        ${nextDl ? `<div class="mono warn" style="font-size:11.5px;margin-top:9px;">⏰ Next: ${esc(nextDl.title)} (${esc(nextDl.due_date)})</div>` : ''}
      </section>

      <!-- Today's Study Blocks (1-Tap Done!) -->
      <section class="card">
        <div class="card-header">
          <div class="card-title">📅 Today's Plan</div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-xs btn-soft" data-action="set-energy" data-energy="${esc(dp.energy_mode || 'high')}">⚡ Auto Plan</button>
            <button type="button" class="btn btn-xs" data-action="rollover-plan">↪ Carry</button>
          </div>
        </div>
        <div class="list-stack">
          ${blocks.length ? blocks.map((b) => `
            <div class="m-block-row ${b.completed ? 'done' : ''}">
              <div style="min-width:0;flex:1;">
                <div style="font-size:13.5px;font-weight:700;line-height:1.3;">${esc(b.title)}</div>
                <div class="mono dim" style="font-size:11px;margin-top:2px;">${esc(b.duration_min)}m · ${esc(b.subject)}</div>
              </div>
              ${b.energy !== 'rest' ? `
                <button type="button" class="btn ${b.completed ? 'btn-primary' : 'btn-soft'} m-touch-btn" data-action="block-done" data-id="${esc(b.id)}" data-val="${b.completed ? '0' : '1'}" aria-label="Toggle block done">${b.completed ? '✓' : 'Done'}</button>
              ` : '<span class="tag tag-good">Break</span>'}
            </div>
          `).join('') : `
            <div style="text-align:center;padding:16px 8px;">
              <div class="muted" style="font-size:13px;margin-bottom:10px;">No study blocks yet today.</div>
              <button type="button" class="btn btn-primary m-touch-btn" data-action="set-energy" data-energy="high">⚡ Generate Today's Plan</button>
            </div>
          `}
        </div>
      </section>

      <!-- Subjects Quick +1 Chapter Tracker -->
      <section class="card">
        <div class="card-header">
          <div class="card-title">📚 Chapters (${subs.length} Subjects)</div>
          <button type="button" class="btn btn-xs btn-soft" data-action="set-mobile-tab" data-mtab="log">+ Subject</button>
        </div>
        <div class="list-stack">
          ${subs.length ? subs.map((s) => {
            const done = Number(s.completed_chapters || 0);
            const tot = Number(s.total_chapters || 10);
            const p = Math.round((done / Math.max(1, tot)) * 100);
            return `
              <div class="m-block-row">
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;">
                    <span>${esc(s.name)}</span>
                    <span class="mono accent">${done}/${tot}</span>
                  </div>
                  <div class="bar-track" style="margin-top:6px;"><div class="bar-fill" style="width:${p}%;"></div></div>
                </div>
                <button type="button" class="btn btn-soft m-touch-btn" data-action="step-chapter" data-sub="${esc(s.id)}" data-done="${Math.min(tot, done + 1)}" data-total="${tot}">+1 Ch</button>
              </div>
            `;
          }).join('') : '<div class="muted" style="font-size:12.5px;">Tap <strong>+ Subject</strong> to add your semester subjects.</div>'}
        </div>
      </section>

      <!-- Pending Tasks & Carryover -->
      ${(carryover.length || tasks.length) ? `
        <section class="card">
          <div class="card-header"><div class="card-title">📌 Remaining &amp; Carryover (${carryover.length + tasks.length})</div></div>
          <div class="list-stack">
            ${carryover.slice(0, 4).map((c) => `
              <div class="m-block-row">
                <div style="flex:1;min-width:0;font-size:13px;"><span class="tag tag-warn" style="margin-right:6px;">Carry</span>${esc(c.title)}</div>
                <button type="button" class="btn btn-soft m-touch-btn" data-action="complete-carryover" data-id="${esc(c.id)}">✓</button>
              </div>
            `).join('')}
            ${tasks.slice(0, 6).map((t) => `
              <div class="m-block-row">
                <div style="flex:1;min-width:0;font-size:13px;">${esc(t.title)}</div>
                <button type="button" class="btn btn-soft m-touch-btn" data-action="task-done" data-id="${esc(t.id)}" data-val="1">✓</button>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  function renderMobileJarvis(state, computed, ui, isCloud, syncLabel) {
    const messages = ui.chatMessages || [];
    const aiCfg = window.AetherCloud?.getCloudAiConfig?.() || {};
    return `
      <section class="card" style="padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="tag tag-accent">${esc(syncLabel)}</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-xs ${ui.webSearch ? 'btn-toggle-on' : ''}" data-action="toggle-web-search">🌐 Web</button>
            <button type="button" class="btn btn-xs ${ui.deepThink ? 'btn-toggle-on' : ''}" data-action="toggle-deep-think">🧠 Think</button>
            ${isCloud && !aiCfg.apiKey ? `<button type="button" class="btn btn-xs btn-soft" data-action="set-mobile-tab" data-mtab="log">🔑 Add Free AI Key</button>` : ''}
            <button type="button" class="btn btn-xs btn-primary" data-action="open-voice">🎙 Talk</button>
          </div>
        </div>

        <div class="chat-stream-box" id="chat-stream-box" style="min-height:46dvh;max-height:56dvh;">
          ${messages.length === 0 ? `
            <div class="msg msg-ai">
              <div class="msg-meta"><span class="accent">JARVIS MOBILE</span></div>
              Tap <strong>🎙 Talk</strong> to speak your daily plan or debate in English, or type below (e.g. <em>"add task finish calculus sheet"</em>).
            </div>
          ` : messages.slice(-14).map((m) => `
            <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}">
              <div class="msg-meta">
                <span>${m.role === 'user' ? 'YOU' : esc(m.model || 'JARVIS')}</span>
                ${m.role === 'assistant' ? `<button type="button" class="btn btn-xs" data-action="speak-text" data-text="${esc(m.content)}">🔊</button>` : ''}
              </div>
              ${m.thinking ? `<details class="think-trace"><summary>🧠 Reasoning Trace</summary><div class="think-trace-body">${esc(m.thinking)}</div></details>` : ''}
              <div>${fmt(m.content)}</div>
              ${m.sources?.length ? `<div class="source-pills">${m.sources.map((s, idx) => `<a class="source-pill" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">[${idx + 1}] ${esc(s.title)}</a>`).join('')}</div>` : ''}
            </div>
          `).join('')}
        </div>

        <form id="chat-form" style="display:flex;gap:8px;align-items:center;margin-top:10px;">
          <button type="button" class="btn m-touch-btn" data-action="chat-mic" aria-label="Voice dictate">🎙</button>
          <input id="chat-input" class="input" style="flex:1;min-height:44px;font-size:15px;" placeholder="Ask Jarvis or update your day...">
          <button type="submit" class="btn btn-primary m-touch-btn" ${ui.streaming ? 'disabled' : ''}>${ui.streaming ? '…' : 'Send'}</button>
        </form>
      </section>
    `;
  }

  function renderMobileFocus(state, computed, ui, syncLabel) {
    const pom = ui.pomodoro;
    const mm = String(Math.floor(pom.remainingSec / 60)).padStart(2, '0');
    const ss = String(pom.remainingSec % 60).padStart(2, '0');
    const rules = state.focus_shield?.rules || [];
    const phoneApps = state.screen_time?.phone_apps_min || {};
    const lanUrl = computed.lan_url || location.origin;
    const pin = computed.phone_tunnel?.pin || 'YOUR_PIN';
    const macroUrl = `${lanUrl}/api/phone/app_event?app=Instagram&event=open&pin=${pin}`;

    return `
      <!-- Deep Work Pomodoro -->
      <section class="card" style="text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span class="card-title">⏱️ Focus Timer</span>
          <span class="tag tag-accent">${esc(syncLabel)}</span>
        </div>
        <div id="pomodoro-clock" class="mono accent" style="font-size:52px;font-weight:800;letter-spacing:-0.02em;margin:8px 0;">${mm}:${ss}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="25">25m</button>
          <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="50">50m</button>
          <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="90">90m</button>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary m-touch-btn" style="flex:1;" data-action="pom-toggle">${pom.running ? '⏸ Pause' : '▶ Start Focus'}</button>
          <button type="button" class="btn btn-soft m-touch-btn" data-action="pom-complete">✓ Finish &amp; Log</button>
        </div>
      </section>

      <!-- Android & Mac Distraction Shield -->
      <section class="card">
        <div class="card-header">
          <div class="card-title">🛡️ Distraction Shield (10m + 5m Cutoff)</div>
          <span class="tag tag-good">Prod ${state.screen_time?.productive_min || 0}m</span>
        </div>
        <div class="list-stack">
          ${rules.map((r) => {
            const usedMin = Math.round((Number(r.used_sec || 0) / 60) * 10) / 10;
            const status = r.paused_for_day ? '<span class="tag tag-bad">PAUSED</span>' : (r.warned ? '<span class="tag tag-warn">5m GRACE</span>' : '<span class="tag tag-good">OK</span>');
            return `
              <div class="m-block-row">
                <div style="flex:1;min-width:0;">
                  <div style="font-size:13.5px;font-weight:700;">${esc(r.app_name)} ${status}</div>
                  <div class="mono dim" style="font-size:11.5px;">${usedMin}m / ${r.limit_min}m (+${r.grace_min}m grace)</div>
                </div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-xs m-touch-btn" data-action="fs-fast-forward" data-id="${esc(r.id)}" data-sec="300">+5m</button>
                  <button type="button" class="btn btn-xs btn-soft m-touch-btn" data-action="fs-reset" data-id="${esc(r.id)}">↺</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${Object.keys(phoneApps).length ? `
          <div class="mono dim" style="font-size:11px;margin-top:10px;">
            📱 Android Logged Today: ${Object.entries(phoneApps).map(([k, v]) => `${esc(k)} ${v}m`).join(' · ')}
          </div>
        ` : ''}

        <!-- Native Android / MacroDroid 60-Second Auto-Tracker Disclosure -->
        <details class="think-trace" style="margin-top:12px;">
          <summary>🤖 Auto-Track Android Apps (Instagram 10m Cutoff Setup)</summary>
          <div style="font-size:12px;color:var(--text-2);line-height:1.55;margin-top:8px;">
            Install free <strong>MacroDroid</strong> on Android → Trigger: <em>App Launched (Instagram)</em> → Action: <em>HTTP GET</em> this URL:<br>
            <code style="display:block;margin:6px 0;padding:6px;background:#06070d;border-radius:6px;font-size:10.5px;">${esc(macroUrl)}</code>
            <button type="button" class="btn btn-xs btn-soft" data-action="copy-text" data-text="${esc(macroUrl)}">📋 Copy Android Webhook URL</button>
            <div style="margin-top:6px;">If response contains <code>"block"</code> → MacroDroid runs <strong>Launch Home Screen</strong> to pause Instagram for the day!</div>
          </div>
        </details>
      </section>
    `;
  }

  function renderMobileQuickLog(state, computed, ui, isCloud, syncLabel) {
    const aiCfg = window.AetherCloud?.getCloudAiConfig?.() || {};
    const cloudInfo = computed.cloud_sync || {};
    const fbCfg = window.AetherCloud?.getFirebaseConfig?.() || {};

    return `
      <!-- 3-Second Quick Add Task -->
      <section class="card">
        <div class="card-header"><div class="card-title">⚡ Quick Add Task</div><span class="tag tag-accent">${esc(syncLabel)}</span></div>
        <form id="mobile-quick-task-form" style="display:flex;gap:8px;">
          <input id="mq-task-title" class="input" style="flex:1;min-height:44px;font-size:15px;" placeholder="e.g. Finish Linear Algebra Q1–Q5..." required>
          <button type="submit" class="btn btn-primary m-touch-btn">+ Add</button>
        </form>
      </section>

      <!-- Quick Add Subject -->
      <section class="card">
        <div class="card-header"><div class="card-title">📚 Quick Add Subject</div></div>
        <form id="add-subject-form" style="display:flex;flex-direction:column;gap:8px;">
          <input id="sub-name" class="input" style="min-height:44px;" placeholder="Subject Name (e.g., Calculus, Python)" required>
          <div style="display:flex;gap:8px;">
            <input id="sub-code" class="input" style="flex:1;" placeholder="Code (MA101)">
            <input id="sub-chapters" type="number" class="input" style="width:105px;" value="10" min="1" placeholder="Chapters">
            <input id="sub-weight" type="number" class="input" style="width:95px;" value="20" min="5" max="100" placeholder="Wt %">
          </div>
          <button type="submit" class="btn btn-primary m-touch-btn">+ Add Subject</button>
        </form>
      </section>

      <!-- Quick Log LeetCode / DSA Solved -->
      <section class="card">
        <div class="card-header"><div class="card-title">💻 Quick Log Coding Problem</div></div>
        <form id="mobile-quick-code-form" style="display:flex;flex-direction:column;gap:8px;">
          <input id="mq-code-title" class="input" style="min-height:44px;" placeholder="Problem Name (e.g., Two Sum, Binary Search)" required>
          <div style="display:flex;gap:8px;">
            <select id="mq-code-plat" class="select" style="flex:1;"><option>LeetCode</option><option>Codeforces</option><option>GeeksforGeeks</option><option>HackerRank</option></select>
            <select id="mq-code-diff" class="select" style="flex:1;"><option>Easy</option><option selected>Medium</option><option>Hard</option></select>
            <button type="submit" class="btn btn-primary m-touch-btn">Log</button>
          </div>
        </form>
      </section>

      <!-- 24/7 Cloud AI Fallback (When Mac is Closed) -->
      <section class="card card-accent">
        <div class="card-header">
          <div class="card-title">☁️ 24/7 Free Cloud AI (When Mac Is Closed)</div>
          <span class="tag ${aiCfg.apiKey ? 'tag-good' : 'tag-warn'}">${aiCfg.apiKey ? 'Saved ✓' : 'Optional'}</span>
        </div>
        <div class="muted" style="font-size:12px;margin-bottom:8px;">Stored ONLY on your phone — lets Jarvis reply 24/7 even when your Mac is shut down! Get a free key at <strong>aistudio.google.com</strong> (Gemini) or <strong>console.groq.com</strong> (Groq).</div>
        <form id="cloud-ai-form" style="display:flex;flex-direction:column;gap:8px;">
          <select id="cloud-ai-provider" class="select">
            <option value="gemini" ${(aiCfg.provider || 'gemini') === 'gemini' ? 'selected' : ''}>Google Gemini 2.5 Flash (Free Tier)</option>
            <option value="groq" ${aiCfg.provider === 'groq' ? 'selected' : ''}>Groq Llama-3.3 70B (Free Tier, Ultra Fast)</option>
          </select>
          <input id="cloud-ai-key" type="password" class="input" placeholder="Paste your free Gemini or Groq API key..." value="${esc(aiCfg.apiKey || '')}">
          <button type="submit" class="btn btn-primary m-touch-btn">💾 Save Free Cloud AI Key</button>
        </form>
      </section>

      <!-- 24/7 100% Free Private GitHub Cloud Sync (Zero Cost, Zero Card!) -->
      <section class="card">
        <div class="card-header">
          <div class="card-title">🔄 24/7 Free Cloud Sync (Mac ↔ Android · $0)</div>
          <span class="tag ${cloudInfo.signed_in ? 'tag-good' : 'tag-accent'}">${cloudInfo.signed_in ? 'Paired ✓' : 'Scan Mac QR'}</span>
        </div>
        ${isCloud ? `
          <div class="muted" style="font-size:12px;margin-bottom:8px;">Syncs automatically with your MacBook via private repo <strong>SMIT20074/smits-study-os</strong> ($0 forever). Status: <strong class="good">${esc(cloudInfo.last_sync_status || 'Offline cache')}</strong></div>
          ${window.AetherCloud?.getPairedMacInfo?.()?.mac_lan ? `
            <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
              <a class="btn btn-soft m-touch-btn" style="flex:1;text-decoration:none;" href="${esc(window.AetherCloud.getPairedMacInfo().mac_lan)}">⚡ Switch to Home Wi-Fi Mac (Ollama)</a>
              <button type="button" class="btn btn-primary m-touch-btn" data-action="cloud-push-now">↻ Sync Now</button>
            </div>
          ` : ''}
          <details class="think-trace" ${cloudInfo.signed_in ? '' : 'open'}>
            <summary>🔑 Manual Sync Token (or Scan Mac's ☁️ Phone QR for 1-Tap Auto-Connect)</summary>
            <form id="gh-cloud-sync-form" style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <input id="gh-sync-repo" class="input" value="${esc(window.AetherCloud?.getGithubSyncConfig?.()?.repo || 'SMIT20074/smits-study-os')}" placeholder="SMIT20074/smits-study-os" required>
              <input id="gh-sync-token" type="password" class="input" value="${esc(window.AetherCloud?.getGithubSyncConfig?.()?.token || '')}" placeholder="Auto-filled when you open your Mac's 1-Tap Magic Link...">
              <div style="display:flex;gap:8px;">
                <button type="submit" class="btn btn-primary m-touch-btn" style="flex:1;">💾 Save &amp; Sync Now</button>
                <button type="button" class="btn btn-soft m-touch-btn" data-action="cloud-push-now">↻ Sync</button>
              </div>
            </form>
          </details>
        ` : `
          <div class="muted" style="font-size:12px;margin-bottom:8px;">Auto-syncing Mac ↔ <strong>SMIT20074/smits-study-os</strong> ($0 forever). Status: <strong class="good">${esc(cloudInfo.last_sync_status || 'Active')}</strong></div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-primary m-touch-btn" style="flex:1;" data-action="mac-cloud-sync-now">↻ Sync With Phone Now</button>
            <button type="button" class="btn btn-soft m-touch-btn" data-action="open-phone-modal">⚡ 1-Tap Phone Link</button>
          </div>
        `}
      </section>
    `;
  }

  return { renderSimplePhoneView };
})();
