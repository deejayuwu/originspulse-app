/* OriginsPulse Landing — 100% Free Community Edition, Donations & Coach Closed Beta */
(() => {
  const $ = id => document.getElementById(id);

  // Set your Ko-fi / Buy Me a Coffee / PayPal / GitHub Sponsors URL here when ready:
  const DONATE_URL = '';

  function cssToken(name){
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  const I18N = {
    es: {
      nav_play: 'Sandbox', nav_demos: 'Demo', nav_specs: 'Funciones', nav_support: 'Donaciones y Coach', nav_install: 'Instalación', nav_dl: 'Descargar gratis',
      hero_eyebrow: '100 % GRATIS · WINDOWS 10/11 · OBS WEBSOCKET · EN / ES',
      hero_title: 'Marcador automático, HUD de torneo Bo3/Bo5 y Studio OBS gratis para Origins TCG.',
      hero_sub: 'Una sola versión 100 % gratuita, sin marca de agua ni suscripciones. Lee victorias y derrotas directo desde OBS, incluye 4 temas, marcador de torneos Bo3/Bo5, alertas !deck y ruleta. Proyecto comunitario mantenido con donaciones voluntarias.',
      hero_btn_dl: 'Descargar gratis (.exe)',
      hero_btn_donate: 'Apoyar con una donación',
      fact_os_k: 'Requisitos', fact_os_v: 'Windows 10/11 · Sin Python',
      fact_model_k: 'Acceso', fact_model_v: '100 % Gratis · Donaciones',
      fact_coach_k: 'Coach', fact_coach_v: 'Pruebas cerradas (Creadores y Pros)',
      pg_stage_lbl: 'OBS PREVIEW · INTERACTIVO',
      bg_arena: 'Tablero', bg_dark: 'Oscuro', bg_grid: 'Rejilla', bg_light: 'Claro',
      sim_win: '+1 Victoria', sim_loss: '+1 Derrota', sim_undo: 'Deshacer', sim_reset: 'Reiniciar', sim_auto: 'Auto',
      pg_themes: 'Tema visual (todos gratis)', pg_decks: 'Mazo / Líder Legendario',
      pg_density: 'Formato', fmt_full: 'Completo', fmt_compact: 'Compacto',
      pg_ovl_lang: 'Idioma del overlay', pg_scale: 'Escala', pg_opacity: 'Fondo',
      tog_wr: 'Win Rate (%)', tog_st: 'Racha', tog_pips: 'Últimas 10', tog_deck: 'Mazo activo',
      col_w: 'W', col_l: 'L', btn_reset_cols: 'Restaurar',
      pg_obs_url: 'URL OBS:', btn_copy: 'Copiar', btn_copied: 'Copiado',
      vid_eyebrow: 'TODO EN UNA SOLA VERSIÓN',
      vid_title: 'OriginsPulse en funcionamiento',
      vid_badge: '100 % GRATIS · SIN MARCA DE AGUA',
      vid_bar_title: 'Demo completa · Auto-detector W/L, 4 temas, Torneo Bo3/Bo5 y Studio OBS',
      vid_bar_spec: 'Windows + OBS · 100 % Local · 20 s',
      sp_eyebrow: 'ARQUITECTURA LOCAL',
      sp_title: 'Sin nube, sin cuentas y control total desde OBS',
      sp_desc: 'OriginsPulse corre como servidor local en Windows y se integra como dock y fuentes de navegador en OBS sin subir tus capturas ni credenciales a terceros.',
      t1_title: 'Detector automático y HUD principal',
      t1_lead: 'Identifica ¡VICTORIA! / ¡DERROTA! y VICTORY! / DEFEAT! de fábrica directo desde tu captura de OBS.',
      t1_list: '<li>4 estilos broadcast (Origins Neon, Minimal, Esports Bar y Pill) + formato TikTok 9:16</li><li>Sin marca de agua, logo propio de tu canal, colores a medida y gráfica ECG Pulse</li><li>Detección automática de mazo y Líder Legendario (Auto-Deck) + gestor de plantillas</li><li>Atajos globales de Windows, comandos Twitch (!w, !l, !undo, !reset, !deck) y Stream Deck</li>',
      t2_title: 'Torneos Bo3/Bo5 y Studio OBS',
      t2_lead: 'Todo lo necesario para directos de torneo y comunidad sin hardware externo.',
      t2_list: '<li>Marcador Bo3 y Bo5 en vivo con Match Point, Decider y auto-score sincronizado</li><li>Pop-up !deck de 12 s en OBS activado por viewers del chat y banners de cambio de mazo</li><li>Ruleta de mazos en OBS y mando táctil desde el móvil por código QR en tu Wi-Fi</li><li>Triggers OBS (Auto-Hide en menús, Replay Buffer, filtro en derrota), YouTube, PNG y Discord</li>',
      t3_title: 'Coach competitivo local',
      t3_tag: 'BETA CERRADA · CREADORES Y PROS',
      t3_lead: 'Actualmente en pruebas cerradas junto a creadores de contenido y jugadores pros para recopilar datos reales de partidas y afinar las lecturas antes de abrirlo a toda la comunidad.',
      t3_list: '<li><strong>Scouting en vivo y memoria de rivales:</strong> reconoce al rival y su Líder al empezar y saca tu historial previo y notas privadas</li><li><strong>Matchups y Localizaciones:</strong> descubre contra qué Líderes Legendarios y en qué zonas del tablero ganas o pierdes más</li><li><strong>Lectura de ritmo y barreras:</strong> analiza partidas rápidas vs largas, fatiga en sesiones largas, rachas frías y cierre 20+20 / 20+40</li><li><strong>Recopilación calibrada:</strong> validado en directo en distintos monitores y torneos para garantizar lecturas fiables al abrirlo gratis</li>',
      sup_eyebrow: 'PROYECTO COMUNITARIO · SIN MUROS DE PAGO',
      sup_title: '100 % gratis para todos. Sostenido con donaciones.',
      sup_desc: 'Queremos que cualquier jugador o streamer de Origins TCG pueda usar OriginsPulse completo desde el primer día. Las donaciones son 100 % voluntarias y ayudan a mantenerlo actualizado.',
      c1_name: 'OriginsPulse Gratis', c1_role: 'Suite completa de marcador, torneos Bo3/Bo5 y Studio OBS', c1_badge: '100 % GRATIS',
      c1_price: '0 €', c1_period: 'para siempre · sin suscripciones',
      c1_list: '<li><strong>Todo desbloqueado:</strong> sin marca de agua, logo propio, 4 temas, TikTok 9:16 y Auto-Deck</li><li>Auto-detector W/L (ES + EN) listo de fábrica con gestor de plantillas</li><li><strong>HUD de Torneos Bo3 / Bo5</strong> (/tournament) con Match Point y auto-score</li><li><strong>Studio OBS completo:</strong> pop-up !deck, ruleta, alertas, mando móvil QR y triggers OBS</li><li>Historial de sesiones, capítulos YouTube, tarjetas PNG, Discord y exportación CSV/JSON</li><li class="note">Si te ahorra horas en directo, puedes invitar a un café al proyecto</li>',
      c1_cta_dl: 'Descargar gratis (.exe)',
      c1_cta_donate: 'Apoyar con una donación',
      c1_donate_note: 'Las donaciones son 100 % voluntarias y financian mantenimiento ante parches de Origins TCG, nuevos overlays y la evolución del Coach.',
      c1_donate_soon: 'Enlace de donaciones en preparación. ¡Gracias por querer apoyar el proyecto! Muy pronto estará activo aquí y en los directos de Checho.',
      c2_name: 'Coach Competitivo', c2_role: 'Pruebas cerradas con creadores de contenido y pros', c2_badge: 'FASE CERRADA',
      c2_stage: 'Beta', c2_period: 'recopilación de datos reales',
      c2_list: '<li><strong>Scouting en directo:</strong> historial automático contra cada rival, su Líder Legendario y tus notas tácticas privadas</li><li><strong>Analítica real de ladder y torneo:</strong> winrate por Líder rival, Localizaciones y plan de Barreras 20+20 / 20+40</li><li><strong>Por qué es cerrada ahora:</strong> estamos recopilando datos reales con creadores y pros para calibrar la precisión antes del lanzamiento abierto</li><li>Acceso mediante clave de tester en Ajustes para colaboradores de la fase de pruebas</li>',
      c2_status: 'En pruebas privadas junto a Checho, creadores de contenido y jugadores competitivos de Origins TCG. Cuando terminemos la recopilación y calibración, se abrirá a la comunidad.',
      c2_cta: 'Soy creador / pro · Solicitar acceso',
      st_eyebrow: 'PUESTA EN MARCHA',
      st_title: 'En OBS en cuatro pasos',
      s1_t: 'Instala en Windows', s1_d: 'Ejecuta OriginsPulse-Setup.exe. No pide permisos de administrador ni Python.',
      s2_t: 'Activa OBS WebSocket', s2_d: 'El asistente indica dónde copiar la contraseña de OBS y comprueba la conexión.',
      s3_t: 'Añade el overlay', s3_d: 'Elige tu captura de Origins TCG y crea la fuente del HUD o del torneo con un clic.',
      s4_t: 'Juega y emite', s4_d: 'Cada partida suma sola en el marcador, el torneo y tus estadísticas locales.',
      dl_title: 'OriginsPulse-Setup.exe · Edición única gratuita (Windows 10/11)',
      dl_meta: '100 % Gratis · Sin marca de agua · ~22 MB · Actualizable desde el panel',
      foot_note: 'OriginsPulse — Herramienta comunitaria gratuita de broadcast y estadísticas para Origins TCG. No afiliada a Koin Games.',
      foot_support: 'Contacto / Issues',
    },
    en: {
      nav_play: 'Sandbox', nav_demos: 'Demo', nav_specs: 'Features', nav_support: 'Donate & Coach', nav_install: 'Install', nav_dl: 'Download Free',
      hero_eyebrow: '100% FREE · WINDOWS 10/11 · OBS WEBSOCKET · EN / ES',
      hero_title: 'Auto W/L scoreboard, Bo3/Bo5 tournament HUD, and OBS Studio — free for Origins TCG.',
      hero_sub: 'One complete free edition with zero paywalls, zero watermarks, and zero subscriptions. Reads Victory and Defeat banners straight from OBS, with 4 broadcast themes, Bo3/Bo5 tournament HUD, !deck pop-ups, and roulette. Community-funded via optional donations.',
      hero_btn_dl: 'Download Free (.exe)',
      hero_btn_donate: 'Support with a Donation',
      fact_os_k: 'Requirements', fact_os_v: 'Windows 10/11 · No Python',
      fact_model_k: 'Model', fact_model_v: '100% Free · Donations',
      fact_coach_k: 'Coach', fact_coach_v: 'Closed Testing (Creators & Pros)',
      pg_stage_lbl: 'OBS PREVIEW · INTERACTIVE',
      bg_arena: 'Board', bg_dark: 'Dark', bg_grid: 'Grid', bg_light: 'Light',
      sim_win: '+1 Win', sim_loss: '+1 Loss', sim_undo: 'Undo', sim_reset: 'Reset', sim_auto: 'Auto',
      pg_themes: 'Visual Theme (all free)', pg_decks: 'Deck / Legendary Leader',
      pg_density: 'Density', fmt_full: 'Full', fmt_compact: 'Compact',
      pg_ovl_lang: 'Overlay Language', pg_scale: 'Scale', pg_opacity: 'Backdrop',
      tog_wr: 'Win Rate (%)', tog_st: 'Streak', tog_pips: 'Last 10', tog_deck: 'Active Deck',
      col_w: 'W', col_l: 'L', btn_reset_cols: 'Reset',
      pg_obs_url: 'OBS URL:', btn_copy: 'Copy', btn_copied: 'Copied',
      vid_eyebrow: 'ONE COMPLETE EDITION',
      vid_title: 'OriginsPulse in action',
      vid_badge: '100% FREE · NO WATERMARK',
      vid_bar_title: 'Full Demo · Auto W/L detector, 4 themes, Bo3/Bo5 Tournament HUD & OBS Studio',
      vid_bar_spec: 'Windows + OBS · 100% Local · 20 s',
      sp_eyebrow: 'LOCAL ARCHITECTURE',
      sp_title: 'Zero cloud, zero logins, full control inside OBS',
      sp_desc: 'OriginsPulse runs as a local Windows server and docks straight into OBS without uploading gameplay captures or account credentials.',
      t1_title: 'Auto Detector & Main HUD',
      t1_lead: 'Recognizes VICTORY! / DEFEAT! and ¡VICTORIA! / ¡DERROTA! out of the box straight from your OBS capture.',
      t1_list: '<li>All 4 broadcast styles (Origins Neon, Minimal, Esports Bar, Pill) + 9:16 TikTok Vertical</li><li>No watermark, custom channel logo slot, custom accent colors, and ECG Pulse sparkline</li><li>Automatic Deck &amp; Legendary Leader detection (Auto-Deck) + visual Template Manager</li><li>Windows global hotkeys, anonymous Twitch chat (!w, !l, !undo, !reset, !deck), and Stream Deck</li>',
      t2_title: 'Bo3/Bo5 Tournaments & OBS Studio',
      t2_lead: 'Built for live tournament broadcasts and community streams without external hardware.',
      t2_list: '<li>Live Bo3 and Bo5 scoreboard with Match Point, Decider, and automatic W/L scoring</li><li>12s OBS !deck pop-up triggered by viewers in chat plus deck-switch banners</li><li>On-stream Deck Roulette and Wi-Fi Mobile QR touch remote</li><li>OBS triggers (menu Auto-Hide, Replay Buffer, defeat filter), YouTube chapters, PNG cards &amp; Discord</li>',
      t3_title: 'Local Competitive Coach',
      t3_tag: 'CLOSED BETA · CREATORS & PROS',
      t3_lead: 'Currently in closed testing with content creators and pro players to gather real match data and calibrate accuracy before opening it to the whole community.',
      t3_list: '<li><strong>Live scouting &amp; opponent memory:</strong> spots your rival and their Legendary at match start, surfacing past record and private notes</li><li><strong>Matchups &amp; Locations:</strong> shows which enemy Legendaries and board Locations drive your best and worst winrates</li><li><strong>Pacing &amp; barrier reads:</strong> tracks fast vs late-game winrate, session fatigue, cold streaks, and 20+20 vs 20+40 win plans</li><li><strong>Calibrated rollout:</strong> battle-tested live across setups and tournaments to ensure rock-solid reads for public release</li>',
      sup_eyebrow: 'COMMUNITY PROJECT · NO PAYWALLS',
      sup_title: '100% free for everyone. Powered by donations.',
      sup_desc: 'Every Origins TCG player and streamer gets the full OriginsPulse broadcast suite from day one. Voluntary donations help keep updates, patches, and new tools shipping.',
      c1_name: 'OriginsPulse Free', c1_role: 'Full auto scoreboard, Bo3/Bo5 tournaments & OBS Studio', c1_badge: '100% FREE',
      c1_price: '€0', c1_period: 'forever · no subscriptions',
      c1_list: '<li><strong>Everything unlocked:</strong> zero watermark, custom logo, all 4 themes, 9:16 TikTok &amp; Auto-Deck</li><li>Built-in EN &amp; ES automatic W/L detection with Template Manager</li><li><strong>Bo3 / Bo5 Tournament HUD</strong> (/tournament) with Match Point &amp; auto-score</li><li><strong>Full OBS Studio:</strong> viewer !deck pop-up, Deck Roulette, alerts, Mobile QR Remote &amp; triggers</li><li>Session history, YouTube chapters, 16:9 / 9:16 PNG cards, Discord recap &amp; CSV/JSON export</li><li class="note">Enjoying OriginsPulse on stream? Buy the project a coffee anytime</li>',
      c1_cta_dl: 'Download Free (.exe)',
      c1_cta_donate: 'Support with a Donation',
      c1_donate_note: 'Donations are 100% optional and support game-patch maintenance, new broadcast overlays, and Coach development.',
      c1_donate_soon: 'Donation link coming soon. Thank you for wanting to support the project — it will be live here and on Checho’s streams shortly.',
      c2_name: 'Competitive Coach', c2_role: 'Closed testing with content creators & pro players', c2_badge: 'CLOSED TESTING',
      c2_stage: 'Beta', c2_period: 'real match data collection',
      c2_list: '<li><strong>Live scouting:</strong> automatic past record vs each rival, enemy Legendary detection, and private tactical notes</li><li><strong>Ladder &amp; tournament analytics:</strong> winrate by enemy Legendary, board Locations, and 20+20 / 20+40 Barrier plans</li><li><strong>Why closed testing first:</strong> we are gathering real gameplay data with creators and pros to calibrate accuracy before public release</li><li>Tester key activation in Settings for closed-beta collaborators</li>',
      c2_status: 'Running private tests with Checho, content creators, and competitive Origins TCG players. Once calibration wraps up, Coach opens to the community.',
      c2_cta: 'Creator / Pro · Request Beta Access',
      st_eyebrow: 'QUICK SETUP',
      st_title: 'Running in OBS in four steps',
      s1_t: 'Install on Windows', s1_d: 'Run OriginsPulse-Setup.exe. No administrator rights or Python needed.',
      s2_t: 'Enable OBS WebSocket', s2_d: 'The wizard shows where to copy your OBS password and checks the link.',
      s3_t: 'Add the browser source', s3_d: 'Pick your Origins TCG capture and insert the HUD or tournament bar in one click.',
      s4_t: 'Play & broadcast', s4_d: 'Matches update automatically across your HUD, tournament bar, and local history.',
      dl_title: 'OriginsPulse-Setup.exe · Single Free Edition (Windows 10/11)',
      dl_meta: '100% Free · No watermark · ~22 MB · In-app update check',
      foot_note: 'OriginsPulse — Free community broadcast HUD and match tracker for Origins TCG. Not affiliated with Koin Games.',
      foot_support: 'Contact / Issues',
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

  function wireDonateButton(){
    const btn = $('donateBtn');
    const note = $('donateNote');
    if (!btn) return;
    if (DONATE_URL){
      btn.href = DONATE_URL;
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.onclick = null;
    } else {
      btn.href = '#support';
      btn.onclick = e => {
        e.preventDefault();
        if (note){
          note.textContent = t('c1_donate_soon');
          note.classList.add('highlight');
        }
      };
    }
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

  $('cWin').value = DEF_WIN;
  $('cLoss').value = DEF_LOSS;

  $('langSeg').querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      uiLang = b.dataset.v;
      state.lang = uiLang;
      $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === state.lang)));
      applyI18n();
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
      const exe = (rel.assets || []).find(a => /\.exe$/i.test(a.name));
      if (exe && exe.browser_download_url){
        document.querySelectorAll('.dl-link').forEach(a => { a.href = exe.browser_download_url; });
      }
    })
    .catch(() => {});

  addEventListener('resize', () => renderHud());
  $('pgLang').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === state.lang)));
  wireDonateButton();
  applyI18n();
  renderHud();
})();
