const CHUNK_SIZE = 2 * 1024 * 1024;

const I18N = {
  ca: {
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navRig: "SOUND SYSTEM",
    navCrew: "CREW",
    navSessions: "SESSIONS",
    navArchive: "ARXIU",
    navContact: "CONTACTE",
    btnBooth: "CABINA",
    btnBoothOpen: "CABINA ●",
    heroTagline:
      "Col·lectiu underground i cultura de sound system a Reus. Breakbeat, Jungle, Techno i Tribe amb equip propi Martin Audio.",
    heroBtnSessions: "ESCOLTAR SESSIONS",
    heroBtnRig: "VEURE EL SOUND SYSTEM",
    rigTitle: "Equip propi Martin Audio",
    rigLead:
      "Un sound system pensat per sonar fort, net i amb pegada. Carregar caixes, cablejar i ajustar la sala fins que els greus es notin de debò.",
    rigCapMain: "Stack Martin Audio · Breaking Beats Sound System",
    rigCapSub: "Muntatge, flightcases i preparació de l'equip",
    specSystem: "EQUIP",
    specStyles: "ESTILS",
    specOrigin: "ORIGEN",
    specMode: "FILOSOFIA",
    specModeVal: "Autogestió · Cultura Sound System",
    crewTitle: "El col·lectiu",
    crewLead:
      "Quatre membres en actiu, moltes nits compartides i un munt d'aprenentatge des d'aquell primer dijous del 2015.",
    rolePol4nski: "Fundador · Breakbeat / Techno / Acid",
    descPol4nski:
      "Impulsor de la idea original el 2015 al Soterrani. Digital, directes amb iPad i 140 BPM com a casa base.",
    rolePardo: "Des del dia 1 · Sound System & Selector",
    descPardo:
      "Present des del primer moment al Soterrani el 2015, empenyent el projecte i les festes des de l'inici.",
    roleBurlo: "Crew · Resident & Sound System",
    descBurlo:
      "Energia en cabina i implicació total en l'equip, portant el so del col·lectiu a cada festa.",
    roleSignal: "Èric GBN · Crew & Sound System",
    descSignal:
      "Ritmes trencats, pressió de greus i part clau de l'equip actual de Breaking Beats.",
    crewNote:
      "<strong>Menció especial:</strong> En els inicis també en va formar part <strong>Àlex (DJ Slice)</strong>, que més endavant va crear el seu propi projecte, <strong>La Kultural</strong> — sempre bon rotllo i respecte. I tot el respecte a la resta de gent i col·lectius de Reus, Tarragona i arreu que fan créixer l'escena cada cap de setmana.",
    sessionsTitle: "Arxiu de sessions",
    sessionsLead: "Sets de la crew, gravacions de festes i seleccions directes del col·lectiu.",
    btnUpload: "+ PUJAR SESSIÓ",
    filterAll: "TOT",
    filterDirect: "ÀUDIO DIRECTE",
    filterExternal: "EXTERN",
    emptyTitle: "Encara no hi ha sessions penjades al col·lectiu.",
    emptySub:
      "Els membres de la crew podeu entrar a Cabina per pujar MP3/WAV/FLAC directament a Netlify Blobs o enllaçar sessions de SoundCloud, Mixcloud i YouTube.",
    btnOpenBooth: "OBRIR CABINA ADMIN",
    archiveTitle: "Des del 08.10.2015",
    archiveLead:
      "Cartells, adhesius al carrer, cabines i l'evolució del projecte des de la primera nit al Soterrani de Reus.",
    gal1: "08.10.2015 · Primer cartell i primer logo al Soterrani (Reus)",
    gal2: "Adhesius de Breaking Beats al carrer",
    gal3: "Directe en cabina · So en brut",
    contactTitle: "Festes, col·laboracions i sound system",
    contactLead:
      "Si vols muntar una nit, portar el col·lectiu o parlar de l'equip de so, escriu-nos directament per aquí o per Instagram.",
    lblName: "NOM / COL·LECTIU",
    lblEmail: "CORREU",
    lblType: "MOTIU",
    lblDate: "DATA I LLOC",
    lblMsg: "MISSATGE",
    optCrew: "Booking Col·lectiu",
    optRig: "Sound System Martin Audio",
    optParty: "Col·laboració / Festa",
    optOther: "Altres",
    btnSend: "ENVIAR",
    adminTitle: "Cabina de sessions",
    adminHint:
      "Contrasenya de la crew per pujar sessions en MP3/WAV/M4A/OGG/FLAC a Netlify Blobs o enllaços externs.",
    lblPass: "CONTRASENYA",
    btnUnlock: "ENTRAR",
    adminOpen: "CABINA OBERTA",
    btnLock: "TANCAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "ARROSSEGA O TRIA L'ÀUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC",
    lblSessTitle: "TÍTOL *",
    lblGenre: "ESTIL",
    lblArtist: "ARTISTA / FESTA",
    lblSessDate: "DATA",
    lblDur: "DURADA",
    lblCover: "PORTADA (OPCIONAL)",
    lblNotes: "NOTES",
    btnPublish: "PUBLICAR SESSIÓ",
    play: "PLAY",
    pause: "PAUSA",
    sending: "Enviant...",
    sentOk: "Missatge rebut.",
    sentErr: "Error en enviar.",
  },
  es: {
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navRig: "SOUND SYSTEM",
    navCrew: "CREW",
    navSessions: "SESIONES",
    navArchive: "ARCHIVO",
    navContact: "CONTACTO",
    btnBooth: "CABINA",
    btnBoothOpen: "CABINA ●",
    heroTagline:
      "Colectivo underground y cultura de sound system en Reus. Breakbeat, Jungle, Techno y Tribe con equipo propio Martin Audio.",
    heroBtnSessions: "ESCUCHAR SESIONES",
    heroBtnRig: "VER EL SOUND SYSTEM",
    rigTitle: "Equipo propio Martin Audio",
    rigLead:
      "Un sound system hecho para sonar fuerte, limpio y con pegada. Cargar cajas, cablear y ajustar la sala hasta que los graves se sientan de verdad.",
    rigCapMain: "Stack Martin Audio · Breaking Beats Sound System",
    rigCapSub: "Montaje, flightcases y preparación del equipo",
    specSystem: "EQUIPO",
    specStyles: "ESTILOS",
    specOrigin: "ORIGEN",
    specMode: "FILOSOFÍA",
    specModeVal: "Autogestión · Cultura Sound System",
    crewTitle: "El colectivo",
    crewLead:
      "Cuatro miembros en activo, muchas noches compartidas y mucho aprendizaje desde aquel primer jueves de 2015.",
    rolePol4nski: "Fundador · Breakbeat / Techno / Acid",
    descPol4nski:
      "Impulsor de la idea original en 2015 en El Soterrani. Digital, directos con iPad y 140 BPM como base.",
    rolePardo: "Desde el día 1 · Sound System & Selector",
    descPardo:
      "Presente desde el primer día en El Soterrani en 2015, empujando el proyecto y las fiestas desde el inicio.",
    roleBurlo: "Crew · Resident & Sound System",
    descBurlo:
      "Energía en cabina e implicación total en el equipo, llevando el sonido del colectivo a cada fiesta.",
    roleSignal: "Èric GBN · Crew & Sound System",
    descSignal:
      "Ritmos rotos, presión de graves y pieza clave del equipo actual de Breaking Beats.",
    crewNote:
      "<strong>Mención especial:</strong> En los inicios también formó parte <strong>Àlex (DJ Slice)</strong>, que más adelante creó su propio proyecto, <strong>La Kultural</strong> — siempre buen rollo y respeto. Y todo el respeto al resto de gente y colectivos de Reus, Tarragona y otros sitios que mantienen viva la escena.",
    sessionsTitle: "Archivo de sesiones",
    sessionsLead: "Sets de la crew, grabaciones de fiestas y selecciones del colectivo.",
    btnUpload: "+ SUBIR SESIÓN",
    filterAll: "TODO",
    filterDirect: "AUDIO DIRECTO",
    filterExternal: "EXTERNO",
    emptyTitle: "Todavía no hay sesiones subidas al colectivo.",
    emptySub:
      "Los miembros de la crew podéis entrar en Cabina para subir MP3/WAV/FLAC directamente a Netlify Blobs o enlazar SoundCloud, Mixcloud y YouTube.",
    btnOpenBooth: "ABRIR CABINA ADMIN",
    archiveTitle: "Desde el 08.10.2015",
    archiveLead:
      "Carteles, pegatinas en la calle, cabinas y la evolución del proyecto desde la primera noche en El Soterrani de Reus.",
    gal1: "08.10.2015 · Primer cartel y primer logo en El Soterrani (Reus)",
    gal2: "Pegatinas de Breaking Beats en la calle",
    gal3: "Directo en cabina · Sonido crudo",
    contactTitle: "Fiestas, colaboraciones y sound system",
    contactLead:
      "Si quieres montar una noche, traer al colectivo o hablar del equipo de sonido, escríbenos por aquí o por Instagram.",
    lblName: "NOMBRE / COLECTIVO",
    lblEmail: "CORREO",
    lblType: "MOTIVO",
    lblDate: "FECHA Y LUGAR",
    lblMsg: "MENSAJE",
    optCrew: "Booking Colectivo",
    optRig: "Sound System Martin Audio",
    optParty: "Colaboración / Fiesta",
    optOther: "Otros",
    btnSend: "ENVIAR",
    adminTitle: "Cabina de sesiones",
    adminHint:
      "Contraseña de la crew para subir sesiones MP3/WAV/M4A/OGG/FLAC a Netlify Blobs o enlaces externos.",
    lblPass: "CONTRASEÑA",
    btnUnlock: "ENTRAR",
    adminOpen: "CABINA ABIERTA",
    btnLock: "CERRAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ARRASTRA O ELIGE EL AUDIO",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC",
    lblSessTitle: "TÍTULO *",
    lblGenre: "ESTILO",
    lblArtist: "ARTISTA / FIESTA",
    lblSessDate: "FECHA",
    lblDur: "DURACIÓN",
    lblCover: "PORTADA (OPCIONAL)",
    lblNotes: "NOTAS",
    btnPublish: "PUBLICAR SESIÓN",
    play: "PLAY",
    pause: "PAUSA",
    sending: "Enviando...",
    sentOk: "Mensaje recibido.",
    sentErr: "Error al enviar.",
  },
  en: {
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navRig: "SOUND SYSTEM",
    navCrew: "CREW",
    navSessions: "SESSIONS",
    navArchive: "ARCHIVE",
    navContact: "CONTACT",
    btnBooth: "BOOTH",
    btnBoothOpen: "BOOTH ●",
    heroTagline:
      "Underground collective and sound system culture from Reus. Breakbeat, Jungle, Techno, and Tribe powered by our own Martin Audio rig.",
    heroBtnSessions: "LISTEN TO SESSIONS",
    heroBtnRig: "SEE THE SOUND SYSTEM",
    rigTitle: "Martin Audio Sound System",
    rigLead:
      "Built to play loud, clean, and punchy. Loading boxes, wiring up, and tuning the room until the bass hits properly.",
    rigCapMain: "Martin Audio Stack · Breaking Beats Sound System",
    rigCapSub: "Rig setup, flightcases, and prep",
    specSystem: "RIG",
    specStyles: "STYLES",
    specOrigin: "ORIGIN",
    specMode: "ETHOS",
    specModeVal: "Independent · Sound System Culture",
    crewTitle: "The Crew",
    crewLead:
      "Four active members, plenty of late nights, and a lot of learning since that first Thursday in 2015.",
    rolePol4nski: "Founder · Breakbeat / Techno / Acid",
    descPol4nski:
      "Started the project back in 2015 at El Soterrani. Digital booth, iPad live setups, and 140 BPM at the core.",
    rolePardo: "Day One · Sound System & Selector",
    descPardo:
      "In from the very first night at El Soterrani in 2015, pushing the collective and its nights forward.",
    roleBurlo: "Crew · Resident & Sound System",
    descBurlo:
      "Booth energy and hands-on dedication to the rig, bringing the collective sound to every floor.",
    roleSignal: "Èric GBN · Crew & Sound System",
    descSignal:
      "Broken beats, low-end weight, and a core part of Breaking Beats today.",
    crewNote:
      "<strong>Shoutout:</strong> Early on <strong>Àlex (DJ Slice)</strong> was also part of the journey before launching his own project, <strong>La Kultural</strong> — always good vibes and respect. Full respect to everyone in Reus, Tarragona, and beyond who keeps the scene alive.",
    sessionsTitle: "Sessions Archive",
    sessionsLead: "Crew mixes, live recordings, and collective selections.",
    btnUpload: "+ UPLOAD SESSION",
    filterAll: "ALL",
    filterDirect: "DIRECT AUDIO",
    filterExternal: "EXTERNAL",
    emptyTitle: "No collective sessions uploaded yet.",
    emptySub:
      "Crew members can open Booth Admin to upload MP3/WAV/FLAC mixes to Netlify Blobs or link SoundCloud, Mixcloud, and YouTube sets.",
    btnOpenBooth: "OPEN BOOTH ADMIN",
    archiveTitle: "Since 08.10.2015",
    archiveLead:
      "Flyers, street stickers, booths, and how the collective grew since night one at El Soterrani in Reus.",
    gal1: "08.10.2015 · First flyer & original logo at El Soterrani (Reus)",
    gal2: "Breaking Beats street stickers",
    gal3: "Live booth · Raw sound",
    contactTitle: "Parties, Collabs & Sound System",
    contactLead:
      "Want to book the crew, collaborate on a night, or talk about the Martin Audio rig? Drop a message below or hit Instagram.",
    lblName: "NAME / CREW",
    lblEmail: "EMAIL",
    lblType: "TOPIC",
    lblDate: "DATE & LOCATION",
    lblMsg: "MESSAGE",
    optCrew: "Crew Booking",
    optRig: "Martin Audio Sound System",
    optParty: "Collab / Party",
    optOther: "Other",
    btnSend: "SEND",
    adminTitle: "Session Booth",
    adminHint:
      "Crew passcode to upload MP3/WAV/M4A/OGG/FLAC sets to Netlify Blobs or add external mix links.",
    lblPass: "PASSCODE",
    btnUnlock: "ENTER",
    adminOpen: "BOOTH OPEN",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "DROP OR PICK AUDIO FILE",
    dropSub: "MP3 · WAV · M4A · OGG · FLAC",
    lblSessTitle: "TITLE *",
    lblGenre: "STYLE",
    lblArtist: "ARTIST / EVENT",
    lblSessDate: "DATE",
    lblDur: "DURATION",
    lblCover: "COVER (OPTIONAL)",
    lblNotes: "NOTES",
    btnPublish: "PUBLISH SESSION",
    play: "PLAY",
    pause: "PAUSE",
    sending: "Sending...",
    sentOk: "Message received.",
    sentErr: "Failed to send.",
  },
};

