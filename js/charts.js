/**
 * AETHER // J.A.R.V.I.S. STUDIO v4.0 — Interactive Chart.js 4.4 & Glowing SVG Visualization Engine
 * Renders real, smooth, interactive charts across Overview, Syllabus, Coding, Focus, Work & Analytics.
 */

window.AetherCharts = (function () {
  const instances = new Map();

  function destroyAll() {
    for (const ch of instances.values()) {
      try { ch.destroy(); } catch {}
    }
    instances.clear();
  }

  function themeColors() {
    const cs = getComputedStyle(document.documentElement);
    const a1 = cs.getPropertyValue('--accent').trim() || '#8B5CF6';
    const a1rgb = cs.getPropertyValue('--accent-rgb').trim() || '139, 92, 246';
    const a2 = cs.getPropertyValue('--accent-2').trim() || '#38BDF8';
    const a2rgb = cs.getPropertyValue('--accent-2-rgb').trim() || '56, 189, 248';
    return { a1, a1rgb, a2, a2rgb, good: '#10B981', warn: '#F59E0B', bad: '#F43F5E', grid: 'rgba(255,255,255,0.06)', tick: '#71717A' };
  }

  function createChart(id, canvas, config) {
    if (!canvas || typeof window.Chart === 'undefined') return null;
    if (instances.has(id)) {
      try { instances.get(id).destroy(); } catch {}
    }
    const ch = new window.Chart(canvas.getContext('2d'), config);
    instances.set(id, ch);
    return ch;
  }

  /* ------------------------------------------------------------------------
     1. Apple Fitness+ Style 3-Ring Concentric Activity SVG
     ------------------------------------------------------------------------ */
  function buildActivityRingsSVG(planPct, syllabusPct, focusPct) {
    const rings = [
      { r: 54, pct: Math.min(100, Math.max(0, planPct)), col: 'var(--accent)' },
      { r: 41, pct: Math.min(100, Math.max(0, syllabusPct)), col: 'var(--accent-2)' },
      { r: 28, pct: Math.min(100, Math.max(0, focusPct)), col: '#10B981' },
    ];
    return `
      <svg viewBox="0 0 132 132" width="128" height="128" style="flex-shrink:0;overflow:visible;">
        ${rings.map((rg) => {
          const c = 2 * Math.PI * rg.r;
          const off = c * (1 - rg.pct / 100);
          return `
            <circle cx="66" cy="66" r="${rg.r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="9" />
            ${rg.pct > 0 ? `<circle cx="66" cy="66" r="${rg.r}" fill="none" stroke="${rg.col}" stroke-width="9" stroke-linecap="round"
              stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
              transform="rotate(-90 66 66)" style="filter:drop-shadow(0 0 6px ${rg.col});transition:stroke-dashoffset 600ms cubic-bezier(0.22,1,0.36,1);" />` : ''}
          `;
        }).join('')}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Glowing Chapter Progress Donut Ring SVG
     ------------------------------------------------------------------------ */
  function buildChapterDonutSVG(done, total, color = 'var(--accent)') {
    const pct = Math.round((done / Math.max(1, total)) * 100);
    const r = 30;
    const c = 2 * Math.PI * r;
    const off = c * (1 - pct / 100);
    return `
      <div class="donut-svg-wrap">
        <svg viewBox="0 0 76 76" width="76" height="76">
          <circle cx="38" cy="38" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6.5" />
          <circle cx="38" cy="38" r="${r}" fill="none" stroke="${color}" stroke-width="6.5" stroke-linecap="round"
            stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"
            transform="rotate(-90 38 38)" style="transition:stroke-dashoffset 500ms ease;" />
        </svg>
        <div class="donut-center">${done}/${total}</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. 7-Day Study Velocity Area Chart (Planned vs Actual Hours)
     ------------------------------------------------------------------------ */
  function mountStudyVelocityChart(canvas, data) {
    if (!canvas) return;
    const c = themeColors();
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 210);
    grad.addColorStop(0, `rgba(${c.a1rgb}, 0.38)`);
    grad.addColorStop(1, `rgba(${c.a1rgb}, 0.01)`);

    // 100% REAL logged Study / Pomodoro timer sessions ONLY (never passive background app time!)
    const poms = data.state.analytics?.pomodoro_sessions || [];
    const minsByDate = {};
    for (const p of poms) {
      const k = (p.date || '').slice(0, 10);
      minsByDate[k] = (minsByDate[k] || 0) + Number(p.duration_min || 0);
    }
    const targetDaily = Number(data.state.profile?.daily_free_hours || 3.0);
    const labels = [];
    const actual = [];
    const planned = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      labels.push(d.toLocaleDateString([], { weekday: 'short' }));
      const totalM = minsByDate[iso] || 0;
      actual.push(Number((totalM / 60).toFixed(2)));
      planned.push(targetDaily);
    }

    createChart('velocity', canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Actual Study (hrs)',
            data: actual,
            borderColor: c.a1,
            backgroundColor: grad,
            fill: true,
            tension: 0.42,
            borderWidth: 2.5,
            pointRadius: 3.5,
            pointBackgroundColor: c.a1,
            pointHoverRadius: 6,
          },
          {
            label: 'Daily Target (hrs)',
            data: planned,
            borderColor: 'rgba(255,255,255,0.28)',
            borderDash: [5, 5],
            fill: false,
            tension: 0,
            borderWidth: 1.5,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { labels: { color: '#A1A1AA', boxWidth: 10, font: { family: 'Plus Jakarta Sans', size: 11 } } },
          tooltip: { backgroundColor: '#18181F', borderColor: 'rgba(255,255,255,0.12)', borderWidth: 1, titleColor: '#F4F4F6', bodyColor: '#D4D4D8' },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.tick, font: { size: 11 } } },
          y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.tick, font: { size: 11 }, callback: (v) => `${v}h` } },
        },
      },
    });
  }

  /* ------------------------------------------------------------------------
     4. Subject Mastery Radar / Bar Chart
     ------------------------------------------------------------------------ */
  function mountSubjectChart(canvas, data, mode = 'bar') {
    if (!canvas) return;
    const c = themeColors();
    const subs = data.state.syllabus || [];
    const labels = subs.map((s) => s.name.replace(' & Optimization', '').replace(' Programming', '').replace(' & Algorithms', '').replace(' Foundations', ''));
    const chPct = subs.map((s) => Math.round(((s.completed_chapters || 0) / Math.max(1, s.total_chapters || 10)) * 100));
    const hrs = subs.map((s) => Number(s.hours_studied || 0));

    if (mode === 'radar') {
      createChart('subject', canvas, {
        type: 'radar',
        data: {
          labels,
          datasets: [{
            label: 'Chapter Completion %',
            data: chPct,
            borderColor: c.a2,
            backgroundColor: `rgba(${c.a2rgb}, 0.22)`,
            borderWidth: 2,
            pointBackgroundColor: c.a2,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            r: {
              min: 0, max: 100,
              grid: { color: c.grid },
              angleLines: { color: c.grid },
              pointLabels: { color: '#D4D4D8', font: { size: 11, weight: '600' } },
              ticks: { display: false },
            },
          },
        },
      });
      return;
    }

    createChart('subject', canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Completion %', data: chPct, backgroundColor: `rgba(${c.a1rgb}, 0.78)`, borderRadius: 6, barPercentage: 0.65 },
          { label: 'Hours Studied (×4)', data: hrs.map((h) => Math.min(100, Math.round(h * 4))), backgroundColor: `rgba(${c.a2rgb}, 0.55)`, borderRadius: 6, barPercentage: 0.65 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#A1A1AA', boxWidth: 10, font: { size: 11 } } } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.tick, font: { size: 11 } } },
          y: { beginAtZero: true, max: 100, grid: { color: c.grid }, ticks: { color: c.tick, font: { size: 11 } } },
        },
      },
    });
  }

  /* ------------------------------------------------------------------------
     5. Consultant Live Earnings Area Chart
     ------------------------------------------------------------------------ */
  function mountEarningsChart(canvas, data, id = 'earnings') {
    if (!canvas) return;
    const hist = data.state.career_os?.earnings_history || [];
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 140);
    grad.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
    grad.addColorStop(1, 'rgba(16, 185, 129, 0.01)');

    createChart(id, canvas, {
      type: 'line',
      data: {
        labels: hist.map((x) => (x.date || '').slice(5)),
        datasets: [{
          label: 'Earned (USD)',
          data: hist.map((x) => Number(x.usd || 0)),
          borderColor: '#10B981',
          backgroundColor: grad,
          fill: true,
          tension: 0.4,
          borderWidth: 2.2,
          pointRadius: 2.5,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#71717A', font: { size: 10 } } },
          y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#71717A', font: { size: 10 }, callback: (v) => `$${v}` } },
        },
      },
    });
  }

  /* ------------------------------------------------------------------------
     6. FSRS 14-Day Forgetting Curve Multi-Line Chart
     ------------------------------------------------------------------------ */
  function mountForgettingChart(canvas, data) {
    if (!canvas) return;
    const curves = data.computed?.forgetting_curves || [];
    const palette = ['#8B5CF6', '#38BDF8', '#10B981', '#F59E0B', '#F43F5E'];
    const datasets = curves.slice(0, 5).map((c, idx) => {
      const avgPts = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const vals = (c.topics || []).map((t) => (t.points_14d || [])[i] ?? c.avg_retention_pct);
        return Math.round(vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length));
      });
      return {
        label: c.subject,
        data: avgPts,
        borderColor: palette[idx % palette.length],
        tension: 0.35,
        borderWidth: 2,
        pointRadius: 2.5,
        fill: false,
      };
    });

    createChart('forgetting', canvas, {
      type: 'line',
      data: { labels: ['Today', '+2d', '+4d', '+6d', '+8d', '+10d', '+12d', '+14d'], datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#A1A1AA', boxWidth: 10, font: { size: 11 } } } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#71717A' } },
          y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#71717A', callback: (v) => `${v}%` } },
        },
      },
    });
  }

  /* ------------------------------------------------------------------------
     7. Doughnut Charts (Coding Topics, Focus Ratio, Time-ROI)
     ------------------------------------------------------------------------ */
  function mountDoughnut(id, canvas, labels, values, colors) {
    if (!canvas) return;
    createChart(id, canvas, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '68%',
        plugins: { legend: { position: 'right', labels: { color: '#D4D4D8', boxWidth: 10, font: { size: 11.5 } } } },
      },
    });
  }

  function mountAppScreenTimeBar(canvas, data) {
    if (!canvas) return;
    const byApp = data.state.screen_time?.by_app_sec || {};
    const entries = Object.entries(byApp).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (!entries.length) return;
    const c = themeColors();
    createChart('app-screentime', canvas, {
      type: 'bar',
      data: {
        labels: entries.map(([k]) => k),
        datasets: [{ label: 'Minutes Today', data: entries.map(([, v]) => Number((v / 60).toFixed(1))), backgroundColor: `rgba(${c.a2rgb}, 0.72)`, borderRadius: 6 }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.tick } },
          y: { grid: { display: false }, ticks: { color: '#D4D4D8', font: { size: 11 } } },
        },
      },
    });
  }

  return {
    destroyAll,
    buildActivityRingsSVG,
    buildChapterDonutSVG,
    mountStudyVelocityChart,
    mountSubjectChart,
    mountEarningsChart,
    mountForgettingChart,
    mountDoughnut,
    mountAppScreenTimeBar,
  };
})();
