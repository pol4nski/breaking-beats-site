const CHUNK_SIZE = 2 * 1024 * 1024;

const I18N = {
  ca: {
    pageTitle: "Breaking Beats — Reus Sound System · Martin Audio",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navArchive: "ARXIU",
    navSessions: "SESSIONS",
    navContact: "TELEGRAM",
    heroLead:
      "Col·lectiu underground i sound system Martin Audio de Reus. Breakbeat, Jungle, Drum & Bass, Acid i Tekno des del 2015.",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "ARXIU D'EVENTS",
    heroBtnTelegram: "GRUP TELEGRAM ↗",
    crewTitle: "Qui som",
    crewIntro:
      "Breaking Beats neix el 8 d'octubre del 2015 a la sala El Soterrani de Reus. Més d'una dècada muntant festes, portant ritmes trencats i bass culture a sales i espais de Tarragona i arreu, i fent el salt cap a un sound system propi Martin Audio.",
    tagFounder: "01 · FUNDADOR · 2015",
    tagPending: "PENDENT DE COMPLETAR",
    bioPol4nski:
      "Fundador de Breaking Beats el 2015 al Soterrani de Reus. Després d'una dècada punxant entre el breakbeat, el jungle i la cultura freetekno, actualment enfocat en la producció pròpia i el directe 100% hardware amb dues Korg Electribe i un PO-33.",
    member2Title: "Integrant 2 del col·lectiu",
    member3Title: "Integrant 3 del col·lectiu",
    member4Title: "Integrant 4 del col·lectiu",
    memberPlaceholderStyles: "Estils musicals · Rol al col·lectiu",
    memberPlaceholderBio:
      "Espai reservat per a la teva fitxa: nom d'artista, foto de perfil, bio curta, estils i enllaços (Instagram, SoundCloud, Telegram, web...).",
    crewFootnote:
      "<strong>Història compartida:</strong> En els primers anys també va formar part del col·lectiu <strong>Àlex (DJ Slice)</strong>, avui al capdavant del projecte <strong>La Kultural</strong> — sempre respecte i bona ona. I reconeixement a tota la gent i col·lectius de Reus i Tarragona que mantenen viva l'escena underground.",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "Un equip britànic clàssic de cultura club i rave, 100% carregat a trompeta. Dissenyat per treballar amb alta eficiència, pressió real de greus i claredat en mitjos i aguts tant en sales com a l'aire lliure.",
    rigCap1: "Stack Breaking Beats · 2× Martin Audio Blackline H3 sobre 2× subs folded-horn WSX",
    rigCap2: "Preparació, flightcases i logística d'equip",
    h3Desc:
      "Sistema de 3 vies bi-amplificat, 100% carregat a trompeta (Hybrid®). Projecció controlada i atac directe per a breakbeat, jungle i tekno.",
    wsxDesc:
      "Subgreu de trompeta plegada hiperbòlica (2,1 m de recorregut acústic) en contraxapat de bedoll. Subgreu físic i profund pensat per treballar en bloc sota els H3.",
    lblConfig: "CONFIGURACIÓ",
    h3Config: "3 vies bi-amp · Fully horn-loaded",
    wsxConfig: "Trompeta plegada hiperbòlica (folded horn)",
    lblFreq: "RESPOSTA",
    lblPower: "POTÈNCIA",
    lblSpl: "SENSIBILITAT / SPL",
    lblDisp: "DISPERSIÓ",
    lblDim: "CONSTRUCCIÓ",
    archiveTitle: "Events i recorregut",
    archiveIntro:
      "Cartells i moments d'events passats des de la primera festa al Soterrani (2015) fins a Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, València i sessions al carrer. Clica qualsevol imatge per ampliar-la.",
    btnShowAllArchive: "VEURE TOT L'ARXIU (30)",
    btnCollapseArchive: "MOSTRAR MENYS",
    sessionsTitle: "Sessions de la crew",
    btnUpload: "+ PUJAR SESSIÓ",
    emptySub:
      "Encara no hi ha sessions penjades. Els membres de la crew podeu pujar MP3/WAV/FLAC o enllaços de SoundCloud, Mixcloud i YouTube directament des d'aquí.",
    btnOpenBooth: "+ PUJAR PRIMERA SESSIÓ",
    contactTitle: "Canal de Telegram i xarxes",
    contactIntro:
      "Per a festes, col·laboracions, lloguer o consulta del sound system Martin Audio, escriu-nos directament al grup de Telegram del col·lectiu.",
    tgLabel: "GRUP DE TELEGRAM · BREAKING BEATS",
    adminTitle: "Pujar sessió",
    adminHint:
      "Introdueix la contrasenya de la crew per pujar sessions en MP3/WAV/M4A/OGG/FLAC o enllaços de SoundCloud, Mixcloud i YouTube.",
    lblPass: "CONTRASENYA",
    btnUnlock: "ENTRAR",
    adminOpen: "CABINA OBERTA",
    btnLock: "TANCAR",
    tabDirect: "ÀUDIO DIRECTE",
    tabExternal: "ENLLAÇ EXTERN",
    dropTitle: "ARROSSEGA O TRIA L'ÀUDIO",
    lblSessTitle: "TÍTOL *",
    lblGenre: "ESTIL",
    lblArtist: "ARTISTA / FESTA",
    lblSessDate: "DATA",
    lblNotes: "NOTES (OPCIONAL)",
    btnPublish: "PUBLICAR SESSIÓ",
    play: "▶ PLAY",
    pause: "PAUSA",
  },
  es: {
    pageTitle: "Breaking Beats — Reus Sound System · Martin Audio",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navArchive: "ARCHIVO",
    navSessions: "SESIONES",
    navContact: "TELEGRAM",
    heroLead:
      "Colectivo underground y sound system Martin Audio de Reus. Breakbeat, Jungle, Drum & Bass, Acid y Tekno desde 2015.",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "ARCHIVO DE EVENTOS",
    heroBtnTelegram: "GRUPO TELEGRAM ↗",
    crewTitle: "Quiénes somos",
    crewIntro:
      "Breaking Beats nace el 8 de octubre de 2015 en la sala El Soterrani de Reus. Más de una década montando fiestas, llevando ritmos rotos y bass culture a salas y espacios de Tarragona y fuera, dando el paso hacia un sound system propio Martin Audio.",
    tagFounder: "01 · FUNDADOR · 2015",
    tagPending: "PENDIENTE DE COMPLETAR",
    bioPol4nski:
      "Fundador de Breaking Beats en 2015 en El Soterrani de Reus. Tras una década pinchando entre breakbeat, jungle y cultura freetekno, actualmente enfocado en producción propia y directo 100% hardware con dos Korg Electribe y un PO-33.",
    member2Title: "Integrante 2 del colectivo",
    member3Title: "Integrante 3 del colectivo",
    member4Title: "Integrante 4 del colectivo",
    memberPlaceholderStyles: "Estilos musicales · Rol en el colectivo",
    memberPlaceholderBio:
      "Espacio reservado para tu ficha: nombre de artista, foto de perfil, bio corta, estilos y enlaces (Instagram, SoundCloud, Telegram, web...).",
    crewFootnote:
      "<strong>Historia compartida:</strong> En los primeros años también formó parte del colectivo <strong>Àlex (DJ Slice)</strong>, hoy al frente del proyecto <strong>La Kultural</strong> — siempre respeto y buena onda. Y reconocimiento a toda la gente y colectivos de Reus y Tarragona que mantienen viva la escena underground.",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "Un equipo británico clásico de cultura club y rave, 100% cargado a bocina. Diseñado para trabajar con alta eficiencia, presión real de graves y claridad en medios y agudos tanto en sala como al aire libre.",
    rigCap1: "Stack Breaking Beats · 2× Martin Audio Blackline H3 sobre 2× subs folded-horn WSX",
    rigCap2: "Preparación, flightcases y logística de equipo",
    h3Desc:
      "Sistema de 3 vías bi-amplificado, 100% cargado a bocina (Hybrid®). Proyección controlada y pegada directa para breakbeat, jungle y tekno.",
    wsxDesc:
      "Subgrave de bocina plegada hiperbólica (2,1 m de recorrido acústico) en contrachapado de abedul. Grave físico y profundo pensado para trabajar en bloque bajo los H3.",
    lblConfig: "CONFIGURACIÓN",
    h3Config: "3 vías bi-amp · Fully horn-loaded",
    wsxConfig: "Bocina plegada hiperbólica (folded horn)",
    lblFreq: "RESPUESTA",
    lblPower: "POTENCIA",
    lblSpl: "SENSIBILIDAD / SPL",
    lblDisp: "DISPERSIÓN",
    lblDim: "CONSTRUCCIÓN",
    archiveTitle: "Eventos y recorrido",
    archiveIntro:
      "Carteles y momentos de eventos pasados desde la primera fiesta en El Soterrani (2015) hasta Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, Valencia y sesiones en la calle. Haz clic en cualquier imagen para ampliarla.",
    btnShowAllArchive: "VER TODO EL ARCHIVO (30)",
    btnCollapseArchive: "MOSTRAR MENOS",
    sessionsTitle: "Sesiones de la crew",
    btnUpload: "+ SUBIR SESIÓN",
    emptySub:
      "Todavía no hay sesiones publicadas. Los miembros de la crew podéis subir MP3/WAV/FLAC o enlaces de SoundCloud, Mixcloud y YouTube directamente desde aquí.",
    btnOpenBooth: "+ SUBIR PRIMERA SESIÓN",
    contactTitle: "Canal de Telegram y redes",
    contactIntro:
      "Para fiestas, colaboraciones, alquiler o consultas sobre el sound system Martin Audio, escríbenos directamente al grupo de Telegram del colectivo.",
    tgLabel: "GRUPO DE TELEGRAM · BREAKING BEATS",
    adminTitle: "Subir sesión",
    adminHint:
      "Introduce la contraseña de la crew para subir sesiones en MP3/WAV/M4A/OGG/FLAC o enlaces de SoundCloud, Mixcloud y YouTube.",
    lblPass: "CONTRASEÑA",
    btnUnlock: "ENTRAR",
    adminOpen: "CABINA ABIERTA",
    btnLock: "CERRAR",
    tabDirect: "AUDIO DIRECTO",
    tabExternal: "ENLACE EXTERNO",
    dropTitle: "ARRASTRA O ELIGE EL AUDIO",
    lblSessTitle: "TÍTULO *",
    lblGenre: "ESTILO",
    lblArtist: "ARTISTA / FIESTA",
    lblSessDate: "FECHA",
    lblNotes: "NOTAS (OPCIONAL)",
    btnPublish: "PUBLICAR SESIÓN",
    play: "▶ PLAY",
    pause: "PAUSA",
  },
  en: {
    pageTitle: "Breaking Beats — Reus Sound System · Martin Audio",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navArchive: "ARCHIVE",
    navSessions: "SESSIONS",
    navContact: "TELEGRAM",
    heroLead:
      "Underground collective and Martin Audio sound system from Reus. Breakbeat, Jungle, Drum & Bass, Acid, and Tekno since 2015.",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "EVENT ARCHIVE",
    heroBtnTelegram: "TELEGRAM GROUP ↗",
    crewTitle: "Who we are",
    crewIntro:
      "Breaking Beats started on October 8, 2015 at El Soterrani in Reus. Over a decade of throwing underground parties, pushing broken beats and bass culture across Tarragona and beyond, and stepping up to our own Martin Audio sound system.",
    tagFounder: "01 · FOUNDER · 2015",
    tagPending: "OPEN SLOT",
    bioPol4nski:
      "Founded Breaking Beats in 2015 at El Soterrani in Reus. After a decade DJing across breakbeat, jungle, and freetekno culture, now focused on original production and 100% hardware live sets with two Korg Electribes and a PO-33.",
    member2Title: "Collective Member 2",
    member3Title: "Collective Member 3",
    member4Title: "Collective Member 4",
    memberPlaceholderStyles: "Musical styles · Role in the crew",
    memberPlaceholderBio:
      "Reserved profile slot: artist name, profile photo, short bio, styles, and links (Instagram, SoundCloud, Telegram, website...).",
    crewFootnote:
      "<strong>Shared history:</strong> In the early years <strong>Àlex (DJ Slice)</strong> was also part of the crew before founding his own project, <strong>La Kultural</strong> — always full respect. Huge respect as well to everyone across Reus and Tarragona keeping the underground alive.",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "A classic British club and rave horn-loaded rig. Built for high efficiency, physical low-end pressure, and crisp mid-high projection indoors and outdoors.",
    rigCap1: "Breaking Beats Stack · 2× Martin Audio Blackline H3 over 2× WSX folded-horn subs",
    rigCap2: "Rig prep, flightcases, and crew logistics",
    h3Desc:
      "Three-way bi-amplified, fully horn-loaded Hybrid® system. Controlled throw and raw punch tailored for breakbeat, jungle, and tekno.",
    wsxDesc:
      "Hyperbolic folded bass horn (2.1m horn path) in birch plywood. Deep, physical sub-bass built to couple tightly beneath the H3 tops.",
    lblConfig: "CONFIGURATION",
    h3Config: "3-way bi-amp · Fully horn-loaded",
    wsxConfig: "Hyperbolic folded bass horn",
    lblFreq: "RESPONSE",
    lblPower: "POWER",
    lblSpl: "SENSITIVITY / SPL",
    lblDisp: "DISPERSION",
    lblDim: "BUILD",
    archiveTitle: "Past events & archive",
    archiveIntro:
      "Flyers and snapshots from past nights — from the first El Soterrani session (2015) to Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, Valencia, and outdoor vinyl sessions. Click any image to enlarge.",
    btnShowAllArchive: "VIEW FULL ARCHIVE (30)",
    btnCollapseArchive: "SHOW LESS",
    sessionsTitle: "Crew sessions",
    btnUpload: "+ UPLOAD SESSION",
    emptySub:
      "No crew sessions published yet. Crew members can upload MP3/WAV/FLAC files or paste SoundCloud, Mixcloud, and YouTube links directly here.",
    btnOpenBooth: "+ UPLOAD FIRST SESSION",
    contactTitle: "Telegram group & links",
    contactIntro:
      "For bookings, collaborations, or inquiries about the Martin Audio sound system, reach out directly through the Breaking Beats Telegram group.",
    tgLabel: "TELEGRAM GROUP · BREAKING BEATS",
    adminTitle: "Upload session",
    adminHint:
      "Enter the crew passcode to upload MP3/WAV/M4A/OGG/FLAC audio or SoundCloud, Mixcloud, and YouTube links.",
    lblPass: "PASSCODE",
    btnUnlock: "ENTER",
    adminOpen: "BOOTH OPEN",
    btnLock: "LOCK",
    tabDirect: "DIRECT AUDIO",
    tabExternal: "EXTERNAL LINK",
    dropTitle: "DROP OR PICK AUDIO FILE",
    lblSessTitle: "TITLE *",
    lblGenre: "STYLE",
    lblArtist: "ARTIST / EVENT",
    lblSessDate: "DATE",
    lblNotes: "NOTES (OPTIONAL)",
    btnPublish: "PUBLISH SESSION",
    play: "▶ PLAY",
    pause: "PAUSE",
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
  isAdmin: false,
  adminToken: sessionStorage.getItem("bb_admin_token") || "",
  uploadMode: "upload",
  selectedAudioFile: null,
  detectedDurationSeconds: null,
  archiveExpanded: false,
  activeSessionId: null,
  isPlaying: false,
};

const $ = (id) => document.getElementById(id);

const els = {
  langSwitch: $("lang-switch"),
  archiveGrid: $("archive-grid"),
  toggleArchiveBtn: $("toggle-archive-btn"),
  lightboxModal: $("lightbox-modal"),
  lightboxImg: $("lightbox-img"),
  lightboxCap: $("lightbox-cap"),
  closeLightbox: $("close-lightbox"),
  sessionsLoading: $("sessions-loading"),
  sessionsGrid: $("sessions-grid"),
  emptyArchive: $("empty-archive"),
  sessionsUploadCta: $("sessions-upload-cta"),
  emptyOpenAdminBtn: $("empty-open-admin-btn"),
  openAdminBtn: $("open-admin-btn"),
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
  descInput: $("session-desc"),
  uploadProgress: $("upload-progress"),
  uploadProgressLabel: $("upload-progress-label"),
  uploadProgressPct: $("upload-progress-pct"),
  uploadProgressFill: $("upload-progress-fill"),
  uploadError: $("upload-error"),
  publishBtn: $("publish-session-btn"),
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
    const k = el.dataset.i18n;
    if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (I18N[lang][k] !== undefined) el.innerHTML = I18N[lang][k];
  });
  if (els.toggleArchiveBtn) {
    els.toggleArchiveBtn.textContent = state.archiveExpanded ? t("btnCollapseArchive") : t("btnShowAllArchive");
  }
  renderSessions();
}