function detectLang() {
  const saved = localStorage.getItem("bb_lang");
  if (saved && I18N[saved]) return saved;
  const nav = (navigator.language || "ca").toLowerCase();
  if (nav.startsWith("es")) return "es";
  if (nav.startsWith("en")) return "en";
  return "ca";
}

const state = {
  lang: detectLang(),
  sessions: [],
  filter: "all",
  isAdmin: false,
  adminToken: sessionStorage.getItem("bb_admin_token") || "",
  uploadMode: "upload",
  selectedAudioFile: null,
  detectedDurationSeconds: null,
  activeSessionId: null,
  isPlaying: false,
};

const $ = (id) => document.getElementById(id);

const els = {
  langSwitch: $("lang-switch"),
  openAdminBtn: $("open-admin-btn"),
  adminTriggerLabel: $("admin-trigger-label"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  filterBar: $("filter-bar"),
  sessionsLoading: $("sessions-loading"),
  sessionsGrid: $("sessions-grid"),
  emptyArchive: $("empty-archive"),
  audioDeck: $("audio-deck"),
  audio: $("global-audio"),
  deckLiveDot: $("deck-live-dot"),
  deckTitle: $("deck-title"),
  deckSub: $("deck-sub"),
  deckPlayBtn: $("deck-play-btn"),
  deckPlayText: $("deck-play-text"),
  deckRewBtn: $("deck-rew-btn"),
  deckFwdBtn: $("deck-fwd-btn"),
  deckVolumeSlider: $("deck-volume-slider"),
  deckCloseBtn: $("deck-close-btn"),
  deckCurrentTime: $("deck-current-time"),
  deckDuration: $("deck-duration"),
  deckProgressWrap: $("deck-progress-wrap"),
  deckProgressFill: $("deck-progress-fill"),
  deckProgressBuffered: $("deck-progress-buffered"),
  embedModal: $("embed-modal"),
  embedModalTitle: $("embed-modal-title"),
  embedModalProvider: $("embed-modal-provider"),
  embedFrameContainer: $("embed-frame-container"),
  closeEmbedModal: $("close-embed-modal"),
  adminDrawer: $("admin-drawer"),
  closeAdminBtn: $("close-admin-btn"),
  adminLoginView: $("admin-login-view"),
  adminConsoleView: $("admin-console-view"),
  adminLoginForm: $("admin-login-form"),
  adminPasswordInput: $("admin-password-input"),
  adminLoginError: $("admin-login-error"),
  adminLoginSubmit: $("admin-login-submit"),
  adminLogoutBtn: $("admin-logout-btn"),
  tabModeUpload: $("tab-mode-upload"),
  tabModeEmbed: $("tab-mode-embed"),
  uploadFileGroup: $("upload-file-group"),
  embedUrlGroup: $("embed-url-group"),
  audioDropzone: $("audio-dropzone"),
  audioFileInput: $("session-audio-file"),
  audioFileLabel: $("audio-file-label"),
  audioFileMeta: $("audio-file-meta"),
  embedUrlInput: $("session-embed-url"),
  uploadForm: $("session-upload-form"),
  titleInput: $("session-title"),
  genreInput: $("session-genre"),
  bpmInput: $("session-bpm"),
  venueInput: $("session-venue"),
  dateInput: $("session-date"),
  durationInput: $("session-duration"),
  coverFileInput: $("session-cover-file"),
  descInput: $("session-desc"),
  tracklistInput: $("session-tracklist"),
  uploadProgress: $("upload-progress"),
  uploadProgressLabel: $("upload-progress-label"),
  uploadProgressPct: $("upload-progress-pct"),
  uploadProgressFill: $("upload-progress-fill"),
  uploadError: $("upload-error"),
  publishBtn: $("publish-session-btn"),
  bookingForm: $("booking-form"),
  bookingStatus: $("booking-status"),
  bookingSubmitBtn: $("booking-submit-btn"),
  toastContainer: $("toast-container"),
};

function t(k) {
  return I18N[state.lang]?.[k] ?? I18N.ca[k] ?? k;
}

function applyLang(lang) {
  if (!I18N[lang]) return;
  state.lang = lang;
  localStorage.setItem("bb_lang", lang);
  document.documentElement.lang = lang;
  document.title = t("pageTitle");

  els.langSwitch.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
  });

  updateAdminUI();
  renderFilters();
  renderSessions();
}

