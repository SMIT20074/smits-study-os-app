/**
 * AETHER // J.A.R.V.I.S. PERSONAL AI OS v3.0 — All 100 Superpowers Interactive Panels
 * Cleanly extends the 10 workspaces with every v3 capability (#1–#100).
 */

window.AetherV3 = (function () {
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmt(text) {
    return window.AetherViews ? window.AetherViews.formatRichText(text) : esc(text);
  }

  /* Complete 100-Feature Catalog for Searchable Matrix & Cmd+J Palette */
  const ALL_100_FEATURES = [
    [1,'Local Piper Neural TTS (en_US-ryan-high)','voice'],[2,'Wake-Word Mode ("Hey Aether")','voice'],[3,'Multimodal Vision Image Solver (gemma4)','jarvis'],
    [4,'Multi-Agent Boardroom Debate Council','jarvis'],[5,'Real-Time Voice Barge-In Interrupt','voice'],[6,'Morning Executive Audio Briefing','command'],
    [7,'Nightly Accountability Voice Interview','voice'],[8,'Autonomous Local OS Voice Actions','jarvis'],[9,'Multi-Persona Prompt Switcher','jarvis'],
    [10,'Offline Semantic Vector RAG Memory','recall'],[11,'WebGL GLSL Liquid Plasma Shader','command'],[12,'3D Interactive Syllabus Knowledge Graph','syllabus'],
    [13,'Holographic Command Palette (Cmd+J)','cmd'],[14,'Voice Subtitle Cinema Overlay','voice'],[15,'Dynamic Mood-Shifting Atmosphere','command'],
    [16,'Web Audio Micro-Sound SFX Engine','command'],[17,'Split-Screen Focus Jarvis Workspace','split'],[18,'GitHub-Style Daily Study Heatmap','command'],
    [19,'Visual Day-Timeline Schedule','command'],[20,'Exam War Room vs Standard Layout','warroom'],[21,'FSRS v4.5 Spaced Repetition Scheduler','syllabus'],
    [22,'Forgetting Curve Retention Visualizer','syllabus'],[23,'Auto-Rebalance ("College Lab Ran Late")','command'],[24,'Interleaved Practice Mixer','command'],
    [25,'Confidence-vs-Reality Calibration','recall'],[26,'Streak Freeze & 30m Comeback Protocol','command'],[27,'Prerequisite Skill Tree Lock/Unlock','syllabus'],
    [28,'Sleep & Circadian Performance Sync','focus'],[29,'Voice Flashcard Commute Mode','voice'],[30,'Micro-Habit Stacking Builder','command'],
    [31,'Whole-Semester Syllabus PDF Importer','syllabus'],[32,'PDF Textbook & Slide Local RAG Chat','recall'],[33,'YouTube Lecture Transcript Summarizer','recall'],
    [34,'Past Year Exam Paper (PYQ) Analyzer','recall'],[35,'Timed Mock Exam Simulator','recall'],[36,'1-Page LaTeX Formula Cheat-Sheet PDF','recall'],
    [37,'Interactive KaTeX Math Formula Renderer','recall'],[38,'Audio Lecture Dictation to Notes','recall'],[39,'Smart Chapter Reading Speed & ETA','syllabus'],
    [40,'Topic Mastery Proof Gate (80% Quiz/70% Feynman)','recall'],[41,'Sandboxed Python / C / C++ Code Runner','coding'],[42,'Step-by-Step Visual Python Tracer','coding'],
    [43,'Automated Spaced Repetition for DSA','coding'],[44,'Blind-75 / Striver A2Z Roadmap Tracker','coding'],[45,'Codeforces Upsolving Ladder Coach','coding'],
    [46,'Live Mock Technical Interviewer','coding'],[47,'Bug Pattern Root-Cause Analytics','coding'],[48,'Empirical Big-O Runtime Profiler','coding'],
    [49,'Math-to-Code Bridge Challenge Generator','coding'],[50,'3-Level Progressive Refactoring Dojo','coding'],[51,'Voice-Graded Mock Viva Examiner','recall'],
    [52,'Print-Ready College Lab Record PDF','recall'],[53,'Auto-Flowchart Mermaid From Code','recall'],[54,'College 75% Attendance Guard','syllabus'],
    [55,'CGPA / SGPA Live Target Predictor','syllabus'],[56,'Group Project Delegation Tracker','syllabus'],[57,'Presentation & Pitch Coach (WPM/Fillers)','recall'],
    [58,'IEEE & APA Citation Auto-Formatter','recall'],[59,'Formal Professor / Mentor Email Writer','recall'],[60,'Feynman Originality Rewrite Helper','recall'],
    [61,'Real Local Git Repository Scanner','portfolio'],[62,'Recruiter-Grade GitHub README Generator','portfolio'],[63,'Interactive CSV Dataset Quick-Inspector','portfolio'],
    [64,'ML Experiment Comparison Leaderboard','portfolio'],[65,'ArXiv Daily AI/ML Paper Digest','portfolio'],[66,'Interactive Gradient Descent Playground','portfolio'],
    [67,'Build-in-Public LinkedIn/X Drafter','portfolio'],[68,'1st-Year-to-AI-Engineer Skill Matrix','portfolio'],[69,'ATS Quantified Resume Bullet Builder','portfolio'],
    [70,'Open-Source Good-First-Issue Finder','portfolio'],[71,'System-Wide /etc/hosts Blocker Script','focus'],[72,'Math-Lock Friction Unlock Challenge','focus'],
    [73,'App-Aware Deep Work & macOS DND','focus'],[74,'Productive-vs-Distraction Screen Ratio','focus'],[75,'Voice Accountability Drift Nudge','focus'],
    [76,'Burnout Early-Warning Risk Score','focus'],[77,'Guided 5-Min Box Breathing Halo','focus'],[78,'Dopamine Detox Streak Tracker','focus'],
    [79,'Goal-Alignment Needle-Mover Filter','command'],[80,'Monthly Life OS Executive Retrospective','analytics'],[81,'Consultant Live Earnings Trend Chart','work'],
    [82,'Voice Consultant Status & Engine Trigger','work'],[83,'Personal Cashflow & Savings Ledger','work'],[84,'Internship Application Kanban CRM','work'],
    [85,'YC Startup Idea Stress-Tester','work'],[86,'Startup Weekly Sprint KPI Board','work'],[87,'Daily Internship Standup Generator','work'],
    [88,'Time-ROI Allocation Analyzer','work'],[89,'Freelance Deliverable Tracker','work'],[90,'Career North-Star Roadmap (Sem 1–8)','work'],
    [91,'Multi-Platform Contest Aggregator','radar'],[92,'Hackathon 48-Hour War-Room Mode','radar'],[93,'1st-Year India + Global Eligibility Filter','radar'],
    [94,'English Fluency & 5-Word Vocab SRS','jarvis'],[95,'Phone Companion LAN PWA Access','analytics'],[96,'macOS Menu Bar Status Companion','analytics'],
    [97,'Automated Local Snapshot Backups','analytics'],[98,'Apple Silicon 24GB VRAM Smart Router','analytics'],[99,'MLX LoRA .jsonl Fine-Tune Exporter','analytics'],
    [100,'Drop-In Python Plugin Skills Engine','analytics']
  ];

  /* 1. Command Center v3 Extras (#18, #19, #23, #24, #26, #30, #79) */
  function commandExtras(data, ui) {
    const { state, computed } = data;
    const hm = state.habit_heatmap || {};
    const habits = state.micro_habits || [];
    const inter = computed.interleaved || { slots: [] };
    const cells = [];
    const today = new Date();
    for (let i = 83; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const val = Number(hm[iso] || 0);
      const lvl = val >= 5 ? 'l4' : val >= 3 ? 'l3' : val >= 2 ? 'l2' : val >= 1 ? 'l1' : '';
      cells.push(`<div class="hm-cell ${lvl}" title="${iso}: ${val} focus actions"></div>`);
    }

    const hasSubs = (state.syllabus || []).length > 0;
    return `
      <div class="grid-3">
        <!-- #23 Lost Hours Rebalance + #26 Comeback Protocol -->
        <section class="card">
          <div class="card-header"><div class="card-title">🔄 Adaptive Rebalance &amp; Recovery</div></div>
          <div class="muted" style="font-size:12px;margin-bottom:12px;">College lab ran late or feeling drained? Rebalance instantly without losing momentum.</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn btn-xs btn-cyan" data-action="rebalance-lost" data-hrs="1.0">-1.0h Rebalance</button>
            <button type="button" class="btn btn-xs btn-cyan" data-action="rebalance-lost" data-hrs="1.5">-1.5h Lab Late</button>
            <button type="button" class="btn btn-xs btn-primary" data-action="activate-comeback">🩹 30m Comeback</button>
          </div>
          ${hasSubs && inter.slots?.length ? `
            <div class="mono accent" style="font-size:10.5px;margin-bottom:6px;">INTERLEAVED MIX (50m)</div>
            <div class="list-stack">
              ${inter.slots.map((s) => `<div class="item-row" style="padding:7px 10px;font-size:11.5px;"><div><strong>${esc(s.domain)} (${s.duration_min}m):</strong> ${esc(s.task)}</div></div>`).join('')}
            </div>
          ` : '<div class="muted" style="font-size:11.5px;">Add subjects in Syllabus or dictate your plan to unlock smart rebalancing.</div>'}
        </section>

        <!-- #30 Micro-Habit Stacking + #18 Study Heatmap -->
        <section class="card">
          <div class="card-header"><div class="card-title">🔥 Study Heatmap &amp; Micro-Habits</div></div>
          <div class="heatmap-grid" style="margin-bottom:12px;">${cells.join('')}</div>
          <div class="list-stack">
            ${habits.length ? habits.map((h) => `
              <label class="item-row" style="padding:8px 10px;cursor:pointer;${h.done_today ? 'opacity:0.6;text-decoration:line-through;' : ''}">
                <span style="font-size:12px;"><input type="checkbox" ${h.done_today ? 'checked' : ''} data-action="toggle-micro-habit" data-id="${esc(h.id)}"> <strong>${esc(h.trigger)}:</strong> ${esc(h.action)}</span>
                <span class="tag tag-accent">🔥${h.streak}</span>
              </label>
            `).join('') : '<div class="muted" style="font-size:11.5px;">Log study sessions or tasks to light up your consistency heatmap.</div>'}
          </div>
        </section>

        <!-- #79 Goal-Alignment Filter ("Does This Move The Needle?") -->
        <section class="card">
          <div class="card-header"><div class="card-title">🎯 Goal-Alignment Filter</div></div>
          <div class="muted" style="font-size:12px;margin-bottom:10px;">Before saying yes to any side task or distraction, score its ROI against your exams &amp; income goals.</div>
          <form id="goal-filter-form" style="display:flex;flex-direction:column;gap:8px;">
            <input id="gf-idea" class="input" placeholder="e.g., Build a side project this weekend..." required>
            <button type="submit" class="btn btn-sm btn-primary">⚖️ Score Needle-Mover ROI</button>
          </form>
          ${ui.toolResults?.goal_filter ? `<div class="msg msg-ai" style="max-width:100%;margin-top:10px;font-size:12px;">${fmt(ui.toolResults.goal_filter)}</div>` : ''}
        </section>
      </div>
    `;
  }

  /* 2. Jarvis Studio v3 Extras (#3 Vision, #4 Multi-Agent Boardroom Council, #9 Personas, #94 English Vocab SRS) */
  function jarvisExtras(data, ui) {
    const prof = data.state.profile || {};
    const vocab = data.state.career_os?.english_coach?.vocab_srs || [];
    const council = ui.councilResult;

    return `
      <div class="grid-3" style="margin-top:16px;">
        <!-- #9 Persona Switcher + #3 Multimodal Vision Solver (gemma4) -->
        <section class="card">
          <div class="card-header"><div class="card-title">👁️ Vision Solver (gemma4) &amp; Personas</div></div>
          <div class="field" style="margin-bottom:10px;">
            <label for="persona-sel">#9 Active AI Persona</label>
            <select id="persona-sel" class="select">
              <option value="default" ${prof.persona === 'default' ? 'selected' : ''}>AETHER Executive Strategist</option>
              <option value="iit_prof" ${prof.persona === 'iit_prof' ? 'selected' : ''}>Strict IIT Professor</option>
              <option value="yc_advisor" ${prof.persona === 'yc_advisor' ? 'selected' : ''}>Y Combinator Startup Partner</option>
              <option value="faang_interviewer" ${prof.persona === 'faang_interviewer' ? 'selected' : ''}>Senior FAANG Interviewer</option>
              <option value="oxford_debater" ${prof.persona === 'oxford_debater' ? 'selected' : ''}>Oxford Union Debater</option>
              <option value="recovery_coach" ${prof.persona === 'recovery_coach' ? 'selected' : ''}>Calm Recovery Coach</option>
            </select>
          </div>
          <form id="vision-form" style="display:flex;flex-direction:column;gap:8px;">
            <label class="btn btn-sm btn-cyan" style="cursor:pointer;">
              📷 Drop / Upload Math, Slide, or Error Screenshot
              <input type="file" id="vision-file" accept="image/*" hidden>
            </label>
            <input id="vision-prompt" class="input" placeholder="Question (e.g., Solve this matrix step by step)" value="Read this image and explain or solve it step by step.">
            <button type="submit" class="btn btn-sm btn-primary" id="btn-run-vision">👁️ Analyze With Local Gemma4 Vision</button>
          </form>
          ${ui.visionResult ? `<div class="msg msg-ai" style="max-width:100%;margin-top:10px;font-size:12px;">${fmt(ui.visionResult)}</div>` : ''}
        </section>

        <!-- #4 Multi-Agent Boardroom Debate Council -->
        <section class="card">
          <div class="card-header"><div class="card-title">🏛️ 3-Agent Boardroom Council (#4)</div></div>
          <div class="muted" style="font-size:12px;margin-bottom:8px;">Strategist, Critic, and Professor debate your decision locally and deliver an Executive Verdict.</div>
          <form id="council-form" style="display:flex;flex-direction:column;gap:8px;">
            <input id="council-topic" class="input" placeholder="e.g., Should I focus on GSoC prep or a micro-SaaS this semester?" required>
            <button type="submit" class="btn btn-sm btn-primary" id="btn-run-council">🏛️ Convene 3-Agent Council</button>
          </form>
          ${council ? `
            <div class="list-stack" style="margin-top:10px;max-height:260px;overflow-y:auto;">
              ${(council.opinions || []).map((o) => `<div class="item-row" style="flex-direction:column;gap:4px;"><span class="tag tag-cyan">${esc(o.role)}</span><div style="font-size:11.5px;">${fmt(o.view)}</div></div>`).join('')}
              <div class="item-row" style="flex-direction:column;gap:4px;border-left:3px solid var(--accent);"><span class="tag tag-accent">EXECUTIVE VERDICT</span><div style="font-size:12px;">${fmt(council.verdict)}</div></div>
            </div>
          ` : ''}
        </section>

        <!-- #94 English Fluency & Daily 5-Word Vocabulary SRS -->
        <section class="card">
          <div class="card-header"><div class="card-title">🗣️ English Fluency &amp; Vocab SRS (#94)</div></div>
          <div class="list-stack" style="max-height:260px;overflow-y:auto;">
            ${vocab.map((v) => `
              <div class="item-row" style="flex-direction:column;gap:4px;${v.mastered ? 'opacity:0.55;' : ''}">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                  <strong class="accent">${esc(v.word)}</strong>
                  <div style="display:flex;gap:4px;">
                    <button type="button" class="btn btn-xs" data-action="speak-text" data-text="${esc(v.word + '. ' + v.meaning + '. Example: ' + v.example)}">🔊</button>
                    <button type="button" class="btn btn-xs ${v.mastered ? 'btn-primary' : ''}" data-action="toggle-vocab" data-id="${esc(v.id)}">${v.mastered ? '✓' : 'Learn'}</button>
                  </div>
                </div>
                <div class="muted" style="font-size:11.5px;">${esc(v.meaning)}</div>
                <div class="dim" style="font-size:11px;font-style:italic;">"${esc(v.example)}"</div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  /* 3. Syllabus v3 Extras (#12 3D Knowledge Graph, #21/#22 FSRS Forgetting Curves, #31 PDF Syllabus Importer, #39 ETA, #54-#56 College) */
  function syllabusExtras(data) {
    const { state, computed } = data;
    const curves = computed.forgetting_curves || [];
    const etas = computed.chapter_etas || [];
    const col = state.college || {};

    return `
      <div class="grid-2">
        <!-- #12 & #27 3D Interactive Concept Knowledge Graph -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🌌 3D Syllabus Concept Knowledge Graph (#12 &amp; #27)</div>
            <span class="tag tag-cyan">Drag to Orbit · Red = Blocking Prereq</span>
          </div>
          <canvas id="knowledge-graph-3d" style="width:100%;height:260px;cursor:grab;border-radius:10px;background:rgba(0,0,0,0.35);"></canvas>
          <div id="graph-node-info" class="mono muted" style="font-size:11.5px;margin-top:8px;">Click any glowing node to inspect mastery &amp; unlock prerequisites.</div>
        </section>

        <!-- #21 FSRS Scheduler & #22 Forgetting Curve Visualizer -->
        <section class="card">
          <div class="card-header"><div class="card-title">📉 FSRS v4.5 Forgetting Curves (#21 &amp; #22)</div></div>
          <div class="list-stack" style="max-height:290px;overflow-y:auto;">
            ${curves.map((c) => `
              <div class="item-row" style="flex-direction:column;gap:6px;">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
                  <strong>${esc(c.subject)}</strong>
                  <span class="tag ${c.avg_retention_pct >= 75 ? 'tag-good' : 'tag-warn'}">${c.avg_retention_pct}% Live Retention</span>
                </div>
                ${(c.topics || []).slice(0, 2).map((t) => `
                  <div style="width:100%;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                      <span>${esc(t.title)} (S=${t.stability}d · ${t.retention_pct}%)</span>
                      <div style="display:flex;gap:4px;">
                        <button type="button" class="btn btn-xs btn-danger" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="1">Again</button>
                        <button type="button" class="btn btn-xs" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="2">Hard</button>
                        <button type="button" class="btn btn-xs btn-cyan" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="3">Good</button>
                        <button type="button" class="btn btn-xs btn-primary" data-action="fsrs-rate" data-top="${esc(t.topic_id)}" data-rating="4">Easy</button>
                      </div>
                    </div>
                    ${window.AetherVisuals?.buildSparklineSVG(t.points_14d, t.retention_pct >= 75 ? '#22E58B' : '#FFB020', 100, 0) || ''}
                  </div>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </section>
      </div>

      <div class="grid-3">
        <!-- #31 Whole-Semester Syllabus PDF Importer -->
        <section class="card">
          <div class="card-header"><div class="card-title">📑 Syllabus PDF Importer (#31)</div></div>
          <div class="muted" style="font-size:12px;margin-bottom:8px;">Upload your college syllabus PDF — native macOS PDFKit + Ollama auto-extracts subjects &amp; chapters!</div>
          <label class="btn btn-primary" style="cursor:pointer;width:100%;">
            📄 Upload Syllabus PDF &amp; Auto-Import
            <input type="file" id="syllabus-pdf-upload" accept=".pdf" hidden>
          </label>
        </section>

        <!-- #39 Smart Reading Speed & Chapter ETA -->
        <section class="card">
          <div class="card-header"><div class="card-title">⏱️ Chapter Completion ETAs (#39)</div></div>
          <div class="list-stack">
            ${etas.map((e) => `<div class="item-row" style="padding:7px 10px;font-size:12px;"><span><strong>${esc(e.subject)}</strong> (${e.remaining_chapters} left)</span><span class="mono accent">${e.hrs_per_chapter}h/ch · ETA ${esc(e.eta_date)}</span></div>`).join('')}
          </div>
        </section>

        <!-- #54 Attendance 75% Guard, #55 CGPA Predictor & #56 Group Projects -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🎓 College Attendance &amp; CGPA (#54–#56)</div>
            <span class="tag tag-accent">CGPA ${esc(col.current_cgpa || 8.85)} → ${esc(col.target_cgpa || 9.2)}</span>
          </div>
          <div class="list-stack">
            ${(col.attendance || []).map((a) => {
              const pct = Math.round((a.attended / Math.max(1, a.total)) * 100);
              return `
                <div class="item-row" style="padding:7px 10px;align-items:center;">
                  <div><strong style="font-size:12px;">${esc(a.subject)}</strong><div class="mono ${pct < 75 ? 'bad' : 'good'}" style="font-size:10.5px;">${a.attended}/${a.total} (${pct}%)</div></div>
                  <div style="display:flex;gap:4px;">
                    <button type="button" class="btn btn-xs btn-primary" data-action="college-attend" data-id="${esc(a.id)}" data-present="1">+P</button>
                    <button type="button" class="btn btn-xs btn-danger" data-action="college-attend" data-id="${esc(a.id)}" data-present="0">+A</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  /* 4. Coding Lab v3 Extras (#41 Sandbox Runner, #42 Step Tracer, #48 Big-O Profiler, #43/#44 DSA Sheets, #45-#50 Coaches) */
  function codingExtras(data, ui) {
    const { state, computed } = data;
    const sheets = state.dsa_sheets || {};
    const dsaSrs = state.dsa_srs_queue || [];
    const bugPats = computed.bug_patterns || {};
    const runOut = ui.sandboxResult;
    const bigo = ui.bigoResult;

    return `
      <!-- #41 Sandboxed Python / C / C++ Runner + #42 Step Tracer + #48 Empirical Big-O -->
      <section class="card" style="border-color:rgba(var(--accent-2-rgb),0.4);">
        <div class="card-header">
          <div class="card-title">⚡ Live Local Sandbox: Python / C / C++ Runner + Step Tracer + Big-O Profiler (#41, #42, #48)</div>
          <span class="tag tag-cyan">gcc · g++ · python3 · sys.settrace</span>
        </div>
        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <select id="sb-lang" class="select" style="width:130px;"><option value="python">Python 3</option><option value="c">C (gcc)</option><option value="cpp">C++ (g++)</option></select>
              <button type="button" class="btn btn-sm btn-primary" data-action="sandbox-run" data-trace="0">▶ Compile &amp; Run</button>
              <button type="button" class="btn btn-sm btn-cyan" data-action="sandbox-run" data-trace="1">🔬 Step-by-Step Trace (Python)</button>
              <button type="button" class="btn btn-sm" data-action="sandbox-bigo">📈 Empirical Big-O (uses n)</button>
            </div>
            <textarea id="sb-code" class="textarea" rows="8">${esc(ui.sandboxCode || "arr = [2, 7, 11, 15]\ntotal = 0\nfor i in range(len(arr)):\n    total += arr[i]\nprint('Sum:', total)")}</textarea>
            <input id="sb-stdin" class="input" placeholder="Optional stdin input...">
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="mono dim" style="font-size:11px;">EXECUTION OUTPUT / STEP TRACE / BIG-O BENCHMARK</div>
            <div class="msg msg-ai" style="max-width:100%;min-height:190px;max-height:280px;overflow-y:auto;font-family:var(--font-mono);font-size:11.5px;">
              ${runOut ? `
                <div><strong>Status:</strong> ${runOut.ok ? '<span class="good">OK</span>' : '<span class="bad">ERROR</span>'} ${runOut.runtime_ms != null ? `(${runOut.runtime_ms}ms)` : ''}</div>
                ${runOut.stdout ? `<pre>${esc(runOut.stdout)}</pre>` : ''}
                ${runOut.stderr ? `<pre style="color:var(--bad);">${esc(runOut.stderr)}</pre>` : ''}
                ${runOut.steps?.length ? `
                  <div class="accent" style="margin-top:6px;">STEP-BY-STEP VISUAL TRACE (${runOut.steps.length} steps):</div>
                  ${runOut.steps.slice(0, 25).map((s) => `<div style="border-bottom:1px solid var(--border);padding:3px 0;">L${s.line} <code>${esc(s.code)}</code> → <span class="good">${esc(JSON.stringify(s.locals))}</span></div>`).join('')}
                ` : ''}
              ` : 'Click Compile & Run, Step-by-Step Trace, or Empirical Big-O!'}
              ${bigo ? `
                <div style="margin-top:8px;border-top:1px solid var(--border);padding-top:8px;">
                  <strong class="accent">Empirical Complexity: ${esc(bigo.estimated_bigo || bigo.error)}</strong>
                  ${(bigo.timings || []).map((t) => `<div>n=${t.n} → ${t.ms}ms</div>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>

      <!-- #43 DSA SRS + #44 Blind-75 / Striver Sheets + #45/#46/#49/#50 Coaches -->
      <div class="grid-2">
        <section class="card">
          <div class="card-header"><div class="card-title">🗺️ Blind-75 / Striver Roadmap &amp; DSA SRS (#43 &amp; #44)</div></div>
          ${Object.entries(sheets).map(([name, items]) => {
            const done = items.filter((i) => i.done).length;
            return `
              <div style="margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><strong>${esc(name)}</strong><span class="mono accent">${done}/${items.length}</span></div>
                <div class="list-stack" style="max-height:170px;overflow-y:auto;">
                  ${items.map((i) => `
                    <label class="item-row" style="padding:6px 10px;cursor:pointer;${i.done ? 'opacity:0.55;text-decoration:line-through;' : ''}">
                      <span style="font-size:12px;"><input type="checkbox" ${i.done ? 'checked' : ''} data-action="toggle-dsa-sheet" data-sheet="${esc(name)}" data-id="${esc(i.id)}"> ${esc(i.title)}</span>
                      <span class="tag">${esc(i.pattern)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
          <div class="mono warn" style="font-size:10.5px;margin:8px 0 5px;">MISSED DSA SPACED REPETITION (Day 3 / 10 / 28)</div>
          <div class="list-stack">
            ${dsaSrs.map((q) => `<div class="item-row" style="padding:6px 10px;font-size:12px;"><span><strong>${esc(q.title)}</strong> (${esc(q.stage)} · ${esc(q.next_review)})</span><button type="button" class="btn btn-xs btn-primary" data-action="complete-dsa-srs" data-id="${esc(q.id)}">✓ Re-Solved</button></div>`).join('')}
          </div>
        </section>

        <section class="card">
          <div class="card-header"><div class="card-title">🥋 AI Coding Coaches &amp; Bug Analytics (#45–#50)</div></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${Object.entries(bugPats).map(([k, v]) => `<span class="tag tag-bad">Bug Pattern: ${esc(k)} (${v}x)</span>`).join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-xs btn-primary" data-action="run-ai-tool" data-tool="mock_interview">🎤 Start Mock FAANG Interview (#46)</button>
            <button type="button" class="btn btn-xs btn-cyan" data-action="run-ai-tool" data-tool="cf_upsolve">🏆 7-Day CF Upsolving Ladder (#45)</button>
            <button type="button" class="btn btn-xs" data-action="run-ai-tool" data-tool="math_to_code">🧮 Math-to-Code Bridge (#49)</button>
            <button type="button" class="btn btn-xs" data-action="run-ai-tool" data-tool="refactor_dojo">🥋 3-Tier Refactor Dojo (#50)</button>
          </div>
          ${ui.codingCoachOut ? `<div class="msg msg-ai" style="max-width:100%;max-height:280px;overflow-y:auto;font-size:12px;">${fmt(ui.codingCoachOut)}</div>` : '<div class="muted" style="font-size:12px;">Launch a Mock Technical Interview, Codeforces Upsolving Ladder, Math-to-Code NumPy bridge, or 3-Tier Refactoring Dojo!</div>'}
        </section>
      </div>
    `;
  }

  /* 5. Recall & Viva v3 Extras (#10/#32 PDF RAG, #33 YouTube, #34 PYQ, #35 Mock Exam, #36 Cheatsheet, #51-#60) */
  function recallExtras(data, ui) {
    const ragDocs = data.state.rag_docs || [];
    const cals = data.state.confidence_calibration || [];

    return `
      <div class="grid-2" style="margin-top:6px;">
        <!-- #10, #32, #33 Local PDF & YouTube Semantic RAG -->
        <section class="card" style="border-color:rgba(var(--accent-rgb),0.32);">
          <div class="card-header">
            <div class="card-title">📚 Local Neural Vector PDF &amp; YouTube RAG (#10, #32, #33)</div>
            <div style="display:flex;gap:6px;align-items:center;">
              <span class="tag ${data.computed?.embed_ready ? 'tag-good' : 'tag-accent'}">${data.computed?.embed_ready ? '🧬 nomic-embed-text 768d' : 'BM25 Local'}</span>
              <span class="tag tag-accent">${ragDocs.length} Docs</span>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <label class="btn btn-sm btn-primary" style="cursor:pointer;">
              📄 Index PDF Textbook / Slides
              <input type="file" id="rag-pdf-upload" accept=".pdf" hidden>
            </label>
            <button type="button" class="btn btn-sm btn-soft" data-action="backfill-embeddings">🧬 Embed All Chunks</button>
            <button type="button" class="btn btn-sm btn-cyan" data-action="print-pdf">🖨️ Print / Export PDF</button>
          </div>
          <form id="yt-rag-form" style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="yt-url-inp" class="input" placeholder="Paste YouTube lecture URL -> extract notes & timestamps..." required>
            <button type="submit" class="btn btn-sm btn-cyan">▶ Ingest YT</button>
          </form>
          <form id="rag-query-form" style="display:flex;gap:6px;margin-bottom:10px;">
            <input id="rag-q-inp" class="input" placeholder="Ask across ALL your uploaded PDFs, notes & transcripts (cited by page)..." required>
            <button type="submit" class="btn btn-sm btn-primary">🔍 Ask RAG</button>
          </form>
          ${ui.ragAnswer ? `<div class="msg msg-ai" style="max-width:100%;max-height:220px;overflow-y:auto;font-size:12px;">${fmt(ui.ragAnswer)}</div>` : ''}
        </section>

        <!-- #34 PYQ, #35 Timed Exam, #36 LaTeX Cheat Sheet, #53 Flowchart, #57-#60 College Tools -->
        <section class="card">
          <div class="card-header"><div class="card-title">🎓 Exam, Flowchart, Pitch, Citation &amp; Email Suite (#34–#60)</div></div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="btn btn-xs btn-primary" data-action="gen-cheatsheet">📐 1-Page LaTeX Cheat Sheet (#36)</button>
            <button type="button" class="btn btn-xs btn-cyan" data-action="gen-flowchart">🔀 Code → Mermaid Flowchart (#53)</button>
            <button type="button" class="btn btn-xs" data-action="run-recall-tool" data-tool="pyq_analyze">📊 PYQ Frequency Analyzer (#34)</button>
            <button type="button" class="btn btn-xs" data-action="run-recall-tool" data-tool="mock_exam">⏱️ Timed Mock Exam (#35)</button>
            <button type="button" class="btn btn-xs" data-action="run-recall-tool" data-tool="prof_email">✉️ Professor Email (#59)</button>
            <button type="button" class="btn btn-xs" data-action="run-recall-tool" data-tool="feynman_rewrite">✍️ Originality Rewriter (#60)</button>
            <button type="button" class="btn btn-xs" data-action="run-pitch-coach">🎙 Pitch Coach WPM (#57)</button>
            <button type="button" class="btn btn-xs" data-action="gen-citation">📑 IEEE/APA Citation (#58)</button>
          </div>
          <textarea id="recall-super-inp" class="textarea" rows="3" placeholder="Paste Subject / Code / Past Exam Questions / Pitch Script / Paper Title here before clicking any tool above..."></textarea>
          ${ui.recallSuperOut ? `<div class="msg msg-ai" style="max-width:100%;margin-top:10px;max-height:240px;overflow-y:auto;font-size:12px;">${fmt(ui.recallSuperOut)}</div>` : ''}
          ${ui.mermaidCode ? `<div class="card" style="margin-top:10px;padding:10px;"><div class="mono accent" style="font-size:10.5px;margin-bottom:6px;">MERMAID FLOWCHART (#53)</div><div class="mermaid">${esc(ui.mermaidCode)}</div></div>` : ''}
        </section>
      </div>

      <!-- #25 Confidence-vs-Reality Calibration & #40 Mastery Proof Gate -->
      <section class="card">
        <div class="card-header"><div class="card-title">⚖️ Confidence-vs-Reality Calibration &amp; Mastery Proof Gate (#25 &amp; #40)</div></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <form id="calibration-form" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;width:100%;">
            <input id="cal-subj" class="input" style="width:170px;" value="Linear Algebra" placeholder="Subject">
            <input id="cal-pred" type="number" class="input" style="width:130px;" placeholder="Predicted %" value="80" min="0" max="100">
            <input id="cal-act" type="number" class="input" style="width:130px;" placeholder="Actual Quiz %" value="85" min="0" max="100">
            <button type="submit" class="btn btn-sm btn-cyan">Record Calibration</button>
          </form>
        </div>
        <div class="grid-3">
          ${cals.slice(0, 3).map((c) => `<div class="item-row" style="flex-direction:column;gap:3px;"><strong>${esc(c.subject)}</strong><div class="mono" style="font-size:11px;">Predicted ${c.predicted_pct}% vs Actual ${c.actual_pct}%</div><span class="tag ${c.calibration_gap >= 18 ? 'tag-bad' : 'tag-good'}">${esc(c.verdict)}</span></div>`).join('')}
        </div>
      </section>
    `;
  }

  /* 6. Focus Shield v3 Extras (#28/#76 Burnout & Sleep, #71-#78 Math-Lock, DND, Screen Ratio, Box Breathing, Detox) */
  function focusExtras(data) {
    const { state, computed } = data;
    const bo = computed.burnout || {};
    const st = state.screen_time || { productive_min: 0, distraction_min: 0 };
    const totSt = (st.productive_min || 0) + (st.distraction_min || 0);
    const ratio = totSt > 0 ? Math.round((st.productive_min / totSt) * 100) : 0;

    return `
      <div class="grid-3">
        <!-- #76 Burnout Early Warning + #28 Sleep Sync -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🧠 Burnout &amp; Sleep Sync (#28, #76)</div>
            <span class="tag ${bo.burnout_score >= 65 ? 'tag-bad' : (bo.burnout_score >= 38 ? 'tag-warn' : 'tag-good')}">${bo.burnout_score}/100 · ${esc(bo.level)}</span>
          </div>
          <div class="muted" style="font-size:12px;margin-bottom:8px;">${esc(bo.advice)} Avg Sleep: <strong>${bo.avg_sleep_hours}h</strong> · Peak: <strong>${esc(bo.recommended_peak)}</strong></div>
          <form id="sleep-log-form" style="display:flex;gap:6px;">
            <input id="sleep-hrs" type="number" step="0.5" value="7.5" min="3" max="12" class="input" style="width:82px;">
            <input id="sleep-wake" type="time" value="07:00" class="input" style="width:110px;">
            <button type="submit" class="btn btn-sm btn-cyan">Log Sleep</button>
          </form>
        </section>

        <!-- #71, #72, #73, #74, #78 Hardcore Discipline Toolkit -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🔐 Hardcore Discipline (#71–#78)</div>
            <span class="tag tag-good">Detox Streak: ${state.detox_streak_days || 0}d</span>
          </div>
          <div class="mono" style="font-size:11.5px;margin-bottom:8px;">Screen Ratio: <strong class="good">${ratio}% Productive</strong> (${st.productive_min}m deep vs ${st.distraction_min}m distraction)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="btn btn-xs btn-primary" data-action="open-mathlock">🧮 Test Math-Lock Unlock (#72)</button>
            <button type="button" class="btn btn-xs btn-cyan" data-action="trigger-dnd">🌙 Arm macOS Deep Focus (#73)</button>
          </div>
          <div class="dim mono" style="font-size:10.5px;">#71 Strict /etc/hosts blocker ready:<br><code>sudo ./scripts/focus_hosts_blocker.sh block instagram.com</code></div>
        </section>

        <!-- #77 Guided 5-Min Box Breathing Halo -->
        <section class="card" style="text-align:center;">
          <div class="card-header" style="margin-bottom:4px;"><div class="card-title">🌬️ 5-Min NSDR Box Breathing (#77)</div></div>
          <div id="breath-halo" class="breath-halo">READY</div>
          <button type="button" class="btn btn-sm btn-cyan" data-action="toggle-breathing" id="btn-breath-toggle">▶ Start 4-4-4-4 Break Reset</button>
        </section>
      </div>
    `;
  }

  /* 7. Portfolio v3 Extras (#61 Git Scanner, #62 README, #63 CSV Inspector, #65 ArXiv, #66 Gradient Descent, #67-#70) */
  function portfolioExtras(data, ui) {
    const skills = data.state.ai_skill_matrix || [];
    const repos = ui.gitRepos || [];
    const issues = ui.goodFirstIssues || [];
    const arxiv = ui.opportunities?.arxiv_papers || [];

    return `
      <div class="grid-2">
        <!-- #66 Interactive Gradient Descent Playground + #63 CSV Dataset Inspector -->
        <section class="card">
          <div class="card-header"><div class="card-title">📈 Gradient Descent Playground &amp; CSV Inspector (#66, #63)</div></div>
          <div style="display:flex;gap:10px;align-items:center;margin-bottom:6px;">
            <label class="mono dim" style="font-size:11px;">Learning Rate (lr): <strong id="gd-lr-val" class="accent">0.15</strong></label>
            <input type="range" id="gd-lr-slider" min="0.02" max="1.15" step="0.02" value="0.15" style="flex:1;">
          </div>
          <canvas id="gd-playground-canvas" style="width:100%;height:170px;border-radius:10px;background:rgba(0,0,0,0.35);"></canvas>
          <div id="gd-verdict" class="mono muted" style="font-size:11px;margin:6px 0 12px;">Slide learning rate past 1.0 to see gradient explosion live!</div>

          <label class="btn btn-sm btn-cyan" style="cursor:pointer;">
            📊 Upload CSV Dataset for Instant Inspection (#63)
            <input type="file" id="csv-inspect-upload" accept=".csv" hidden>
          </label>
          ${ui.csvInspectResult ? `
            <div class="item-row" style="flex-direction:column;gap:4px;margin-top:8px;font-size:11.5px;">
              <strong>${esc(ui.csvInspectResult.filename)} — ${ui.csvInspectResult.rows} rows × ${ui.csvInspectResult.cols} cols</strong>
              ${(ui.csvInspectResult.cleaning_checklist || []).slice(0, 4).map((c) => `<div class="warn">• ${esc(c)}</div>`).join('')}
            </div>
          ` : ''}
        </section>

        <!-- #61 Real Local Git Scanner + #62 README + #67 Build-in-Public + #69 ATS Resume Bullets -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🐙 Local Git Scanner &amp; Portfolio Generators (#61, #62, #67, #69)</div>
            <button type="button" class="btn btn-xs btn-cyan" data-action="scan-git-repos">↻ Scan Mac Repos</button>
          </div>
          <div class="list-stack" style="max-height:140px;overflow-y:auto;margin-bottom:10px;">
            ${repos.length ? repos.map((r) => `
              <div class="item-row" style="padding:7px 10px;font-size:11.5px;">
                <div><strong>${esc(r.name)}</strong> <span class="dim">(${esc(r.last_commit_ago)})</span></div>
                <div style="display:flex;gap:4px;">
                  <span class="tag ${r.commits_7d ? 'tag-good' : 'tag-warn'}">${r.commits_7d} wk commits</span>
                  <span class="tag ${r.has_readme ? 'tag-good' : 'tag-bad'}">${r.has_readme ? 'README ✓' : 'No README'}</span>
                </div>
              </div>
            `).join('') : '<div class="muted" style="font-size:12px;">Click "Scan Mac Repos" to inspect real uncommitted files, weekly commits & missing READMEs!</div>'}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="btn btn-xs btn-primary" data-action="run-portfolio-tool" data-tool="readme_gen">📄 Generate README (#62)</button>
            <button type="button" class="btn btn-xs btn-cyan" data-action="run-portfolio-tool" data-tool="build_in_public">📣 Build-in-Public Post (#67)</button>
            <button type="button" class="btn btn-xs" data-action="run-portfolio-tool" data-tool="resume_bullets">💼 ATS Resume Bullets (#69)</button>
          </div>
          ${ui.portfolioToolOut ? `<div class="msg msg-ai" style="max-width:100%;max-height:180px;overflow-y:auto;font-size:11.5px;">${fmt(ui.portfolioToolOut)}</div>` : ''}
        </section>
      </div>

      <div class="grid-3">
        <!-- #68 1st-Year-to-AI-Engineer Skill Matrix -->
        <section class="card">
          <div class="card-header"><div class="card-title">🧬 AI Engineer Skill Matrix (#68)</div></div>
          <div class="list-stack">
            ${skills.map((s) => `<div><div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px;"><span>${esc(s.skill)}</span><span class="mono accent">${s.level}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${s.level}%"></div></div></div>`).join('')}
          </div>
        </section>

        <!-- #65 Live ArXiv Daily AI/ML Paper Digest -->
        <section class="card">
          <div class="card-header"><div class="card-title">📰 ArXiv Daily ML Digest (#65)</div></div>
          <div class="list-stack" style="max-height:240px;overflow-y:auto;">
            ${arxiv.map((p) => `<div class="item-row" style="flex-direction:column;gap:4px;"><a href="${esc(p.url)}" target="_blank" rel="noopener" style="color:var(--accent-2);font-weight:600;text-decoration:none;font-size:12px;">${esc(p.title)}</a><div class="dim mono" style="font-size:10px;">${esc(p.published)} · ${esc(p.authors)}</div></div>`).join('') || '<div class="muted" style="font-size:12px;">Syncing live ArXiv cs.LG / cs.AI feed...</div>'}
          </div>
        </section>

        <!-- #70 Live GitHub Good-First-Issue Finder (GSoC Prep) -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">🌍 GSoC Good-First-Issues (#70)</div>
            <button type="button" class="btn btn-xs btn-cyan" data-action="fetch-gfi">↻ Fetch Live</button>
          </div>
          <div class="list-stack" style="max-height:240px;overflow-y:auto;">
            ${issues.map((i) => `<div class="item-row" style="flex-direction:column;gap:3px;"><a href="${esc(i.url)}" target="_blank" rel="noopener" style="color:var(--text-1);font-weight:600;text-decoration:none;font-size:12px;">${esc(i.title)}</a><div class="mono accent" style="font-size:10px;">${esc(i.repo)} · ${esc(i.updated_at)}</div></div>`).join('') || '<div class="muted" style="font-size:12px;">Click Fetch Live to discover fresh Python/AI good-first-issues on GitHub!</div>'}
          </div>
        </section>
      </div>
    `;
  }

  /* 8. Work & Startup v3 Extras (#81 Earnings Chart, #83 Cashflow, #84 CRM, #85-#90) */
  function workExtras(data, ui) {
    const co = data.state.career_os || {};
    const hist = co.earnings_history || [];
    const usdPts = hist.map((x) => Number(x.usd || 0));
    const cash = co.cashflow || [];
    const netUsd = cash.reduce((acc, c) => acc + (c.type === 'income' ? Number(c.amount_usd) : -Number(c.amount_usd)), 0);
    const crm = co.internship_crm || [];
    const kpis = co.startup_kpis || {};
    const roadmap = co.north_star_roadmap || [];
    const roi = data.computed.time_roi || {};

    return `
      <div class="grid-3">
        <!-- #81 Live Consultant Earnings Curve + #83 Personal Cashflow & Savings -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">📈 Earnings Curve &amp; Cashflow (#81, #83)</div>
            <span class="tag tag-good">Net $${netUsd.toFixed(2)}</span>
          </div>
          ${window.AetherVisuals?.buildSparklineSVG(usdPts, '#22E58B', Math.max(40, ...usdPts), 0) || ''}
          <form id="cashflow-form" style="display:flex;gap:5px;margin:8px 0;">
            <select id="cf-type" class="select" style="width:92px;"><option value="income">+Inc</option><option value="expense">-Exp</option></select>
            <input id="cf-amt" type="number" step="0.5" class="input" style="width:82px;" placeholder="USD" required>
            <input id="cf-note" class="input" placeholder="Category / Note" required>
            <button type="submit" class="btn btn-xs btn-primary">+</button>
          </form>
          <div class="list-stack" style="max-height:110px;overflow-y:auto;">
            ${cash.slice(0, 4).map((c) => `<div class="item-row" style="padding:5px 9px;font-size:11.5px;"><span>${esc(c.note || c.category)}</span><span class="mono ${c.type === 'income' ? 'good' : 'bad'}">${c.type === 'income' ? '+' : '-'}$${Number(c.amount_usd).toFixed(2)}</span></div>`).join('')}
          </div>
        </section>

        <!-- #84 Internship Application Kanban CRM -->
        <section class="card">
          <div class="card-header"><div class="card-title">📋 Internship Kanban CRM (#84)</div></div>
          <div class="list-stack" style="margin-bottom:8px;">
            ${crm.map((c) => `
              <div class="item-row" style="padding:7px 10px;">
                <div><strong style="font-size:12px;">${esc(c.company)}</strong><div class="dim mono" style="font-size:10px;">${esc(c.role)} · Follow-up ${esc(c.followup_date)}</div></div>
                <button type="button" class="btn btn-xs btn-cyan" data-action="move-crm" data-id="${esc(c.id)}" title="Advance pipeline stage">${esc(c.stage)} →</button>
              </div>
            `).join('')}
          </div>
          <form id="crm-add-form" style="display:flex;gap:6px;">
            <input id="crm-co" class="input" placeholder="Company / Lab" required>
            <input id="crm-role" class="input" placeholder="Role" value="ML Intern">
            <button type="submit" class="btn btn-xs btn-primary">+</button>
          </form>
        </section>

        <!-- #85 YC Startup Validator + #86 Sprint KPIs + #87 Standup Generator -->
        <section class="card">
          <div class="card-header"><div class="card-title">🧪 YC Validator &amp; Standup (#85–#87)</div></div>
          <div class="mono dim" style="font-size:11px;margin-bottom:8px;">Sprint KPIs: Interviews <strong>${kpis.user_interviews || 0}</strong> · MVP Commits <strong>${kpis.mvp_commits || 0}</strong> · Waitlist <strong>${kpis.waitlist || 0}</strong></div>
          <form id="startup-val-form" style="display:flex;gap:6px;margin-bottom:8px;">
            <input id="sv-idea" class="input" placeholder="Pitch startup idea for brutal YC critique..." required>
            <button type="submit" class="btn btn-xs btn-primary">Stress-Test</button>
          </form>
          <button type="button" class="btn btn-xs btn-cyan" data-action="run-work-tool" data-tool="standup_gen" style="margin-bottom:8px;">📋 Generate Daily Internship Standup (#87)</button>
          ${ui.workToolOut ? `<div class="msg msg-ai" style="max-width:100%;max-height:160px;overflow-y:auto;font-size:11.5px;">${fmt(ui.workToolOut)}</div>` : ''}
        </section>
      </div>

      <!-- #88 Time-ROI Allocation + #90 Career North-Star Sem 1 -> Sem 8 Roadmap -->
      <div class="grid-2">
        <section class="card">
          <div class="card-header"><div class="card-title">⏱️ Time-ROI Allocation (#88)</div></div>
          <div class="list-stack">
            ${Object.entries(roi).map(([k, v]) => `<div><div style="display:flex;justify-content:space-between;font-size:12px;"><span>${esc(k)}</span><span class="mono accent">${v}h</span></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.round(v * 2))}%"></div></div></div>`).join('')}
          </div>
        </section>
        <section class="card">
          <div class="card-header"><div class="card-title">🧭 Career North-Star Roadmap: Sem 1 → Sem 8 (#90)</div></div>
          <div class="list-stack">
            ${roadmap.map((r) => `<div class="item-row" style="padding:7px 10px;font-size:11.5px;"><div><strong class="accent">${esc(r.sem)}:</strong> ${esc(r.focus)}</div><span class="tag">${r.progress}%</span></div>`).join('')}
          </div>
        </section>
      </div>
    `;
  }

  /* 9. Radar v3 Extras (#92 Hackathon 48-Hour War-Room Mode) */
  function radarExtras(data, ui) {
    const wr = data.state.hackathon_warroom || {};
    return `
      <section class="card" style="border-color:rgba(var(--accent-rgb),0.4);">
        <div class="card-header">
          <div class="card-title">🔥 Hackathon 48-Hour War-Room Mode (#92) <span class="tag tag-accent">${esc(wr.event_name || '48h Sprint')}</span></div>
          <button type="button" class="btn btn-sm btn-primary" data-action="gen-hack-pack">✨ Generate Pitch &amp; Devpost Pack</button>
        </div>
        <div class="grid-2">
          <div class="list-stack">
            ${(wr.checklist || []).map((c) => `
              <label class="item-row" style="padding:7px 10px;cursor:pointer;${c.done ? 'opacity:0.55;text-decoration:line-through;' : ''}">
                <span style="font-size:12.5px;"><input type="checkbox" ${c.done ? 'checked' : ''} data-action="toggle-warroom-item" data-id="${esc(c.id)}"> ${esc(c.label)}</span>
              </label>
            `).join('')}
          </div>
          <div>
            <input id="hack-proj-inp" class="input" style="margin-bottom:8px;" placeholder="Hackathon Project Name & Tech Stack..." value="Aether Local AI Study OS (Python + Ollama + WebGL)">
            ${ui.hackPackOut ? `<div class="msg msg-ai" style="max-width:100%;max-height:220px;overflow-y:auto;font-size:11.5px;">${fmt(ui.hackPackOut)}</div>` : '<div class="muted" style="font-size:12px;">Generate a 3-minute demo script, hook, architecture summary & Devpost highlights in one click!</div>'}
          </div>
        </div>
      </section>
    `;
  }

  /* 10. Analytics & OS Power Hub Extras (#80 Monthly Retro, #95 PWA, #96 Menu Bar, #97 Backup, #98 VRAM Router, #99 MLX LoRA, #100 Skills & All 100 Matrix!) */
  function analyticsExtras(data, ui) {
    const { computed } = data;
    const retro = computed.monthly_retro || {};
    const routes = computed.vram_routes || {};
    const skills = computed.skills || [];
    const filterQ = (ui.matrixFilter || '').toLowerCase();
    const filtered = ALL_100_FEATURES.filter(([, name, ]) => !filterQ || name.toLowerCase().includes(filterQ));

    return `
      <div class="grid-3">
        <!-- #80 Monthly Life OS Executive Retrospective -->
        <section class="card">
          <div class="card-header"><div class="card-title">🏆 Monthly Retrospective (#80)</div><span class="tag tag-accent">${esc(retro.month_label)}</span></div>
          <div class="mono" style="font-size:12px;line-height:1.8;">
            • Study Hours: <strong class="accent">${retro.total_study_hours}h</strong> (Ch ${esc(retro.chapters_progress)})<br>
            • DSA Solved: <strong>${retro.dsa_solved}</strong> · Bugs Conquered: <strong>${retro.bugs_conquered}</strong><br>
            • ML Experiments: <strong>${retro.ml_experiments}</strong> · Detox Streak: <strong>${retro.detox_streak_days}d</strong><br>
            • Consultant Live: <strong class="good">$${Number(retro.consultant_earned_usd || 0).toFixed(2)}</strong>
          </div>
          <div class="muted" style="font-size:11.5px;margin-top:8px;"><strong>#1 Shift:</strong> ${esc(retro.next_month_shift)}</div>
        </section>

        <!-- #95 Phone PWA + #97 Backup + Private GitHub Sync + Real Apple Silicon MLX LoRA Weight Trainer -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">⚡ MLX LoRA Weight Trainer &amp; Private GitHub</div>
            <span class="tag ${computed.embed_ready ? 'tag-good' : 'tag-warn'}">${computed.embed_ready ? '🧬 Neural Embed ON' : 'Embed Off'}</span>
          </div>
          <div class="mono" style="font-size:11px;margin-bottom:8px;line-height:1.6;">
            <div>🔒 <strong>Private Repo:</strong> <span class="accent">${esc(computed.github_repo || 'SMIT20074/smits-study-os')}</span></div>
            <div>📱 <strong>Phone Wi-Fi PWA:</strong> <span class="dim">${esc(computed.lan_url)}</span></div>
            <div>🧠 <strong>MLX LoRA Engine:</strong> <span class="${(ui.loraJob || computed.lora)?.mlx_lm_ready ? 'good' : 'warn'}">${(ui.loraJob || computed.lora)?.mlx_lm_ready ? 'READY (Apple Silicon MLX)' : 'Not Installed'}</span> · Status: <strong>${esc((ui.loraJob || computed.lora)?.status || 'idle')}</strong></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <select id="lora-model-sel" class="select" style="flex:1;min-width:150px;height:30px;font-size:11px;">
              <option value="mlx-community/Qwen2.5-3B-Instruct-4bit">Qwen2.5-3B-4bit (Fast M5 Pro)</option>
              <option value="mlx-community/Qwen2.5-7B-Instruct-4bit">Qwen2.5-7B-4bit (Smarter)</option>
              <option value="mlx-community/Qwen2.5-Coder-7B-Instruct-4bit">Qwen2.5-Coder-7B-4bit (Coding)</option>
            </select>
            <input id="lora-iters-inp" type="number" class="input" style="width:72px;height:30px;font-size:11px;" value="30" min="5" max="200" title="Training iterations">
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-xs btn-primary" data-action="start-lora-train" ${(ui.loraJob || computed.lora)?.running ? 'disabled' : ''}>${(ui.loraJob || computed.lora)?.running ? '⏳ Training…' : '⚡ Train LoRA Weights'}</button>
            <button type="button" class="btn btn-xs btn-soft" data-action="sync-github">☁️ Sync Private GitHub</button>
            <button type="button" class="btn btn-xs" data-action="create-backup">💾 Backup</button>
            <button type="button" class="btn btn-xs" data-action="export-lora">📄 Export JSONL</button>
          </div>
          ${((ui.loraJob || computed.lora)?.logs || []).length ? `<div class="lora-log-box">${esc(((ui.loraJob || computed.lora)?.logs || []).slice(-10).join('\n'))}</div>` : ''}
          ${ui.systemToolOut ? `<div class="mono good" style="font-size:11px;margin-top:8px;word-break:break-all;">${esc(ui.systemToolOut)}</div>` : ''}
        </section>

        <!-- #98 Apple Silicon 24GB VRAM Smart Router + #100 Drop-In Skills Studio -->
        <section class="card">
          <div class="card-header"><div class="card-title">🧩 24GB VRAM Router &amp; Skills (#98, #100)</div></div>
          <div class="mono dim" style="font-size:10.5px;margin-bottom:8px;">
            ${Object.entries(routes).map(([k, v]) => `<div><strong>${k.toUpperCase()}:</strong> <span class="accent">${esc(v.model)}</span></div>`).join('')}
          </div>
          <div class="list-stack">
            ${skills.map((s) => `<div class="item-row" style="padding:6px 9px;font-size:11.5px;"><span><strong>${esc(s.name)}</strong></span><button type="button" class="btn btn-xs btn-cyan" data-action="run-skill" data-id="${esc(s.id)}">▶ Run</button></div>`).join('')}
          </div>
          ${ui.skillOut ? `<pre style="margin-top:8px;font-size:10.5px;background:#04050a;padding:8px;border-radius:8px;overflow-x:auto;">${esc(ui.skillOut)}</pre>` : ''}
        </section>
      </div>

      <!-- INTERACTIVE ALL-100 SUPERPOWERS MATRIX -->
      <section class="card">
        <div class="card-header">
          <div class="card-title">⚡ All 100 Superpowers Interactive Launcher (#1–#100)</div>
          <input id="matrix-filter-inp" class="input" style="width:260px;height:30px;" placeholder="Filter all 100 features..." value="${esc(ui.matrixFilter || '')}">
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(240px, 1fr));gap:7px;max-height:360px;overflow-y:auto;">
          ${filtered.map(([num, name, target]) => `
            <button type="button" class="cmd-item" style="padding:7px 10px;font-size:11.5px;" data-action="jump-feature" data-target="${esc(target)}">
              <span><strong class="accent mono">#${num}</strong> ${esc(name)}</span>
              <span class="dim mono" style="font-size:10px;">→</span>
            </button>
          `).join('')}
        </div>
      </section>
    `;
  }

  return {
    ALL_100_FEATURES,
    commandExtras,
    jarvisExtras,
    syllabusExtras,
    codingExtras,
    recallExtras,
    focusExtras,
    portfolioExtras,
    workExtras,
    radarExtras,
    analyticsExtras,
  };
})();
