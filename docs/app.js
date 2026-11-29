/* OriginsPulse Showcase Landing — Bilingual i18n, Live Overlay Sandbox & GitHub Release Sync */
(() => {
  const $ = id => document.getElementById(id);

  function cssToken(name){
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  const I18N = {
    es: {
      nav_play: 'Sandbox', nav_demos: 'Vídeos', nav_specs: 'Módulos', nav_editions: 'Starter y Pro', nav_install: 'Instalación', nav_dl: 'Descargar .exe',
      hero_eyebrow: 'WINDOWS 10/11 · OBS WEBSOCKET · EN / ES',
      hero_title: 'Marcador automático, HUD de torneo Bo3/Bo5 y Coach para Origins TCG.',
      hero_sub: 'Lee el cartel de victoria o derrota directo desde OBS sin tocar el teclado. Incluye marcador de torneos Bo3/Bo5, alertas en vivo y lectura local de rivales, localizaciones y barreras 20/40.',
      hero_btn_dl: 'Descargar Starter (.exe)',
      hero_btn_compare: 'Comparar Starter y Pro',
      fact_os_k: 'Requisitos', fact_os_v: 'Windows 10/11 · Sin Python',
      fact_tier_k: 'Modelo', fact_tier_v: 'Starter 0 € · Pro 4,20 € único',
      fact_ver_k: 'Versión',
      pg_stage_lbl: 'OBS PREVIEW · INTERACTIVO',
      bg_arena: 'Tablero', bg_dark: 'Oscuro', bg_grid: 'Rejilla', bg_light: 'Claro',
      sim_win: '+1 Victoria', sim_loss: '+1 Derrota', sim_undo: 'Deshacer', sim_reset: 'Reiniciar', sim_auto: 'Auto',
      pg_themes: 'Tema visual', pg_decks: 'Mazo / Líder Legendario',
      pg_density: 'Formato', fmt_full: 'Completo', fmt_compact: 'Compacto',
      pg_ovl_lang: 'Idioma del overlay', pg_scale: 'Escala', pg_opacity: 'Fondo',
      tog_wr: 'Win Rate (%)', tog_st: 'Racha', tog_pips: 'Últimas 10', tog_deck: 'Mazo activo',
      col_w: 'W', col_l: 'L', btn_reset_cols: 'Restaurar',
      pg_obs_url: 'URL OBS:', btn_copy: 'Copiar', btn_copied: 'Copiado',
      vid_eyebrow: 'GRABADO SOBRE EL PRODUCTO',
      vid_title: 'Starter y Pro en funcionamiento',
      vid_tab_free: 'Starter (0 €)',
      vid_tab_pro: 'Pro (4,20 € · Beta)',
      vid_bar_free: 'Demo Starter · Auto-detector W/L y tema Origins Neon',
      vid_bar_pro: 'Demo Pro · Torneo Bo3/Bo5, Studio OBS y Coach local',
      sp_eyebrow: 'ARQUITECTURA LOCAL',
      sp_title: 'Tres bloques, cero nube y control total desde OBS',
      sp_desc: 'OriginsPulse corre como servidor local en Windows y se integra como dock y fuentes de navegador en OBS sin subir capturas ni cuentas a terceros.',
      t1_title: 'Detector y HUD principal',
      t1_lead: 'Identifica ¡VICTORIA! / ¡DERROTA! y VICTORY! / DEFEAT! de fábrica mediante forma IoU + acento de color.',
      t1_list: '<li>4 estilos broadcast + formato vertical 9:16 para TikTok Live</li><li>Detección automática de mazo y Líder Legendario en selección</li><li>Gestor visual de plantillas y probador con capturas</li><li>Atajos globales de Windows + comandos de chat en Twitch</li>',
      t2_title: 'Torneos Bo3/Bo5 y Studio OBS',
      t2_lead: 'Pensado para directos de torneo y comunidad sin hardware externo.',
      t2_list: '<li>Marcador Bo3 y Bo5 con Match Point, Decider y auto-sync W/L</li><li>Pop-up !deck de 12 s en OBS activado por viewers del chat</li><li>Ruleta de mazos en OBS y mando táctil desde el móvil por QR</li><li>Triggers OBS: ocultar en menús, Replay Buffer y filtro en derrota</li>',
      t3_title: 'Coach competitivo local (OCR)',
      t3_lead: 'Lee la partida directamente de tu fuente OBS mientras juegas y guarda tu histórico en disco.',
      t3_list: '<li>OCR de Rival, Legendary rival, 3 Localizaciones y Barreras 20/40</li><li>Memoria de rivales y notas tácticas automáticas al cruzarlos</li><li>Matriz de matchups, versionado de mazos (v1 vs v2) y robo en 25 cartas</li><li>Capítulos de YouTube, tarjetas PNG 16:9 / 9:16 y webhook de Discord</li>',
      ed_eyebrow: 'DOS VERSIONES · SIN CUOTAS MENSUALES',
      ed_title: 'Starter gratis siempre. Pro por 4,20 € pago único.',
      ed_desc: 'Starter está disponible hoy mismo. La versión Pro está en beta cerrada en directo con Chechazo y abrirá pago único en breve.',
      e1_name: 'Starter', e1_role: 'Para llevar tu marcador automático en directo', e1_badge: 'DISPONIBLE',
      e1_price: '0 €', e1_period: 'para siempre',
      e1_list: '<li>Auto-detector W/L (ES + EN) listo de fábrica</li><li>Tema Origins Neon completo con animaciones y racha</li><li>Etiqueta de mazo, % WR y tira de últimas 10 partidas</li><li>Atajos globales de teclado, Twitch chat y bandeja Windows</li><li class="note">Incluye micro-etiqueta discreta de OriginsPulse en el HUD</li>',
      e1_cta: 'Descargar Starter (.exe)',
      e2_name: 'OriginsPulse Pro', e2_role: 'Torneos Bo3/Bo5, Studio OBS y Coach OCR', e2_badge: 'BETA CERRADA',
      e2_price: '4,20 €', e2_period: 'pago único · sin suscripción',
      e2_list: '<li><strong>Sin marca de agua</strong> y soporte para el logo de tu canal en el HUD</li><li><strong>HUD de Torneos Bo3 / Bo5</strong> (/tournament) con Match Point y auto-score</li><li>4 temas, colores a medida, formato TikTok 9:16 y gráfica ECG Pulse</li><li><strong>Coach OCR local:</strong> memoria de rivales, matchups, v1/v2 y barreras 20/40</li><li><strong>Studio OBS:</strong> !deck en pantalla, ruleta, alertas 3W/5W y mando móvil QR</li><li>Auto-Hide en OBS, Replay Buffer, capítulos YouTube, tarjetas PNG y Discord</li>',
      e2_status: 'En pruebas en directo con Chechazo. Pago único de 4,20 € en cuanto termine la beta (las claves Founder ya se activan en Ajustes).',
      st_eyebrow: 'PUESTA EN MARCHA',
      st_title: 'En OBS en cuatro pasos',
      s1_t: 'Instala en Windows', s1_d: 'Ejecuta OriginsPulse-Setup.exe. No pide permisos de administrador ni Python.',
      s2_t: 'Activa OBS WebSocket', s2_d: 'El asistente indica dónde copiar la contraseña de OBS y comprueba la conexión.',
      s3_t: 'Añade el overlay', s3_d: 'Elige tu captura de Origins TCG y crea la fuente del HUD o del torneo con un clic.',
      s4_t: 'Juega y emite', s4_d: 'Cada partida suma sola en el marcador y el Coach guarda rivales y localizaciones.',
      dl_title: 'OriginsPulse-Setup.exe · Starter gratis (Windows 10/11)',
      dl_meta: 'Instalador firmado por GitHub Actions · ~22 MB · Actualizable desde el panel',
      foot_note: 'OriginsPulse — Herramienta independiente de broadcast y estadísticas para Origins TCG. No afiliada a Koin Games.',
      foot_support: 'Soporte',
    },
    en: {
      nav_play: 'Sandbox', nav_demos: 'Demos', nav_specs: 'Modules', nav_editions: 'Starter & Pro', nav_install: 'Install', nav_dl: 'Download .exe',
      hero_eyebrow: 'WINDOWS 10/11 · OBS WEBSOCKET · EN / ES',
      hero_title: 'Auto W/L scoreboard, Bo3/Bo5 tournament HUD, and Coach for Origins TCG.',
      hero_sub: 'Reads Victory and Defeat banners straight from OBS with zero manual clicks. Ships with a Bo3/Bo5 tournament bar, live chat alerts, and local Opponent, Location, and 20/40 Barrier OCR.',
      hero_btn_dl: 'Download Starter (.exe)',
      hero_btn_compare: 'Compare Starter & Pro',
      fact_os_k: 'Requirements', fact_os_v: 'Windows 10/11 · No Python',
      fact_tier_k: 'Model', fact_tier_v: 'Starter €0 · Pro €4.20 one-time',
      fact_ver_k: 'Release',
      pg_stage_lbl: 'OBS PREVIEW · INTERACTIVE',
      bg_arena: 'Board', bg_dark: 'Dark', bg_grid: 'Grid', bg_light: 'Light',
      sim_win: '+1 Win', sim_loss: '+1 Loss', sim_undo: 'Undo', sim_reset: 'Reset', sim_auto: 'Auto',
      pg_themes: 'Visual Theme', pg_decks: 'Deck / Legendary Leader',
      pg_density: 'Density', fmt_full: 'Full', fmt_compact: 'Compact',
      pg_ovl_lang: 'Overlay Language', pg_scale: 'Scale', pg_opacity: 'Backdrop',
      tog_wr: 'Win Rate (%)', tog_st: 'Streak', tog_pips: 'Last 10', tog_deck: 'Active Deck',
      col_w: 'W', col_l: 'L', btn_reset_cols: 'Reset',
      pg_obs_url: 'OBS URL:', btn_copy: 'Copy', btn_copied: 'Copied',
      vid_eyebrow: 'RECORDED PRODUCT DEMOS',
      vid_title: 'Starter and Pro in action',
      vid_tab_free: 'Starter (€0)',
      vid_tab_pro: 'Pro (€4.20 · Beta)',
      vid_bar_free: 'Starter Demo · Auto W/L detection and Origins Neon HUD',
      vid_bar_pro: 'Pro Demo · Bo3/Bo5 Tournament HUD, OBS Studio, and Local Coach',
      sp_eyebrow: 'LOCAL ARCHITECTURE',
      sp_title: 'Three modules, zero cloud lock-in, full OBS control',
      sp_desc: 'OriginsPulse runs as a local Windows server and docks straight into OBS without uploading gameplay captures or account credentials.',
      t1_title: 'Detector & Main HUD',
      t1_lead: 'Recognizes VICTORY! / DEFEAT! and ¡VICTORIA! / ¡DERROTA! out of the box via IoU shape + accent verification.',
      t1_list: '<li>4 broadcast styles plus 9:16 vertical mode for TikTok Live</li><li>Automatic Deck & Legendary Leader detection on deck screens</li><li>Visual Template Manager and safe screenshot tester</li><li>Windows global hotkeys plus anonymous Twitch chat commands</li>',
      t2_title: 'Bo3/Bo5 Tournaments & OBS Studio',
      t2_lead: 'Built for live tournament broadcasts and community streams without external hardware.',
      t2_list: '<li>Bo3 and Bo5 scoreboard with Match Point, Decider, and auto W/L sync</li><li>12s OBS !deck pop-up triggered directly by viewers in chat</li><li>On-stream Deck Roulette and Wi-Fi Mobile QR touch remote</li><li>OBS WebSocket triggers: menu Auto-Hide, Replay Buffer, defeat filter</li>',
      t3_title: 'Local Competitive Coach (OCR)',
      t3_lead: 'Reads live matches directly from your OBS source and stores full history on disk.',
      t3_list: '<li>Live OCR for Opponent, enemy Legendary, 3 Locations, and 20/40 Barriers</li><li>Opponent Memory and private tactical notes when re-matching rivals</li><li>Matchup matrix, deck versioning (v1 vs v2), and 25-card draw odds</li><li>YouTube timestamp chapters, 16:9 / 9:16 PNG cards, and Discord webhook</li>',
      ed_eyebrow: 'TWO EDITIONS · NO SUBSCRIPTIONS',
      ed_title: 'Starter free forever. Pro is €4.20 one-time.',
      ed_desc: 'Download Starter today. Pro is currently in live closed beta with Chechazo and opens for one-time purchase soon.',
      e1_name: 'Starter', e1_role: 'Core automatic W/L overlay for live streams', e1_badge: 'AVAILABLE',
      e1_price: '€0', e1_period: 'forever',
      e1_list: '<li>Built-in EN & ES automatic W/L detection</li><li>Full Origins Neon HUD with score animations and streak</li><li>Deck label, Win Rate %, and last 10 match strip</li><li>Windows global hotkeys, Twitch chat, and System Tray</li><li class="note">Displays a small integrated OriginsPulse badge on the HUD</li>',
      e1_cta: 'Download Starter (.exe)',
      e2_name: 'OriginsPulse Pro', e2_role: 'Bo3/Bo5 Tournament HUD, OBS Studio & Local Coach', e2_badge: 'CLOSED BETA',
      e2_price: '€4.20', e2_period: 'one-time · no recurring fee',
      e2_list: '<li><strong>No watermark</strong> plus custom channel logo slot in the HUD</li><li><strong>Bo3 / Bo5 Tournament HUD</strong> (/tournament) with Match Point & auto-score</li><li>All 4 themes, custom colors, 9:16 TikTok Vertical, and ECG Pulse</li><li><strong>Local Coach OCR:</strong> Opponent Memory, matchups, v1/v2 diff, 20/40 Barriers</li><li><strong>OBS Studio:</strong> chat !deck pop-up, Deck Roulette, 3W/5W alerts, Mobile QR Remote</li><li>OBS Auto-Hide, Replay Buffer, YouTube Chapters, PNG Session Cards & Discord</li>',
      e2_status: 'Currently in live closed beta with Chechazo. One-time €4.20 purchase opens right after beta testing (Founder keys activate in Settings).',
      st_eyebrow: 'QUICK SETUP',
      st_title: 'Running in OBS in four steps',
      s1_t: 'Install on Windows', s1_d: 'Run OriginsPulse-Setup.exe. No administrator rights or Python needed.',
      s2_t: 'Enable OBS WebSocket', s2_d: 'The wizard shows where to copy your OBS password and checks the link.',
      s3_t: 'Add the browser source', s3_d: 'Pick your Origins TCG capture and insert the HUD or tournament bar in one click.',
      s4_t: 'Play & broadcast', s4_d: 'Matches update automatically while Coach logs rivals, decks, and Locations.',
      dl_title: 'OriginsPulse-Setup.exe · Free Starter (Windows 10/11)',
      dl_meta: 'Built via GitHub Actions · ~22 MB · In-app update check',
      foot_note: 'OriginsPulse — Independent broadcast HUD and match tracker for Origins TCG. Not affiliated with Koin Games.',
      foot_support: 'Support',
    }
  };

  const DECKS = [
    {id: 'dracula', name: 'Dracula · Discard', token: '--deck-dracula'},
    {id: 'legion', name: 'Legion of the Dead · Swarm', token: '--deck-legion'},
    {id: 'pigs', name: 'Three Not So Little Pigs · Go Wide', token: '--deck-pigs'},
    {id: 'helsing', name: 'Van Helsing · Spell Control', token: '--deck-helsing'},
    {id: 'merlin', name: 'Merlin · Spellcast', token: '--deck-merlin'},
    {id: 'mulan', name: 'Mulan · On Reveal', token: '--deck-mulan'},
  ];

  const DEF_WIN = cssToken('--win');
  const DEF_WIN_L = cssToken('--win-l');
  const DEF_LOSS = cssToken('--loss');
  const DEF_LOSS_L = cssToken('--loss-l');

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
    $('langSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === uiLang)));
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  }

  function computeStageFit(){
    const st = $('pgStage');
    if (!st) return 1;
    const avail = Math.max(240, st.clientWidth - 20);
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

    const wc = state.winCol || DEF_WIN;
    const lc = state.lossCol || DEF_LOSS;
    root.style.setProperty('--win', wc);
    root.style.setProperty('--win-l', state.winCol ? lighten(wc, 0.34) : DEF_WIN_L);
    root.style.setProperty('--loss', lc);
    root.style.setProperty('--loss-l', state.lossCol ? lighten(lc, 0.34) : DEF_LOSS_L);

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
    root.style.setProperty('--deck-accent', `var(${dk.token})`);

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

  let activeVid = 'free';
  function setShowcaseVideo(kind){
    activeVid = kind === 'pro' ? 'pro' : 'free';
    const tabs = $('vidTabs');
    if (tabs) tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.vid === activeVid)));
    const vid = $('showcaseVid');
    if (vid){
      vid.src = activeVid === 'pro' ? 'assets/showcase-pro.mp4' : 'assets/showcase-free.mp4';
      vid.poster = activeVid === 'pro' ? 'assets/showcase-pro-poster.png' : 'assets/showcase-free-poster.png';
      vid.load();
      vid.play().catch(() => {});
    }
    if ($('vidBarTitle')) $('vidBarTitle').textContent = t(activeVid === 'pro' ? 'vid_bar_pro' : 'vid_bar_free');
    if ($('vidBarBadge')) $('vidBarBadge').textContent = activeVid === 'pro' ? 'Pro · 4,20 € · 20 s' : 'Starter · 0 € · 15 s';
  }
  if ($('vidTabs')) $('vidTabs').querySelectorAll('button').forEach(b => { b.onclick = () => setShowcaseVideo(b.dataset.vid); });

  $('cWin').value = DEF_WIN;
  $('cLoss').value = DEF_LOSS;

  $('langSeg').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      uiLang = b.dataset.v;
      state.lang = uiLang;
      $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === state.lang)));
      applyI18n();
      setShowcaseVideo(activeVid);
      renderHud();
    };
  });
  $('pgThemes').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.theme = b.dataset.v;
      $('pgThemes').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderHud();
    };
  });
  $('pgBgSeg').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      $('pgBgSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      $('pgStage').className = 'stage bg-' + b.dataset.v;
    };
  });
  $('pgLayout').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.layout = b.dataset.v;
      $('pgLayout').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderHud();
    };
  });
  $('pgLang').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.lang = b.dataset.v;
      $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      renderHud();
    };
  });
  $('pgDecks').innerHTML = DECKS.map((d, i) =>
    `<button type="button" class="d-chip" data-i="${i}" data-deck="${d.id}" aria-pressed="${i === 0}"><i></i>${d.name}</button>`
  ).join('');
  $('pgDecks').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      state.deckIdx = +b.dataset.i;
      $('pgDecks').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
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
  $('cReset').onclick = () => { state.winCol = ''; state.lossCol = ''; $('cWin').value = DEF_WIN; $('cLoss').value = DEF_LOSS; renderHud(); };

  $('pgCopy').onclick = async () => {
    const btn = $('pgCopy');
    try { await navigator.clipboard.writeText($('pgUrl').textContent); } catch(_){}
    btn.textContent = t('btn_copied');
    setTimeout(() => { btn.textContent = t('btn_copy'); }, 1500);
  };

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
  $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === state.lang)));
  applyI18n();
  renderHud();
})();