function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.2s ease";
    setTimeout(() => el.remove(), 220);
  }, 3200);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const p = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${p(h)}:${p(m)}:${p(r)}` : `${p(m)}:${p(r)}`;
}

function formatBytes(b) {
  if (!b) return "0 B";
  const mb = b / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(b / 1024).toFixed(0)} KB`;
}

function escapeHtml(s = "") {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function authHeaders(extra = {}) {
  const h = { ...extra };
  if (state.adminToken) h.Authorization = `Bearer ${state.adminToken}`;
  return h;
}

async function checkAdmin() {
  try {
    const res = await fetch("/api/auth", { headers: authHeaders() });
    if (!res.ok) return;
    const data = await res.json();
    state.isAdmin = Boolean(data.authenticated);
    updateAdminUI();
  } catch {}
}

async function fetchSessions() {
  els.sessionsLoading.classList.remove("hidden");
  els.emptyArchive.classList.add("hidden");
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.sessions = Array.isArray(data.sessions) ? data.sessions : [];
  } catch {
    state.sessions = [];
  } finally {
    els.sessionsLoading.classList.add("hidden");
    renderFilters();
    renderSessions();
  }
}

function renderFilters() {
  const genres = Array.from(new Set(state.sessions.map((s) => s.genre).filter(Boolean))).slice(0, 5);
  const items = [
    { key: "all", label: `${t("filterAll")} (${state.sessions.length})` },
    { key: "upload", label: t("filterDirect") },
    { key: "embed", label: t("filterExternal") },
    ...genres.map((g) => ({ key: `genre:${g}`, label: g })),
  ];
  els.filterBar.innerHTML = items
    .map(
      (c) =>
        `<button type="button" class="filter-chip ${state.filter === c.key ? "active" : ""}" data-filter="${escapeHtml(c.key)}">${escapeHtml(c.label)}</button>`
    )
    .join("");
}

