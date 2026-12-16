/**
 * SMIT'S STUDY OS — Complete 24/7 Serverless Cloud Engine (All 11 Mac Modules & 100 Superpowers on Android!)
 * Runs 100% free ($0 forever) even when Smit's MacBook is completely closed:
 * - Two-Way Auto-Sync with Private GitHub Repo (`SMIT20074/smits-study-os`, branch `cloud-sync`) + Optional Firestore
 * - Full Client-Side Computation: FSRS Forgetting Curves, 3D Skill Tree, Priority Engine, Burnout, Monthly Retro,
 *   Carryover, Rebalance, Comeback, CSV Inspector, .ics Parser, Sandbox JS/Dry-Run, Live Codeforces & GitHub Issues
 * - 24/7 Free Cloud AI (Gemini 2.5 Flash Free + Vision Camera Solver, or Groq Llama-3.3-70B Free) + Live Free Web Search!
 */
(function () {
  const LS_STATE = 'smit_study_os_cloud_state_v1';
  const LS_AI = 'smit_study_os_cloud_ai_v1';
  const LS_FB = 'smit_study_os_fb_cfg_v1';
  const LS_GH = 'smit_study_os_gh_sync_v1';
  const LS_MAC = 'smit_study_os_paired_mac_v1';

  const C = {
    mode: 'detecting', // 'local' | 'cloud'
    justPaired: false,
    fbReady: false,
    fbUser: null,
    fbError: '',
    ghSha: '',
    ghStatus: '',
    lastCloudSync: '',
    rev: 0,
    unsub: null,
    _fb: null,
    onStateUpdate: null,
  };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + Number(days || 0));
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function daysUntil(dateStr) {
    if (!dateStr) return 999;
    const ms = new Date(dateStr) - new Date(todayStr());
    return Math.round(ms / 86400000);
  }
  function nowIso() {
    return new Date().toISOString().slice(0, 19);
  }
  function newId(prefix) {
    return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
  }

  function defaultCleanState() {
    return {
      schema_version: '3.0.0',
      updated_at: nowIso(),
      profile: {
        name: 'Smit Mane',
        role: '1st-Year AI/ML & CS Student · Consultant · Builder',
        semester: 'Semester 1 (2026–2027)',
        daily_free_hours: 3.5,
        weekly_planned_hours: 24,
        theme: 'indigo',
        persona: 'default',
        voice_enabled: true,
        voice_rate: 1.04,
        reminders: { enabled: true, morning_time: '08:00', evening_time: '21:00' },
      },
      syllabus: [],
      deadlines: [],
      carryover_queue: [],
      daily_plan: { date: todayStr(), energy_mode: 'high', available_hours: 3.5, summary: 'Ready — add your subjects or tap Generate Plan.', blocks: [] },
      tasks: [],
      checkins: [],
      coding_tracker: { streak_days: 0, last_problem_date: '', problems: [], bug_journal: [] },
      dsa_sheets: {
        'Blind-75 Core': [
          { id: 'b75_1', title: 'Two Sum', pattern: 'HashMap', done: false },
          { id: 'b75_2', title: 'Best Time to Buy & Sell Stock', pattern: 'Sliding Window', done: false },
          { id: 'b75_3', title: 'Valid Parentheses', pattern: 'Stack', done: false },
          { id: 'b75_4', title: 'Maximum Subarray (Kadane)', pattern: 'DP / Array', done: false },
          { id: 'b75_5', title: 'Reverse Linked List', pattern: 'Linked List', done: false },
          { id: 'b75_6', title: 'Invert Binary Tree', pattern: 'Trees / DFS', done: false },
          { id: 'b75_7', title: 'Number of Islands', pattern: 'Graph BFS/DFS', done: false },
          { id: 'b75_8', title: 'Climbing Stairs', pattern: '1D DP', done: false },
        ],
      },
      dsa_srs_queue: [],
      ml_portfolio: { github_last_push: '', weekly_commit_goal: 4, commits_this_week: 0, experiments: [], papers: [] },
      work_ventures: { consultant: { title: 'WorldQuant BRAIN Consultant', remaining_today: [], manual_earned_usd: 0, manual_daily_avg_usd: 0 }, internships: [], startups: [] },
      focus_shield: {
        active: true,
        last_reset_date: todayStr(),
        rules: [
          { id: 'fs_insta', app_name: 'Instagram', match_patterns: ['instagram.com', 'instagram'], limit_min: 10, grace_min: 5, used_sec: 0, warned: false, paused_for_day: false, active_timer: false },
          { id: 'fs_yt', app_name: 'YouTube Shorts / Feed', match_patterns: ['youtube.com', 'youtube'], limit_min: 20, grace_min: 5, used_sec: 0, warned: false, paused_for_day: false, active_timer: false },
          { id: 'fs_x', app_name: 'X / Twitter', match_patterns: ['x.com', 'twitter.com'], limit_min: 15, grace_min: 5, used_sec: 0, warned: false, paused_for_day: false, active_timer: false },
          { id: 'fs_discord', app_name: 'Discord', match_patterns: ['discord.com', 'discord'], limit_min: 20, grace_min: 5, used_sec: 0, warned: false, paused_for_day: false, active_timer: false },
        ],
        alerts_log: [],
      },
      screen_time: { productive_min: 0, distraction_min: 0, phone_apps_min: {}, by_app_sec: {}, last_date: todayStr() },
      analytics: { pomodoro_sessions: [], weekly_actual_hours: 0 },
      fsrs_cards: {},
      confidence_calibration: [],
      notes_vault: [],
      lab_records: [],
      rag_docs: [],
      habit_heatmap: {},
      micro_habits: [],
      sleep_logs: [],
      episodic_memory: [],
      chat_history: [],
      debate_history: [],
      college: { current_cgpa: 0, target_cgpa: 9.2, attendance: [], timetable: [], group_projects: [] },
      career_os: {
        cashflow: [],
        internship_crm: [],
        startup_kpis: { user_interviews: 0, mvp_commits: 0, waitlist: 0 },
        english_coach: { vocab_srs: [] },
        roadmap: [
          { sem: 'Sem 1–2', focus: 'Linear Algebra, Calculus, C/Python, DSA Foundations & First ML Portfolio', progress: 25 },
          { sem: 'Sem 3–4', focus: 'OS, DBMS, Networks, 300+ DSA, Kaggle Medals & First Internship', progress: 0 },
          { sem: 'Sem 5–6', focus: 'Deep Learning, Systems ML, Open Source & Tier-1 Summer Internship', progress: 0 },
          { sem: 'Sem 7–8', focus: 'Research / Startup Launch, PPO / FAANG / Quant Offers', progress: 0 },
        ],
      },
      hackathon_warroom: {
        event_name: '48h Hackathon Sprint',
        checklist: [
          { id: 'wr1', label: 'Lock problem statement & 1-sentence pitch', done: false },
          { id: 'wr2', label: 'Build working core demo (no mock slides)', done: false },
          { id: 'wr3', label: 'Deploy live link + record 2-min backup video', done: false },
          { id: 'wr4', label: 'Submit Devpost / GitHub README before freeze', done: false },
        ],
      },
      detox_streak_days: 0,
    };
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(LS_STATE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.profile) {
          const def = defaultCleanState();
          return { ...def, ...parsed, profile: { ...def.profile, ...parsed.profile } };
        }
      }
    } catch {}
    return defaultCleanState();
  }

  function saveLocalState(st, pushCloud = true) {
    st.updated_at = nowIso();
    try { localStorage.setItem(LS_STATE, JSON.stringify(st)); } catch {}
    if (pushCloud) {
      if (C.fbReady && C.fbUser) pushStateToFirestore(st).catch(() => {});
      if (getGithubSyncConfig().token) pushStateToGithub(st).catch(() => {});
    }
    return st;
  }

  function getCloudAiConfig() {
    try { return JSON.parse(localStorage.getItem(LS_AI) || '{}'); } catch { return {}; }
  }
  function saveCloudAiConfig(cfg) {
    const merged = { ...getCloudAiConfig(), ...cfg };
    localStorage.setItem(LS_AI, JSON.stringify(merged));
    return merged;
  }
  function getFirebaseConfig() {
    if (window.SMIT_FIREBASE_CONFIG?.projectId && window.SMIT_FIREBASE_CONFIG?.apiKey) return window.SMIT_FIREBASE_CONFIG;
    try {
      const s = JSON.parse(localStorage.getItem(LS_FB) || 'null');
      if (s?.projectId && s?.apiKey) return s;
    } catch {}
    return null;
  }
  function saveFirebaseConfigLocal(cfg) {
    localStorage.setItem(LS_FB, JSON.stringify(cfg));
    window.SMIT_FIREBASE_CONFIG = cfg;
  }
  function getGithubSyncConfig() {
    try {
      const d = JSON.parse(localStorage.getItem(LS_GH) || '{}');
      return { repo: d.repo || 'SMIT20074/smits-study-os', token: d.token || '' };
    } catch { return { repo: 'SMIT20074/smits-study-os', token: '' }; }
  }
  function saveGithubSyncConfig(cfg) {
    const cur = getGithubSyncConfig();
    const merged = { repo: (cfg.repo || cur.repo || 'SMIT20074/smits-study-os').trim(), token: (cfg.token ?? cur.token).trim() };
    localStorage.setItem(LS_GH, JSON.stringify(merged));
    return merged;
  }
  function getPairedMacInfo() {
    try { return JSON.parse(localStorage.getItem(LS_MAC) || '{}'); } catch { return {}; }
  }

  function b64EncodeUtf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function b64DecodeUtf8(b64) {
    const bin = atob(b64.replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  /* ========================================================================
     1. 1-Tap Magic Pair Link & Free Private GitHub Two-Way Sync
     ======================================================================== */
  function consumeMagicPairHash() {
    const h = String(location.hash || '');
    if (!h.startsWith('#pair=')) return false;
    try {
      let b64 = h.slice(6).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const obj = JSON.parse(b64DecodeUtf8(b64));
      if (obj && obj.token) {
        saveGithubSyncConfig({ repo: obj.repo || 'SMIT20074/smits-study-os', token: obj.token });
        localStorage.setItem(LS_MAC, JSON.stringify({
          mac_lan: obj.mac_lan || '',
          mac_https: obj.mac_https || '',
          pin: obj.pin || '',
          paired_at: nowIso(),
        }));
        C.justPaired = true;
      }
    } catch {}
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    return C.justPaired;
  }

  async function pullStateFromGithub(forceRender = true) {
    const gh = getGithubSyncConfig();
    if (!gh.token || !gh.repo) return { ok: false, error: 'No GitHub sync token saved.' };
    try {
      const r = await fetch(`https://api.github.com/repos/${gh.repo}/contents/data/study_state.json?ref=cloud-sync&t=${Date.now()}`, {
        headers: { Authorization: `Bearer ${gh.token}`, Accept: 'application/vnd.github+json' },
      });
      if (!r.ok) throw new Error(`GitHub HTTP ${r.status}`);
      const doc = await r.json();
      C.ghSha = doc.sha || '';
      const remote = JSON.parse(b64DecodeUtf8(doc.content || ''));
      const local = loadLocalState();
      if (!local.updated_at || String(remote.updated_at || '') > String(local.updated_at || '')) {
        localStorage.setItem(LS_STATE, JSON.stringify(remote));
        C.lastCloudSync = nowIso();
        C.ghStatus = 'Synced from MacBook ✓';
        if (forceRender && C.onStateUpdate) C.onStateUpdate();
        return { ok: true, direction: 'pulled' };
      }
      if (String(local.updated_at || '') > String(remote.updated_at || '')) {
        await pushStateToGithub(local);
        return { ok: true, direction: 'pushed' };
      }
      C.lastCloudSync = nowIso();
      C.ghStatus = 'In sync with MacBook ✓';
      return { ok: true, direction: 'in_sync' };
    } catch (e) {
      C.ghStatus = `Sync notice: ${e.message}`;
      return { ok: false, error: e.message };
    }
  }

  async function pushStateToGithub(st, retry = true) {
    const gh = getGithubSyncConfig();
    if (!gh.token || !gh.repo) return { ok: false };
    try {
      if (!C.ghSha) {
        const g = await fetch(`https://api.github.com/repos/${gh.repo}/contents/data/study_state.json?ref=cloud-sync`, {
          headers: { Authorization: `Bearer ${gh.token}`, Accept: 'application/vnd.github+json' },
        });
        if (g.ok) { const j = await g.json(); C.ghSha = j.sha || ''; }
      }
      const payload = {
        message: `Phone sync (${nowIso()})`,
        content: b64EncodeUtf8(JSON.stringify(st, null, 2)),
        branch: 'cloud-sync',
      };
      if (C.ghSha) payload.sha = C.ghSha;
      const r = await fetch(`https://api.github.com/repos/${gh.repo}/contents/data/study_state.json`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${gh.token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (r.status === 409 && retry) { C.ghSha = ''; return pushStateToGithub(st, false); }
      if (!r.ok) throw new Error(`GitHub PUT ${r.status}`);
      const res = await r.json();
      C.ghSha = res.content?.sha || C.ghSha;
      C.lastCloudSync = nowIso();
      C.ghStatus = 'Synced to MacBook Cloud ✓';
      return { ok: true };
    } catch (e) {
      C.ghStatus = `Push notice: ${e.message}`;
      return { ok: false, error: e.message };
    }
  }

  async function initFirebaseClient() { return false; }
  async function pushStateToFirestore() { return false; }

  async function detectRuntimeMode() {
    consumeMagicPairHash();
    const host = (location.hostname || '').toLowerCase();
    const isStaticCloudHost = host.endsWith('github.io') || host.endsWith('web.app') || host.endsWith('firebaseapp.com') || host.endsWith('pages.dev');
    if (!isStaticCloudHost) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 2000);
        const r = await fetch('./api/health', { signal: ctrl.signal });
        clearTimeout(t);
        const ct = r.headers.get('content-type') || '';
        if ((r.ok || r.status === 401) && ct.includes('application/json')) {
          C.mode = 'local';
          return 'local';
        }
      } catch {}
    }
    C.mode = 'cloud';
    if (getGithubSyncConfig().token) {
      await Promise.race([
        pullStateFromGithub(false).catch(() => {}),
        new Promise((res) => setTimeout(res, 4500)),
      ]);
      setInterval(() => { pullStateFromGithub(true).catch(() => {}); }, 25000);
    }
    return 'cloud';
  }

  /* ========================================================================
     2. Live Free Browser Web Search (Wikipedia + StackOverflow + HN — CORS!)
     ======================================================================== */
  async function cloudLiveWebSearch(query, maxResults = 5) {
    const q = String(query || '').trim();
    if (!q) return [];
    const results = [];
    const fetches = [
      fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=2&prop=extracts|info&exintro=1&explaintext=1&exchars=320&inprop=url&format=json&origin=*`)
        .then((r) => r.json())
        .then((d) => Object.values(d.query?.pages || {}).map((p) => ({
          title: p.title, url: p.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
          snippet: (p.extract || '').slice(0, 320), source: 'Wikipedia',
        }))).catch(() => []),
      fetch(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&tags=story&hitsPerPage=2`)
        .then((r) => r.json())
        .then((d) => (d.hits || []).map((h) => ({
          title: h.title, url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
          snippet: `HN (${String(h.created_at || '').slice(0, 10)}, ${h.points || 0} pts)`, source: 'Web / HN',
        }))).catch(() => []),
      fetch(`https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&q=${encodeURIComponent(q)}&site=stackoverflow&pagesize=2`)
        .then((r) => r.json())
        .then((d) => (d.items || []).map((i) => ({
          title: i.title, url: i.link, snippet: `StackOverflow (score ${i.score}, ${i.answer_count} answers)`, source: 'StackOverflow',
        }))).catch(() => []),
    ];
    const settled = await Promise.all(fetches);
    const seen = new Set();
    for (const arr of settled) {
      for (const item of arr) {
        if (!item?.url || seen.has(item.url)) continue;
        seen.add(item.url);
        results.push(item);
      }
    }
    return results.slice(0, maxResults);
  }

  /* ========================================================================
     3. Full Free Cloud AI Caller (Gemini 2.5 Flash + Vision, or Groq Llama 3.3)
     ======================================================================== */
  async function askCloudAI(systemPrompt, userPrompt, opts = {}) {
    const aiCfg = getCloudAiConfig();
    if (!aiCfg.apiKey) {
      return {
        ok: false,
        model: 'cloud-key-needed',
        text: '☁️ **Add a Free Cloud AI Key to unlock AI tools while your Mac is closed!**\n\nTap **`+ Log` → ☁️ 24/7 Free Cloud AI** and paste a **$0 free key** from **aistudio.google.com/apikey** (Gemini 2.5 Flash Free) or **console.groq.com/keys** (Groq Llama-3.3 70B Free).',
      };
    }
    const provider = opts.imageB64 ? 'gemini' : (aiCfg.provider || 'gemini');
    const modelLabel = provider === 'groq' ? 'Groq Llama-3.3-70B (Free)' : 'Gemini 2.5 Flash (Free)';

    if (provider === 'groq') {
      const msgs = [
        { role: 'system', content: systemPrompt },
        ...(opts.history || []).slice(-8).map((h) => ({ role: h.role, content: h.content })),
        { role: 'user', content: userPrompt },
      ];
      const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${aiCfg.apiKey.trim()}` },
        body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: msgs, temperature: opts.temperature ?? 0.4 }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error?.message || `Groq HTTP ${resp.status}`);
      return { ok: true, model: modelLabel, text: data.choices?.[0]?.message?.content || '' };
    }

    const userParts = [{ text: userPrompt }];
    if (opts.imageB64) {
      const m = String(opts.imageB64).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      userParts.push({ inline_data: { mime_type: m ? m[1] : 'image/jpeg', data: m ? m[2] : opts.imageB64 } });
    }
    const contents = [
      ...(opts.history || []).slice(-8).map((h) => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.content }] })),
      { role: 'user', parts: userParts },
    ];
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(aiCfg.apiKey.trim())}`;
    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: systemPrompt }] }, contents }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error?.message || `Gemini HTTP ${resp.status}`);
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '';
    return { ok: true, model: modelLabel, text };
  }

  function extractJsonBlock(text) {
    const s = String(text || '').trim();
    try { return JSON.parse(s); } catch {}
    const m = s.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
    if (m) { try { return JSON.parse(m[1]); } catch {} }
    const a = s.indexOf('{'); const b = s.lastIndexOf('}');
    if (a !== -1 && b > a) { try { return JSON.parse(s.slice(a, b + 1)); } catch {} }
    return null;
  }

  /* ========================================================================
     4. Full Client-Side Analytics & FSRS / Priority / 3D Graph Computations
     ======================================================================== */
  function buildCloudDashboardPayload(st) {
    const state = st || loadLocalState();
    const subs = state.syllabus || [];
    const aiCfg = getCloudAiConfig();
    const ghCfg = getGithubSyncConfig();
    const aiReady = Boolean(aiCfg.apiKey);
    const cloudSynced = Boolean(ghCfg.token);
    const providerLabel = aiCfg.provider === 'groq' ? 'Groq Llama-3.3 Free' : 'Gemini 2.5 Flash Free';
    const today = todayStr();

    // Compute real FSRS Forgetting Curves & Due Spaced Reviews
    const fsrsCards = state.fsrs_cards || {};
    const dueSrs = [];
    const curves = [];
    const skillNodes = [];
    const skillEdges = [];
    const gaps = [];
    const completedTitles = new Set();
    for (const s of subs) {
      for (const t of s.topics || []) {
        if (t.status === 'completed') completedTitles.add((t.title || '').toLowerCase());
      }
    }

    subs.forEach((s, sIdx) => {
      const tList = [];
      let retSum = 0;
      for (const t of s.topics || []) {
        const card = fsrsCards[t.id] || { stability: t.status === 'completed' ? 4.5 : 1.5, last_review: t.last_studied || today, next_due: (t.next_reviews || [])[0] || offsetDate(1) };
        const elapsed = Math.max(0, -daysUntil(card.last_review || today));
        const S = Math.max(0.5, Number(card.stability || 3));
        const R = Math.round((Math.pow(1 + elapsed / (9 * S), -1)) * 100);
        retSum += R;
        tList.push({ topic_id: t.id, title: t.title, stability: Math.round(S * 10) / 10, retention_pct: R, next_due: card.next_due || today });
        if (card.next_due && card.next_due <= today) {
          dueSrs.push({ subject_id: s.id, topic_id: t.id, subject: s.name, topic: t.title, interval: `S=${Math.round(S)}d`, due_date: card.next_due });
        }
        const missing = (t.prerequisites || []).filter((pr) => !completedTitles.has(pr.toLowerCase()));
        if (missing.length && t.status !== 'completed') {
          gaps.push({ subject: s.name, topic: t.title, missing, message: `${t.title} needs prerequisite: ${missing.join(', ')}` });
        }
        skillNodes.push({ id: t.id, title: t.title, subject: s.name, subject_idx: sIdx, status: t.status, mastery: t.mastery || 'Beginner', missing_prereqs: missing });
      }
      if (tList.length) {
        const avgR = Math.round(retSum / tList.length);
        const curvePts = Array.from({ length: 14 }, (_, d) => Math.round(Math.pow(1 + d / (9 * Math.max(1.5, tList.reduce((a, x) => a + x.stability, 0) / tList.length)), -1) * 100));
        curves.push({ subject: s.name, avg_retention_pct: avgR, curve_14d: curvePts, topics: tList });
      }
    });

    // Priority Queue
    const prio = [];
    for (const d of (state.deadlines || []).filter((x) => !x.completed)) {
      const du = daysUntil(d.due_date);
      if (du <= 7) prio.push({ tier_label: `T1 · ${du}d Deadline`, title: `${d.title} (${d.subject})`, score: 1000 - du * 20 });
    }
    for (const c of (state.carryover_queue || []).filter((x) => !x.done)) {
      prio.push({ tier_label: 'T2 · Carryover', title: c.title, score: 800 });
    }
    for (const r of dueSrs) {
      prio.push({ tier_label: 'T3 · FSRS Review', title: `${r.subject}: ${r.topic}`, score: 650 });
    }

    // Bug patterns & Peak Hour
    const bugCats = {};
    for (const b of state.coding_tracker?.bug_journal || []) {
      const k = (b.topic || b.language || 'Logic').trim();
      bugCats[k] = (bugCats[k] || 0) + 1;
    }
    const pom = state.analytics?.pomodoro_sessions || [];
    const hrScores = {};
    for (const p of pom) {
      const h = Number(p.hour ?? 9);
      hrScores[h] = (hrScores[h] || 0) + Number(p.duration_min || 25) - Number(p.distractions || 0) * 12;
    }
    const bestHr = Object.entries(hrScores).sort((a, b) => b[1] - a[1])[0]?.[0];
    const peakHour = bestHr != null ? `${String(bestHr).padStart(2, '0')}:00–${String((Number(bestHr) + 2) % 24).padStart(2, '0')}:00` : 'Not logged yet';

    const acadH = subs.reduce((a, s) => a + Number(s.hours_studied || 0), 0);
    const dsaH = Math.round(((state.coding_tracker?.problems || []).reduce((a, p) => a + Number(p.time_min || 0), 0) / 60) * 10) / 10;
    const mlH = (state.ml_portfolio?.experiments || []).length;
    const totalDoneCh = subs.reduce((a, s) => a + Number(s.completed_chapters || 0), 0);
    const totalAllCh = subs.reduce((a, s) => a + Number(s.total_chapters || 0), 0);
    const sleepHrs = Number((state.sleep_logs || [])[0]?.hours || 0);
    const burnoutScore = sleepHrs > 0 ? Math.max(5, Math.min(95, Math.round((8 - sleepHrs) * 18 + (state.screen_time?.distraction_min || 0) * 0.4))) : 0;

    return {
      state,
      computed: {
        ollama: { online: aiReady, count: aiReady ? 1 : 0, models: aiReady ? [providerLabel] : [], cloud_fallback: true },
        cloud_mode: true,
        cloud_signed_in: cloudSynced,
        cloud_email: ghCfg.token ? ghCfg.repo : '',
        cloud_last_sync: C.lastCloudSync,
        piper_ready: false,
        whisper_ready: false,
        embed_ready: false,
        lora: { mlx_lm_ready: false, status: 'Available on Mac M5 Pro', logs: [] },
        github_repo: ghCfg.repo || 'SMIT20074/smits-study-os',
        cloud_sync: {
          enabled: cloudSynced,
          configured: cloudSynced,
          signed_in: cloudSynced,
          github_private_repo: ghCfg.repo || 'SMIT20074/smits-study-os',
          cloud_hosting_url: location.origin + location.pathname,
          sync_email: ghCfg.token ? ghCfg.repo : '',
          last_sync_at: C.lastCloudSync,
          last_sync_status: C.ghStatus || (cloudSynced ? 'MacBook ↔ Phone Synced ✓' : 'Offline Phone Cache'),
        },
        consultant_live: {
          earned_usd: Number(state.work_ventures?.consultant?.manual_earned_usd || 0),
          daily_avg_usd: Number(state.work_ventures?.consultant?.manual_daily_avg_usd || 0),
          studio_online: false,
        },
        due_spaced_reviews: dueSrs,
        syllabus_drift: [],
        prerequisite_gaps: gaps,
        priority_queue: prio.slice(0, 18),
        weekly_reality: {
          planned_hours: Number(state.profile?.weekly_planned_hours || 24),
          actual_hours: Number(state.analytics?.weekly_actual_hours || 0),
          verdict: Number(state.analytics?.weekly_actual_hours || 0) >= Number(state.profile?.weekly_planned_hours || 24) * 0.8 ? 'On pace this week!' : 'Focus on top T1 deadlines & carryover first.',
        },
        forgetting_curves: curves,
        skill_tree: { nodes: skillNodes, edges: skillEdges },
        burnout: {
          burnout_score: burnoutScore,
          status: burnoutScore >= 65 ? 'HIGH LOAD' : (burnoutScore >= 35 ? 'MODERATE' : 'OPTIMAL'),
          recommendation: burnoutScore >= 65 ? 'Switch to Low Energy flashcards & protect 7.5h sleep.' : 'Ready for deep focus blocks!',
        },
        chapter_etas: subs.map((s) => ({
          subject: s.name,
          remaining: Math.max(0, Number(s.total_chapters || 10) - Number(s.completed_chapters || 0)),
          eta_weeks: Math.ceil(Math.max(0, Number(s.total_chapters || 10) - Number(s.completed_chapters || 0)) / Math.max(0.5, Number(s.target_chapters_per_week || 1.5))),
        })),
        interleaved: { blocks: subs.slice(0, 3).map((s) => ({ subject: s.name, minutes: 25, focus: 'Interleaved practice' })) },
        monthly_retro: {
          month_label: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          total_study_hours: Math.round(acadH * 10) / 10,
          chapters_progress: `${totalDoneCh}/${totalAllCh}`,
          dsa_solved: (state.coding_tracker?.problems || []).length,
          bugs_conquered: (state.coding_tracker?.bug_journal || []).length,
          ml_experiments: mlH,
          detox_streak_days: state.detox_streak_days || 0,
          consultant_earned_usd: Number(state.work_ventures?.consultant?.manual_earned_usd || 0),
          next_month_shift: 'Keep daily coding streak alive and complete highest-weightage chapters early.',
        },
        bug_patterns: bugCats,
        time_roi: { Academics: Math.round(acadH * 10) / 10, 'DSA & Coding': dsaH, 'AI/ML Portfolio': mlH, 'Consultant & Ventures': 0 },
        skills: [
          { id: 'execution_score', name: 'Daily Execution Score' },
          { id: 'exam_readiness', name: 'Exam Readiness Check' },
        ],
        vram_routes: { mobile_ai: { model: aiReady ? providerLabel : 'Set Free Key in +Log' }, sync: { model: 'Private GitHub Cloud ($0)' } },
        peak_productive_hour: peakHour,
        lan_url: getPairedMacInfo().mac_lan || location.origin,
        phone_tunnel: { active: false, pin: getPairedMacInfo().pin || 'CLOUD' },
        free_windows_today: [],
        pet_live: computeCloudPetLive(state),
        server_time: nowIso(),
      },
    };
  }

  function computeCloudPetLive(st) {
    st.pet = st.pet || { name: 'NOVA', style: 'cyber_bot', xp: 0, coins: 0, combo: 0, mood: 'ready', equipped_skin: 'default', unlocked_skins: ['default'], bosses: [], last_reaction: "Hey Smit! Tell me what we're tackling today." };
    const p = st.pet;
    const xp = Number(p.xp || 0);
    const level = Math.floor(xp / 200) + 1;
    const stages = [[50, 'Apex Quantum Dragon'], [30, 'Hyper Sentinel'], [15, 'Mech Fox'], [5, 'Cyber Sprout'], [1, 'Spark Core']];
    const stage = (stages.find(([m]) => level >= m) || [1, 'Spark Core'])[1];
    const combo = Number(p.combo || 0);
    return {
      name: p.name || 'NOVA', style: p.style || 'cyber_bot', level, stage, xp,
      xp_in_level: xp % 200, xp_next: 200, xp_pct: Math.round(((xp % 200) / 200) * 100),
      coins: Number(p.coins || 0), combo, multiplier: Math.min(3, 1 + combo * 0.25),
      mood: p.mood || 'ready', equipped_skin: p.equipped_skin || 'default',
      unlocked_skins: p.unlocked_skins || ['default'],
      skins_catalog: [
        { id: 'default', name: 'Obsidian Core', cost: 0, desc: 'Classic glowing violet-cyan aura' },
        { id: 'neon_visor', name: 'Cyber Visor', cost: 60, desc: 'Sleek holographic HUD glasses' },
        { id: 'golden_crown', name: 'Scholar Crown', cost: 140, desc: 'Floating golden crown for streak kings' },
        { id: 'quantum_aura', name: 'Quantum Halo', cost: 220, desc: 'Orbiting neon plasma ring' },
        { id: 'stealth_noir', name: 'Higgsfield Volt', cost: 300, desc: 'Electric acid-lime volt core' },
      ],
      bosses: p.bosses || [],
      active_boss: (p.bosses || []).find((b) => !b.defeated) || null,
      bubble: p.last_reaction || "Hey Smit! Ready to crush today's plan?",
    };
  }

  function rewardCloudPet(st, baseXp, baseCoins, reason, bossDmg = 0) {
    computeCloudPetLive(st);
    const p = st.pet;
    p.combo = Math.min(8, Number(p.combo || 0) + 1);
    const mult = Math.min(3, 1 + p.combo * 0.25);
    const gx = Math.round(baseXp * mult);
    const gc = Math.round(baseCoins * mult);
    p.xp = Number(p.xp || 0) + gx;
    p.coins = Number(p.coins || 0) + gc;
    p.mood = 'hyped';
    if (bossDmg > 0) {
      const b = (p.bosses || []).find((x) => !x.defeated);
      if (b) {
        b.hp = Math.max(0, Number(b.hp || 1000) - bossDmg);
        if (b.hp === 0) { b.defeated = true; p.xp += 250; p.coins += 120; }
      }
    }
    p.last_reaction = `🔥 +${gx} XP & +${gc} Coins (${mult.toFixed(2)}x combo) — ${reason}!`;
  }

  function appendCloudUserPlanBlocks(st, rawText, energy = 'high') {
    const clean = String(rawText || '').trim();
    if (!clean) return [];
    const parts = clean
      .split(/\s*(?:,|;|\band then\b|\bthen\b|\balso\b)\s*/i)
      .map((p) => p.replace(/^(?:today\s+i\s+(?:want\s+to|will|need\s+to|plan\s+to|'ll)|i\s+(?:want\s+to|will|need\s+to|plan\s+to|'ll)|add\s+to\s+(?:my\s+)?plan\s*:?|my\s+plan\s+(?:is\s+)?(?:to\s+)?|plan\s*:?)\s*/i, '').trim())
      .filter((p) => p.length >= 3);
    const items = parts.length ? parts : [clean];
    st.daily_plan = st.daily_plan || { date: todayStr(), energy_mode: energy, available_hours: 3.5, summary: '', blocks: [] };
    if (st.daily_plan.date !== todayStr()) { st.daily_plan.date = todayStr(); st.daily_plan.blocks = []; }
    st.daily_plan.blocks = st.daily_plan.blocks || [];
    const added = [];
    for (const item of items) {
      const title = item.charAt(0).toUpperCase() + item.slice(1);
      if (st.daily_plan.blocks.some((b) => String(b.title || '').toLowerCase() === title.toLowerCase())) continue;
      const blk = { id: newId('blk'), label: `Plan #${st.daily_plan.blocks.length + 1}`, subject: 'My Plan', duration_min: 45, energy, title, started: false, completed: false, user_created: true };
      st.daily_plan.blocks.push(blk);
      added.push(blk);
    }
    st.daily_plan.summary = `Your custom plan (${st.daily_plan.blocks.length} item${st.daily_plan.blocks.length === 1 ? '' : 's'}) — tell Jarvis anytime to add more.`;
    return added;
  }

  function generateCloudPlan(st, hours = 2.5, energy = 'high', finishedNote = '', stuckNote = '') {
    const subs = st.syllabus || [];
    const co = (st.carryover_queue || []).filter((c) => !c.done);
    const existingUser = (st.daily_plan?.date === todayStr() ? (st.daily_plan?.blocks || []) : []).filter((b) => b.user_created || b.subject === 'My Plan');
    const h = Math.max(0.5, Number(hours || 2.5));
    const blocks = [...existingUser];
    if (stuckNote) {
      blocks.push({ id: newId('blk'), label: `Plan #${blocks.length + 1}`, subject: 'My Plan', duration_min: 45, energy, title: stuckNote, started: false, completed: false, user_created: true });
    }
    if (blocks.length === 0 && co.length > 0) {
      blocks.push({ id: newId('blk'), label: 'Carryover', subject: co[0].subject || 'General', duration_min: 45, energy, title: co[0].title, started: false, completed: false });
    }
    if (blocks.length === 0 && subs.length > 0) {
      blocks.push({ id: newId('blk'), label: 'Syllabus Block', subject: subs[0].name, duration_min: 45, energy, title: `Advance ${subs[0].name}`, started: false, completed: false });
    }
    st.daily_plan = {
      date: todayStr(),
      energy_mode: energy,
      available_hours: h,
      summary: blocks.length ? `Your custom plan (${blocks.length} item(s)) — auto-syncs with MacBook.` : 'Clean slate — tell Jarvis your plan and it will keep adding your items.',
      blocks,
    };
    return st.daily_plan;
  }

  /* ========================================================================
     5. Complete Serverless GET & POST Router (ALL 11 Mac Modules Supported!)
     ======================================================================== */
  async function handleCloudGet(url) {
    const [path, qsRaw] = url.split('?');
    const qs = new URLSearchParams(qsRaw || '');
    const st = loadLocalState();

    if (path === '/api/dashboard') return buildCloudDashboardPayload(st);
    if (path === '/api/state') return st;
    if (path === '/api/auth/status') return { ok: true, remote: false, authenticated: true, cloud_mode: true };
    if (path === '/api/focus/status') return { active: true, rules: st.focus_shield?.rules || [], alerts_log: st.focus_shield?.alerts_log || [] };
    if (path === '/api/lora/status') return { ok: true, mlx_lm_ready: false, running: false, status: 'Run on Mac M5 Pro', logs: [] };
    if (path === '/api/skills') return { ok: true, skills: [{ id: 'execution_score', name: 'Daily Execution Score' }, { id: 'exam_readiness', name: 'Exam Readiness Check' }] };
    if (path === '/api/focus/mathlock') {
      const a = 3 + Math.floor(Math.random() * 7);
      const b = 4 + Math.floor(Math.random() * 8);
      const c = 2 + Math.floor(Math.random() * 6);
      return {
        ok: true,
        questions: [
          { prompt: `Linear Algebra: Dot product of [${a}, ${c}] · [${b}, 2]?`, answer: String(a * b + c * 2) },
          { prompt: `Calculus: Derivative of ${a}x² at x = ${c}?`, answer: String(2 * a * c) },
          { prompt: `Python: sum(range(1, ${c + 3}))?`, answer: String(((c + 2) * (c + 3)) / 2) },
        ],
      };
    }
    if (path === '/api/github/issues') {
      const topic = qs.get('topic') || 'python';
      try {
        const r = await fetch(`https://api.github.com/search/issues?q=label:"good first issue"+language:${encodeURIComponent(topic)}+state:open&sort=updated&per_page=8`);
        const d = await r.json();
        return { ok: true, issues: (d.items || []).map((i) => ({ title: i.title, url: i.html_url, repo: (i.repository_url || '').split('/').slice(-2).join('/') })) };
      } catch { return { ok: true, issues: [] }; }
    }
    if (path === '/api/opportunities') {
      let contests = [];
      try {
        const r = await fetch('https://codeforces.com/api/contest.list?gym=false');
        const d = await r.json();
        contests = (d.result || []).filter((c) => c.phase === 'BEFORE').slice(0, 8).reverse().map((c) => ({
          name: c.name, platform: 'Codeforces', url: `https://codeforces.com/contest/${c.id}`,
          start_time: new Date(c.startTimeSeconds * 1000).toISOString().slice(0, 16).replace('T', ' '),
          date: new Date(c.startTimeSeconds * 1000).toISOString().slice(0, 10),
        }));
      } catch {}
      const hackathons = [
        { name: 'Smart India Hackathon (SIH)', organizer: 'AICTE / MoE India', date: 'Annual (Aug–Dec)', url: 'https://sih.gov.in', tags: ['India', 'National'] },
        { name: 'Google Solution Challenge', organizer: 'Google Developers', date: 'Annual (Jan–May)', url: 'https://developers.google.com/community/gdsc-solution-challenge', tags: ['Global', 'AI/Cloud'] },
        { name: 'MLH Global Hack Week', organizer: 'Major League Hacking', date: 'Monthly', url: 'https://ghw.mlh.io', tags: ['Global', 'Beginner Friendly'] },
        { name: 'Kaggle Featured ML Competitions', organizer: 'Kaggle', date: 'Rolling', url: 'https://www.kaggle.com/competitions', tags: ['AI/ML', 'Portfolio'] },
      ];
      const exams = [
        { name: 'GATE CS & DA (Data Science & AI)', date: 'Feb (Eligible 3rd/4th Yr)', url: 'https://gate2026.iitg.ac.in', note: 'Start Linear Algebra & DSA base now' },
        { name: 'ICPC Asia Regional Qualifier', date: 'Oct–Nov', url: 'https://icpc.global', note: 'Team Competitive Programming' },
        { name: 'Google Summer of Code (GSoC)', date: 'Mar–Apr Applications', url: 'https://summerofcode.withgoogle.com', note: 'Open-source contributions' },
      ];
      return { ok: true, contests, hackathons, exams, codeforces_profile: null, leetcode_profile: null };
    }
    if (path === '/api/arxiv') return { ok: true, papers: [] };
    if (path === '/api/git/scan') return { ok: true, repos: [] };
    return { ok: true, cloud_mode: true };
  }

  async function handleCloudPost(url, body = {}) {
    const path = url.split('?')[0];
    const st = loadLocalState();
    const bumpHm = (n = 1) => {
      st.habit_heatmap = st.habit_heatmap || {};
      st.habit_heatmap[todayStr()] = Number(st.habit_heatmap[todayStr()] || 0) + n;
    };

    // --- Syllabus & FSRS ---
    if (path === '/api/syllabus/subject') {
      if (body.action === 'delete') {
        st.syllabus = (st.syllabus || []).filter((s) => s.id !== body.subject_id);
      } else {
        st.syllabus = st.syllabus || [];
        const sub = {
          id: newId('sub'), name: String(body.name || 'New Subject').trim(), code: String(body.code || 'SUB101').trim(),
          exam_weightage: Number(body.exam_weightage || 20), total_chapters: Math.max(1, Number(body.total_chapters || 10)),
          completed_chapters: Math.max(0, Number(body.completed_chapters || 0)), target_chapters_per_week: 1.5,
          confidence: 'Beginner', hours_studied: 0, topics: [],
        };
        st.syllabus.push(sub);
        st.college = st.college || { attendance: [] };
        st.college.attendance = st.college.attendance || [];
        st.college.attendance.push({ id: newId('att'), subject: sub.name, attended: 0, total: 0, min_pct: 75 });
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }

    if (path === '/api/syllabus/chapters') {
      const sub = (st.syllabus || []).find((s) => s.id === body.subject_id);
      if (sub) {
        sub.completed_chapters = Math.max(0, Number(body.completed_chapters || 0));
        if (body.total_chapters != null) sub.total_chapters = Math.max(1, Number(body.total_chapters));
        const rem = Math.max(0, sub.total_chapters - sub.completed_chapters);
        st.carryover_queue = (st.carryover_queue || []).filter((c) => c.subject !== sub.name || c.done);
        if (rem > 0) {
          st.carryover_queue.unshift({ id: newId('co'), title: `${sub.name}: Complete remaining ${rem}/${sub.total_chapters} chapter(s)`, subject: sub.name, done: false, created_date: todayStr() });
        }
        bumpHm(1);
        saveLocalState(st);
        return { ok: true, subject: sub.name, completed_chapters: sub.completed_chapters, total_chapters: sub.total_chapters, remaining_chapters: rem, dashboard: buildCloudDashboardPayload(st) };
      }
    }

    if (path === '/api/syllabus/topic') {
      const act = body.action || 'add';
      for (const sub of st.syllabus || []) {
        if (sub.id === body.subject_id || body.subject_id === '*') {
          if (act === 'delete') {
            sub.topics = (sub.topics || []).filter((t) => t.id !== body.topic_id);
          } else if (act === 'add') {
            const prereqs = String(body.prerequisites || '').split(',').map((x) => x.trim()).filter(Boolean);
            const resList = body.resource_url ? [{ type: body.resource_type || 'Link', label: body.resource_label || 'Resource', url: body.resource_url }] : [];
            sub.topics = sub.topics || [];
            sub.topics.push({
              id: newId('top'), title: String(body.title || 'Topic').trim(), chapter: Number(body.chapter || 1),
              status: body.status || 'not_started', mastery: body.mastery || 'Beginner', prerequisites: prereqs,
              last_studied: body.status === 'completed' ? todayStr() : '', next_reviews: body.status === 'completed' ? [offsetDate(1), offsetDate(7), offsetDate(30)] : [],
              resources: resList, notes: body.notes || '',
            });
          } else if (act === 'update') {
            for (const t of sub.topics || []) {
              if (t.id === body.topic_id) {
                if ('status' in body) t.status = body.status;
                if ('mastery' in body) t.mastery = body.mastery;
                if ('notes' in body) t.notes = body.notes;
                if (body.status === 'completed') { t.last_studied = todayStr(); t.next_reviews = [offsetDate(1), offsetDate(7), offsetDate(30)]; }
              }
            }
          }
        }
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }

    if (path === '/api/fsrs/review') {
      const tid = String(body.topic_id || '');
      const rating = Number(body.rating || 3);
      st.fsrs_cards = st.fsrs_cards || {};
      const cur = st.fsrs_cards[tid] || { stability: 2.0, reps: 0 };
      const mult = { 1: 0.45, 2: 1.2, 3: 2.2, 4: 3.2 }[rating] || 2.0;
      const nextS = Math.max(0.5, Math.round(Number(cur.stability || 2) * mult * 10) / 10);
      const nextDue = offsetDate(Math.max(1, Math.round(nextS)));
      st.fsrs_cards[tid] = { stability: nextS, reps: Number(cur.reps || 0) + 1, last_review: todayStr(), next_due: nextDue };
      bumpHm(1);
      saveLocalState(st);
      return { ok: true, card: st.fsrs_cards[tid], dashboard: buildCloudDashboardPayload(st) };
    }

    // --- Daily Plan, Check-In, Rebalance & Comeback ---
    if (path === '/api/plan/generate' || path === '/api/checkin') {
      const plan = generateCloudPlan(st, body.hours || st.daily_plan?.available_hours || 2.5, body.energy || st.daily_plan?.energy_mode || 'high', body.finished || '', body.stuck || body.raw_text || '');
      bumpHm(1);
      saveLocalState(st);
      return { ok: true, plan, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/plan/block') {
      const blocks = st.daily_plan?.blocks || [];
      if (body.action === 'delete') {
        st.daily_plan.blocks = blocks.filter((b) => b.id !== body.id);
        saveLocalState(st);
        return { ok: true, dashboard: buildCloudDashboardPayload(st) };
      }
      const nowSec = Date.now() / 1000;
      for (const b of blocks) {
        if (b.id === body.id) {
          if (body.reset) { b.started = false; b.started_epoch = null; b.elapsed_sec = 0; }
          if ('started' in body) {
            const want = Boolean(body.started);
            if (want && !b.started) { b.started = true; b.started_epoch = nowSec; }
            else if (!want && b.started) {
              if (b.started_epoch) b.elapsed_sec = Number(b.elapsed_sec || 0) + Math.max(0, Math.floor(nowSec - Number(b.started_epoch)));
              b.started = false; b.started_epoch = null;
            }
          }
          if ('completed' in body) {
            const wasDone = Boolean(b.completed);
            b.completed = Boolean(body.completed);
            if (b.completed) {
              b.started = false; b.started_epoch = null;
              if (!wasDone) { bumpHm(1); rewardCloudPet(st, 60, 30, `Finished '${b.title}'`, 200); }
            }
          }
        }
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }

    if (path === '/api/pet') {
      computeCloudPetLive(st);
      const p = st.pet;
      const act = body.action;
      if (act === 'rename') {
        if (body.name) p.name = String(body.name).slice(0, 20);
        if (body.style) p.style = body.style;
        p.last_reaction = `Online! I'm ${p.name} — synced 24/7 on your phone!`;
      } else if (act === 'poke') {
        p.mood = 'hyped';
        p.last_reaction = `⚡ Ready for a quick 25m sprint, Smit?`;
      } else if (act === 'bored_spark') {
        const sparks = [
          { title: '10-Min Speed Sprint', action: 'Do just 10 focused minutes on your #1 item — no perfection!' },
          { title: '2-Min Feynman Explain', action: 'Explain your last studied concept out loud in 4 simple sentences.' },
          { title: 'Rapid Debate Spark', action: 'Tap Jarvis -> Debate mode for a 3-min English debate!' },
        ];
        const sp = sparks[Math.floor(Math.random() * sparks.length)];
        p.last_reaction = `🎲 ${sp.title}: ${sp.action}`;
        saveLocalState(st);
        return { ok: true, spark: sp, dashboard: buildCloudDashboardPayload(st) };
      } else if (act === 'add_boss') {
        const hp = Math.max(200, Number(body.max_hp || 1000));
        p.bosses = p.bosses || [];
        p.bosses.unshift({ id: newId('boss'), title: String(body.title || 'Boss'), max_hp: hp, hp, defeated: false });
        p.last_reaction = `⚔️ Boss spawned: ${body.title} (${hp} HP)!`;
      } else if (act === 'attack_boss') {
        const b = (p.bosses || []).find((x) => x.id === body.id && !x.defeated);
        if (b) {
          b.hp = Math.max(0, b.hp - Number(body.damage || 150));
          if (b.hp === 0) { b.defeated = true; rewardCloudPet(st, 250, 120, `Defeated ${b.title}`); }
          else rewardCloudPet(st, 25, 10, `Hit ${b.title}`);
        }
      } else if (act === 'delete_boss') {
        p.bosses = (p.bosses || []).filter((x) => x.id !== body.id);
      } else if (act === 'buy_skin') {
        const catalog = computeCloudPetLive(st).skins_catalog;
        const sk = catalog.find((s) => s.id === body.skin_id);
        if (sk) {
          p.unlocked_skins = p.unlocked_skins || ['default'];
          if (!p.unlocked_skins.includes(sk.id)) {
            if (Number(p.coins || 0) < sk.cost) return { ok: false, error: `Need ${sk.cost} Coins (you have ${p.coins || 0})` };
            p.coins -= sk.cost;
            p.unlocked_skins.push(sk.id);
          }
          p.equipped_skin = sk.id;
          p.last_reaction = `✨ Equipped ${sk.name}!`;
        }
      } else if (act === 'strategize') {
        const goal = String(body.goal || '').trim();
        let addedCount = 0;
        if (goal && body.add_to_plan) addedCount = appendCloudUserPlanBlocks(st, goal).length;
        const ai = await askCloudAI(`You are ${p.name}, Smit's energetic AI Study Pet. Give a crisp 3-line fun strategy.`, goal || 'Give me a fun high-energy study strategy right now!');
        p.last_reaction = (ai.text || 'Hit a 25m sprint on your top item right now!').slice(0, 260);
        saveLocalState(st);
        return { ok: true, added_blocks: addedCount, strategy: p.last_reaction, dashboard: buildCloudDashboardPayload(st) };
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/plan/rollover') {
      let added = 0;
      st.carryover_queue = st.carryover_queue || [];
      for (const b of st.daily_plan?.blocks || []) {
        if (b.energy !== 'rest' && !b.completed) {
          st.carryover_queue.unshift({ id: newId('co'), title: `[Carryover] ${b.title}`, subject: b.subject || 'General', done: false, created_date: todayStr() });
          added++;
        }
      }
      saveLocalState(st);
      return { ok: true, added, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/plan/rebalance') {
      const lost = Number(body.lost_hours || 1.5);
      const nextH = Math.max(0.5, Number(st.daily_plan?.available_hours || 2.5) - lost);
      generateCloudPlan(st, nextH, st.daily_plan?.energy_mode || 'medium');
      saveLocalState(st);
      return { ok: true, deferred_count: 1, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/plan/comeback') {
      st.daily_plan = {
        date: todayStr(), energy_mode: 'low', available_hours: 0.5,
        summary: '30-Min Guilt-Free Comeback Protocol — protect your streak with zero overwhelm!',
        blocks: [
          { id: newId('blk'), label: 'Comeback Sprint 1', subject: st.syllabus?.[0]?.name || 'Core', duration_min: 15, energy: 'low', title: 'Review 1 key concept or solve 1 easy problem', started: false, completed: false },
          { id: newId('blk'), label: 'Comeback Sprint 2', subject: 'Recall', duration_min: 15, energy: 'low', title: 'Complete 3 flashcards & plan tomorrow', started: false, completed: false },
        ],
      };
      saveLocalState(st);
      return { ok: true, plan: st.daily_plan, dashboard: buildCloudDashboardPayload(st) };
    }

    // --- Tasks, Deadlines, Habits, Calibration, Notes ---
    if (path === '/api/tasks') {
      st.tasks = st.tasks || [];
      if (body.action === 'add') st.tasks.unshift({ id: newId('tsk'), title: String(body.title || '').trim(), category: body.category || 'Study', subject: body.subject || 'General', energy: body.energy || 'medium', due_date: body.due_date || todayStr(), started: false, done: false });
      else if (body.action === 'toggle') {
        for (const t of st.tasks) if (t.id === body.id) { if ('started' in body) t.started = Boolean(body.started); if ('done' in body) { t.done = Boolean(body.done); if (t.done) bumpHm(1); } }
      } else if (body.action === 'complete_carryover') {
        for (const c of st.carryover_queue || []) if (c.id === body.id) c.done = !c.done;
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/deadlines') {
      st.deadlines = st.deadlines || [];
      if (body.action === 'add') {
        const due = body.due_date || offsetDate(7);
        st.deadlines.push({
          id: newId('dl'), title: String(body.title || 'Deadline').trim(), subject: body.subject || 'General',
          category: body.category || 'Assignment', due_date: due, weightage: Number(body.weightage || 20), completed: false,
          milestones: [
            { id: newId('ms'), label: 'Outline & setup', due: offsetDate(Math.max(1, Math.floor(daysUntil(due) * 0.3))), done: false },
            { id: newId('ms'), label: 'Core implementation / study', due: offsetDate(Math.max(1, Math.floor(daysUntil(due) * 0.7))), done: false },
            { id: newId('ms'), label: 'Final buffer check & submit', due: offsetDate(Math.max(0, daysUntil(due) - 1)), done: false },
          ],
        });
      } else if (body.action === 'toggle_done') {
        for (const d of st.deadlines) if (d.id === body.id) d.completed = !d.completed;
      } else if (body.action === 'toggle_milestone') {
        for (const d of st.deadlines) if (d.id === body.deadline_id) for (const m of d.milestones || []) if (m.id === body.milestone_id) m.done = !m.done;
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/habits') {
      if (body.action === 'toggle_micro') {
        for (const h of st.micro_habits || []) if (h.id === body.id) { h.done_today = !h.done_today; h.streak = Number(h.streak || 0) + (h.done_today ? 1 : -1); }
      } else if (body.action === 'add_micro') {
        st.micro_habits = st.micro_habits || [];
        st.micro_habits.push({ id: newId('mh'), trigger: body.trigger || '', action: body.habit_action || '', streak: 0, done_today: false });
      } else if (body.action === 'log_sleep') {
        st.sleep_logs = st.sleep_logs || [];
        st.sleep_logs.unshift({ date: todayStr(), hours: Number(body.hours || 7.5), wake_time: body.wake_time || '07:00', quality: Number(body.quality || 4) });
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/calibration') {
      st.confidence_calibration = st.confidence_calibration || [];
      const gap = Number(body.predicted_pct || 70) - Number(body.actual_pct || 70);
      st.confidence_calibration.unshift({ date: todayStr(), subject: body.subject || 'General', predicted_pct: Number(body.predicted_pct || 70), actual_pct: Number(body.actual_pct || 70), gap });
      saveLocalState(st);
      return { ok: true, gap, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/notes') {
      st.notes_vault = st.notes_vault || [];
      st.notes_vault.unshift({ id: newId('note'), title: body.title || 'Note', subject: body.subject || 'General', content: body.content || '', created_at: nowIso() });
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/rag/query') {
      const q = String(body.query || '').toLowerCase();
      const notes = st.notes_vault || [];
      const hits = notes.filter((n) => (`${n.title} ${n.content}`).toLowerCase().includes(q.split(' ')[0] || '')).slice(0, 4);
      const ctx = hits.map((h) => `[${h.title}] ${h.content.slice(0, 600)}`).join('\n\n');
      const ai = await askCloudAI('Answer grounded strictly in the student notes below.', `Question: ${body.query}\n\nNotes:\n${ctx || '(No matching saved notes yet — answer helpfully and remind student to add notes.)'}`);
      return { ok: true, hits, answer: ai.text };
    }

    // --- Coding, DSA Sheets, Sandbox Runner & Big-O ---
    if (path === '/api/coding') {
      st.coding_tracker = st.coding_tracker || { streak_days: 0, problems: [], bug_journal: [] };
      if (body.action === 'add_problem') {
        st.coding_tracker.problems.unshift({ id: newId('prb'), title: String(body.title || '').trim(), platform: body.platform || 'LeetCode', topic: body.topic || 'DSA', difficulty: body.difficulty || 'Medium', time_min: Number(body.time_min || 25), date: todayStr() });
        if (st.coding_tracker.last_problem_date !== todayStr()) { st.coding_tracker.streak_days = Number(st.coding_tracker.streak_days || 0) + 1; st.coding_tracker.last_problem_date = todayStr(); }
        bumpHm(2);
      } else if (body.action === 'add_bug') {
        st.coding_tracker.bug_journal.unshift({ id: newId('bug'), title: String(body.title || '').trim(), language: body.language || 'Python', topic: body.topic || 'Logic', root_cause: body.root_cause || '', fix_lesson: body.fix_lesson || '', date: todayStr() });
      } else if (body.action === 'set_handles') {
        for (const k of ['codeforces_handle', 'leetcode_username', 'github_username']) if (k in body) st.profile[k] = body[k];
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/dsa_sheet') {
      if (body.action === 'toggle') {
        for (const i of st.dsa_sheets?.[body.sheet] || []) if (i.id === body.id) { i.done = !i.done; if (i.done) bumpHm(1); }
      } else if (body.action === 'schedule_dsa_srs') {
        st.dsa_srs_queue = st.dsa_srs_queue || [];
        st.dsa_srs_queue.unshift({ id: newId('dsrs'), title: body.title || '', platform: body.platform || 'LeetCode', topic: body.topic || 'DSA', next_review: offsetDate(3), stage: 'Day 3' });
      } else if (body.action === 'complete_dsa_srs') {
        for (const q of st.dsa_srs_queue || []) if (q.id === body.id) { q.stage = q.stage === 'Day 3' ? 'Day 10' : 'Mastered'; q.next_review = offsetDate(10); }
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/code/run' || path === '/api/code/bigo') {
      const prompt = path === '/api/code/bigo'
        ? `Analyze the exact empirical & theoretical Time and Space Big-O complexity of this code:\n\`\`\`${body.language || 'python'}\n${body.code}\n\`\`\``
        : `Simulate running this ${body.language || 'python'} code${body.trace ? ' with a line-by-line variable trace' : ''} on stdin "${body.stdin || ''}" and show exact stdout & any errors:\n\`\`\`\n${body.code}\n\`\`\``;
      const ai = await askCloudAI('You are a precise code execution simulator & Big-O analyzer.', prompt, { temperature: 0.1 });
      if (path === '/api/code/bigo') return { ok: ai.ok, estimated_bigo: ai.text, timings: [] };
      return { ok: ai.ok, stdout: ai.text, stderr: '', runtime_ms: 0 };
    }

    // --- College, Career, Work, War-Room, Portfolio, CSV ---
    if (path === '/api/college') {
      st.college = st.college || { attendance: [], timetable: [], group_projects: [] };
      if (body.action === 'attend') {
        for (const a of st.college.attendance || []) if (a.id === body.id) { a.total = Number(a.total || 0) + 1; if (body.present) a.attended = Number(a.attended || 0) + 1; }
      } else if (body.action === 'update_cgpa') {
        st.college.current_cgpa = Number(body.current_cgpa || 0); st.college.target_cgpa = Number(body.target_cgpa || 9.2);
      } else if (body.action === 'add_timetable') {
        st.college.timetable = st.college.timetable || [];
        st.college.timetable.push({ id: newId('tt'), day: body.day || 'Mon', start: body.start || '09:00', end: body.end || '10:00', label: body.label || 'Class' });
      } else if (body.action === 'delete_timetable') {
        st.college.timetable = (st.college.timetable || []).filter((x) => x.id !== body.id);
      } else if (body.action === 'add_group_task') {
        st.college.group_projects = st.college.group_projects || [];
        st.college.group_projects.unshift({ id: newId('gp'), project: body.project || '', teammate: body.teammate || '', task: body.task || '', due: body.due || offsetDate(5), status: 'In Progress' });
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/career') {
      st.career_os = st.career_os || { cashflow: [], internship_crm: [], startup_kpis: {}, english_coach: { vocab_srs: [] } };
      if (body.action === 'add_cashflow') st.career_os.cashflow.unshift({ id: newId('cf'), date: todayStr(), type: body.type || 'income', category: body.category || 'Consultant', amount_usd: Number(body.amount_usd || 0), note: body.note || '' });
      else if (body.action === 'add_crm') st.career_os.internship_crm.unshift({ id: newId('crm'), company: body.company || '', role: body.role || 'AI/ML Intern', stage: body.stage || 'Shortlisted', followup_date: offsetDate(7) });
      else if (body.action === 'move_crm') {
        const stages = ['Shortlisted', 'Applied', 'OA', 'Interview', 'Offer'];
        for (const c of st.career_os.internship_crm || []) if (c.id === body.id) c.stage = stages[(stages.indexOf(c.stage) + 1) % stages.length];
      } else if (body.action === 'update_startup_kpis') {
        Object.assign(st.career_os.startup_kpis, body);
      } else if (body.action === 'add_vocab') {
        st.career_os.english_coach.vocab_srs.unshift({ id: newId('v'), word: body.word || '', meaning: body.meaning || '', example: body.example || '', mastered: false });
      } else if (body.action === 'toggle_vocab') {
        for (const v of st.career_os.english_coach?.vocab_srs || []) if (v.id === body.id) v.mastered = !v.mastered;
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/warroom') {
      st.hackathon_warroom = st.hackathon_warroom || { checklist: [] };
      if (body.action === 'toggle_item') for (const c of st.hackathon_warroom.checklist || []) if (c.id === body.id) c.done = !c.done;
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/portfolio') {
      st.ml_portfolio = st.ml_portfolio || { experiments: [], papers: [] };
      if (body.action === 'add_experiment') {
        st.ml_portfolio.experiments.unshift({ id: newId('exp'), title: body.title || '', dataset: body.dataset || '', stage: 'Completed', metric_label: body.metric_label || 'Accuracy', metric_value: body.metric_value || '—', what_worked: body.what_worked || '', what_failed: body.what_failed || '', date: todayStr() });
        bumpHm(2);
      } else if (body.action === 'log_github_push') {
        st.ml_portfolio.github_last_push = todayStr();
        st.ml_portfolio.commits_this_week = Number(st.ml_portfolio.commits_this_week || 0) + 1;
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/work') {
      st.work_ventures = st.work_ventures || { consultant: { remaining_today: [] }, internships: [], startups: [] };
      if (body.action === 'update_consultant') {
        if (body.add_task) st.work_ventures.consultant.remaining_today.push({ id: newId('wq'), title: body.add_task, done: false });
        if (body.toggle_task_id) for (const t of st.work_ventures.consultant.remaining_today || []) if (t.id === body.toggle_task_id) t.done = !t.done;
      } else if (body.action === 'start_consultant_engine') {
        return { ok: false, message: 'Quant Studio engine runs on your MacBook (port 8787) when awake.' };
      }
      saveLocalState(st);
      return { ok: true, dashboard: buildCloudDashboardPayload(st) };
    }
    if (path === '/api/csv/inspect') {
      const lines = String(body.csv || '').trim().split(/\r?\n/);
      const cols = (lines[0] || '').split(',').map((s) => s.trim());
      return { ok: true, filename: body.filename || 'dataset.csv', rows: Math.max(0, lines.length - 1), columns: cols.length, column_names: cols, missing_cells: 0 };
    }

    // --- Focus Shield & Phone App Events ---
    if (path === '/api/focus' || path === '/api/phone/app_event') {
      st.focus_shield = st.focus_shield || { active: true, rules: [], alerts_log: [] };
      let event = null;
      if (path === '/api/phone/app_event') {
        const appN = String(body.app || '').trim();
        const mins = Number(body.minutes || 0);
        st.screen_time = st.screen_time || { productive_min: 0, distraction_min: 0, phone_apps_min: {}, last_date: todayStr() };
        st.screen_time.phone_apps_min = st.screen_time.phone_apps_min || {};
        if (appN) st.screen_time.phone_apps_min[appN] = Math.max(Number(st.screen_time.phone_apps_min[appN] || 0), mins);
      } else if (body.action === 'log_pomodoro') {
        const dur = Number(body.duration_min || 50);
        st.analytics = st.analytics || { pomodoro_sessions: [], weekly_actual_hours: 0 };
        st.analytics.pomodoro_sessions.unshift({ id: newId('pom'), subject: body.subject || 'Deep Work', duration_min: dur, distractions: Number(body.distractions || 0), hour: new Date().getHours(), date: todayStr() });
        st.analytics.weekly_actual_hours = Math.round((Number(st.analytics.weekly_actual_hours || 0) + dur / 60) * 100) / 100;
        st.screen_time = st.screen_time || { productive_min: 0, distraction_min: 0 };
        st.screen_time.productive_min = Number(st.screen_time.productive_min || 0) + dur;
        bumpHm(2);
      } else if (body.action === 'tick') {
        const rule = (st.focus_shield.rules || []).find((r) => r.id === body.id);
        if (rule) {
          rule.used_sec = Number(rule.used_sec || 0) + Number(body.delta_sec || 300);
          if (rule.used_sec >= (rule.limit_min + rule.grace_min) * 60) { rule.paused_for_day = true; event = { type: 'paused', message: `${rule.app_name} is PAUSED FOR THE DAY!` }; }
          else if (rule.used_sec >= rule.limit_min * 60 && !rule.warned) { rule.warned = true; event = { type: 'warning', message: `1-Time Warning: ${rule.app_name} reached ${rule.limit_min}m!` }; }
        }
      } else if (body.action === 'reset_rule') {
        const rule = (st.focus_shield.rules || []).find((r) => r.id === body.id);
        if (rule) Object.assign(rule, { used_sec: 0, warned: false, paused_for_day: false, active_timer: false });
      } else if (body.action === 'toggle_timer') {
        const rule = (st.focus_shield.rules || []).find((r) => r.id === body.id);
        if (rule && !rule.paused_for_day) rule.active_timer = !rule.active_timer;
      } else if (body.action === 'add_rule') {
        st.focus_shield.rules.push({ id: newId('fs'), app_name: body.app_name || 'App', match_patterns: [String(body.app_name || 'app').toLowerCase()], limit_min: Number(body.limit_min || 10), grace_min: Number(body.grace_min || 5), used_sec: 0, warned: false, paused_for_day: false, active_timer: false });
      }
      saveLocalState(st);
      return { ok: true, event, dashboard: buildCloudDashboardPayload(st) };
    }

    // --- ALL AI Specialist Tools (Work 24/7 via Free Gemini / Groq on Android!) ---
    if (path === '/api/web_search') return { ok: true, results: await cloudLiveWebSearch(body.query, body.max_results || 5) };
    if (path === '/api/ai/quiz') {
      const ai = await askCloudAI('Return ONLY valid JSON: {"title":"...","questions":[{"q":"...","type":"MCQ","options":["A) ...","B) ...","C) ...","D) ..."],"answer_index":0,"explanation":"..."}]}', `Subject: ${body.subject}\nCreate ${body.count || 5} sharp active recall questions from:\n${String(body.notes || '').slice(0, 4000)}`);
      const parsed = extractJsonBlock(ai.text);
      return parsed?.questions?.length ? { ok: true, model: ai.model, quiz: parsed } : { ok: false, error: ai.text };
    }
    if (path === '/api/ai/viva') {
      const ai = await askCloudAI('Return ONLY valid JSON: {"exam_title":"...","questions":[{"question":"...","focus":"Loop/Pointer/Complexity","ideal_answer":"...","probing_followup":"..."}]}', `Language: ${body.language}\nCreate 5 rapid-fire oral Viva questions on:\n${String(body.code || '').slice(0, 4000)}`);
      const parsed = extractJsonBlock(ai.text);
      return parsed?.questions?.length ? { ok: true, model: ai.model, viva: parsed } : { ok: false, error: ai.text };
    }
    if (path === '/api/ai/viva_grade') {
      const ai = await askCloudAI('Grade this student oral viva answer from 0-10 with sharp feedback & exact missing points.', `Q: ${body.question}\nIdeal: ${body.ideal_answer}\nStudent: ${body.student_answer}`);
      return { ok: ai.ok, text: ai.text };
    }
    if (path === '/api/ai/code_review') {
      const ai = await askCloudAI('Strict Socratic Code Reviewer: Analyze Big-O Time/Space, edge-case bugs, and cleaner logic WITHOUT giving copy-paste answers.', `Lang: ${body.language}\nGoal: ${body.problem}\nCode:\n${body.code}`);
      return { ok: ai.ok, text: ai.text, model: ai.model };
    }
    if (path === '/api/ai/feynman') {
      const ai = await askCloudAI('Feynman Technique Examiner: Praise clarity, expose exact logical gaps, ask 1 probing follow-up, and score X/10.', `Concept: ${body.concept}\nExplanation:\n${body.explanation}`);
      return { ok: ai.ok, text: ai.text, model: ai.model };
    }
    if (path === '/api/ai/lab_format') {
      const ai = await askCloudAI('Format into a crisp engineering Lab Record with headings: ## Aim, ## Algorithm, ## Source Code, ## Terminal Output, ## Observations & Complexity, ## Result.', `Title: ${body.title}\nCode:\n${body.code}\nOutput:\n${body.output}\nNotes:\n${body.observations}`);
      return { ok: ai.ok, markdown: ai.text, model: ai.model };
    }
    if (path === '/api/ai/paper') {
      const ai = await askCloudAI('Explain this ML paper in crystal-clear Plain English: 1) Big Idea in 3 sentences, 2) Intuition, 3) 1st-Year Math Prerequisites, 4) 15-Min Mini-Experiment.', `Title: ${body.title}\nText:\n${body.text}`);
      return { ok: ai.ok, markdown: ai.text, model: ai.model };
    }
    if (path === '/api/ai/vision') {
      const ai = await askCloudAI('You are an expert Math, CS & Engineering visual solver. Solve step-by-step clearly.', body.prompt || 'Solve and explain this image clearly.', { imageB64: body.image });
      return { ok: ai.ok, text: ai.text, model: ai.model };
    }
    if (path === '/api/ai/council') {
      const topic = String(body.topic || '');
      const [a1, a2, a3] = await Promise.all([
        askCloudAI('You are the Academic Strategist on Smit\'s Boardroom Council. Give sharp 4-line strategic advice.', topic),
        askCloudAI('You are the Pragmatic Principal Engineer on Smit\'s Boardroom Council. Focus on execution & ROI in 4 lines.', topic),
        askCloudAI('You are the Devil\'s Advocate on Smit\'s Boardroom Council. Expose risks and blind spots in 4 lines.', topic),
      ]);
      const syn = await askCloudAI('Synthesize these 3 council perspectives into 1 decisive final action plan.', `Topic: ${topic}\n1) ${a1.text}\n2) ${a2.text}\n3) ${a3.text}`);
      return {
        ok: a1.ok,
        topic,
        agents: [
          { role: 'Academic Strategist', opinion: a1.text },
          { role: 'Principal Engineer', opinion: a2.text },
          { role: "Devil's Advocate", opinion: a3.text },
        ],
        verdict: syn.text,
      };
    }
    if (path === '/api/ai/cheatsheet') {
      const ai = await askCloudAI('Create a crisp 1-page LaTeX ($...$) Formula & Syntax Cheat Sheet ready for exam revision.', `Subject: ${body.subject}\nTopics: ${body.topics}`);
      return { ok: ai.ok, markdown: ai.text };
    }
    if (path === '/api/ai/flowchart') {
      const ai = await askCloudAI('Output ONLY a valid Mermaid `flowchart TD` block representing this code logic (no prose).', String(body.code || ''));
      const clean = ai.text.replace(/```(?:mermaid)?/g, '').trim();
      return { ok: ai.ok, mermaid: clean };
    }
    if (path === '/api/ai/pitch') {
      const words = String(body.transcript || '').trim().split(/\s+/).filter(Boolean).length;
      const wpm = Math.round((words / Math.max(10, Number(body.duration_sec || 60))) * 60);
      const ai = await askCloudAI('Critique this pitch transcript: clarity, hook strength, filler words, and 2 sharp upgrades.', `WPM: ${wpm}\nTranscript: ${body.transcript}`);
      return { ok: true, wpm, feedback: ai.text };
    }
    if (path === '/api/ai/citation') {
      const { author = 'Author', title = 'Title', year = '2026', source = 'Source', url: u = '' } = body;
      return { ok: true, ieee: `${author}, "${title}," ${source}, ${year}. ${u}`, apa: `${author} (${year}). ${title}. ${source}. ${u}` };
    }
    if (path === '/api/ai/tool') {
      const ai = await askCloudAI(`You are Smit's Study OS Specialist Tool (${body.tool}). Provide high-signal structured output.`, JSON.stringify(body).slice(0, 3500));
      return { ok: ai.ok, text: ai.text };
    }
    if (path === '/api/analytics/reality_check') return { ok: true, reality: buildCloudDashboardPayload(st).computed.weekly_reality, dashboard: buildCloudDashboardPayload(st) };
    if (path === '/api/memory/add') { st.episodic_memory = st.episodic_memory || []; st.episodic_memory.unshift({ id: newId('mem'), fact: String(body.fact || '').trim(), category: body.category || 'manual', ts: nowIso() }); saveLocalState(st); return { ok: true, dashboard: buildCloudDashboardPayload(st) }; }
    if (path === '/api/profile') { Object.assign(st.profile || {}, body); saveLocalState(st); return { ok: true, dashboard: buildCloudDashboardPayload(st) }; }
    if (path === '/api/state/import') { saveLocalState(body); return { ok: true, dashboard: buildCloudDashboardPayload(body) }; }
    if (path === '/api/skills') {
      const dp = st.daily_plan?.blocks || [];
      const done = dp.filter((b) => b.completed).length;
      return { ok: true, output: { summary: `Skill '${body.id}': ${done}/${dp.length} blocks done today, ${st.syllabus?.length || 0} subjects tracked.` } };
    }

    return { ok: true, cloud_mode: true, dashboard: buildCloudDashboardPayload(st) };
  }

  /* ========================================================================
     6. Streaming Chat + Live Web Citations + Deep-Think in Cloud Mode!
     ======================================================================== */
  async function streamCloudChat({ message, mode, history, webSearch = false, deepThink = false, onMeta, onThinking, onToken, onDone }) {
    const st = loadLocalState();
    const actions = [];
    if (/(?:clear|reset|remove|delete|wipe)\s+(?:my\s+|today'?s?\s+)?(?:plan|schedule|blocks)/i.test(message)) {
      st.daily_plan = { date: todayStr(), energy_mode: 'high', available_hours: 3.5, summary: 'Clean slate — tell Jarvis your plan and it will keep adding your items.', blocks: [] };
      saveLocalState(st);
      actions.push("Cleared today's plan");
    } else if (/(?:add\s+to\s+(?:my\s+)?plan|my\s+plan|today\s+i\s+(?:want\s+to|will|need\s+to|plan\s+to|'ll)|i\s+(?:want\s+to|will|need\s+to|plan\s+to)\s+(?:complete|finish|study|do|watch|revise|build|code|learn|read|solve|practice))/i.test(message)) {
      const added = appendCloudUserPlanBlocks(st, message);
      if (added.length) {
        saveLocalState(st);
        actions.push(`Added to today's plan: ${added.map((b) => b.title).join(', ')}`);
      }
    } else {
      const mTask = message.match(/(?:add task|remind me to|todo:)\s+(.{3,120})/i);
      if (mTask) {
        await handleCloudPost('/api/tasks', { action: 'add', title: mTask[1].trim() });
        actions.push(`Added task: ${mTask[1].trim()}`);
      }
    }

    const sources = webSearch ? await cloudLiveWebSearch(message, 5) : [];
    const webCtx = sources.length ? '\n\n[LIVE WEB SOURCES — CITE INLINE AS [1], [2]]:\n' + sources.map((s, i) => `[${i + 1}] ${s.title} (${s.url}): ${s.snippet}`).join('\n') : '';
    const blocks = (st.daily_plan?.blocks || []).filter((b) => !b.completed && b.energy !== 'rest').map((b) => `${b.label}: ${b.title}`);
    const subs = (st.syllabus || []).map((s) => `${s.name} (${s.completed_chapters}/${s.total_chapters} ch)`);
    const thinkNote = deepThink ? '\nFirst write a brief <think>step-by-step reasoning</think> section, then your crisp final answer.' : '';
    const sysPrompt = `You are Jarvis inside Smit's Study OS (24/7 Android Cloud Mode). Mode: ${mode}. Be sharp, concise, and helpful.\nSTRICT USER-DRIVEN PLAN RULE: Always accept and confirm whatever plan Smit gives you. NEVER refuse, lecture him, or invent fake Math/Python/DSA subjects or backlogs.\nSubjects: ${subs.join(', ') || 'None yet'}\nToday's Plan: ${blocks.join(' | ') || 'Clean slate (empty)'}\nCarryover: ${(st.carryover_queue || []).filter((c) => !c.done).map((c) => c.title).join('; ') || 'None'}${actions.length ? `\n[JUST EXECUTED]: ${actions.join('; ')}` : ''}${webCtx}${thinkNote}`;

    const ai = await askCloudAI(sysPrompt, message, { history });
    if (onMeta) onMeta({ model: ai.model, actions, sources });

    let finalReply = ai.text || '';
    const tm = finalReply.match(/<think>([\s\S]*?)<\/think>/i);
    if (tm) {
      if (onThinking) onThinking(tm[1].trim());
      finalReply = finalReply.replace(/<think>[\s\S]*?<\/think>/i, '').trim();
    }
    if (onToken) onToken(finalReply);
    if (ai.ok) {
      st.chat_history = st.chat_history || [];
      st.chat_history.push({ role: 'user', content: message, ts: nowIso() }, { role: 'assistant', content: finalReply, model: ai.model, sources, ts: nowIso() });
      st.chat_history = st.chat_history.slice(-30);
      saveLocalState(st);
    }
    if (onDone) await onDone({ model: ai.model, actions });
  }

  async function syncNativeAndroidUsage(apiPostFn) {
    const plugin = window.Capacitor?.Plugins?.AndroidFocusShield;
    if (!plugin) return null;
    try {
      const perm = await plugin.hasUsagePermission();
      if (!perm?.granted) return { permissionNeeded: true };
      const usage = await plugin.getDailyAppUsage();
      for (const [appName, minutes] of Object.entries(usage?.apps || {})) {
        if (minutes > 0) await apiPostFn('/api/phone/app_event', { app: appName, event: 'usage_sync', minutes });
      }
      return { synced: true };
    } catch { return null; }
  }

  window.AetherCloud = {
    state: C,
    isCloudMode: () => C.mode === 'cloud',
    detectRuntimeMode,
    initFirebaseClient,
    getFirebaseConfig,
    saveFirebaseConfigLocal,
    getCloudAiConfig,
    saveCloudAiConfig,
    getGithubSyncConfig,
    saveGithubSyncConfig,
    getPairedMacInfo,
    pullStateFromGithub,
    pushStateToGithub,
    handleCloudGet,
    handleCloudPost,
    streamCloudChat,
    syncNativeAndroidUsage,
    pushNow: async () => (getGithubSyncConfig().token ? pullStateFromGithub(true) : false),
  };
})();