function showToast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  els.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3000);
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
    const d = await res.json();
    state.isAdmin = Boolean(d.authenticated);
    updateAdminUI();
  } catch {}
}

async function fetchSessions() {
  els.sessionsLoading.classList.remove("hidden");
  els.emptyArchive.classList.add("hidden");
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const d = await res.json();
    state.sessions = Array.isArray(d.sessions) ? d.sessions : [];
  } catch {
    state.sessions = [];
  } finally {
    els.sessionsLoading.classList.add("hidden");
    renderSessions();
  }
}

function renderSessions() {
  if (state.sessions.length === 0) {
    els.sessionsGrid.innerHTML = "";
    els.emptyArchive.classList.remove("hidden");
    return;
  }

  els.emptyArchive.classList.add("hidden");
  els.sessionsGrid.innerHTML = state.sessions
    .map((s) => {
      const cur = state.activeSessionId === s.id;
      const playing = cur && state.isPlaying;
      const dur = s.durationLabel || (s.durationSeconds ? formatTime(s.durationSeconds) : "");
      const del = state.isAdmin
        ? `<button type="button" class="btn btn-ghost btn-sm" data-delete-id="${escapeHtml(s.id)}">×</button>`
        : "";
      return `
        <div class="session-row ${cur ? "is-playing" : ""}">
          <div class="session-info">
            <h3>${escapeHtml(s.title)}</h3>
            <div class="session-meta">
              ${escapeHtml(s.genre || "Session")}${s.bpm ? ` · ${escapeHtml(s.bpm)} BPM` : ""}${dur ? ` · ${escapeHtml(dur)}` : ""}${s.venue ? ` · ${escapeHtml(s.venue)}` : ""}${s.recordedAt ? ` · ${escapeHtml(s.recordedAt)}` : ""}
            </div>
            ${s.description ? `<p class="session-note">${escapeHtml(s.description)}</p>` : ""}
          </div>
          <div class="session-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-play-id="${escapeHtml(s.id)}">${playing ? escapeHtml(t("pause")) : escapeHtml(t("play"))}</button>
            ${del}
          </div>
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
    els.embedModalProvider.textContent = (s.embedProvider || "STREAM").toUpperCase();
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
  els.openAdminBtn.textContent = state.isAdmin ? "CABINA ●" : "CABINA";
  els.adminLoginView.classList.toggle("hidden", state.isAdmin);
  els.adminConsoleView.classList.toggle("hidden", !state.isAdmin);
  renderSessions();
}

function openAdmin() {
  els.adminDrawer.classList.remove("hidden");
  els.adminLoginError.classList.add("hidden");
  els.uploadError.classList.add("hidden");
  if (!state.isAdmin) setTimeout(() => els.adminPasswordInput.focus(), 50);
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

function inspectAudio(file) {
  state.selectedAudioFile = file;
  state.detectedDurationSeconds = null;
  els.audioFileLabel.textContent = file.name;
  els.audioFileMeta.textContent = formatBytes(file.size);
  if (!els.titleInput.value.trim()) {
    els.titleInput.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  }
  const u = URL.createObjectURL(file);
  const a = new Audio();
  a.preload = "metadata";
  a.onloadedmetadata = () => {
    if (Number.isFinite(a.duration) && a.duration > 0) {
      state.detectedDurationSeconds = Math.round(a.duration);
      els.audioFileMeta.textContent = `${formatBytes(file.size)} · ${formatTime(a.duration)}`;
    }
    URL.revokeObjectURL(u);
  };
  a.onerror = () => URL.revokeObjectURL(u);
  a.src = u;
}

function genId() {
  const b = new Uint8Array(6);
  crypto.getRandomValues(b);
  return `bb-${Date.now().toString(36)}-${Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("")}`;
}

function setProg(v, lbl = "", pct = 0) {
  els.uploadProgress.classList.toggle("hidden", !v);
  if (v) {
    els.uploadProgressLabel.textContent = lbl;
    els.uploadProgressPct.textContent = `${pct}%`;
    els.uploadProgressFill.style.width = `${pct}%`;
  }
}

async function handlePublish(e) {
  e.preventDefault();
  els.uploadError.classList.add("hidden");
  const title = els.titleInput.value.trim();
  if (!title) return;
  const id = genId();
  els.publishBtn.disabled = true;

  try {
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
        setProg(true, `${formatBytes(end)} / ${formatBytes(file.size)}`, Math.round(((i + 1) / chunks) * 90));
      }
    } else if (!els.embedUrlInput.value.trim()) {
      throw new Error("Paste a stream URL.");
    }

    setProg(true, "Saving...", 96);
    const payload = {
      id,
      title,
      genre: els.genreInput.value.trim() || "Breakbeat / Jungle",
      bpm: els.bpmInput.value ? Number(els.bpmInput.value) : null,
      venue: els.venueInput.value.trim(),
      durationSeconds: state.detectedDurationSeconds,
      durationLabel: state.detectedDurationSeconds ? formatTime(state.detectedDurationSeconds) : "",
      recordedAt: els.dateInput.value || new Date().toISOString().slice(0, 10),
      description: els.descInput.value.trim(),
      sourceType: state.uploadMode,
      hasCover: false,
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
    els.audioFileMeta.textContent = "MP3 · WAV · M4A · OGG · FLAC";
    els.dateInput.value = new Date().toISOString().slice(0, 10);
    await fetchSessions();
    setTimeout(() => { setProg(false); closeAdmin(); }, 350);
  } catch (err) {
    els.uploadError.textContent = err.message;
    els.uploadError.classList.remove("hidden");
    setProg(false);
  } finally {
    els.publishBtn.disabled = false;
  }
}

async function deleteSession(id) {
  const s = state.sessions.find((x) => x.id === id);
  if (!s || !window.confirm(`Delete "${s.title}"?`)) return;
  const r = await fetch(`/api/sessions/${encodeURIComponent(id)}`, { method: "DELETE", headers: authHeaders() });
  if (r.ok) {
    if (state.activeSessionId === id) {
      els.audio.pause();
      els.audio.removeAttribute("src");
      state.activeSessionId = null;
      els.audioDeck.classList.add("hidden");
    }
    showToast(`"${s.title}" deleted`);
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

  // Lightbox
  els.archiveGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".arch-card");
    if (!card) return;
    els.lightboxImg.src = card.dataset.full;
    els.lightboxImg.alt = card.dataset.cap || "";
    els.lightboxCap.textContent = card.dataset.cap || "";
    els.lightboxModal.classList.remove("hidden");
  });
  const closeLb = () => { els.lightboxModal.classList.add("hidden"); els.lightboxImg.src = ""; };
  els.closeLightbox.addEventListener("click", closeLb);
  els.lightboxModal.addEventListener("click", (e) => { if (e.target === els.lightboxModal) closeLb(); });

  // Expand / Collapse Archive
  if (els.toggleArchiveBtn) {
    els.toggleArchiveBtn.addEventListener("click", () => {
      state.archiveExpanded = !state.archiveExpanded;
      els.archiveGrid.querySelectorAll(".arch-extra").forEach((el) => {
        el.classList.toggle("hidden", !state.archiveExpanded);
      });
      els.toggleArchiveBtn.textContent = state.archiveExpanded ? t("btnCollapseArchive") : t("btnShowAllArchive");
    });
  }

  // Admin & Upload
  els.openAdminBtn.addEventListener("click", openAdmin);
  els.sessionsUploadCta.addEventListener("click", openAdmin);
  els.emptyOpenAdminBtn.addEventListener("click", openAdmin);
  els.closeAdminBtn.addEventListener("click", closeAdmin);
  els.adminDrawer.addEventListener("click", (e) => { if (e.target === els.adminDrawer) closeAdmin(); });

  els.closeEmbedModal.addEventListener("click", () => { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; });
  els.embedModal.addEventListener("click", (e) => { if (e.target === els.embedModal) { els.embedModal.classList.add("hidden"); els.embedFrameContainer.innerHTML = ""; } });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLb();
      closeAdmin();
      els.embedModal.classList.add("hidden");
      els.embedFrameContainer.innerHTML = "";
    }
  });

  els.sessionsGrid.addEventListener("click", (e) => {
    const p = e.target.closest("[data-play-id]");
    if (p) { playSession(p.dataset.playId); return; }
    const d = e.target.closest("[data-delete-id]");
    if (d) deleteSession(d.dataset.deleteId);
  });

  // Audio Deck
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
      showToast("Cabina OK");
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
}

bindEvents();
applyLang(state.lang);
checkAdmin();
fetchSessions();