function getFiltered() {
  if (state.filter === "all") return state.sessions;
  if (state.filter === "upload" || state.filter === "embed") {
    return state.sessions.filter((s) => s.sourceType === state.filter);
  }
  if (state.filter.startsWith("genre:")) {
    return state.sessions.filter((s) => s.genre === state.filter.slice(6));
  }
  return state.sessions;
}

function renderSessions() {
  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }
  els.emptyArchive.classList.add("hidden");
  const list = getFiltered();
  if (list.length === 0) {
    els.sessionsGrid.innerHTML = `<div class="empty-box"><p class="empty-sub">—</p></div>`;
    return;
  }

  els.sessionsGrid.innerHTML = list
    .map((s, idx) => {
      const n = String(list.length - idx).padStart(2, "0");
      const cur = state.activeSessionId === s.id;
      const playing = cur && state.isPlaying;
      const dur = s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");
      const thumb = s.coverUrl
        ? `<img src="${escapeHtml(s.coverUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" />`
        : `<span>#${n}</span>`;
      const tracks =
        Array.isArray(s.tracklist) && s.tracklist.length > 0
          ? `<details class="sess-tracks"><summary>TRACKLIST (${s.tracklist.length})</summary><ol>${s.tracklist
              .map((tr) => `<li>${escapeHtml(tr)}</li>`)
              .join("")}</ol></details>`
          : "";
      const del = state.isAdmin
        ? `<button type="button" class="del-btn" data-delete-id="${escapeHtml(s.id)}">×</button>`
        : "";

      return `
        <div class="sess-row ${cur ? "is-playing" : ""}">
          <div class="sess-main">
            <div class="sess-left">
              <div class="sess-thumb">${thumb}</div>
              <div style="min-width:0">
                <h3 class="sess-title">${escapeHtml(s.title)}</h3>
                <div class="sess-meta">${escapeHtml(s.genre || "Set")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}${dur ? ` · ${escapeHtml(dur)}` : ""}${s.venue ? ` · ${escapeHtml(s.venue)}` : ""}</div>
              </div>
            </div>
            <div class="sess-actions">
              <button type="button" class="play-btn" data-play-id="${escapeHtml(s.id)}">${playing ? escapeHtml(t("pause")) : escapeHtml(t("play"))}</button>
              ${del}
            </div>
          </div>
          ${tracks}
        </div>
      `;
    })
    .join("");
}

function playSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s) return;
  if (s.sourceType === "embed") {
    if (!els.audio.paused) els.audio.pause();
    if (!s.embedSrc) {
      if (s.embedUrl) window.open(s.embedUrl, "_blank", "noopener,noreferrer");
      return;
    }
    els.embedModalProvider.textContent = (s.embedProvider || "EXTERNAL").toUpperCase();
    els.embedModalTitle.textContent = s.title;
    els.embedFrameContainer.innerHTML = `<iframe src="${escapeHtml(s.embedSrc)}" allow="autoplay; encrypted-media; fullscreen" loading="lazy" title="${escapeHtml(s.title)}"></iframe>`;
    els.embedModal.classList.remove("hidden");
    return;
  }

  if (state.activeSessionId === s.id) {
    if (els.audio.paused) els.audio.play().catch(() => {});
    else els.audio.pause();
    return;
  }

  state.activeSessionId = s.id;
  els.audioDeck.classList.remove("hidden");
  els.deckTitle.textContent = s.title;
  els.deckSub.textContent = `${s.genre || "Breaking Beats"}${s.bpm ? ` · ${s.bpm} BPM` : ""}`;
  els.deckCurrentTime.textContent = "00:00";
  els.deckDuration.textContent = s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "--:--");
  els.audio.src = s.audioUrl || `/api/audio/${s.id}`;
  els.audio.volume = Number(els.deckVolumeSlider.value);
  els.audio.play().catch((err) => showToast(`Audio error: ${err.message}`));
  renderSessions();
}

