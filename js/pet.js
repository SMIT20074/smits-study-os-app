/**
 * NOVA — SMIT'S LIVING AI STUDY PET RENDERER
 * Expressive animated SVG Companion (Cyber Bot / Holo Fox / Quantum Dragon),
 * Live Mood Reactions, Focus Combo Aura, Exam Boss Battles & Free Study-Earned Skin Shop.
 */
window.AetherPet = (function () {
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildPetSVG(pet, size = 104) {
    const style = pet?.style || 'cyber_bot';
    const mood = pet?.mood || 'ready';
    const skin = pet?.equipped_skin || 'default';
    const volt = skin === 'stealth_noir';
    const c1 = volt ? '#CCFF00' : (mood === 'side_eye' ? '#F43F5E' : '#8B5CF6');
    const c2 = volt ? '#34D399' : (mood === 'studying' ? '#38BDF8' : '#38BDF8');
    const eyeFill = volt ? '#09090B' : '#FFFFFF';
    const uid = `p${Math.random().toString(36).slice(2, 7)}`;

    // Eyes by mood
    let eyes = `
      <g class="pet-eyes">
        <ellipse cx="44" cy="54" rx="5.5" ry="7" fill="${eyeFill}"/>
        <ellipse cx="66" cy="54" rx="5.5" ry="7" fill="${eyeFill}"/>
        <circle cx="45.5" cy="52" r="2.2" fill="${c2}"/>
        <circle cx="67.5" cy="52" r="2.2" fill="${c2}"/>
      </g>`;
    if (mood === 'hyped') {
      eyes = `
        <g class="pet-eyes">
          <path d="M38 56 Q44 47 50 56" fill="none" stroke="${eyeFill}" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M60 56 Q66 47 72 56" fill="none" stroke="${eyeFill}" stroke-width="3.4" stroke-linecap="round"/>
        </g>`;
    } else if (mood === 'side_eye') {
      eyes = `
        <g class="pet-eyes">
          <rect x="38" y="51" width="12" height="5" rx="2.5" fill="${eyeFill}"/>
          <rect x="60" y="51" width="12" height="5" rx="2.5" fill="${eyeFill}"/>
          <circle cx="47" cy="53.5" r="2" fill="#F43F5E"/>
          <circle cx="69" cy="53.5" r="2" fill="#F43F5E"/>
        </g>`;
    } else if (mood === 'studying') {
      eyes = `
        <g class="pet-eyes">
          <rect x="36" y="48" width="16" height="10" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2"/>
          <rect x="58" y="48" width="16" height="10" rx="4" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2"/>
          <line x1="52" y1="53" x2="58" y2="53" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="44" cy="53" r="2.4" fill="#fff"/>
          <circle cx="66" cy="53" r="2.4" fill="#fff"/>
        </g>`;
    }

    // Mouth by mood
    const mouth = mood === 'side_eye'
      ? `<line x1="48" y1="68" x2="62" y2="66" stroke="${eyeFill}" stroke-width="2.5" stroke-linecap="round"/>`
      : (mood === 'hyped'
        ? `<path d="M46 65 Q55 75 64 65" fill="none" stroke="${eyeFill}" stroke-width="2.8" stroke-linecap="round"/>`
        : `<path d="M49 66 Q55 71 61 66" fill="none" stroke="${eyeFill}" stroke-width="2.4" stroke-linecap="round"/>`);

    // Ears / Crest by style
    let crest = `
      <line x1="55" y1="22" x2="55" y2="11" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="55" cy="9" r="4.5" fill="${c1}"/>`;
    if (style === 'holo_fox') {
      crest = `
        <polygon points="30,36 22,12 45,27" fill="url(#${uid})" stroke="${c2}" stroke-width="1.6"/>
        <polygon points="80,36 88,12 65,27" fill="url(#${uid})" stroke="${c2}" stroke-width="1.6"/>`;
    } else if (style === 'quantum_dragon') {
      crest = `
        <path d="M32 32 L18 10 L42 24 Z" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
        <path d="M78 32 L92 10 L68 24 Z" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
        <polygon points="55,10 49,25 61,25" fill="${c2}"/>`;
    }

    // Unlockable Skins overlays
    let skinOverlay = '';
    if (skin === 'neon_visor') {
      skinOverlay = `<rect x="33" y="46" width="44" height="14" rx="7" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2"/>`;
    } else if (skin === 'golden_crown') {
      skinOverlay = `<polygon points="38,24 42,10 50,18 55,8 60,18 68,10 72,24" fill="#FACC15" stroke="#FEF08A" stroke-width="1.4"/>`;
    } else if (skin === 'quantum_aura') {
      skinOverlay = `<ellipse cx="55" cy="56" rx="48" ry="18" fill="none" stroke="${c2}" stroke-width="2" stroke-dasharray="8 6" transform="rotate(-16 55 56)" opacity="0.85"/>`;
    }

    return `
      <svg class="nova-pet-svg" width="${size}" height="${size}" viewBox="0 0 110 110" aria-label="${esc(pet?.name || 'NOVA')} AI Pet">
        <defs>
          <linearGradient id="${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${c1}"/>
            <stop offset="100%" stop-color="${c2}"/>
          </linearGradient>
          <radialGradient id="${uid}glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${c1}" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="55" cy="58" r="46" fill="url(#${uid}glow)"/>
        <g class="pet-bob">
          ${crest}
          <!-- Body / Head Shell -->
          <rect x="24" y="24" width="62" height="58" rx="24" fill="url(#${uid})" stroke="rgba(255,255,255,0.25)" stroke-width="1.8"/>
          <!-- Dark Visor Faceplate -->
          <rect x="31" y="34" width="48" height="40" rx="16" fill="${volt ? '#111827' : '#0B0B14'}" stroke="rgba(255,255,255,0.12)" stroke-width="1.2"/>
          ${eyes}
          ${mouth}
          ${skinOverlay}
          <!-- Energy Core Dot -->
          <circle cx="55" cy="90" r="5" fill="${c2}" opacity="0.9"/>
        </g>
        <ellipse class="pet-shadow" cx="55" cy="102" rx="22" ry="4" fill="rgba(0,0,0,0.45)"/>
      </svg>`;
  }

  function renderPetCard(data, ui) {
    const pet = data?.computed?.pet_live || {
      name: 'NOVA', style: 'cyber_bot', level: 1, stage: 'Spark Core',
      xp: 0, xp_in_level: 0, xp_next: 200, xp_pct: 0, coins: 0, combo: 0, multiplier: 1,
      mood: 'ready', equipped_skin: 'default', bubble: "Hey Smit! Let's build today's plan together.",
      active_boss: null,
    };
    const boss = pet.active_boss;
    const bossPct = boss ? Math.round((boss.hp / Math.max(1, boss.max_hp)) * 100) : 0;

    return `
      <section class="card card-accent nova-pet-card">
        <div class="card-header" style="margin-bottom:8px;">
          <div>
            <div class="card-title" style="display:flex;align-items:center;gap:7px;">
              <span>${esc(pet.name)}</span>
              <span class="tag tag-accent">Lv.${pet.level} · ${esc(pet.stage)}</span>
              ${pet.combo > 0 ? `<span class="tag tag-good">🔥 ${pet.multiplier}x Combo</span>` : ''}
            </div>
            <div class="card-sub">Your living AI Study Companion · Tracks live focus &amp; strategizes your day</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <span class="tag tag-warn mono">🪙 ${pet.coins}</span>
            <button type="button" class="btn btn-xs" data-action="open-pet-modal" title="Boss Battles, Skins & Rename">⚔️ Boss &amp; Shop</button>
          </div>
        </div>

        <div class="nova-pet-stage">
          <button type="button" class="nova-pet-avatar-btn" data-action="pet-poke" title="Tap ${esc(pet.name)}!">
            ${buildPetSVG(pet, 98)}
          </button>

          <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;">
            <div class="nova-bubble">${esc(pet.bubble)}</div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;" class="mono dim">
                <span>XP ${pet.xp_in_level}/${pet.xp_next}</span>
                <span>${pet.xp_pct}% to Lv.${pet.level + 1}</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${pet.xp_pct}%;background:linear-gradient(90deg,#8B5CF6,#38BDF8,#34D399);"></div></div>
            </div>

            ${boss ? `
              <div style="padding:8px 10px;border-radius:11px;background:rgba(244,63,94,0.1);border:1px solid rgba(244,63,94,0.32);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                  <strong style="font-size:11.5px;color:#FDA4AF;">⚔️ Boss: ${esc(boss.title)}</strong>
                  <span class="mono" style="font-size:10.5px;color:#FECDD3;">${boss.hp}/${boss.max_hp} HP</span>
                </div>
                <div class="bar-track"><div class="bar-fill" style="width:${bossPct}%;background:linear-gradient(90deg,#F43F5E,#FB7185);"></div></div>
              </div>
            ` : ''}

            <form id="pet-strategize-form" style="display:flex;gap:6px;flex-wrap:wrap;">
              <input id="pet-goal-inp" class="input" style="flex:1;min-width:160px;font-size:12px;" placeholder="Tell ${esc(pet.name)} your goal to strategize &amp; add to plan...">
              <button type="submit" class="btn btn-xs btn-primary">⚡ Strategize</button>
              <button type="button" class="btn btn-xs btn-soft" data-action="pet-bored">🎲 I'm Bored</button>
              <button type="button" class="btn btn-xs btn-soft" data-action="open-voice">🎙 Talk</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  function renderPetModalBody(data) {
    const pet = data?.computed?.pet_live || {};
    const skins = pet.skins_catalog || [];
    const unlocked = new Set(pet.unlocked_skins || ['default']);
    const bosses = pet.bosses || [];

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${esc(pet.name || 'NOVA')} — Boss Battles &amp; Companion Shop</h2>
          <div class="muted" style="font-size:12px;">Lv.${pet.level || 1} ${esc(pet.stage || 'Spark Core')} · 🪙 ${pet.coins || 0} Study Coins (100% free — earned by studying!)</div>
        </div>
        <button type="button" class="btn btn-xs" data-action="close-pet-modal">✕</button>
      </div>

      <div style="display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:center;padding:12px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid var(--border);">
        <div style="display:grid;place-items:center;">${buildPetSVG(pet, 108)}</div>
        <form id="pet-customize-form" style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;gap:8px;">
            <input id="pet-name-inp" class="input" value="${esc(pet.name || 'NOVA')}" placeholder="Pet Name" maxlength="20" style="flex:1;">
            <select id="pet-style-sel" class="select" style="width:155px;">
              <option value="cyber_bot" ${pet.style === 'cyber_bot' ? 'selected' : ''}>🤖 Cyber Bot</option>
              <option value="holo_fox" ${pet.style === 'holo_fox' ? 'selected' : ''}>🦊 Holo Fox</option>
              <option value="quantum_dragon" ${pet.style === 'quantum_dragon' ? 'selected' : ''}>🐉 Quantum Dragon</option>
            </select>
            <button type="submit" class="btn btn-sm btn-primary">Save</button>
          </div>
          <div class="muted" style="font-size:11.5px;">Every completed plan block gives <strong>+60 XP, +30 Coins &amp; -200 Boss HP</strong>. Focus sprints multiply rewards up to <strong>3x</strong>!</div>
        </form>
      </div>

      <div>
        <div style="font-weight:700;font-size:13px;margin-bottom:8px;">⚔️ Exam &amp; Chapter Boss Battles</div>
        <form id="pet-boss-form" style="display:flex;gap:8px;margin-bottom:10px;">
          <input id="pet-boss-title" class="input" style="flex:1;" placeholder="e.g., Finish Web Dev Module / Linear Algebra Ch. 4" required>
          <select id="pet-boss-hp" class="select" style="width:110px;">
            <option value="600">600 HP (Mini)</option>
            <option value="1000" selected>1000 HP</option>
            <option value="2000">2000 HP (Exam)</option>
          </select>
          <button type="submit" class="btn btn-sm btn-primary">+ Spawn Boss</button>
        </form>
        <div class="list-stack" style="max-height:150px;overflow:auto;">
          ${bosses.length ? bosses.map((b) => {
            const pct = Math.round((b.hp / Math.max(1, b.max_hp)) * 100);
            return `
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:700;font-size:12.5px;">${b.defeated ? '🏆 ' : '⚔️ '}${esc(b.title)} <span class="mono dim" style="font-size:11px;">(${b.hp}/${b.max_hp} HP)</span></div>
                  <div class="bar-track" style="margin-top:4px;"><div class="bar-fill" style="width:${pct}%;background:${b.defeated ? '#34D399' : '#F43F5E'};"></div></div>
                </div>
                <div style="display:flex;gap:5px;flex-shrink:0;">
                  ${!b.defeated ? `<button type="button" class="btn btn-xs btn-soft" data-action="pet-attack-boss" data-id="${esc(b.id)}">⚡ Hit (-150)</button>` : '<span class="tag tag-good">Defeated</span>'}
                  <button type="button" class="btn btn-xs" data-action="pet-del-boss" data-id="${esc(b.id)}">✕</button>
                </div>
              </div>`;
          }).join('') : '<div class="muted" style="font-size:12px;">No active bosses yet — spawn one above to gamify your next big goal!</div>'}
        </div>
      </div>

      <div>
        <div style="font-weight:700;font-size:13px;margin-bottom:8px;">✨ Unlockable Companion Skins (Free — Earned by Studying)</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;">
          ${skins.map((s) => {
            const isOwned = unlocked.has(s.id);
            const isEq = pet.equipped_skin === s.id;
            return `
              <button type="button" class="item-row col" style="align-items:flex-start;gap:4px;cursor:pointer;text-align:left;${isEq ? 'border-color:#8B5CF6;background:rgba(139,92,246,0.16);' : ''}" data-action="pet-buy-skin" data-skin="${esc(s.id)}">
                <div style="font-weight:700;font-size:12px;">${esc(s.name)}</div>
                <div class="muted" style="font-size:10.5px;">${esc(s.desc)}</div>
                <span class="tag ${isEq ? 'tag-accent' : (isOwned ? 'tag-good' : 'tag-warn')}" style="margin-top:2px;">${isEq ? '✓ Equipped' : (isOwned ? 'Equip' : `🪙 ${s.cost} Coins`)}</span>
              </button>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  return { buildPetSVG, renderPetCard, renderPetModalBody };
})();
