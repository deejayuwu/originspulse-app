/* OriginsPulse Showcase Landing — Bilingual i18n, Live Overlay Sandbox & GitHub Release Sync */
(() => {
  const $ = id => document.getElementById(id);

  const I18N = {
    es: {
      nav_play: 'Probar HUD', nav_video: 'Showcase', nav_feat: 'Funciones', nav_pricing: 'Planes', nav_setup: 'Instalación', nav_dl: 'Descargar',
      hero_kicker: 'STARTER GRATIS + SUITE PRO & COACH · WINDOWS · OBS WEBSOCKET v5',
      hero_title: 'EL HUD BROADCAST Y COACH IA PARA <span class="grad">ORIGINS TCG</span>',
      hero_sub: 'Detecta automáticamente victorias/derrotas (ES/EN), despliega alertas !deck, ruleta neón y mando móvil por QR en OBS, y analiza tus partidas como iTero (rivales, localizaciones y barreras 20/40).',
      hero_btn_dl: 'Descargar Starter Gratis (.exe)',
      hero_btn_pro: 'Ver Pro Founders (12,99 €)',
      hero_btn_try: 'Probar HUD en vivo',
      meta_win: 'Windows 10 / 11 · Sin Python',
      meta_free: 'Starter 0 € · Pro 12,99 € pago único',
      vid_bar: 'Tráiler oficial · OriginsPulse v3.0',
      pg_eyebrow: 'SANDBOX INTERACTIVO',
      pg_title: 'Pruébalo aquí mismo, sin instalar nada',
      pg_desc: 'Cambia entre los 4 temas broadcast, simula victorias o derrotas, cambia de Líder Legendario y personaliza colores y opacidad igual que en tu directo.',
      pg_stage_lbl: 'VISTA PREVIA DE DIRECTO OBS',
      bg_arena: 'Tablero', bg_dark: 'Oscuro', bg_grid: 'Rejilla', bg_light: 'Claro',
      sim_win: '+1 Victoria', sim_loss: '+1 Derrota', sim_undo: 'Deshacer', sim_reset: 'Reiniciar', sim_auto: 'Auto-Demo',
      pg_themes: 'Tema visual', pg_decks: 'Mazo / Líder Legendario detectado',
      pg_density: 'Formato', fmt_full: 'Completo', fmt_compact: 'Compacto',
      pg_ovl_lang: 'Textos del overlay', pg_scale: 'Escala', pg_opacity: 'Opacidad del fondo',
      tog_wr: 'Win Rate (%)', tog_st: 'Racha', tog_pips: 'Últimas 10', tog_deck: 'Mazo activo',
      btn_reset_cols: 'Restaurar colores', pg_obs_url: 'URL generada para OBS:', btn_copy: 'Copiar', btn_copied: 'Copiado',
      ft_eyebrow: 'SUITE BROADCAST + COACH COMPETITIVO',
      ft_title: 'Todo lo que necesita tu directo y tu subida de rango',
      f1_t: 'Detección automática EN & ES de fábrica',
      f1_d: 'Reconoce ¡VICTORIA! / ¡DERROTA! y VICTORY! / DEFEAT! desde el minuto uno con forma IoU + acento neón, gestor de plantillas y probador con capturas.',
      f2_t: 'Coach Competitivo estilo iTero (OCR en partida)',
      f2_d: 'Lee Rival, Legendary rival, Localizaciones y Barreras 20/40 en vivo: memoria de rivales, matriz de matchups, versionado v1 vs v2, calculadora de 25 cartas y Macro Insights anti-tilt.',
      f3_t: 'Studio Pro: !deck pop-up, Ruleta Neón y Alertas OBS',
      f3_d: 'Los viewers escriben !deck y tu mazo se desliza 12 s en pantalla. Incluye Ruleta Neón de mazos, alertas de racha 3W/5W/PB, logo de tu canal y HUD vertical 9:16 para TikTok Live.',
      f4_t: 'Mando Móvil QR (Stream Deck gratis)',
      f4_d: 'Escanea el código QR desde tu móvil o tablet en Wi-Fi para controlar marcador, pop-up !deck, ruleta, clips OBS y cambio de mazo sin gastar 150 € en hardware.',
      f5_t: 'OBS Triggers: Auto-Hide, Auto-Clip y Efecto Meme',
      f5_d: 'Oculta el HUD automáticamente cuando sales a los menús, guarda OBS Replay Buffer al encadenar victorias y dispara filtros de cámara en derrotas.',
      f6_t: 'Fábrica de Contenido Post-Stream (YouTube / X / Discord)',
      f6_d: 'Capítulos de YouTube con timestamps en 1 clic, tarjetas PNG 16:9 y 9:16, generador de miniaturas 720p y publicación automática en Discord Webhook.',
      pr_eyebrow: 'SIN SUSCRIPCIONES · PAGO ÚNICO DE POR VIDA',
      pr_title: 'Empieza gratis hoy, desbloquea Pro cuando quieras',
      pr_desc: 'Starter ya luce espectacular en tu directo. Pro añade el Studio Broadcast completo y el Coach competitivo por menos que 3 subs de Twitch.',
      p1_name: 'Starter', p1_badge: 'Gratis', p1_price: '0 €', p1_sub: 'para siempre',
      p1_list: '<li>Auto-detector W/L (ES + EN)</li><li>Tema Origins Neon completo con animaciones</li><li>Mazo manual, racha, % WR y últimas 10</li><li>Atajos globales de teclado + Tray</li><li class="dim">Incluye micro-badge discreto OriginsPulse</li>',
      p1_cta: 'Descargar gratis',
      p2_name: 'Pro Founders', p2_badge: 'Lanzamiento -28%', p2_price: '12,99 €', p2_sub: 'pago único',
      p2_list: '<li><strong>Sin marca de agua + tu logo en el HUD</strong></li><li>4 temas + colores custom + HUD Vertical TikTok 9:16 + ECG Pulse</li><li><strong>Coach estilo iTero:</strong> OCR Rival, Localizaciones, Barreras 20/40, v1/v2 y Macro Insights</li><li><strong>Studio OBS:</strong> pop-up !deck del chat, Ruleta Neón, Alertas 3W/5W y Mando Móvil QR</li><li>OBS Auto-Hide, Replay Buffer, Capítulos YouTube, Session Cards PNG y Discord</li><li>Actualizaciones v3.x incluidas para siempre</li>',
      p2_cta: 'Desbloquear Pro Founders (12,99 €)',
      p2_foot: 'Licencia inmediata vía LemonSqueezy · Funciona offline tras activar',
      p3_name: 'Custom / Torneo', p3_badge: 'A medida', p3_price: '49 €+', p3_sub: 'por encargo',
      p3_list: '<li>Incluye licencia OriginsPulse Pro de por vida</li><li>Tema exclusivo diseñado con tu logo y branding</li><li>Modo torneo / patrocinadores y animaciones únicas</li><li>Soporte directo para tu canal o evento</li>',
      p3_cta: 'Pedir HUD a medida',
      st_eyebrow: 'EN MENOS DE 60 SEGUNDOS',
      st_title: 'Configuración guiada en 4 pasos',
      s1_t: 'Instala sin complicaciones', s1_d: 'Ejecuta OriginsPulse-Setup.exe. No pide administrador ni Python.',
      s2_t: 'Conecta con OBS WebSocket', s2_d: 'El asistente te dice dónde activar WebSocket en OBS y verifica la conexión.',
      s3_t: 'Elige tu fuente y tema', s3_d: 'Selecciona tu captura de Origins TCG y añade el overlay en la esquina que quieras con un clic.',
      s4_t: 'Juega, analiza y haz directo', s4_d: 'El marcador cuenta solo tus partidas y el Coach registra rivales, mazos y localizaciones.',
      cta_t: '¿Listo para llevar tu directo de Origins TCG al siguiente nivel?',
      cta_d: 'Descarga OriginsPulse Starter gratis y prueba tu HUD de torneo en menos de 1 minuto.',
      foot_note: 'OriginsPulse — Suite de broadcast y coach competitivo para Origins TCG. No afiliado a Koin Games.',
    },
    en: {
      nav_play: 'Live Sandbox', nav_video: 'Showcase', nav_feat: 'Features', nav_pricing: 'Pricing', nav_setup: 'Setup', nav_dl: 'Download',
      hero_kicker: 'FREE STARTER + PRO SUITE & COACH · WINDOWS · OBS WEBSOCKET v5',
      hero_title: 'THE BROADCAST HUD & AI COACH FOR <span class="grad">ORIGINS TCG</span>',
      hero_sub: 'Auto-tracks EN/ES wins & losses, fires chat-triggered !deck pop-ups, Neon Deck Roulette & Mobile QR Remote in OBS, and coaches your climb iTero-style (opponents, Locations & 20/40 Barriers).',
      hero_btn_dl: 'Download Free Starter (.exe)',
      hero_btn_pro: 'See Pro Founders (€12.99)',
      hero_btn_try: 'Try Live HUD Sandbox',
      meta_win: 'Windows 10 / 11 · No Python required',
      meta_free: 'Free Starter · €12.99 one-time Pro',
      vid_bar: 'Official Launch Showcase · OriginsPulse v3.0',
      pg_eyebrow: 'INTERACTIVE PLAYGROUND',
      pg_title: 'Test-drive the real overlay right here',
      pg_desc: 'Switch between all 4 broadcast themes, simulate wins & losses, swap Legendary Leaders, and tweak colors & opacity live before downloading.',
      pg_stage_lbl: 'LIVE OBS STREAM PREVIEW',
      bg_arena: 'Arena', bg_dark: 'Dark', bg_grid: 'Grid', bg_light: 'Light',
      sim_win: '+1 Win', sim_loss: '+1 Loss', sim_undo: 'Undo', sim_reset: 'Reset', sim_auto: 'Auto-Demo',
      pg_themes: 'Visual Theme', pg_decks: 'Detected Deck / Legendary Leader',
      pg_density: 'Density', fmt_full: 'Full', fmt_compact: 'Compact',
      pg_ovl_lang: 'Overlay Text Language', pg_scale: 'Scale', pg_opacity: 'Backdrop Opacity',
      tog_wr: 'Win Rate (%)', tog_st: 'Streak', tog_pips: 'Last 10 Strip', tog_deck: 'Active Deck',
      btn_reset_cols: 'Reset colors', pg_obs_url: 'Generated OBS Browser URL:', btn_copy: 'Copy', btn_copied: 'Copied',
      ft_eyebrow: 'BROADCAST SUITE + COMPETITIVE COACH',
      ft_title: 'Everything your stream and ranked climb need in one app',
      f1_t: 'EN & ES Auto-Detection Out of the Box',
      f1_d: 'Recognizes VICTORY! / DEFEAT! and ¡VICTORIA! / ¡DERROTA! immediately via shape IoU + neon glow verification, plus Visual Template Manager.',
      f2_t: 'iTero-Style Competitive Coach (Live Match OCR)',
      f2_d: 'Reads Opponents, enemy Legendaries, Locations & 20/40 Barriers live: Opponent Memory, Matchup Matrix, v1 vs v2 Deck Diff, 25-card draw odds & Anti-Tilt Macro Insights.',
      f3_t: 'Studio Pro: !deck Pop-up, Neon Roulette & OBS Alerts',
      f3_d: 'Viewers type !deck to slide your live decklist on screen for 12s. Includes Neon Deck Roulette, 3W/5W/PB streak alerts, custom channel logo & 9:16 TikTok Vertical HUD.',
      f4_t: 'Mobile QR Remote (Free Stream Deck)',
      f4_d: 'Scan the QR code from your phone or tablet on Wi-Fi to trigger wins, !deck pop-ups, roulette spins, OBS clips & deck switches without buying $150 hardware.',
      f5_t: 'OBS Triggers: Auto-Hide, Auto-Clip & Meme Filter',
      f5_d: 'Automatically hides your HUD in menus, triggers OBS Replay Buffer on win streaks, and toggles webcam filters on defeat.',
      f6_t: 'Post-Stream Content Factory (YouTube / X / Discord)',
      f6_d: '1-click timestamped YouTube Chapters, 16:9 & 9:16 PNG Session Cards, 720p Thumbnail generator, and automatic Discord Webhook recaps.',
      pr_eyebrow: 'NO SUBSCRIPTIONS · ONE-TIME LIFETIME UNLOCK',
      pr_title: 'Start free today, unlock Pro anytime',
      pr_desc: 'Starter already looks broadcast-ready on stream. Pro unlocks the full Studio Suite & iTero-style Coach for less than 3 Twitch subs.',
      p1_name: 'Starter', p1_badge: 'Free', p1_price: '€0', p1_sub: 'forever',
      p1_list: '<li>Auto W/L detector (EN + ES)</li><li>Full Origins Neon theme with animations</li><li>Manual deck label, streak, WR% & last 10</li><li>Windows global hotkeys + System Tray</li><li class="dim">Includes subtle integrated OriginsPulse badge</li>',
      p1_cta: 'Download Free',
      p2_name: 'Pro Founders', p2_badge: 'Launch -28%', p2_price: '€12.99', p2_sub: 'one-time',
      p2_list: '<li><strong>Watermark-free + custom channel logo in HUD</strong></li><li>All 4 themes + custom colors + 9:16 TikTok Vertical + ECG Pulse</li><li><strong>iTero-Style Coach:</strong> Opponent/Location/Barrier OCR, v1/v2 Deck Diff & Macro Insights</li><li><strong>OBS Studio:</strong> chat !deck pop-up, Neon Roulette, 3W/5W Alerts & Mobile QR Remote</li><li>OBS Auto-Hide, Replay Buffer, YouTube Chapters, PNG Cards & Discord Webhook</li><li>All v3.x updates included forever</li>',
      p2_cta: 'Unlock Pro Founders (€12.99)',
      p2_foot: 'Instant LemonSqueezy license key · Works offline after activation',
      p3_name: 'Custom / Tournament', p3_badge: 'Bespoke', p3_price: '€49+', p3_sub: 'commission',
      p3_list: '<li>Includes lifetime OriginsPulse Pro license</li><li>Bespoke theme crafted with your channel logo & colors</li><li>Tournament / sponsor overlays & custom animations</li><li>Direct Discord support for your stream or event</li>',
      p3_cta: 'Request Custom HUD',
      st_eyebrow: 'READY IN 60 SECONDS',
      st_title: 'Guided 4-step setup wizard',
      s1_t: 'One-click install', s1_d: 'Run OriginsPulse-Setup.exe. No admin privileges or Python needed.',
      s2_t: 'Connect OBS WebSocket', s2_d: 'The built-in wizard shows where to enable OBS WebSocket and tests the link.',
      s3_t: 'Pick source & theme', s3_d: 'Choose your Origins TCG capture and drop the HUD into any OBS scene corner in one click.',
      s4_t: 'Play, analyze & stream', s4_d: 'Matches track themselves automatically while Coach logs rivals, decks & Locations.',
      cta_t: 'Ready to level up your Origins TCG stream?',
      cta_d: 'Download OriginsPulse Starter free and get a tournament-grade broadcast HUD in 1 minute.',
      foot_note: 'OriginsPulse — Live broadcast suite & competitive coach for Origins TCG. Not affiliated with Koin Games.',
    }
  };

  const DECKS = [
    {name: 'Dracula · Discard', color: '#f020d0'},
    {name: 'Legion of the Dead · Swarm', color: '#4ade80'},
    {name: 'Three Not So Little Pigs · Go Wide', color: '#fb923c'},
    {name: 'Van Helsing · Spell Control', color: '#38bdf8'},
    {name: 'Merlin · Spellcast', color: '#a855f7'},
    {name: 'Mulan · On Reveal', color: '#f80048'},
  ];

  let uiLang = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  let history = ['L','W','W','L','W','L','W','W','W'];
  let state = {
    theme: 'neon', layout: 'full', lang: uiLang, scale: 1, opacity: 1,
    wr: true, st: true, pips: true, deck: true,
    winCol: '', lossCol: '', deckIdx: 0,
  };
  let demoTimer = null;

  function t(k){ return (I18N[uiLang] && I18N[uiLang][k]) || I18N.es[k] || k; }
  function lighten(hex, amt){
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, ((n>>16)&255) + Math.round((255-((n>>16)&255))*amt));
    const g = Math.min(255, ((n>>8)&255) + Math.round((255-((n>>8)&255))*amt));
    const b = Math.min(255, (n&255) + Math.round((255-(n&255))*amt));
    return '#' + ((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);
  }
  function replay(el, cls){
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
  }

  function applyI18n(){
    document.documentElement.lang = uiLang;
    $('langSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === uiLang));
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  }

  function computeStageFit(){
    const st = $('pgStage');
    if (!st) return 1;
    const avail = Math.max(240, st.clientWidth - 24);
    const naturalW = state.theme === 'pill' ? 620 : state.theme === 'minimal' ? 680 : 780;
    return Math.min(1, avail / (naturalW * state.scale));
  }

  function renderHud(freshType){
    const hud = $('hud'), root = document.documentElement;
    hud.dataset.theme = state.theme;
    hud.classList.toggle('compact', state.layout === 'compact');
    const effScale = Number((state.scale * computeStageFit()).toFixed(3));
    root.style.setProperty('--scale', effScale);
    root.style.setProperty('--bg-alpha', state.opacity);
    const wc = state.winCol || '#18d8b0', lc = state.lossCol || '#f020d0';
    root.style.setProperty('--win', wc);
    root.style.setProperty('--win-l', state.winCol ? lighten(wc, 0.34) : '#52f0dc');
    root.style.setProperty('--loss', lc);
    root.style.setProperty('--loss-l', state.lossCol ? lighten(lc, 0.34) : '#ff62e4');

    const en = state.lang === 'en', esp = state.theme === 'esports';
    $('lW').textContent = esp ? (en ? 'WINS' : 'VICTORIAS') : 'W';
    $('lL').textContent = esp ? (en ? 'LOSSES' : 'DERROTAS') : 'L';
    $('lR').textContent = esp ? (en ? 'WIN RATE' : 'RATIO') : 'WR';
    $('lS').textContent = en ? 'STREAK' : 'RACHA';

    const w = history.filter(x => x === 'W').length;
    const l = history.length - w;
    const total = history.length;
    const wr = total ? Math.round((100 * w) / total) : null;
    let st = 0, stType = null;
    for (let i = history.length - 1; i >= 0; i--){
      if (stType === null) stType = history[i];
      if (history[i] !== stType) break;
      st++;
    }

    $('nW').textContent = $('nW').dataset.t = w;
    $('nL').textContent = $('nL').dataset.t = l;
    $('nR').textContent = wr == null ? '–' : wr;
    $('bR').classList.toggle('hide', !state.wr);

    const showSt = state.st && st >= 2 && !!stType;
    const bS = $('bS');
    bS.classList.toggle('hide', !showSt);
    bS.classList.toggle('W', showSt && stType === 'W');
    bS.classList.toggle('L', showSt && stType === 'L');
    bS.classList.toggle('hot', showSt && st >= 3);
    if (showSt) $('nS').textContent = st + stType;

    const dk = DECKS[state.deckIdx];
    $('bD').classList.toggle('hide', !state.deck);
    $('nD').textContent = dk.name;
    root.style.setProperty('--deck-accent', dk.color);

    $('subrow').classList.toggle('hide', !state.pips);
    const rec = history.slice(-10);
    let html = '';
    for (let i = 0; i < 10; i++){
      const r = rec[i], last = i === rec.length - 1;
      html += `<span class="card${r ? ' ' + r : ''}${last ? ' new' : ''}"></span>`;
    }
    $('hand').innerHTML = html;

    const row = $('hudRow'), lastR = rec.length ? rec[rec.length - 1] : null;
    row.classList.toggle('last-W', lastR === 'W');
    row.classList.toggle('last-L', lastR === 'L');

    if (freshType){
      replay($(freshType === 'W' ? 'bW' : 'bL'), 'slam');
      replay(row, 'draw');
    }

    // Update generated OBS URL
    const q = new URLSearchParams();
    q.set('theme', state.theme);
    if (state.layout === 'compact') q.set('layout', 'compact');
    if (!state.wr) q.set('winrate', '0');
    if (!state.st) q.set('streak', '0');
    if (!state.pips) q.set('pips', '0');
    if (!state.deck) q.set('deck', '0');
    if (state.scale !== 1) q.set('scale', String(state.scale));
    if (state.opacity !== 1) q.set('opacity', String(state.opacity));
    q.set('lang', state.lang);
    if (state.winCol) q.set('win', state.winCol.slice(1));
    if (state.lossCol) q.set('loss', state.lossCol.slice(1));
    $('pgUrl').textContent = 'http://localhost:8787/overlay?' + q.toString();
  }

  // Bind UI controls
  $('langSeg').querySelectorAll('button').forEach(b => {
    b.onclick = () => { uiLang = b.dataset.v; state.lang = uiLang; $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === state.lang)); applyI18n(); renderHud(); };
  });
  $('pgThemes').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.theme = b.dataset.v;
      $('pgThemes').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderHud();
    };
  });
  $('pgBgSeg').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      $('pgBgSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      $('pgStage').className = 'stage bg-' + b.dataset.v;
    };
  });
  $('pgLayout').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.layout = b.dataset.v;
      $('pgLayout').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderHud();
    };
  });
  $('pgLang').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.lang = b.dataset.v;
      $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderHud();
    };
  });
  $('pgDecks').innerHTML = DECKS.map((d, i) =>
    `<button type="button" class="d-chip" data-i="${i}" aria-pressed="${i === 0}"><i style="background:${d.color}"></i>${d.name}</button>`
  ).join('');
  $('pgDecks').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.deckIdx = +b.dataset.i;
      $('pgDecks').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      renderHud();
    };
  });

  $('simWin').onclick = () => { history.push('W'); renderHud('W'); };
  $('simLoss').onclick = () => { history.push('L'); renderHud('L'); };
  $('simUndo').onclick = () => { history.pop(); renderHud(); };
  $('simReset').onclick = () => { history = []; renderHud(); };
  $('simAuto').onclick = () => {
    const b = $('simAuto');
    if (demoTimer){
      clearInterval(demoTimer); demoTimer = null; b.setAttribute('aria-pressed', 'false');
    } else {
      b.setAttribute('aria-pressed', 'true');
      demoTimer = setInterval(() => {
        const r = Math.random() < 0.65 ? 'W' : 'L';
        history.push(r); renderHud(r);
      }, 1700);
    }
  };

  $('pgScale').oninput = e => { state.scale = +e.target.value / 100; $('pgScaleV').textContent = e.target.value + '%'; renderHud(); };
  $('pgOpacity').oninput = e => { state.opacity = +e.target.value / 100; $('pgOpacityV').textContent = e.target.value + '%'; renderHud(); };
  $('cWr').onchange = e => { state.wr = e.target.checked; renderHud(); };
  $('cSt').onchange = e => { state.st = e.target.checked; renderHud(); };
  $('cPips').onchange = e => { state.pips = e.target.checked; renderHud(); };
  $('cDeck').onchange = e => { state.deck = e.target.checked; renderHud(); };
  $('cWin').oninput = e => { state.winCol = e.target.value; renderHud(); };
  $('cLoss').oninput = e => { state.lossCol = e.target.value; renderHud(); };
  $('cReset').onclick = () => { state.winCol = ''; state.lossCol = ''; $('cWin').value = '#18d8b0'; $('cLoss').value = '#f020d0'; renderHud(); };

  $('pgCopy').onclick = async () => {
    const btn = $('pgCopy');
    try { await navigator.clipboard.writeText($('pgUrl').textContent); } catch(_){}
    btn.textContent = t('btn_copied');
    setTimeout(() => { btn.textContent = t('btn_copy'); }, 1500);
  };

  // Fetch latest public GitHub Release from deejayuwu/originspulse-app (source repo stays private)
  fetch('https://api.github.com/repos/deejayuwu/originspulse-app/releases/latest')
    .then(r => r.ok ? r.json() : null)
    .then(rel => {
      if (!rel || !rel.tag_name) return;
      $('navVer').textContent = rel.tag_name;
      $('metaVer').textContent = rel.tag_name;
      const exe = (rel.assets || []).find(a => /\.exe$/i.test(a.name));
      if (exe && exe.browser_download_url){
        document.querySelectorAll('.dl-link').forEach(a => { a.href = exe.browser_download_url; });
      }
    })
    .catch(() => {});

  addEventListener('resize', () => renderHud());
  $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === state.lang));
  applyI18n();
  renderHud();
})();