function updateAdminUI() {
  els.openAdminBtn.classList.toggle("is-unlocked", state.isAdmin);
  els.adminTriggerLabel.textContent = state.isAdmin ? t("btnBoothOpen") : t("btnBooth");
  els.sessionsUploadCta.classList.toggle("hidden", !state.isAdmin);
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
}

function openAdmin() {
  els.adminDrawer.classList.remove("hidden");
  els.adminLoginError.classList.add("hidden");
  els.uploadError.classList.add("hidden");
  if (!state.isAdmin) setTimeout(() => els.adminPasswordInput.focus(), 60);
}

function closeAdmin() {
  els.adminDrawer.classList.add("hidden");
}

function setUploadMode(mode) {
  state.uploadMode = mode;
  els.tabModeUpload.classList.toggle("active", mode === "upload");
  els.tabModeEmbed.classList.toggle("active", mode === "embed");
  els.uploadFileGroup.classList.toggle("hidden", mode !== "upload");
  els.embedUrlGroup.classList.toggle("hidden", mode !== "embed");
}

async function compressCover(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(bmp.width * scale));
  c.height = Math.max(1, Math.round(bmp.height * scale));
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Cover error"))), "image/jpeg", 0.86));
}

function inspectAudio(file) {
  state.selectedAudioFile = file;
  state.detectedDurationSeconds = null;
  els.audioFileLabel.textContent = file.name;
  els.audioFileMeta.textContent = `${formatBytes(file.size)}`;
  if (!els.titleInput.value.trim()) {
    els.titleInput.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  }
  const u = URL.createObjectURL(file);
  const p = new Audio();
  p.preload = "metadata";
  p.onloadedmetadata = () => {
    if (Number.isFinite(p.duration) && p.duration > 0) {
      state.detectedDurationSeconds = Math.round(p.duration);
      els.durationInput.value = formatTime(p.duration);
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(p.duration)}`;
    }
    URL.revokeObjectURL(u);
  };
  p.onerror = () => URL.revokeObjectURL(u);
  p.src = u;
}

function genId() {
  const b = new Uint8Array(6);
  crypto.getRandomValues(b);
  return `bb-${Date.now().toString(36)}-${Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("")}`;
}

async function handlePublish(e) {
  e.preventDefault();
  els.uploadError.classList.add("hidden");
  const title = els.titleInput.value.trim();
  if (!title) return;
  const id = genId();
  const tracklist = els.tracklistInput.value.split("\n").map((l) => l.trim()).filter(Boolean);
  els.publishBtn.disabled = true;

  try {
    let hasCover = false;
    const coverFile = els.coverFileInput.files?.[0];

    if (state.uploadMode === "upload") {
      const file = state.selectedAudioFile;
      if (!file) throw new Error("Select an audio file.");
      const chunks = Math.ceil(file.size / CHUNK_SIZE);
      setProg(true, `Chunk 1 / ${chunks}`, 2);
      for (let i = 0; i < chunks; i++) {
        const start = i * CHUNK_SIZE;
        const end = Math.min(file.size, start + CHUNK_SIZE);
        const r = await fetch(`/api/upload/${id}/chunk/${i}`, {
          method: "PUT",
          headers: authHeaders({ "Content-Type": "application/octet-stream" }),
          body: file.slice(start, end),
        });
        if (!r.ok) throw new Error(`Chunk ${i + 1} failed (${r.status})`);
        setProg(true, `${formatBytes(end)} / ${formatBytes(file.size)}`, Math.round(((i + 1) / chunks) * 88));
      }
    } else {
      if (!els.embedUrlInput.value.trim()) throw new Error("Paste a mix URL.");
      setProg(true, "URL...", 45);
    }

    if (coverFile) {
      setProg(true, "Cover...", 92);
      const comp = await compressCover(coverFile);
      const cr = await fetch(`/api/upload/${id}/cover`, {
        method: "PUT",
        headers: authHeaders({ "Content-Type": "image/jpeg" }),
        body: comp,
      });
      if (!cr.ok) throw new Error("Cover failed");
      hasCover = true;
    }

    setProg(true, "Saving...", 96);
    const payload = {
      id,
      title,
      genre: els.genreInput.value.trim() || "Breakbeat / Jungle",
      bpm: els.bpmInput.value ? Number(els.bpmInput.value) : null,
      venue: els.venueInput.value.trim(),
      recordedAt: els.dateInput.value || new Date().toISOString().slice(0, 10),
      durationLabel: els.durationInput.value.trim(),
      durationSeconds: state.detectedDurationSeconds,
      description: els.descInput.value.trim(),
      tracklist,
      sourceType: state.uploadMode,
      hasCover,
    };
    if (state.uploadMode === "upload") {
      payload.totalSize = state.selectedAudioFile.size;
      payload.chunkSize = CHUNK_SIZE;
      payload.chunkCount = Math.ceil(state.selectedAudioFile.size / CHUNK_SIZE);
      payload.mimeType = state.selectedAudioFile.type || "audio/mpeg";
    } else {
      payload.embedUrl = els.embedUrlInput.value.trim();
    }

    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d.error || "Publish failed");

    setProg(true, "OK", 100);
    showToast(`"${title}" OK`);
    els.uploadForm.reset();
    state.selectedAudioFile = null;
    els.audioFileLabel.textContent = t("dropTitle");
    els.audioFileMeta.textContent = t("dropSub");
    els.dateInput.value = new Date().toISOString().slice(0, 10);
    await fetchSessions();
    setTimeout(() => {
      setProg(false);
      closeAdmin();
    }, 400);
  } catch (err) {
    els.uploadError.textContent = err.message;
    els.uploadError.classList.remove("hidden");
    setProg(false);
  } finally {
    els.publishBtn.disabled = false;
  }
}

function setProg(v, lbl = "", pct = 0) {
  els.uploadProgress.classList.toggle("hidden", !v);
  if (v) {
    els.uploadProgressLabel.textContent = lbl;
    els.uploadProgressPct.textContent = `${pct}%`;
    els.uploadProgressFill.style.width = `${pct}%`;
  }
}

async function deleteSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s || !window.confirm(`Delete "${s.title}"?`)) return;
  const r = await fetch(`/api/sessions/${encodeURIComponent(id)}`, { method: "DELETE", headers: authHeaders() });
  if (r.ok) {
    showToast(`Deleted "${s.title}"`);
    await fetchSessions();
  }
}

function bindEvents() {
  $("footer-year").textContent = String(new Date().getFullYear());
  els.dateInput.value = new Date().toISOString().slice(0, 10);

  els.langSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) applyLang(b.dataset.lang);
  });

  els.openAdminBtn.addEventListener("click", openAdmin);
  els.sessionsUploadCta.addEventListener("click", openAdmin);
  els.emptyOpenAdminBtn.addEventListener("click", openAdmin);
  els.closeAdminBtn.addEventListener("click", closeAdmin);
  els.adminDrawer.addEventListener("click", (e) => { if (e.target === els.adminDrawer) closeAdmin(); });
  els.closeEmbedModal.addEventListener("click", () => { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; });
  els.embedModal.addEventListener("click", (e) => { if (e.target === els.embedModal) { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; } });

  els.filterBar.addEventListener("click", (e) => {
    const c = e.target.closest(".filter-chip");
    if (!c) return;
    state.filter = c.dataset.filter;
    renderFilters();
    renderSessions();
  });

  els.sessionsGrid.addEventListener("click", (e) => {
    const p = e.target.closest("[data-play-id]");
    if (p) { playSession(p.dataset.playId); return; }
    const d = e.target.closest("[data-delete-id]");
    if (d) deleteSession(d.dataset.deleteId);
  });

  els.deckPlayBtn.addEventListener("click", () => {
    if (!els.audio.src) return;
    if (els.audio.paused) els.audio.play().catch(() => {});
    else els.audio.pause();
  });
  els.deckRewBtn.addEventListener("click", () => { if (els.audio.src) els.audio.currentTime = Math.max(0, els.audio.currentTime - 15); });
  els.deckFwdBtn.addEventListener("click", () => { if (els.audio.src && Number.isFinite(els.audio.duration)) els.audio.currentTime = Math.min(els.audio.duration, els.audio.currentTime + 30); });
  els.deckVolumeSlider.addEventListener("input", (e) => { els.audio.volume = Number(e.target.value); });
  els.deckCloseBtn.addEventListener("click", () => { els.audio.pause(); els.audioDeck.classList.add("hidden"); state.isPlaying = false; state.activeSessionId = null; renderSessions(); });
  els.deckProgressWrap.addEventListener("click", (e) => {
    if (!els.audio.src || !Number.isFinite(els.audio.duration)) return;
    const r = els.deckProgressWrap.getBoundingClientRect();
    els.audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * els.audio.duration;
  });

  els.audio.addEventListener("play", () => { state.isPlaying = true; els.deckLiveDot.classList.add("active"); els.deckPlayText.textContent = t("pause"); renderSessions(); });
  els.audio.addEventListener("pause", () => { state.isPlaying = false; els.deckLiveDot.classList.remove("active"); els.deckPlayText.textContent = t("play"); renderSessions(); });
  els.audio.addEventListener("ended", () => { state.isPlaying = false; els.deckLiveDot.classList.remove("active"); els.deckPlayText.textContent = t("play"); renderSessions(); });
  els.audio.addEventListener("loadedmetadata", () => { if (Number.isFinite(els.audio.duration)) els.deckDuration.textContent = formatTime(els.audio.duration); });
  els.audio.addEventListener("timeupdate", () => {
    els.deckCurrentTime.textContent = formatTime(els.audio.currentTime || 0);
    if (els.audio.duration > 0) els.deckProgressFill.style.width = `${(els.audio.currentTime / els.audio.duration) * 100}%`;
  });
  els.audio.addEventListener("progress", () => {
    if (els.audio.duration > 0 && els.audio.buffered.length > 0) {
      els.deckProgressBuffered.style.width = `${Math.min(100, (els.audio.buffered.end(els.audio.buffered.length - 1) / els.audio.duration) * 100)}%`;
    }
  });

  els.adminLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.adminLoginError.classList.add("hidden");
    els.adminLoginSubmit.disabled = true;
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: els.adminPasswordInput.value }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Auth failed");
      state.isAdmin = true;
      if (d.token) { state.adminToken = d.token; sessionStorage.setItem("bb_admin_token", d.token); }
      els.adminPasswordInput.value = "";
      updateAdminUI();
      showToast(t("adminOpen"));
    } catch (err) {
      els.adminLoginError.textContent = err.message;
      els.adminLoginError.classList.remove("hidden");
    } finally {
      els.adminLoginSubmit.disabled = false;
    }
  });

  els.adminLogoutBtn.addEventListener("click", async () => {
    await fetch("/api/auth", { method: "DELETE", headers: authHeaders() }).catch(() => {});
    state.isAdmin = false;
    state.adminToken = "";
    sessionStorage.removeItem("bb_admin_token");
    updateAdminUI();
  });

  els.tabModeUpload.addEventListener("click", () => setUploadMode("upload"));
  els.tabModeEmbed.addEventListener("click", () => setUploadMode("embed"));
  els.audioFileInput.addEventListener("change", (e) => { if (e.target.files?.[0]) inspectAudio(e.target.files[0]); });
  ["dragenter", "dragover"].forEach((ev) => els.audioDropzone.addEventListener(ev, (e) => { e.preventDefault(); els.audioDropzone.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach((ev) => els.audioDropzone.addEventListener(ev, (e) => { e.preventDefault(); els.audioDropzone.classList.remove("dragover"); }));
  els.audioDropzone.addEventListener("drop", (e) => { if (e.dataTransfer?.files?.[0]) inspectAudio(e.dataTransfer.files[0]); });
  els.uploadForm.addEventListener("submit", handlePublish);

  els.bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.bookingSubmitBtn.disabled = true;
    els.bookingStatus.textContent = t("sending");
    try {
      const body = new URLSearchParams(new FormData(els.bookingForm)).toString();
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!r.ok) throw new Error("Failed");
      els.bookingForm.reset();
      els.bookingStatus.textContent = t("sentOk");
      showToast(t("sentOk"));
    } catch {
      els.bookingStatus.textContent = t("sentErr");
    } finally {
      els.bookingSubmitBtn.disabled = false;
    }
  });
}

bindEvents();
applyLang(state.lang);
checkAdmin();
fetchSessions();
