/**
 * AETHER // J.A.R.V.I.S. STUDIO v4.0 — Chart-First, Visual-First, Sub-Tabbed Workspaces
 * Clean, zero-clipping Bento layout modeled after Linear, Apple Fitness+, Notion & Vercel Analytics.
 */

window.AetherViews = (function () {
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function formatRichText(text) {
    const safe = esc(text || '');
    return safe
      .replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) => `<pre><code>${code}</code></pre>`)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/^###\s+(.+)$/gm, '<div class="accent" style="font-weight:700;font-size:14.5px;margin:8px 0 4px;">$1</div>')
      .replace(/^##\s+(.+)$/gm, '<div style="font-weight:800;font-size:15.5px;margin:10px 0 4px;color:var(--accent-2);">$1</div>');
  }

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function subTabsBar(group, active, items) {
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div class="sub-tabs" role="tablist">
          ${items.map(([id, label]) => `<button type="button" class="sub-tab ${active === id ? 'active' : ''}" data-action="set-subtab" data-group="${esc(group)}" data-tab="${esc(id)}">${label}</button>`).join('')}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     1. OVERVIEW — CHART-FIRST VISUAL STUDY TRACKER DASHBOARD
     ======================================================================== */
  function renderCommand(data, ui) {
    const { state, computed } = data;
    const dp = state.daily_plan || {};
    const blocks = dp.blocks || [];
    const workBlocks = blocks.filter((b) => b.energy !== 'rest');
    const doneBlocks = workBlocks.filter((b) => b.completed).length;
    const planPct = workBlocks.length ? Math.round((doneBlocks / workBlocks.length) * 100) : 0;

    const subs = state.syllabus || [];
    const totalCh = subs.reduce((a, s) => a + Number(s.total_chapters || 10), 0);
    const doneCh = subs.reduce((a, s) => a + Number(s.completed_chapters || 0), 0);
    const sylPct = Math.round((doneCh / Math.max(1, totalCh)) * 100);

    const st = state.screen_time || { productive_min: 0, distraction_min: 0 };
    const totalScreen = (st.productive_min || 0) + (st.distraction_min || 0);
    const focusPct = totalScreen > 0 ? Math.round((st.productive_min / totalScreen) * 100) : 0;

    const consultant = computed.consultant_live || {};
    const deadlines = (state.deadlines || []).filter((d) => !d.completed).slice(0, 4);
    const palette = ['#8B5CF6', '#38BDF8', '#10B981', '#F59E0B', '#F43F5E'];

    // 9-week glowing activity heatmap
    const hm = state.habit_heatmap || {};
    const cells = [];
    const today = new Date();
    for (let i = 62; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const v = Number(hm[iso] || 0);
      const cls = v >= 5 ? 'l4' : v >= 3 ? 'l3' : v >= 2 ? 'l2' : v >= 1 ? 'l1' : '';
      cells.push(`<div class="hm-cell ${cls}" title="${iso}: ${v} deep-work points"></div>`);
    }

    return `
      <!-- SIMPLE 3-STEP QUICK-START STRIP (Auto-hides once all 3 steps are done) -->
      ${(!subs.length || !blocks.length || !(state.analytics?.pomodoro_sessions || []).length) ? `
        <section class="card" style="padding:11px 16px;background:linear-gradient(90deg,rgba(139,92,246,0.11),rgba(56,189,248,0.06));border-color:rgba(139,92,246,0.3);">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:11.5px;font-weight:800;color:#C4B5FD;letter-spacing:0.04em;">START HERE:</span>
              <button type="button" class="btn btn-xs ${subs.length ? 'btn-soft' : 'btn-primary'}" data-action="focus-el" data-target="sub-name">${subs.length ? '✓' : '1.'} Add a Subject</button>
              <button type="button" class="btn btn-xs ${blocks.length ? 'btn-soft' : 'btn-primary'}" data-action="focus-el" data-target="overview-quick-plan-inp">${blocks.length ? '✓' : '2.'} Add Today's Plan</button>
              <button type="button" class="btn btn-xs ${(state.analytics?.pomodoro_sessions || []).length ? 'btn-soft' : ''}" data-action="open-guide">${(state.analytics?.pomodoro_sessions || []).length ? '✓' : '3.'} Run Top Timer</button>
            </div>
            <button type="button" class="btn btn-xs" data-action="open-guide">? 4-Step Guide</button>
          </div>
        </section>
      ` : ''}

      <!-- ROW 1: ACTIVITY RINGS · 7-DAY VELOCITY CHART · LUMINOUS JARVIS ORB -->
      <div class="grid-bento-top">
        <section class="card">
          <div class="card-header" style="margin-bottom:10px;">
            <div class="card-title">Daily Study Rings</div>
            <span class="tag tag-good">🔥 ${state.coding_tracker?.streak_days || 0}d Streak</span>
          </div>
          <div class="rings-layout">
            ${window.AetherCharts.buildActivityRingsSVG(planPct, sylPct, focusPct)}
            <div class="rings-legend">
              <div class="ring-stat">
                <span class="ring-stat-label"><span class="dot-sw" style="background:var(--accent);"></span>Today's Plan</span>
                <span class="ring-stat-val">${doneBlocks}/${workBlocks.length} <span class="dim" style="font-size:11px;">(${planPct}%)</span></span>
              </div>
              <div class="ring-stat">
                <span class="ring-stat-label"><span class="dot-sw" style="background:var(--accent-2);"></span>Syllabus Ch.</span>
                <span class="ring-stat-val">${doneCh}/${totalCh} <span class="dim" style="font-size:11px;">(${sylPct}%)</span></span>
              </div>
              <div class="ring-stat">
                <span class="ring-stat-label"><span class="dot-sw" style="background:#10B981;"></span>Focus Purity</span>
                <span class="ring-stat-val good">${focusPct}%</span>
              </div>
              <div class="ring-stat" style="padding-top:6px;border-top:1px solid var(--border);">
                <span class="ring-stat-label">Due FSRS Reviews</span>
                <span class="tag tag-accent">${(computed.due_spaced_reviews || []).length} due</span>
              </div>
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-header" style="margin-bottom:8px;">
            <div>
              <div class="card-title">7-Day Study Velocity</div>
              <div class="card-sub">Actual deep work hours vs daily target (${esc(state.profile?.daily_free_hours || 3.5)}h)</div>
            </div>
            <span class="tag tag-cyan">${computed.weekly_reality?.actual_hours ?? 0}h / ${computed.weekly_reality?.planned_hours ?? 0}h wk</span>
          </div>
          <div class="chart-box" style="height:175px;">
            <canvas id="chart-study-velocity"></canvas>
          </div>
        </section>

        <section class="card card-accent" style="display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
            <span class="tag tag-accent">JARVIS CORE</span>
            <span class="mono dim" style="font-size:10px;">${computed.piper_ready ? 'NEURAL VOICE' : 'LOCAL AI'}</span>
          </div>
          <div class="orb-stage" data-action="open-voice" style="width:136px;height:136px;" title="Click to talk to Jarvis">
            <canvas id="hero-orb-canvas"></canvas>
          </div>
          <div style="width:100%;display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" data-action="open-voice">🎙 Speak Plan</button>
            <button type="button" class="btn btn-sm" data-action="speak-briefing">🔊 Brief</button>
            <button type="button" class="btn btn-sm" data-action="goto-view" data-view="plan">Check-In</button>
          </div>
        </section>
      </div>

      <!-- ROW 2: TODAY'S STUDY SCHEDULE (FRONT & CENTER — ZERO SCROLLING!) + SUBJECT MASTERY -->
      <div class="grid-bento-main">
        <section class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Today's Study Schedule <span class="tag tag-accent">${esc(dp.available_hours || 2.5)}h</span></div>
              <div class="card-sub">Type, speak, or check off what you're doing today</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              <div class="sub-tabs">
                <button type="button" class="sub-tab ${dp.energy_mode === 'high' ? 'active' : ''}" data-action="set-energy" data-energy="high">High</button>
                <button type="button" class="sub-tab ${dp.energy_mode === 'medium' ? 'active' : ''}" data-action="set-energy" data-energy="medium">Med</button>
                <button type="button" class="sub-tab ${dp.energy_mode === 'low' ? 'active' : ''}" data-action="set-energy" data-energy="low">Low</button>
              </div>
              <button type="button" class="btn btn-xs" data-action="rollover-plan" title="Move unfinished items to tomorrow's plan">↪ Move to Tomorrow</button>
            </div>
          </div>

          <!-- KINETIC PLAN COMPOSER (ALWAYS VISIBLE) -->
          <form id="overview-quick-plan-form" class="plan-composer">
            <div class="plan-composer-row">
              <input id="overview-quick-plan-inp" class="input" style="flex:1;min-width:0;" placeholder="What do you want to finish today? (e.g., 3 web dev lectures)" required>
              <select id="overview-quick-plan-dur" class="select" style="width:82px;flex-shrink:0;">
                <option value="0" selected>Open</option>
                <option value="25">25m</option>
                <option value="45">45m</option>
                <option value="60">60m</option>
                <option value="90">90m</option>
              </select>
              <button type="submit" class="btn btn-sm btn-primary" style="flex-shrink:0;">+ Add Today</button>
            </div>
            <div class="plan-composer-actions">
              <div class="plan-chips">
                <button type="button" class="plan-chip" data-action="prefill-plan" data-text="Complete 2 lectures of ">+ Lecture</button>
                <button type="button" class="plan-chip" data-action="prefill-plan" data-text="Solve 3 coding problems on ">+ Coding</button>
                <button type="button" class="plan-chip" data-action="prefill-plan" data-text="Revise notes for ">+ Revision</button>
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <button type="button" class="btn btn-xs btn-soft" data-action="set-energy" data-energy="${esc(dp.energy_mode || 'high')}">⚡ Generate Plan</button>
                <button type="button" class="btn btn-xs btn-soft" data-action="open-voice">🎙 Speak Plan</button>
              </div>
            </div>
          </form>

          <div class="plan-synth-bar" id="plan-synth-bar">
            <span class="synth-spinner"></span>
            <span id="plan-synth-msg">Synthesizing your study block...</span>
          </div>

          <div class="list-stack">
            ${blocks.length ? blocks.map((b, idx) => `
              <div class="study-block ${esc(b.energy)} ${b.completed ? 'done' : ''}" style="--idx:${idx};">
                <div class="study-block-main">
                  <div class="dur-badge">${Number(b.duration_min || 0) > 0 ? `${esc(b.duration_min)}m` : (b.started && !b.completed ? 'LIVE' : '∞')}</div>
                  <div class="study-block-text">
                    <div class="study-block-title">${esc(b.label)} <span class="tag" style="margin-left:4px;">${esc(b.subject)}</span></div>
                    <div class="study-block-desc">${esc(b.title)}</div>
                  </div>
                </div>
                <div class="study-block-actions">
                  ${b.energy !== 'rest' ? `
                    <button type="button" class="btn btn-xs ${b.started && !b.completed ? 'btn-soft' : ''}" data-action="block-start" data-id="${esc(b.id)}" data-val="${b.started ? '0' : '1'}">${b.started ? '⏸ Pause' : '▶ Start'}</button>
                    <button type="button" class="btn btn-xs ${b.completed ? 'btn-primary' : ''}" data-action="block-done" data-id="${esc(b.id)}" data-val="${b.completed ? '0' : '1'}">${b.completed ? '✓' : 'Done'}</button>
                    <button type="button" class="btn btn-xs" data-action="block-delete" data-id="${esc(b.id)}" title="Remove from today's plan">✕</button>
                  ` : '<span class="tag tag-good">Rest</span>'}
                </div>
              </div>
            `).join('') : `
              <div class="item-row col" style="text-align:center;padding:18px;gap:4px;">
                <div style="font-weight:600;font-size:13px;">Clean slate — add your first item above or tap 🎙 Speak Plan!</div>
                <div class="muted" style="font-size:11.5px;">Syncs live with your Floating Timer Deck and Android phone.</div>
              </div>
            `}
          </div>
        </section>

        <section class="card" style="display:flex;flex-direction:column;">
          <div class="card-header">
            <div>
              <div class="card-title">Subject Mastery &amp; Hours</div>
              <div class="card-sub">Completion % vs hours invested</div>
            </div>
            <div class="sub-tabs">
              <button type="button" class="sub-tab ${(ui.subjectChartMode || 'bar') === 'bar' ? 'active' : ''}" data-action="set-subj-chart" data-mode="bar">Bar</button>
              <button type="button" class="sub-tab ${ui.subjectChartMode === 'radar' ? 'active' : ''}" data-action="set-subj-chart" data-mode="radar">Radar</button>
            </div>
          </div>
          <div class="chart-box tall" style="flex:1;min-height:245px;${subs.length ? '' : 'display:grid;place-items:center;'}">
            ${subs.length ? '<canvas id="chart-subject-mastery"></canvas>' : '<div class="muted" style="text-align:center;font-size:12.5px;">Add your subjects to unlock your live Subject Mastery Bar &amp; Radar chart.</div>'}
          </div>
        </section>
      </div>

      <!-- LIVING AI STUDY PET (NOVA) — TRACKS FOCUS, BOSS BATTLES & VOICE STRATEGY -->
      ${window.AetherPet?.renderPetCard(data, ui) || ''}

      <!-- ROW 3: VISUAL CHAPTER DONUT RINGS PER SUBJECT (OR CLEAN BLANK-SLATE SYLLABUS ONBOARDING) -->
      ${subs.length ? `
        <div class="grid-5">
          ${subs.slice(0, 5).map((s, idx) => {
            const col = palette[idx % palette.length];
            const done = Number(s.completed_chapters || 0);
            const tot = Number(s.total_chapters || 10);
            const rem = Math.max(0, tot - done);
            return `
              <div class="donut-card">
                ${window.AetherCharts.buildChapterDonutSVG(done, tot, col)}
                <div style="font-weight:700;font-size:12.5px;line-height:1.25;">${esc(s.name)}</div>
                <div class="mono dim" style="font-size:10.5px;">${rem} left · ${esc(s.hours_studied || 0)}h · ${esc(s.confidence)}</div>
                <div style="display:flex;gap:5px;margin-top:2px;">
                  <button type="button" class="btn btn-xs" data-action="step-chapter" data-sub="${esc(s.id)}" data-done="${Math.max(0, done - 1)}" data-total="${tot}" title="Decrease chapter">−</button>
                  <button type="button" class="btn btn-xs btn-soft" data-action="step-chapter" data-sub="${esc(s.id)}" data-done="${Math.min(tot, done + 1)}" data-total="${tot}" title="Complete next chapter & update carryover">+1 Ch</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <section class="card card-accent">
          <div class="card-header">
            <div>
              <div class="card-title">📚 Start Your Semester Syllabus</div>
              <div class="card-sub">Your syllabus is clean and ready. Add your real subjects below, upload your university syllabus PDF, or tell Jarvis by voice!</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <label class="btn btn-sm btn-soft" style="cursor:pointer;">📄 Upload Syllabus PDF<input type="file" id="syllabus-pdf-upload" accept=".pdf" hidden></label>
              <button type="button" class="btn btn-sm btn-primary" data-action="goto-view" data-view="syllabus">Open Full Syllabus Builder →</button>
            </div>
          </div>
          <form id="add-subject-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="sub-name" class="input" style="flex:2;min-width:180px;" placeholder="Subject Name (e.g., Engineering Mathematics, Python, Physics)" required>
            <input id="sub-code" class="input" style="width:110px;" placeholder="Code (MA101)">
            <input id="sub-chapters" type="number" class="input" style="width:115px;" placeholder="Chapters" value="10" min="1">
            <input id="sub-weight" type="number" class="input" style="width:110px;" placeholder="Weight %" value="20" min="5" max="100">
            <button type="submit" class="btn btn-primary">+ Add Subject</button>
          </form>
        </section>
      `}

      <!-- ROW 4: DEADLINES COUNTDOWN · ACTIVITY HEATMAP · LIVE CONSULTANT EARNINGS CHART -->
      <div class="grid-3">
        <section class="card">
          <div class="card-header">
            <div class="card-title">Exam &amp; Lab Countdown</div>
            <button type="button" class="btn btn-xs" data-action="goto-view" data-view="recall">+ Add</button>
          </div>
          <div class="list-stack">
            ${deadlines.map((d) => {
              const days = Math.max(0, Math.round((new Date(d.due_date) - new Date()) / 86400000));
              const urgency = Math.min(100, Math.max(15, 100 - days * 6));
              return `
                <div style="display:flex;flex-direction:column;gap:5px;">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                    <strong style="font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.title)}</strong>
                    <span class="tag ${days <= 5 ? 'tag-bad' : 'tag-warn'}">${days}d left</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill" style="width:${urgency}%;background:${days <= 5 ? 'var(--bad)' : 'var(--warn)'};"></div></div>
                </div>
              `;
            }).join('') || '<div class="muted">All deadlines clear!</div>'}
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div class="card-title">Consistency Heatmap</div>
            <span class="tag tag-accent">Burnout ${computed.burnout?.burnout_score ?? 0}/100</span>
          </div>
          <div class="heatmap-grid" style="margin-bottom:10px;">${cells.join('')}</div>
          <div class="mono dim" style="font-size:11px;">Peak focus window: <strong style="color:var(--text-1);">${esc(computed.peak_productive_hour)}</strong> · Detox: <strong class="good">${state.detox_streak_days || 0}d</strong></div>
        </section>

        <section class="card">
          <div class="card-header" style="margin-bottom:6px;">
            <div>
              <div class="card-title">Consultant Live Earnings</div>
              <div class="mono good" style="font-size:20px;font-weight:800;margin-top:2px;">$${Number(consultant.earned_usd || 0).toFixed(2)} <span class="dim" style="font-size:11px;font-weight:500;">($${Number(consultant.daily_avg_usd || 0).toFixed(2)}/d)</span></div>
            </div>
            <button type="button" class="btn btn-xs btn-soft" data-action="goto-view" data-view="work">Open →</button>
          </div>
          <div class="chart-box mini">
            <canvas id="chart-earnings-mini"></canvas>
          </div>
        </section>
      </div>
    `;
  }

  /* ========================================================================
     2. STUDY PLAN, EVENING CHECK-IN, CARRYOVER, TO-DO & REALITY CHECK
     ======================================================================== */
  function renderPlan(data, ui) {
    const { state, computed } = data;
    const dp = state.daily_plan || {};
    const carryover = (state.carryover_queue || []).filter((c) => !c.done);
    const reality = computed.weekly_reality || {};
    const tab = ui.subTabs?.plan || 'checkin';

    return `
      ${subTabsBar('plan', tab, [
        ['checkin', '⚡ Evening Check-In & Carryover'],
        ['tasks', '📌 Master To-Do & Micro-Habits'],
        ['rebalance', '🔄 Rebalance, Comeback & Reality Check'],
      ])}

      ${tab === 'checkin' ? `
        <section class="card card-accent">
          <div class="card-header">
            <div>
              <div class="card-title">Evening 3-Input Check-In &amp; Strategic Plan Generator</div>
              <div class="card-sub">Tell Aether what you finished, where you got stuck, and tomorrow's hours/energy — it auto-schedules Day 1/7/30 reviews &amp; carryovers.</div>
            </div>
            <button type="button" class="btn btn-xs btn-soft" data-action="fill-example-checkin">✨ Fill 2.5h Example</button>
          </div>
          <form id="checkin-form" style="display:flex;flex-direction:column;gap:12px;">
            <div class="grid-3">
              <div class="field"><label for="chk-finished">1. Finished Today / Chapters</label><input id="chk-finished" class="input" placeholder="e.g., Matrix multiplication, 4/10 math chapters"></div>
              <div class="field"><label for="chk-stuck">2. Stuck / Weak Topic</label><input id="chk-stuck" class="input" placeholder="e.g., Python loops, C pointers"></div>
              <div class="field"><label for="chk-raw">3. Extra Context / Deadlines</label><input id="chk-raw" class="input" placeholder="e.g., lab viva in 4 days, 2.5 hours tomorrow"></div>
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <input id="chk-hours" type="number" step="0.5" min="1" max="10" value="${esc(dp.available_hours || 2.5)}" class="input" style="width:84px;">
              <select id="chk-energy" class="select" style="width:140px;">
                <option value="high" ${dp.energy_mode === 'high' ? 'selected' : ''}>High Focus</option>
                <option value="medium" ${dp.energy_mode === 'medium' ? 'selected' : ''}>Medium</option>
                <option value="low" ${dp.energy_mode === 'low' ? 'selected' : ''}>Low Energy</option>
              </select>
              <button type="submit" class="btn btn-primary">⚡ Generate Tomorrow's Plan</button>
              <button type="button" class="btn" data-action="dictate-checkin">🎙 Dictate</button>
            </div>
          </form>
        </section>

        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">↪ Unfinished Carryover Queue</div><span class="tag tag-warn">${carryover.length} Pending</span></div>
            <div class="list-stack">
              ${carryover.map((c) => `
                <div class="item-row">
                  <div style="min-width:0;">
                    <div style="font-weight:600;font-size:13px;">${esc(c.title)}</div>
                    <div class="dim" style="font-size:11.5px;">${esc(c.reason)}</div>
                  </div>
                  <button type="button" class="btn btn-xs btn-primary" data-action="complete-carryover" data-id="${esc(c.id)}">✓ Clear</button>
                </div>
              `).join('') || '<div class="muted">Zero unfinished carryovers — clean slate!</div>'}
            </div>
          </section>

          <section class="card">
            <div class="card-header"><div class="card-title">🚨 Syllabus Drift &amp; Prerequisite Gaps</div></div>
            <div class="list-stack">
              ${(computed.syllabus_drift || []).map((d) => `<div class="item-row" style="border-left:3px solid var(--bad);"><div style="font-size:12.5px;"><strong class="bad">${esc(d.subject)}:</strong> ${esc(d.message)}</div></div>`).join('')}
              ${(computed.prerequisite_gaps || []).map((g) => `<div class="item-row" style="border-left:3px solid var(--warn);"><div style="font-size:12.5px;"><strong class="warn">Prereq:</strong> ${esc(g.message)}</div></div>`).join('')}
              ${!(computed.syllabus_drift?.length || computed.prerequisite_gaps?.length) ? '<div class="muted">On track across all subjects!</div>' : ''}
            </div>
          </section>
        </div>
      ` : ''}

      ${tab === 'tasks' ? `
        <section class="card" style="margin-bottom:16px;">
          <div class="card-header">
            <div>
              <div class="card-title">📌 Master To-Do Queue</div>
              <div class="card-sub">Capture study, DSA, startup, or consultant tasks with energy tags</div>
            </div>
            <span class="tag tag-accent">${(state.tasks || []).filter((t) => !t.done).length} Active</span>
          </div>
          <form id="quick-task-form" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
            <input id="quick-task-title" class="input" style="flex:1;min-width:220px;" placeholder="Add study, DSA, startup, or consultant task..." required>
            <select id="quick-task-energy" class="select" style="width:120px;"><option value="high">High Focus</option><option value="medium" selected>Medium</option><option value="low">Low Energy</option></select>
            <button type="submit" class="btn btn-primary">+ Add Task</button>
          </form>
          <div class="list-stack">
            ${(state.tasks || []).length ? (state.tasks || []).map((t) => `
              <div class="item-row" style="${t.done ? 'opacity:0.5;text-decoration:line-through;' : ''}">
                <div style="min-width:0;"><div style="font-weight:600;">${esc(t.title)}</div><div class="mono dim" style="font-size:10.5px;">${esc(t.category)} · ${esc(t.energy)} energy · ${esc(t.due_date)}</div></div>
                <div style="display:flex;gap:5px;flex-shrink:0;">
                  <button type="button" class="btn btn-xs ${t.started && !t.done ? 'btn-soft' : ''}" data-action="task-start" data-id="${esc(t.id)}" data-val="${t.started ? '0' : '1'}">${t.started ? 'Live' : 'Start'}</button>
                  <button type="button" class="btn btn-xs ${t.done ? 'btn-primary' : ''}" data-action="task-done" data-id="${esc(t.id)}" data-val="${t.done ? '0' : '1'}">${t.done ? '✓' : 'Done'}</button>
                </div>
              </div>
            `).join('') : '<div class="muted" style="text-align:center;padding:16px;">No tasks yet — add your first task above!</div>'}
          </div>
        </section>
        ${window.AetherV3?.commandExtras(data, ui) || ''}
      ` : ''}

      ${tab === 'rebalance' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">⚖️ Sunday Weekly Reality Check</div><span class="tag ${reality.overloaded ? 'tag-warn' : 'tag-good'}">${reality.completion_pct || 0}% hit rate</span></div>
            <div class="muted" style="margin-bottom:12px;">${esc(reality.verdict || '')}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-action="run-reality-trim">✂️ Auto-Trim Overloaded Goals</button>
              <button type="button" class="btn btn-soft" data-action="rebalance-lost" data-hrs="1.5">🔄 Lost 1.5h Today (Rebalance)</button>
              <button type="button" class="btn" data-action="activate-comeback">🩹 30m Comeback Protocol</button>
            </div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">🎯 Goal-Alignment Filter</div></div>
            <form id="goal-filter-form" style="display:flex;gap:8px;">
              <input id="gf-idea" class="input" placeholder="Test if a task/side-project moves the needle..." required>
              <button type="submit" class="btn btn-primary">Score ROI</button>
            </form>
            ${ui.toolResults?.goal_filter ? `<div class="msg msg-ai" style="max-width:100%;margin-top:10px;">${formatRichText(ui.toolResults.goal_filter)}</div>` : ''}
          </section>
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     3. JARVIS AI, ENGLISH DEBATE, 3-AGENT COUNCIL & VISION
     ======================================================================== */
  function renderJarvis(data, ui) {
    const { state, computed } = data;
    const tab = ui.subTabs?.jarvis || 'chat';
    const models = computed.ollama?.models || ['aether-jarvis:latest'];
    const mode = ui.chatMode || 'assistant';
    const selModel = ui.chatModel || 'auto';
    const messages = ui.chatMessages || [];
    const memories = state.episodic_memory || [];

    return `
      ${subTabsBar('jarvis', tab, [
        ['chat', '💬 Super-AI & English Debate'],
        ['council', '🏛️ Boardroom Council & Vision'],
        ['memory', '🧬 Learned Memory & Vocab SRS'],
      ])}

      ${tab === 'chat' ? `
        <section class="card chat-shell">
          <div class="card-header" style="margin-bottom:0;">
            <div class="sub-tabs">
              <button type="button" class="sub-tab ${mode === 'assistant' ? 'active' : ''}" data-action="set-chat-mode" data-mode="assistant">✨ Super-AI</button>
              <button type="button" class="sub-tab ${mode === 'debate' ? 'active' : ''}" data-action="set-chat-mode" data-mode="debate">⚔️ English Debate</button>
              <button type="button" class="sub-tab ${mode === 'feynman' ? 'active' : ''}" data-action="set-chat-mode" data-mode="feynman">🧠 Feynman</button>
              <button type="button" class="sub-tab ${mode === 'code_review' ? 'active' : ''}" data-action="set-chat-mode" data-mode="code_review">🔍 Code Review</button>
            </div>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-xs ${ui.webSearch ? 'btn-toggle-on' : ''}" data-action="toggle-web-search" title="Live free DuckDuckGo + Wikipedia web search with source citations">🌐 Web ${ui.webSearch ? 'ON' : ''}</button>
              <button type="button" class="btn btn-xs ${ui.deepThink ? 'btn-toggle-on' : ''}" data-action="toggle-deep-think" title="Visible step-by-step chain-of-thought reasoning via Qwen3">🧠 Think ${ui.deepThink ? 'ON' : ''}</button>
              <select id="chat-model-select" class="select" style="width:auto;height:30px;padding:0 9px;font-size:11.5px;">
                <option value="auto" ${selModel === 'auto' ? 'selected' : ''}>Auto Best Model</option>
                ${models.map((m) => `<option value="${esc(m)}" ${selModel === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-xs btn-primary" data-action="open-voice">🎙 Voice Call</button>
              <button type="button" class="btn btn-xs" data-action="clear-chat">Clear</button>
            </div>
          </div>

          <div class="chat-stream-box" id="chat-stream-box">
            ${messages.length === 0 ? `
              <div class="msg msg-ai">
                <div class="msg-meta"><span class="accent">SMIT'S STUDY OS · SUPER-AI</span><span>$0 Unlimited · ${computed.embed_ready ? 'Neural RAG + mem0' : 'Local Ollama'}</span></div>
                Ask anything, toggle <strong>🌐 Web</strong> for live cited internet search, toggle <strong>🧠 Think</strong> for step-by-step math/coding reasoning traces, or switch to <strong>⚔️ English Debate</strong>!
              </div>
            ` : messages.map((m) => `
              <div class="msg ${m.role === 'user' ? 'msg-user' : 'msg-ai'}">
                <div class="msg-meta">
                  <span>${m.role === 'user' ? 'YOU' : esc(m.model || 'JARVIS')}</span>
                  ${m.actions?.length ? `<span class="tag tag-good">⚡ ${m.actions.length} OS update</span>` : ''}
                  ${m.sources?.length ? `<span class="tag tag-cyan">🌐 ${m.sources.length} sources</span>` : ''}
                  ${m.role === 'assistant' ? `<button type="button" class="btn btn-xs" data-action="speak-text" data-text="${esc(m.content)}">🔊</button>` : ''}
                </div>
                ${m.thinking ? `<details class="think-trace"><summary>🧠 Reasoning Trace (${m.thinking.length} chars)</summary><div class="think-trace-body">${esc(m.thinking)}</div></details>` : ''}
                <div>${formatRichText(m.content)}</div>
                ${m.sources?.length ? `
                  <div class="source-pills">
                    ${m.sources.map((s, idx) => `<a class="source-pill" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.snippet || s.title)}">[${idx + 1}] ${esc(s.title)}</a>`).join('')}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>

          <form id="chat-form" style="display:flex;gap:8px;align-items:flex-end;">
            <button type="button" class="btn" data-action="chat-mic" title="Speak">🎙</button>
            <textarea id="chat-input" class="textarea" rows="1" style="min-height:42px;max-height:110px;font-family:var(--font-ui);font-size:13.5px;" placeholder="Message Jarvis..."></textarea>
            <button type="submit" class="btn btn-primary" style="height:42px;" ${ui.streaming ? 'disabled' : ''}>${ui.streaming ? '…' : 'Send'}</button>
          </form>
        </section>
      ` : ''}

      ${tab === 'council' ? window.AetherV3.jarvisExtras(data, ui) : ''}

      ${tab === 'memory' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">🧬 Evolving mem0 Episodic Memory (${memories.length}) ${computed.embed_ready ? '<span class="tag tag-good">Neural Vectors ON</span>' : ''}</div><button type="button" class="btn btn-xs btn-primary" data-action="evolve-ai">⚡ Bake Into Ollama</button></div>
            <form id="add-memory-form" style="display:flex;gap:6px;margin-bottom:10px;">
              <input id="mem-fact-input" class="input" placeholder="Teach Jarvis a preference or goal..." required>
              <button type="submit" class="btn btn-sm btn-primary">+</button>
            </form>
            <div class="list-stack" style="max-height:420px;overflow-y:auto;">
              ${memories.map((m) => `<div class="item-row"><div><span class="tag tag-accent" style="margin-right:6px;">${esc(m.category)}</span>${esc(m.fact)}</div></div>`).join('')}
            </div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">🗣️ English Fluency &amp; Daily 5-Word Vocab SRS</div></div>
            <div class="list-stack">
              ${(state.career_os?.english_coach?.vocab_srs || []).map((v) => `
                <div class="item-row col" style="${v.mastered ? 'opacity:0.5;' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong class="accent">${esc(v.word)}</strong>
                    <div style="display:flex;gap:5px;">
                      <button type="button" class="btn btn-xs" data-action="speak-text" data-text="${esc(v.word + '. ' + v.meaning)}">🔊</button>
                      <button type="button" class="btn btn-xs ${v.mastered ? 'btn-primary' : ''}" data-action="toggle-vocab" data-id="${esc(v.id)}">${v.mastered ? '✓' : 'Learn'}</button>
                    </div>
                  </div>
                  <div class="muted" style="font-size:12px;">${esc(v.meaning)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     4. SYLLABUS, FSRS FORGETTING CHART, 3D GRAPH & COLLEGE ATTENDANCE
     ======================================================================== */
  function renderSyllabus(data, ui) {
    const { state, computed } = data;
    const subjects = state.syllabus || [];
    const tab = ui.subTabs?.syllabus || (subjects.length ? 'fsrs' : 'subjects');
    const dueSrs = computed.due_spaced_reviews || [];

    return `
      ${subTabsBar('syllabus', tab, [
        ['subjects', '📚 Subjects, Chapters & Topics'],
        ['fsrs', '📉 FSRS Forgetting Chart & Reviews'],
        ['graph3d', '🌌 3D Prerequisite Graph & PDF Import'],
        ['college', '🎓 Timetable (.ics), Attendance & CGPA'],
      ])}

      ${tab === 'fsrs' ? `
        <section class="card">
          <div class="card-header">
            <div>
              <div class="card-title">14-Day FSRS Memory Forgetting Curves</div>
              <div class="card-sub">Predicted retention decay per subject — review before curves dip below 75%</div>
            </div>
            <span class="tag tag-accent">${dueSrs.length} Due Today</span>
          </div>
          <div class="chart-box tall">
            <canvas id="chart-forgetting-curves"></canvas>
          </div>
        </section>

        <div class="grid-2">
          ${(computed.forgetting_curves || []).map((c) => `
            <section class="card">
              <div class="card-header" style="margin-bottom:8px;">
                <div class="card-title">${esc(c.subject)}</div>
                <span class="tag ${c.avg_retention_pct >= 75 ? 'tag-good' : 'tag-warn'}">${c.avg_retention_pct}% Retention</span>
              </div>
              <div class="list-stack">
                ${(c.topics || []).map((t) => `
                  <div class="item-row col">
                    <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;">
                      <strong style="font-size:12.5px;">${esc(t.title)}</strong>
                      <span class="mono dim" style="font-size:11px;">S=${t.stability}d · ${t.retention_pct}%</span>
                    </div>
                    <div style="display:flex;gap:5px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-xs btn-danger" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="1">Again</button>
                      <button type="button" class="btn btn-xs" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="2">Hard</button>
                      <button type="button" class="btn btn-xs btn-soft" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="3">Good</button>
                      <button type="button" class="btn btn-xs btn-primary" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="4">Easy</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          `).join('')}
        </div>
      ` : ''}

      ${tab === 'subjects' ? `
        <section class="card card-accent">
          <div class="card-header">
            <div>
              <div class="card-title">➕ Add Subject to Your Semester Syllabus</div>
              <div class="card-sub">Add subjects manually below, or upload your university syllabus PDF to extract everything automatically.</div>
            </div>
            <label class="btn btn-sm btn-soft" style="cursor:pointer;">📄 Upload Syllabus PDF<input type="file" id="syllabus-pdf-upload" accept=".pdf" hidden></label>
          </div>
          <form id="add-subject-form" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="sub-name" class="input" style="flex:2;min-width:180px;" placeholder="Subject Name (e.g., Linear Algebra, C Programming, Physics)" required>
            <input id="sub-code" class="input" style="width:110px;" placeholder="Code (MA101)">
            <input id="sub-chapters" type="number" class="input" style="width:110px;" placeholder="Chapters" value="10" min="1">
            <input id="sub-weight" type="number" class="input" style="width:110px;" placeholder="Weight %" value="20" min="5" max="100">
            <button type="submit" class="btn btn-primary">+ Add Subject</button>
          </form>
        </section>

        ${subjects.length ? `
          <div class="grid-2">
            ${subjects.map((sub) => {
              const pct = Math.round(((sub.completed_chapters || 0) / Math.max(1, sub.total_chapters || 10)) * 100);
              return `
                <section class="card">
                  <div class="card-header">
                    <div>
                      <div class="card-title">${esc(sub.name)} <span class="tag">${esc(sub.code)}</span></div>
                      <div class="card-sub">${sub.completed_chapters}/${sub.total_chapters} chapters (${pct}%) · ${sub.hours_studied || 0}h · ${esc(sub.confidence)}</div>
                    </div>
                    <div style="display:flex;gap:4px;">
                      <button type="button" class="btn btn-xs" data-action="step-chapter" data-sub="${esc(sub.id)}" data-done="${Math.max(0, sub.completed_chapters - 1)}" data-total="${sub.total_chapters}">−</button>
                      <button type="button" class="btn btn-xs btn-primary" data-action="step-chapter" data-sub="${esc(sub.id)}" data-done="${Math.min(sub.total_chapters, sub.completed_chapters + 1)}" data-total="${sub.total_chapters}">+1 Ch</button>
                      <button type="button" class="btn btn-xs btn-danger" data-action="delete-subject" data-sub="${esc(sub.id)}" title="Remove subject">🗑</button>
                    </div>
                  </div>
                  <div class="bar-track" style="margin-bottom:12px;"><div class="bar-fill" style="width:${pct}%"></div></div>
                  <div class="list-stack" style="margin-bottom:10px;">
                    ${(sub.topics || []).map((t) => `
                      <div class="item-row col">
                        <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;">
                          <strong style="font-size:12.5px;">Ch ${t.chapter}: ${esc(t.title)}</strong>
                          <div style="display:flex;gap:5px;align-items:center;">
                            <select class="select topic-status-sel" data-sub="${esc(sub.id)}" data-top="${esc(t.id)}" style="width:auto;height:24px;padding:0 6px;font-size:10.5px;">
                              ${['not_started', 'in_progress', 'weak', 'buggy', 'completed'].map((st) => `<option value="${st}" ${t.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                            </select>
                            <select class="select topic-mastery-sel" data-sub="${esc(sub.id)}" data-top="${esc(t.id)}" style="width:auto;height:24px;padding:0 6px;font-size:10.5px;">
                              ${['Beginner', 'Practicing', 'Exam-Ready'].map((m) => `<option value="${m}" ${t.mastery === m ? 'selected' : ''}>${m}</option>`).join('')}
                            </select>
                            <button type="button" class="btn btn-xs btn-danger" data-action="delete-topic" data-sub="${esc(sub.id)}" data-top="${esc(t.id)}" title="Delete topic">✕</button>
                          </div>
                        </div>
                        ${t.prerequisites?.length ? `<div class="mono dim" style="font-size:10.5px;">Prereqs: ${esc(t.prerequisites.join(', '))}</div>` : ''}
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                          ${(t.resources || []).map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener" class="tag tag-cyan" style="text-decoration:none;">🔗 ${esc(r.label)}</a>`).join('')}
                        </div>
                      </div>
                    `).join('') || '<div class="dim" style="font-size:12px;">No sub-topics added yet — expand below to add chapters/topics.</div>'}
                  </div>
                  <details>
                    <summary class="mono accent" style="cursor:pointer;font-size:11.5px;">+ Add Sub-Topic / Prerequisite / YouTube or Notes Link</summary>
                    <form class="add-topic-form" data-sub-id="${esc(sub.id)}" style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
                      <div class="form-grid">
                        <input name="title" class="input" placeholder="Sub-topic title" required>
                        <input name="chapter" type="number" class="input" value="${(sub.completed_chapters || 0) + 1}">
                        <input name="prerequisites" class="input" placeholder="Prerequisites (comma-separated)">
                        <input name="resource_url" class="input" placeholder="YouTube / Notes / Practice URL">
                      </div>
                      <button type="submit" class="btn btn-sm btn-primary">Add Topic</button>
                    </form>
                  </details>
                </section>
              `;
            }).join('')}
          </div>
        ` : '<section class="card" style="text-align:center;padding:30px;"><div style="font-weight:700;margin-bottom:4px;">Your syllabus is completely blank</div><div class="muted" style="font-size:12.5px;">Add your first subject above — it will automatically appear in your Dashboard Donut Rings, Subject Mastery Chart, FSRS Forgetting Curves, and 75% Attendance Tracker!</div></section>'}
      ` : ''}

      ${tab === 'graph3d' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">🌌 3D Prerequisite Knowledge Graph</div><span class="tag tag-cyan">Drag to Orbit</span></div>
            <canvas id="knowledge-graph-3d" style="width:100%;height:300px;cursor:grab;border-radius:10px;background:var(--bg);"></canvas>
            <div id="graph-node-info" class="mono muted" style="font-size:11.5px;margin-top:8px;">Click any node to inspect mastery &amp; blocking prerequisites.</div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">📑 Syllabus PDF Importer &amp; Chapter ETAs</div></div>
            <label class="btn btn-primary" style="cursor:pointer;width:100%;margin-bottom:14px;">
              📄 Upload Semester Syllabus PDF (macOS PDFKit)
              <input type="file" id="syllabus-pdf-upload" accept=".pdf" hidden>
            </label>
            <div class="list-stack">
              ${(computed.chapter_etas || []).map((e) => `<div class="item-row"><strong>${esc(e.subject)}</strong><span class="mono accent">${e.remaining_chapters} left · ETA ${esc(e.eta_date)}</span></div>`).join('')}
            </div>
          </section>
        </div>
      ` : ''}

      ${tab === 'college' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header">
              <div>
                <div class="card-title">📅 College Timetable &amp; .ics Calendar Sync</div>
                <div class="card-sub">Study blocks automatically schedule inside your open free windows!</div>
              </div>
              <label class="btn btn-xs btn-primary" style="cursor:pointer;">📂 Import .ics<input type="file" id="ics-file-upload" accept=".ics" hidden></label>
            </div>
            <form id="add-timetable-form" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              <select id="tt-day" class="select" style="width:86px;"><option>Mon</option><option>Tue</option><option>Wed</option><option>Thu</option><option>Fri</option><option>Sat</option><option>Mon–Fri</option></select>
              <input id="tt-start" type="time" class="input" style="width:104px;" value="09:00" required>
              <input id="tt-end" type="time" class="input" style="width:104px;" value="11:00" required>
              <input id="tt-label" class="input" style="flex:1;min-width:130px;" placeholder="Lecture / Lab Name" required>
              <button type="submit" class="btn btn-sm btn-primary">+ Add</button>
            </form>
            <div class="list-stack" style="max-height:220px;overflow-y:auto;">
              ${(state.college?.timetable || []).map((t) => `<div class="item-row"><div><strong>${esc(t.day)} ${esc(t.start || t.time || '')}${t.end ? '–' + esc(t.end) : ''}</strong> · ${esc(t.label)}</div>${t.id ? `<button type="button" class="btn btn-xs btn-danger" data-action="delete-timetable" data-id="${esc(t.id)}">✕</button>` : ''}</div>`).join('') || '<div class="muted" style="font-size:12px;">No classes added yet — add your lectures or import a Google/Apple Calendar .ics file!</div>'}
            </div>
            <div class="mono dim" style="font-size:11px;margin-top:10px;">
              Free Study Windows Today: ${(computed.free_windows_today || []).map((w) => `<span class="tag tag-good" style="margin:2px;">${esc(w.start)}–${esc(w.end)}</span>`).join('')}
            </div>
          </section>

          <section class="card">
            <div class="card-header">
              <div class="card-title">🎓 75% Attendance Guard &amp; CGPA</div>
              <span class="tag tag-accent">CGPA ${esc(state.college?.current_cgpa || '—')} → Target ${esc(state.college?.target_cgpa || '—')}</span>
            </div>
            <div class="list-stack">
              ${(state.college?.attendance || []).map((a) => {
                const pct = a.total > 0 ? Math.round((a.attended / a.total) * 100) : 100;
                return `
                  <div class="item-row">
                    <div>
                      <strong>${esc(a.subject)}</strong>
                      <div class="mono ${pct < 75 ? 'bad' : 'good'}" style="font-size:12px;">${a.attended}/${a.total} classes (${a.total > 0 ? pct + '%' : '—'})</div>
                    </div>
                    <div style="display:flex;gap:5px;">
                      <button type="button" class="btn btn-xs btn-primary" data-action="college-attend" data-id="${esc(a.id)}" data-present="1">+P</button>
                      <button type="button" class="btn btn-xs btn-danger" data-action="college-attend" data-id="${esc(a.id)}" data-present="0">+A</button>
                    </div>
                  </div>
                `;
              }).join('') || '<div class="muted" style="font-size:12px;">Subjects you add to your syllabus automatically appear here.</div>'}
            </div>
          </section>
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     5. CODING LAB, LIVE SANDBOX RUNNER, DSA CHARTS & BUG JOURNAL
     ======================================================================== */
  function renderCoding(data, ui) {
    const { state } = data;
    const tab = ui.subTabs?.coding || 'sandbox';
    const ct = state.coding_tracker || {};
    const problems = ct.problems || [];
    const bugs = ct.bug_journal || [];

    return `
      ${subTabsBar('coding', tab, [
        ['sandbox', '⚡ Live Python/C/C++ Runner & Tracer'],
        ['review', '🔍 Socratic Code Reviewer'],
        ['dsa', '🔥 DSA Log, Charts & Blind-75'],
        ['bugs', '🐞 Bug Journal & AI Coaches'],
      ])}

      ${tab === 'sandbox' ? window.AetherV3.codingExtras(data, ui) : ''}

      ${tab === 'review' ? `
        <section class="card">
          <div class="card-header"><div class="card-title">🔍 Socratic Code Reviewer <span class="tag tag-accent">Big-O + Logic Hints · Zero Copy-Paste Spoilers</span></div></div>
          <form id="code-review-form" style="display:flex;flex-direction:column;gap:10px;">
            <div class="form-grid">
              <select id="cr-lang" class="select"><option>Python</option><option>C</option><option>C++</option></select>
              <input id="cr-problem" class="input" placeholder="Problem / Script Goal">
            </div>
            <textarea id="cr-code" class="textarea" rows="8" placeholder="Paste your code for complexity analysis & cleaner logic guidance..."></textarea>
            <button type="submit" class="btn btn-primary">⚡ Review Complexity &amp; Logic</button>
          </form>
          ${ui.codeReviewResult ? `<div class="msg msg-ai" style="max-width:100%;margin-top:12px;">${formatRichText(ui.codeReviewResult)}</div>` : ''}
        </section>
      ` : ''}

      ${tab === 'dsa' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">DSA Topic Distribution</div><span class="tag tag-good">🔥 ${ct.streak_days || 0}d Streak</span></div>
            <div class="chart-box"><canvas id="chart-coding-topics"></canvas></div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">+ Log Solved Problem</div></div>
            <form id="add-problem-form" style="display:flex;flex-direction:column;gap:8px;">
              <input id="prb-title" class="input" placeholder="Problem Name" required>
              <div class="form-grid">
                <select id="prb-platform" class="select"><option>LeetCode</option><option>Codeforces</option><option>HackerRank</option><option>GFG</option></select>
                <input id="prb-topic" class="input" value="Arrays" placeholder="Topic">
                <select id="prb-diff" class="select"><option>Easy</option><option selected>Medium</option><option>Hard</option></select>
                <input id="prb-time" type="number" class="input" value="25">
              </div>
              <input id="prb-notes" class="input" placeholder="Key pattern takeaway">
              <button type="submit" class="btn btn-primary">Log Problem</button>
            </form>
          </section>
        </div>
        <section class="card">
          <div class="card-header"><div class="card-title">Recent Solved Problems (${problems.length})</div></div>
          <div class="grid-2">
            ${problems.map((p) => `<div class="item-row"><div><strong>${esc(p.title)}</strong><div class="mono dim" style="font-size:11px;">${esc(p.platform)} · ${esc(p.topic)} · ${esc(p.difficulty)} · ${p.time_min}m</div></div></div>`).join('')}
          </div>
        </section>
      ` : ''}

      ${tab === 'bugs' ? `
        <section class="card">
          <div class="card-header"><div class="card-title">🐞 Error &amp; Bug Journal (${bugs.length} Lessons)</div></div>
          <form id="add-bug-form" class="form-grid" style="margin-bottom:14px;">
            <input id="bug-title" class="input" placeholder="Bug Summary" required>
            <input id="bug-lang" class="input" value="Python" placeholder="Language">
            <input id="bug-cause" class="input" placeholder="Root Cause" required>
            <input id="bug-fix" class="input" placeholder="Fix Rule (Auto-learned by Jarvis)" required>
            <button type="submit" class="btn btn-primary">Save Bug Lesson</button>
          </form>
          <div class="grid-2">
            ${bugs.map((b) => `<div class="item-row col" style="border-left:3px solid var(--bad);"><strong>${esc(b.title)} <span class="tag">${esc(b.language)}</span></strong><div class="muted" style="font-size:12px;">Cause: ${esc(b.root_cause)}</div><div class="good" style="font-size:12px;">Lesson: ${esc(b.fix_lesson)}</div></div>`).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  /* ========================================================================
     6. QUIZZES, VIVA VOCE, FEYNMAN, LAB FORMATTER, PDF RAG & DEADLINES
     ======================================================================== */
  function renderRecall(data, ui) {
    const { state } = data;
    const subTab = ui.recallTab || 'quiz';
    const notes = state.notes_vault || [];
    const deadlines = state.deadlines || [];

    return `
      <div class="sub-tabs">
        <button type="button" class="sub-tab ${subTab === 'quiz' ? 'active' : ''}" data-action="set-recall-tab" data-tab="quiz">📝 5-Q Quiz</button>
        <button type="button" class="sub-tab ${subTab === 'feynman' ? 'active' : ''}" data-action="set-recall-tab" data-tab="feynman">🧠 Feynman</button>
        <button type="button" class="sub-tab ${subTab === 'viva' ? 'active' : ''}" data-action="set-recall-tab" data-tab="viva">🎤 Viva Simulator</button>
        <button type="button" class="sub-tab ${subTab === 'lab' ? 'active' : ''}" data-action="set-recall-tab" data-tab="lab">📄 Lab Formatter</button>
        <button type="button" class="sub-tab ${subTab === 'rag' ? 'active' : ''}" data-action="set-recall-tab" data-tab="rag">📚 PDF/YT RAG &amp; Tools</button>
        <button type="button" class="sub-tab ${subTab === 'deadlines' ? 'active' : ''}" data-action="set-recall-tab" data-tab="deadlines">⏳ Deadlines</button>
      </div>

      ${subTab === 'quiz' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Instant 5-Question Micro-Quiz From Notes</div></div>
            <form id="quiz-gen-form" style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;gap:8px;">
                <input id="quiz-subject" class="input" value="C & Python Programming">
                <label class="btn btn-sm btn-soft" style="cursor:pointer;">📂 Upload<input type="file" id="quiz-file-upload" accept=".txt,.md,.py,.c,.cpp" hidden></label>
              </div>
              <textarea id="quiz-notes-input" class="textarea" rows="7">${esc(notes[0]?.content || '')}</textarea>
              <div style="display:flex;gap:8px;">
                <button type="submit" class="btn btn-primary" id="btn-gen-quiz">⚡ Generate 5-Q Quiz</button>
                <button type="button" class="btn" data-action="save-note-vault">💾 Save to RAG</button>
              </div>
            </form>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">Interactive Quiz Deck</div></div>
            ${ui.activeQuiz ? renderQuizCards(ui.activeQuiz, ui.quizAnswers || {}) : '<div class="muted">Generate a 5-question quiz from your notes or code snippets.</div>'}
          </section>
        </div>
      ` : ''}

      ${subTab === 'feynman' ? `
        <section class="card">
          <div class="card-header"><div class="card-title">Feynman Technique Examiner</div></div>
          <form id="feynman-form" style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;gap:8px;">
              <input id="feyn-concept" class="input" value="C Pointers & Dynamic Memory" required>
              <button type="button" class="btn btn-soft" data-action="dictate-feynman">🎙 Speak</button>
            </div>
            <textarea id="feyn-explanation" class="textarea" rows="6" style="font-family:var(--font-ui);" placeholder="Explain in simple words — Jarvis spots every logical gap..." required></textarea>
            <button type="submit" class="btn btn-primary">Grade Explanation</button>
          </form>
          ${ui.feynmanResult ? `<div class="msg msg-ai" style="max-width:100%;margin-top:12px;">${formatRichText(ui.feynmanResult)}</div>` : ''}
        </section>
      ` : ''}

      ${subTab === 'viva' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Rapid-Fire Viva Voce Simulator</div></div>
            <form id="viva-gen-form" style="display:flex;flex-direction:column;gap:10px;">
              <select id="viva-lang" class="select"><option>C</option><option>Python</option><option>C++</option></select>
              <textarea id="viva-code-input" class="textarea" rows="8">#include &lt;stdio.h&gt;\n#include &lt;stdlib.h&gt;\nint main() {\n  int *a = malloc(5 * sizeof(int));\n  for(int i=0;i&lt;5;i++) a[i] = i*i;\n  free(a); return 0;\n}</textarea>
              <button type="submit" class="btn btn-primary">🎤 Launch Oral Viva</button>
            </form>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">Examiner Questions</div></div>
            ${ui.activeViva ? `<div class="list-stack">${(ui.activeViva.questions || []).map((q, i) => `<div class="item-row col"><div style="display:flex;justify-content:space-between;"><span class="tag tag-accent">Q${i + 1} · ${esc(q.focus)}</span><button type="button" class="btn btn-xs btn-soft" data-action="speak-text" data-text="${esc(q.question)}">🔊 Ask</button></div><strong>${esc(q.question)}</strong><details><summary class="good mono" style="cursor:pointer;font-size:11px;">Ideal Answer</summary><div class="muted" style="font-size:12px;margin-top:5px;">${esc(q.ideal_answer)}</div></details></div>`).join('')}</div>` : '<div class="muted">Paste lab code to run a spoken mock oral exam.</div>'}
          </section>
        </div>
      ` : ''}

      ${subTab === 'lab' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Lab Record Formatter</div><button type="button" class="btn btn-xs" data-action="print-pdf">🖨️ Export PDF</button></div>
            <form id="lab-format-form" style="display:flex;flex-direction:column;gap:8px;">
              <input id="lab-title" class="input" placeholder="Experiment Title" required>
              <textarea id="lab-code" class="textarea" rows="5" placeholder="Source code..."></textarea>
              <textarea id="lab-output" class="textarea" rows="3" placeholder="Terminal output..."></textarea>
              <input id="lab-obs" class="input" placeholder="Observations / Big-O">
              <button type="submit" class="btn btn-primary">✨ Format Aim · Algorithm · Code · Output · Result</button>
            </form>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">Clean Lab Record Output</div>${ui.labRecordMd ? `<button type="button" class="btn btn-xs btn-soft" data-action="copy-text" data-text="${esc(ui.labRecordMd)}">📋 Copy</button>` : ''}</div>
            ${ui.labRecordMd ? `<div class="msg msg-ai" style="max-width:100%;max-height:420px;overflow-y:auto;">${formatRichText(ui.labRecordMd)}</div>` : '<div class="muted">Formatted lab record appears here, ready to copy or print to PDF.</div>'}
          </section>
        </div>
      ` : ''}

      ${subTab === 'rag' ? window.AetherV3.recallExtras(data, ui) : ''}

      ${subTab === 'deadlines' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Deadlines &amp; Auto-Milestones</div></div>
            <div class="list-stack">
              ${deadlines.map((dl) => `
                <div class="item-row col">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>${esc(dl.title)} <span class="tag">${esc(dl.due_date)}</span></strong>
                    <button type="button" class="btn btn-xs ${dl.completed ? 'btn-primary' : ''}" data-action="toggle-deadline" data-id="${esc(dl.id)}">${dl.completed ? '✓' : 'Done'}</button>
                  </div>
                  ${(dl.milestones || []).map((m) => `<label style="display:flex;gap:7px;font-size:12px;cursor:pointer;${m.done ? 'opacity:0.5;text-decoration:line-through;' : ''}"><input type="checkbox" ${m.done ? 'checked' : ''} data-action="toggle-milestone" data-dl="${esc(dl.id)}" data-ms="${esc(m.id)}"> ${esc(m.title)}</label>`).join('')}
                </div>
              `).join('')}
            </div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">+ Add Deadline (Auto-Split + Buffer)</div></div>
            <form id="add-deadline-form" style="display:flex;flex-direction:column;gap:9px;">
              <input id="dl-title" class="input" placeholder="Title" required>
              <input id="dl-subject" class="input" value="Data Structures & Algorithms">
              <div class="form-grid">
                <select id="dl-cat" class="select"><option>Assignment</option><option>Lab Viva</option><option>Exam</option><option>Mini-Project</option></select>
                <input id="dl-date" type="date" class="input" required>
                <input id="dl-buffer" type="number" class="input" value="1">
                <input id="dl-weight" type="number" class="input" value="15">
              </div>
              <button type="submit" class="btn btn-primary">Split Into Daily Milestones</button>
            </form>
          </section>
        </div>
      ` : ''}
    `;
  }

  function renderQuizCards(quiz, answers) {
    return `
      <div class="list-stack" style="max-height:420px;overflow-y:auto;">
        ${(quiz.questions || []).map((q, qi) => {
          const picked = answers[qi];
          return `
            <div class="item-row col">
              <strong>Q${qi + 1}: ${esc(q.q)}</strong>
              ${(q.options || []).map((opt, oi) => `<button type="button" class="quiz-opt ${picked !== undefined ? (oi === q.answer_index ? 'correct' : (oi === picked ? 'wrong' : '')) : ''}" data-action="pick-quiz-opt" data-qi="${qi}" data-oi="${oi}">${esc(opt)}</button>`).join('')}
              ${picked !== undefined ? `<div class="muted" style="font-size:12px;">💡 ${esc(q.explanation || '')}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  /* ========================================================================
     7. FOCUS SHIELD, POMODORO & PRODUCTIVITY CHARTS
     ======================================================================== */
  function renderFocus(data, ui) {
    const { state, computed } = data;
    const fs = state.focus_shield || {};
    const rules = fs.rules || [];
    const pom = ui.pomodoro || { running: false, remainingSec: 3000, totalSec: 3000, subject: 'Linear Algebra', distractions: 0 };

    return `
      <div class="grid-bento-top">
        <section class="card" style="text-align:center;">
          <div class="card-header" style="margin-bottom:6px;"><div class="card-title">Deep Work Timer</div><span class="tag tag-cyan">${esc(pom.subject)}</span></div>
          <div class="mono accent" id="pomodoro-clock" style="font-size:48px;font-weight:800;line-height:1.1;margin:10px 0;">${fmtSec(pom.remainingSec)}</div>
          <div style="display:flex;gap:5px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="25">25m</button>
            <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="50">50m</button>
            <button type="button" class="btn btn-xs" data-action="pom-preset" data-min="90">90m</button>
            <select id="pom-subject-sel" class="select" style="width:auto;height:26px;padding:0 7px;font-size:11px;">
              ${(state.syllabus || []).map((s) => `<option value="${esc(s.name)}" ${pom.subject === s.name ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
          </div>
          <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" data-action="pom-toggle">${pom.running ? '⏸ Pause' : '▶ Start'}</button>
            <button type="button" class="btn btn-sm btn-danger" data-action="pom-distraction">+1 Distract (${pom.distractions})</button>
            <button type="button" class="btn btn-sm" data-action="pom-complete">✓ Save</button>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div class="card-title">Focus vs Distraction Ratio</div>
            <span class="tag tag-good">Detox ${state.detox_streak_days || 0}d</span>
          </div>
          <div class="chart-box" style="height:175px;">
            <canvas id="chart-focus-donut"></canvas>
          </div>
        </section>

        <section class="card" style="text-align:center;">
          <div class="card-header" style="margin-bottom:4px;"><div class="card-title">5-Min NSDR Box Breathing</div></div>
          <div id="breath-halo" class="breath-halo">READY</div>
          <button type="button" class="btn btn-xs btn-soft" data-action="toggle-breathing" id="btn-breath-toggle">▶ Start 4-4-4-4 Reset</button>
        </section>
      </div>

      <section class="card">
        <div class="card-header">
          <div>
            <div class="card-title">🛡️ App &amp; Website Distraction Cut-Off Shield</div>
            <div class="card-sub">10m Limit → 1st Warning → 5m Grace → PAUSED FOR THE DAY (Math-Lock required to unlock!)</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <label class="tag" style="cursor:pointer;"><input type="checkbox" ${fs.auto_screentime !== false ? 'checked' : ''} data-action="toggle-auto-screentime"> Auto Mac Screen-Time</label>
            <label class="tag" style="cursor:pointer;"><input type="checkbox" ${fs.macos_enforcement ? 'checked' : ''} data-action="toggle-macos-shield"> macOS Live Blocker</label>
            <button type="button" class="btn btn-xs btn-soft" data-action="open-mathlock">🔐 Math-Lock</button>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:14px;">
          <div class="card" style="padding:14px;">
            <div class="card-title" style="margin-bottom:8px;">Live Mac App Screen-Time Today</div>
            <div class="chart-box" style="height:150px;"><canvas id="chart-app-screentime"></canvas></div>
          </div>
          <div class="card" style="padding:14px;">
            <div class="card-title" style="margin-bottom:8px;">🔔 Daily Accountability Pings (macOS)</div>
            <form id="reminders-form" style="display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <label class="mono dim" style="font-size:11px;">Morning:</label>
                <input id="rem-morning" type="time" class="input" style="width:110px;" value="${esc(state.profile?.reminders?.morning_time || '08:00')}">
                <label class="mono dim" style="font-size:11px;">Evening:</label>
                <input id="rem-evening" type="time" class="input" style="width:110px;" value="${esc(state.profile?.reminders?.evening_time || '21:00')}">
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-xs btn-primary">Save Schedule</button>
                <button type="button" class="btn btn-xs btn-soft" data-action="test-reminder-ping" data-kind="morning">🔔 Test Morning Ping</button>
                <button type="button" class="btn btn-xs" data-action="test-reminder-ping" data-kind="evening">🌙 Test 9 PM Ping</button>
              </div>
            </form>
          </div>
        </div>
        <div class="grid-2" style="margin-bottom:12px;">
          ${rules.map((r) => {
            const pct = Math.min(100, Math.round((r.used_sec / Math.max(1, (r.limit_min + r.grace_min) * 60)) * 100));
            return `
              <div class="item-row col ${r.paused_for_day ? 'shield-paused' : (r.warned ? 'shield-warned' : '')}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${esc(r.app_name)} <span class="mono dim" style="font-size:11px;">${fmtSec(r.used_sec)} / ${r.limit_min}m (+${r.grace_min}m)</span></strong>
                  <span class="tag ${r.paused_for_day ? 'tag-bad' : (r.warned ? 'tag-warn' : 'tag-good')}">${r.paused_for_day ? 'PAUSED' : (r.warned ? 'WARNED' : 'OK')}</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${r.paused_for_day ? 'var(--bad)' : (r.warned ? 'var(--warn)' : '')};"></div></div>
                <div style="display:flex;gap:5px;">
                  <button type="button" class="btn btn-xs btn-primary" ${r.paused_for_day ? 'disabled' : ''} data-action="fs-toggle-timer" data-id="${esc(r.id)}">${r.active_timer ? '⏸ Pause' : '▶ Track'}</button>
                  <button type="button" class="btn btn-xs" ${r.paused_for_day ? 'disabled' : ''} data-action="fs-fast-forward" data-id="${esc(r.id)}" data-sec="300">+5m Test</button>
                  <button type="button" class="btn btn-xs" data-action="fs-reset" data-id="${esc(r.id)}">↺ Reset</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <form id="add-focus-rule-form" style="display:flex;gap:8px;flex-wrap:wrap;">
          <input id="fs-app" class="input" style="flex:1;min-width:140px;" placeholder="Add app/site (e.g. Reddit, Reels)" required>
          <input id="fs-limit" type="number" class="input" style="width:86px;" value="10">
          <input id="fs-grace" type="number" class="input" style="width:86px;" value="5">
          <button type="submit" class="btn btn-sm btn-primary">+ Add Rule</button>
        </form>
      </section>
    `;
  }

  /* ========================================================================
     8. AI/ML PORTFOLIO, GRADIENT DESCENT LAB, GIT SCANNER & ARXIV
     ======================================================================== */
  function renderPortfolio(data, ui) {
    const ml = data.state.ml_portfolio || {};
    const tab = ui.subTabs?.portfolio || 'lab';

    return `
      ${subTabsBar('portfolio', tab, [
        ['lab', '📈 Gradient Descent, CSV & Experiments'],
        ['git', '🐙 Local Git Scanner, README & Resume'],
        ['papers', '📰 ArXiv Daily ML & Paper Explainer'],
      ])}

      ${tab === 'lab' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Interactive Gradient Descent Lab</div><span class="mono accent" id="gd-lr-val">lr = 0.15</span></div>
            <input type="range" id="gd-lr-slider" min="0.02" max="1.15" step="0.02" value="0.15" style="width:100%;margin-bottom:8px;">
            <canvas id="gd-playground-canvas" style="width:100%;height:190px;border-radius:10px;background:var(--bg);"></canvas>
            <div id="gd-verdict" class="mono muted" style="font-size:11.5px;margin-top:6px;">Drag learning rate past 1.0 to see gradient explosion!</div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">🧪 Log ML Experiment &amp; CSV Inspector</div><label class="btn btn-xs btn-soft" style="cursor:pointer;">📊 Inspect CSV<input type="file" id="csv-inspect-upload" accept=".csv" hidden></label></div>
            <form id="add-exp-form" style="display:flex;flex-direction:column;gap:8px;">
              <div class="form-grid">
                <input id="exp-title" class="input" placeholder="Experiment Name" required>
                <input id="exp-dataset" class="input" placeholder="Dataset">
                <input id="exp-mlabel" class="input" value="Val RMSE">
                <input id="exp-mval" class="input" placeholder="Metric value">
              </div>
              <input id="exp-worked" class="input" placeholder="What worked?">
              <input id="exp-failed" class="input" placeholder="What failed?">
              <button type="submit" class="btn btn-sm btn-primary">Save Experiment</button>
            </form>
            ${ui.csvInspectResult ? `<div class="item-row col" style="margin-top:8px;font-size:12px;"><strong>${esc(ui.csvInspectResult.filename)} (${ui.csvInspectResult.rows}×${ui.csvInspectResult.cols})</strong><div class="warn">${esc((ui.csvInspectResult.cleaning_checklist || [])[0] || '')}</div></div>` : ''}
          </section>
        </div>
        <div class="grid-2">
          ${(ml.experiments || []).map((e) => `<section class="card"><div class="card-header" style="margin-bottom:6px;"><div class="card-title">${esc(e.title)}</div><span class="tag tag-accent">${esc(e.metric_label)}: ${esc(e.metric_value)}</span></div><div class="good" style="font-size:12px;">✓ ${esc(e.what_worked)}</div><div class="bad" style="font-size:12px;margin-top:4px;">✕ ${esc(e.what_failed)}</div></section>`).join('')}
        </div>
      ` : ''}

      ${tab === 'git' ? window.AetherV3.portfolioExtras(data, ui) : ''}

      ${tab === 'papers' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">📖 Paper-to-Plain-English + 1st-Year Math Map</div></div>
            <form id="paper-explain-form" style="display:flex;flex-direction:column;gap:9px;">
              <input id="pap-title" class="input" placeholder="Paper Title (e.g., LoRA, ResNet, Attention)" required>
              <textarea id="pap-text" class="textarea" rows="5" placeholder="Paste abstract..."></textarea>
              <button type="submit" class="btn btn-primary">Translate to Plain English</button>
            </form>
            ${ui.paperResult ? `<div class="msg msg-ai" style="max-width:100%;margin-top:10px;">${formatRichText(ui.paperResult)}</div>` : ''}
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">📰 Live ArXiv Daily ML Feed</div></div>
            <div class="list-stack" style="max-height:420px;overflow-y:auto;">
              ${(ui.opportunities?.arxiv_papers || []).map((p) => `<div class="item-row col"><a href="${esc(p.url)}" target="_blank" rel="noopener" style="color:var(--accent-2);font-weight:600;text-decoration:none;font-size:12.5px;">${esc(p.title)}</a><div class="mono dim" style="font-size:10.5px;">${esc(p.published)} · ${esc(p.authors)}</div></div>`).join('') || '<div class="muted">Loading ArXiv cs.LG / cs.AI...</div>'}
            </div>
          </section>
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     9. WORK, LIVE CONSULTANT EARNINGS CHART, INTERNSHIPS & STARTUPS
     ======================================================================== */
  function renderWork(data, ui) {
    const wv = data.state.work_ventures || {};
    const cons = wv.consultant || {};
    const live = data.computed.consultant_live || {};
    const tab = ui.subTabs?.work || 'consultant';

    return `
      ${subTabsBar('work', tab, [
        ['consultant', '💹 Consultant Live Earnings & Engine'],
        ['crm', '🏢 Internships, Cashflow & Startup'],
        ['roadmap', '🧭 Time-ROI Chart & Sem 1–8 Roadmap'],
      ])}

      ${tab === 'consultant' ? `
        <div class="grid-bento-main">
          <section class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Live Consultant Payout Trajectory</div>
                <div class="mono good" style="font-size:26px;font-weight:800;margin-top:2px;">$${Number(live.earned_usd || 0).toFixed(2)} <span class="dim" style="font-size:12px;">($${Number(live.daily_avg_usd || 0).toFixed(2)}/day · Corr ${live.mean_prod_corr != null ? Number(live.mean_prod_corr).toFixed(4) : '—'})</span></div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm btn-primary" data-action="start-consultant-engine" data-mode="asi">▶ Start Engine</button>
                <a href="${esc(live.studio_url || 'http://127.0.0.1:8787')}" target="_blank" rel="noopener" class="btn btn-sm" style="text-decoration:none;">Quant Studio ↗</a>
              </div>
            </div>
            <div class="chart-box tall"><canvas id="chart-earnings-main"></canvas></div>
          </section>

          <section class="card">
            <div class="card-header"><div class="card-title">Remaining Consultant Work Today</div></div>
            <div class="list-stack" style="margin-bottom:10px;">
              ${(cons.remaining_today || []).map((t) => `<label class="item-row" style="cursor:pointer;${t.done ? 'opacity:0.5;text-decoration:line-through;' : ''}"><span><input type="checkbox" ${t.done ? 'checked' : ''} data-action="toggle-consultant-task" data-id="${esc(t.id)}"> ${esc(t.title)}</span></label>`).join('')}
            </div>
            <form id="add-consultant-task-form" style="display:flex;gap:6px;">
              <input id="wq-task-input" class="input" placeholder="Add remaining consultant task..." required>
              <button type="submit" class="btn btn-sm btn-primary">+</button>
            </form>
          </section>
        </div>
      ` : ''}

      ${tab === 'crm' ? window.AetherV3.workExtras(data, ui) : ''}

      ${tab === 'roadmap' ? `
        <div class="grid-2">
          <section class="card">
            <div class="card-header"><div class="card-title">Weekly Time-ROI Allocation</div></div>
            <div class="chart-box tall"><canvas id="chart-time-roi"></canvas></div>
          </section>
          <section class="card">
            <div class="card-header"><div class="card-title">Career North-Star (Sem 1 → Sem 8)</div></div>
            <div class="list-stack">
              ${(data.state.career_os?.north_star_roadmap || []).map((r) => `<div class="item-row col"><div style="display:flex;justify-content:space-between;"><strong class="accent">${esc(r.sem)}</strong><span class="tag">${r.progress}%</span></div><div class="muted" style="font-size:12px;">${esc(r.focus)}</div><div class="bar-track"><div class="bar-fill" style="width:${r.progress}%"></div></div></div>`).join('')}
            </div>
          </section>
        </div>
      ` : ''}
    `;
  }

  /* ========================================================================
     10. CONTESTS (CF/LC/ATCODER/CODECHEF), HACKATHONS & 48H WAR-ROOM
     ======================================================================== */
  function renderRadar(data, ui) {
    const opp = ui.opportunities || { contests: [], hackathons_and_exams: [] };
    const prof = data.state.profile || {};
    const tab = ui.subTabs?.radar || 'contests';

    return `
      ${subTabsBar('radar', tab, [
        ['contests', '🏆 Live Contests & Handles'],
        ['hackathons', '🚀 Hackathons & Exams'],
        ['warroom', '🔥 48h Hackathon War-Room'],
      ])}

      ${tab === 'contests' ? `
        <section class="card">
          <div class="card-header">
            <div class="card-title">Live Codeforces, LeetCode, AtCoder &amp; CodeChef</div>
            <button type="button" class="btn btn-xs btn-soft" data-action="refresh-opportunities">↻ Sync Live</button>
          </div>
          <form id="handles-form" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <input id="cf-handle-inp" class="input" style="flex:1;min-width:160px;" placeholder="Codeforces Handle" value="${esc(prof.codeforces_handle || '')}">
            <input id="lc-user-inp" class="input" style="flex:1;min-width:160px;" placeholder="LeetCode Username" value="${esc(prof.leetcode_username || '')}">
            <button type="submit" class="btn btn-sm btn-primary">Sync Profile Stats</button>
          </form>
          <div class="grid-2">
            ${(opp.contests || []).map((c) => `
              <div class="item-row">
                <div style="min-width:0;">
                  <div style="display:flex;gap:6px;margin-bottom:3px;"><span class="tag tag-cyan">${esc(c.platform)}</span><span class="mono accent" style="font-size:11px;">in ${c.hours_until}h</span></div>
                  <strong style="font-size:13px;">${esc(c.name)}</strong>
                  <div class="mono dim" style="font-size:10.5px;">${esc(c.start_iso)} · ${c.duration_min}m</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0;">
                  <a href="${esc(c.url)}" target="_blank" rel="noopener" class="btn btn-xs btn-primary" style="text-decoration:none;">Register ↗</a>
                  <button type="button" class="btn btn-xs" data-action="add-opp-deadline" data-title="${esc(c.name)}" data-date="${esc((c.start_iso || '').slice(0, 10))}" data-cat="Contest">+ Track</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      ${tab === 'hackathons' ? `
        <div class="grid-2">
          ${(opp.hackathons_and_exams || []).map((h) => `
            <section class="card">
              <div class="card-header" style="margin-bottom:6px;"><div class="card-title">${esc(h.title)}</div><span class="tag tag-accent">${esc(h.category)}</span></div>
              ${h.eligibility ? `<div class="mono good" style="font-size:11px;margin-bottom:4px;">✓ ${esc(h.eligibility)}</div>` : ''}
              <div class="muted" style="font-size:12.5px;margin-bottom:10px;">${esc(h.relevance)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                <div style="display:flex;gap:5px;flex-wrap:wrap;">${(h.prep_tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
                <a href="${esc(h.url)}" target="_blank" rel="noopener" class="btn btn-xs btn-soft" style="text-decoration:none;">Explore ↗</a>
              </div>
            </section>
          `).join('')}
        </div>
      ` : ''}

      ${tab === 'warroom' ? window.AetherV3.radarExtras(data, ui) : ''}
    `;
  }

  /* ========================================================================
     11. OS, ALL 100 SUPERPOWERS MATRIX, SKILLS, BACKUPS & SINGLE JSON BRAIN
     ======================================================================== */
  function renderAnalytics(data, ui) {
    const tab = ui.subTabs?.analytics || 'matrix';
    return `
      ${subTabsBar('analytics', tab, [
        ['matrix', '⚡ All 100 Superpowers & Skills'],
        ['json', '🧬 Single Study State JSON Brain'],
      ])}
      ${tab === 'matrix' ? window.AetherV3.analyticsExtras(data, ui) : `
        <section class="card">
          <div class="card-header">
            <div class="card-title">Single Study State JSON Profile (100% Local &amp; Portable)</div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-xs btn-soft" data-action="download-json">⬇ Download</button>
              <button type="button" class="btn btn-xs btn-primary" data-action="save-json-state">💾 Save JSON</button>
            </div>
          </div>
          <textarea id="single-json-editor" class="textarea" rows="20">${esc(JSON.stringify(data.state, null, 2))}</textarea>
        </section>
      `}
    `;
  }

  return {
    esc,
    formatRichText,
    renderCommand,
    renderPlan,
    renderJarvis,
    renderSyllabus,
    renderCoding,
    renderRecall,
    renderFocus,
    renderPortfolio,
    renderWork,
    renderRadar,
    renderAnalytics,
  };
})();
