const CHUNK_SIZE = 2 * 1024 * 1024;

const I18N = {
  ca: {
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navTimeline: "RECORREGUT",
    navArchive: "ARXIU",
    navSessions: "SESSIONS",
    navContact: "CONTACTE",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "ARXIU D'EVENTS",
    crewTitle: "Qui som",
    crewIntro:
      "Breaking Beats neix el 8 d'octubre del 2015 a la sala El Soterrani de Reus. Més d'una dècada muntant festes, portant ritmes trencats i cultura de sound system des de Reus, fins a fer el salt cap al nostre propi equip Martin Audio.",
    tagFounder: "01 · FUNDADOR · 2015",
    tagPending: "PENDENT DE COMPLETAR",
    bioPol4nski:
      "Fundador de Breaking Beats el 2015 al Soterrani de Reus. Més d'una dècada darrere els plats movent-se entre el breakbeat, el techno, l'acid i els ritmes trencats.",
    member2Title: "Integrant 2 del col·lectiu",
    member3Title: "Integrant 3 del col·lectiu",
    member4Title: "Integrant 4 del col·lectiu",
    memberPlaceholderStyles: "Estils musicals · Rol al col·lectiu",
    memberPlaceholderBio:
      "Espai reservat per a la teva fitxa: nom d'artista, foto de perfil, bio curta, estils i enllaços (Instagram, SoundCloud, Telegram, web...).",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "Un equip britànic clàssic de cultura club i rave, 100% carregat a trompeta. Dissenyat per treballar amb alta eficiència, pressió real de greus i claredat en mitjos i aguts tant en sales com a l'aire lliure.",
    rigCap1: "Stack Breaking Beats · 2× Martin Audio Blackline H3 sobre 2× subs folded-horn WSX",
    rigCap2: "Crew Breaking Beats amb el Martin Audio",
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
    tlTitle: "Línia del temps",
    tlIntro:
      "Fites principals del col·lectiu: de les primeres nits al Soterrani a la compra del sound system Martin Audio i els events més destacats.",
    tlKindOrigin: "ORIGEN",
    tl1Title: "Primera nit a El Soterrani (Reus)",
    tl1Body:
      "Neix Breaking Beats amb la primera festa al Soterrani, el logo original i nits setmanals cada dijous apostant pels ritmes trencats i el bass.",
    tlKindEvents: "EVENTS & CARRER",
    tl2Title: "Vermuts electrònics, sales i festivals locals",
    tl2Body:
      "Sessions en vinil i vermuts al Racó de La Palma, Lofi Breaks al Bar Teïna, Parc de la Festa de Reus, Sala Japan, Sarral i AFC Festival a Almoster.",
    tlKindGear: "SOUND SYSTEM & EVENTS",
    tl3Title: "Adquisició del Martin Audio i grans nits",
    tl3Body:
      "El col·lectiu fa el salt a equip propi amb el sound system Martin Audio (Blackline H3 + WSX). Nits clau com Bass Culture Fest i Halloween Warehouse Party a Lo Submarino, Vermut All In a La Palma, Sala Golfus, Riudoms, Almoster i O'Freshk Festival (València).",
    tlKindSound: "12H SOUND SYSTEM & CONNEXIONS",
    tl4Title: "We Are The Resistance i edicions en streaming",
    tl4Body:
      "12 hores de Martin Audio Sound System a We Are The Resistance (11.01.2020 amb Mandidextrous UK), Underworld Squad, Back in the Game i connexions internacionals en streaming (Bass Musik Party KBH–BCN–Sevilla i Junglist Fest).",
    tlKindCrew: "RETORN & POSADA A PUNT",
    tl5Title: "Sessions a Reus i manteniment de l'equip",
    tl5Body:
      "Retorn amb sessions de tardeo a Reus (Macarena), revisió i posada al dia del material de so i consolidació del nucli del col·lectiu.",
    tlNow: "ACTUALITAT",
    tlKindNow: "NOVA ETAPA",
    tl6Title: "Reus Sound System Culture",
    tl6Body:
      "Noves cites i col·laboracions com Pull It Up a Lo Submarino de Reus, ampliant el recorregut del col·lectiu i el nostre equip Martin Audio.",
    archiveTitle: "Cartells i fotos",
    archiveIntro:
      "Cartells i moments d'events passats des de la primera festa al Soterrani de Reus (2015) fins a Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, València i sessions al carrer. Clica qualsevol imatge per ampliar-la.",
    btnShowAllArchive: "VEURE TOT L'ARXIU (30)",
    btnCollapseArchive: "MOSTRAR MENYS",
    sessionsTitle: "Sessions de la crew",
    btnUpload: "+ PUJAR SESSIÓ",
    emptySub:
      "Encara no hi ha sessions penjades. Els membres de la crew podeu pujar MP3/WAV/FLAC o enllaços de SoundCloud, Mixcloud i YouTube directament des d'aquí.",
    btnOpenBooth: "+ PUJAR PRIMERA SESSIÓ",
    contactTitle: "Contacte i xarxes",
    contactIntro:
      "Per a festes, col·laboracions o consultes sobre el sound system Martin Audio, escriu-nos directament al grup de Telegram del col·lectiu.",
    tgLabel: "GRUP DE TELEGRAM · BREAKING BEATS",
    tgCta: "UNIR-SE / ESCRIURE ↗",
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
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navTimeline: "RECORRIDO",
    navArchive: "ARCHIVO",
    navSessions: "SESIONES",
    navContact: "CONTACTO",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "ARCHIVO DE EVENTOS",
    crewTitle: "Quiénes somos",
    crewIntro:
      "Breaking Beats nace el 8 de octubre de 2015 en la sala El Soterrani de Reus. Más de una década montando fiestas, llevando ritmos rotos y cultura de sound system desde Reus, hasta dar el paso hacia nuestro propio equipo Martin Audio.",
    tagFounder: "01 · FUNDADOR · 2015",
    tagPending: "PENDIENTE DE COMPLETAR",
    bioPol4nski:
      "Fundador de Breaking Beats en 2015 en El Soterrani de Reus. Más de una década tras los platos moviéndose entre el breakbeat, el techno, el acid y los ritmos rotos.",
    member2Title: "Integrante 2 del colectivo",
    member3Title: "Integrante 3 del colectivo",
    member4Title: "Integrante 4 del colectivo",
    memberPlaceholderStyles: "Estilos musicales · Rol en el colectivo",
    memberPlaceholderBio:
      "Espacio reservado para tu ficha: nombre de artista, foto de perfil, bio corta, estilos y enlaces (Instagram, SoundCloud, Telegram, web...).",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "Un equipo británico clásico de cultura club y rave, 100% cargado a bocina. Diseñado para trabajar con alta eficiencia, presión real de graves y claridad en medios y agudos tanto en sala como al aire libre.",
    rigCap1: "Stack Breaking Beats · 2× Martin Audio Blackline H3 sobre 2× subs folded-horn WSX",
    rigCap2: "Crew Breaking Beats con el Martin Audio",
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
    tlTitle: "Línea del tiempo",
    tlIntro:
      "Hitos principales del colectivo: de las primeras noches en El Soterrani a la compra del sound system Martin Audio y los eventos más destacados.",
    tlKindOrigin: "ORIGEN",
    tl1Title: "Primera noche en El Soterrani (Reus)",
    tl1Body:
      "Nace Breaking Beats con la primera fiesta en El Soterrani, el logo original y noches semanales cada jueves apostando por los ritmos rotos y el bass.",
    tlKindEvents: "EVENTOS & CALLE",
    tl2Title: "Vermuts electrónicos, salas y festivales locales",
    tl2Body:
      "Sesiones en vinilo y vermuts en El Racó de La Palma, Lofi Breaks en Bar Teïna, Parc de la Festa de Reus, Sala Japan, Sarral y AFC Festival en Almoster.",
    tlKindGear: "SOUND SYSTEM & EVENTOS",
    tl3Title: "Adquisición del Martin Audio y grandes noches",
    tl3Body:
      "El colectivo da el salto a equipo propio con el sound system Martin Audio (Blackline H3 + WSX). Noches clave como Bass Culture Fest y Halloween Warehouse Party en Lo Submarino, Vermut All In en La Palma, Sala Golfus, Riudoms, Almoster y O'Freshk Festival (Valencia).",
    tlKindSound: "12H SOUND SYSTEM & CONEXIONES",
    tl4Title: "We Are The Resistance y ediciones en streaming",
    tl4Body:
      "12 horas de Martin Audio Sound System en We Are The Resistance (11.01.2020 con Mandidextrous UK), Underworld Squad, Back in the Game y conexiones internacionales en streaming (Bass Musik Party KBH–BCN–Sevilla y Junglist Fest).",
    tlKindCrew: "RETORNO & PUESTA A PUNTO",
    tl5Title: "Sesiones en Reus y mantenimiento del equipo",
    tl5Body:
      "Regreso con sesiones de tardeo en Reus (Macarena), revisión y puesta al día del material de sonido y consolidación del núcleo del colectivo.",
    tlNow: "ACTUALIDAD",
    tlKindNow: "NUEVA ETAPA",
    tl6Title: "Reus Sound System Culture",
    tl6Body:
      "Nuevas citas y colaboraciones como Pull It Up en Lo Submarino de Reus, ampliando el recorrido del colectivo y nuestro equipo Martin Audio.",
    archiveTitle: "Carteles y fotos",
    archiveIntro:
      "Carteles y momentos de eventos pasados desde la primera fiesta en El Soterrani de Reus (2015) hasta Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, Valencia y sesiones en la calle. Haz clic en cualquier imagen para ampliarla.",
    btnShowAllArchive: "VER TODO EL ARCHIVO (30)",
    btnCollapseArchive: "MOSTRAR MENOS",
    sessionsTitle: "Sesiones de la crew",
    btnUpload: "+ SUBIR SESIÓN",
    emptySub:
      "Todavía no hay sesiones publicadas. Los miembros de la crew podéis subir MP3/WAV/FLAC o enlaces de SoundCloud, Mixcloud y YouTube directamente desde aquí.",
    btnOpenBooth: "+ SUBIR PRIMERA SESIÓN",
    contactTitle: "Contacto y redes",
    contactIntro:
      "Para fiestas, colaboraciones o consultas sobre el sound system Martin Audio, escríbenos directamente al grupo de Telegram del colectivo.",
    tgLabel: "GRUPO DE TELEGRAM · BREAKING BEATS",
    tgCta: "UNIRSE / ESCRIBIR ↗",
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
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navTimeline: "TIMELINE",
    navArchive: "ARCHIVE",
    navSessions: "SESSIONS",
    navContact: "CONTACT",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "EVENT ARCHIVE",
    crewTitle: "Who we are",
    crewIntro:
      "Breaking Beats started on October 8, 2015 at El Soterrani in Reus. Over a decade of throwing underground nights, pushing broken beats and sound system culture from Reus, stepping up to our own Martin Audio rig.",
    tagFounder: "01 · FOUNDER · 2015",
    tagPending: "OPEN SLOT",
    bioPol4nski:
      "Founder of Breaking Beats in 2015 at El Soterrani in Reus. Over a decade behind the decks moving through breakbeat, techno, acid, and broken beats.",
    member2Title: "Collective Member 2",
    member3Title: "Collective Member 3",
    member4Title: "Collective Member 4",
    memberPlaceholderStyles: "Musical styles · Role in the crew",
    memberPlaceholderBio:
      "Reserved profile slot: artist name, profile photo, short bio, styles, and links (Instagram, SoundCloud, Telegram, website...).",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "A classic British club and rave horn-loaded rig. Built for high efficiency, physical low-end pressure, and crisp mid-high projection indoors and outdoors.",
    rigCap1: "Breaking Beats Stack · 2× Martin Audio Blackline H3 over 2× WSX folded-horn subs",
    rigCap2: "Breaking Beats crew with the Martin Audio rig",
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
    tlTitle: "Timeline",
    tlIntro:
      "Key collective milestones: from the first nights at El Soterrani to acquiring the Martin Audio sound system and standout events.",
    tlKindOrigin: "ORIGIN",
    tl1Title: "First night at El Soterrani (Reus)",
    tl1Body:
      "Breaking Beats launches at El Soterrani with its original logo and weekly Thursday sessions championing broken beats and bass culture.",
    tlKindEvents: "EVENTS & STREET",
    tl2Title: "Electronic vermuts, venues & local festivals",
    tl2Body:
      "Outdoor vinyl sessions and daytime parties at El Racó de La Palma, Lofi Breaks at Bar Teïna, Parc de la Festa in Reus, Sala Japan, Sarral, and AFC Festival in Almoster.",
    tlKindGear: "SOUND SYSTEM & EVENTS",
    tl3Title: "Acquiring the Martin Audio rig & flagship nights",
    tl3Body:
      "Major step up with our own Martin Audio sound system (Blackline H3 + WSX). Standout events including Bass Culture Fest and Halloween Warehouse Party at Lo Submarino, Vermut All In at La Palma, Sala Golfus, Riudoms, Almoster, and O'Freshk Festival (Valencia).",
    tlKindSound: "12H SOUND SYSTEM & CONNECTIONS",
    tl4Title: "We Are The Resistance & streamed editions",
    tl4Body:
      "12 hours of Martin Audio Sound System at We Are The Resistance (11.01.2020 with Mandidextrous UK), Underworld Squad, Back in the Game, and cross-border livestreams (Bass Musik Party KBH–BCN–Sevilla and Junglist Fest).",
    tlKindCrew: "RETURN & RIG CARE",
    tl5Title: "Reus sessions & sound system upkeep",
    tl5Body:
      "Return to decks in Reus (Macarena), gear maintenance and tuning, and consolidating the core crew.",
    tlNow: "NOW",
    tlKindNow: "NEW CHAPTER",
    tl6Title: "Reus Sound System Culture",
    tl6Body:
      "New nights and collaborations like Pull It Up at Lo Submarino in Reus, pushing the collective and our Martin Audio rig forward.",
    archiveTitle: "Flyers & photos",
    archiveIntro:
      "Flyers and snapshots from past nights — from the first El Soterrani session in Reus (2015) to Lo Submarino, La Palma, Sala Golfus, Almoster, Riudoms, Valencia, and outdoor vinyl sessions. Click any image to enlarge.",
    btnShowAllArchive: "VIEW FULL ARCHIVE (30)",
    btnCollapseArchive: "SHOW LESS",
    sessionsTitle: "Crew sessions",
    btnUpload: "+ UPLOAD SESSION",
    emptySub:
      "No crew sessions published yet. Crew members can upload MP3/WAV/FLAC files or paste SoundCloud, Mixcloud, and YouTube links directly here.",
    btnOpenBooth: "+ UPLOAD FIRST SESSION",
    contactTitle: "Contact & links",
    contactIntro:
      "For bookings, collaborations, or inquiries about the Martin Audio sound system, reach out directly through the Breaking Beats Telegram group.",
    tgLabel: "TELEGRAM GROUP · BREAKING BEATS",
    tgCta: "JOIN / MESSAGE ↗",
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
  fr: {
    pageTitle: "Breaking Beats — Reus Sound System Culture",
    navCrew: "CREW",
    navRig: "SOUND SYSTEM",
    navTimeline: "PARCOURS",
    navArchive: "ARCHIVE",
    navSessions: "SESSIONS",
    navContact: "CONTACT",
    heroBtnRig: "SOUND SYSTEM",
    heroBtnArchive: "ARCHIVE D'ÉVÉNEMENTS",
    crewTitle: "Qui sommes-nous",
    crewIntro:
      "Breaking Beats est né le 8 octobre 2015 au Soterrani de Reus. Plus d'une décennie à organiser des soirées, à porter les rythmes cassés et la culture sound system depuis Reus jusqu'à l'acquisition de notre propre système Martin Audio.",
    tagFounder: "01 · FONDATEUR · 2015",
    tagPending: "À COMPLÉTER",
    bioPol4nski:
      "Fondateur de Breaking Beats en 2015 au Soterrani de Reus. Plus d'une décennie derrière les platines entre breakbeat, techno, acid et rythmes cassés.",
    member2Title: "Membre 2 du collectif",
    member3Title: "Membre 3 du collectif",
    member4Title: "Membre 4 du collectif",
    memberPlaceholderStyles: "Styles musicaux · Rôle dans le crew",
    memberPlaceholderBio:
      "Espace réservé pour ta fiche : nom d'artiste, photo de profil, courte bio, styles et liens (Instagram, SoundCloud, Telegram, site...).",
    rigTitle: "Martin Audio · Blackline H3 + WSX",
    rigIntro:
      "Un système britannique emblématique de la culture club et rave, 100 % chargé par pavillon. Conçu pour un haut rendement, des basses physiques et une projection nette en salle comme en extérieur.",
    rigCap1: "Stack Breaking Beats · 2× Martin Audio Blackline H3 sur 2× caissons WSX à pavillon replié",
    rigCap2: "Le crew Breaking Beats avec le Martin Audio",
    h3Desc:
      "Système 3 voies bi-amplifié, intégralement chargé par pavillon (Hybrid®). Portée maîtrisée et attaque directe taillées pour le breakbeat, la jungle et la tekno.",
    wsxDesc:
      "Caisson de basses à pavillon hyperbolique replié (2,1 m de trajet acoustique) en bouleau multiplis. Infra profond et physique pensé pour coupler sous les têtes H3.",
    lblConfig: "CONFIGURATION",
    h3Config: "3 voies bi-amp · Fully horn-loaded",
    wsxConfig: "Pavillon hyperbolique replié (folded horn)",
    lblFreq: "RÉPONSE",
    lblPower: "PUISSANCE",
    lblSpl: "SENSIBILITÉ / SPL",
    lblDisp: "DISPERSION",
    lblDim: "CONSTRUCTION",
    tlTitle: "Chronologie",
    tlIntro:
      "Les grandes étapes du collectif : des premières nuits au Soterrani à l'achat du sound system Martin Audio et aux soirées marquantes.",
    tlKindOrigin: "ORIGINE",
    tl1Title: "Première soirée au Soterrani (Reus)",
    tl1Body:
      "Naissance de Breaking Beats au Soterrani avec le logo d'origine et des rendez-vous chaque jeudi dédiés aux rythmes cassés et à la bass culture.",
    tlKindEvents: "SOIRÉES & RUE",
    tl2Title: "Vermuts électroniques, clubs et festivals locaux",
    tl2Body:
      "Sessions vinyle en extérieur et journées à El Racó de La Palma, Lofi Breaks au Bar Teïna, Parc de la Festa à Reus, Sala Japan, Sarral et AFC Festival à Almoster.",
    tlKindGear: "SOUND SYSTEM & ÉVÉNEMENTS",
    tl3Title: "Achat du Martin Audio et nuits phares",
    tl3Body:
      "Cap décisif avec notre propre sound system Martin Audio (Blackline H3 + WSX). Soirées marquantes : Bass Culture Fest et Halloween Warehouse Party au Submarino, Vermut All In à La Palma, Sala Golfus, Riudoms, Almoster et O'Freshk Festival (Valence).",
    tlKindSound: "12H SOUND SYSTEM & CONNEXIONS",
    tl4Title: "We Are The Resistance et éditions en streaming",
    tl4Body:
      "12 heures de Martin Audio Sound System pour We Are The Resistance (11.01.2020 avec Mandidextrous UK), Underworld Squad, Back in the Game et connexions internationales en streaming (Bass Musik Party KBH–BCN–Séville et Junglist Fest).",
    tlKindCrew: "RETOUR & ENTRETIEN",
    tl5Title: "Sessions à Reus et maintenance du matériel",
    tl5Body:
      "Retour aux platines à Reus (Macarena), révision et réglage du matériel sonore et consolidation du noyau du collectif.",
    tlNow: "AUJOURD'HUI",
    tlKindNow: "NOUVELLE ÉTAPE",
    tl6Title: "Reus Sound System Culture",
    tl6Body:
      "Nouveaux rendez-vous et collaborations comme Pull It Up au Submarino de Reus, pour continuer à faire vibrer le collectif et le système Martin Audio.",
    archiveTitle: "Flyers & photos",
    archiveIntro:
      "Flyers et souvenirs des événements passés — de la première soirée au Soterrani de Reus (2015) jusqu'au Submarino, La Palma, Sala Golfus, Almoster, Riudoms, Valence et les sessions vinyle en plein air. Clique sur une image pour l'agrandir.",
    btnShowAllArchive: "VOIR TOUTE L'ARCHIVE (30)",
    btnCollapseArchive: "AFFICHER MOINS",
    sessionsTitle: "Sessions du crew",
    btnUpload: "+ AJOUTER UN SET",
    emptySub:
      "Aucune session publiée pour l'instant. Les membres du crew peuvent ajouter des fichiers MP3/WAV/FLAC ou des liens SoundCloud, Mixcloud et YouTube ici.",
    btnOpenBooth: "+ AJOUTER UNE PREMIÈRE SESSION",
    contactTitle: "Contact & réseaux",
    contactIntro:
      "Pour des soirées, collaborations ou demandes concernant le sound system Martin Audio, écris-nous directement sur le groupe Telegram du collectif.",
    tgLabel: "GROUPE TELEGRAM · BREAKING BEATS",
    tgCta: "REJOINDRE / ÉCRIRE ↗",
    adminTitle: "Publier une session",
    adminHint:
      "Entre le mot de passe du crew pour publier des sessions MP3/WAV/M4A/OGG/FLAC ou des liens SoundCloud, Mixcloud et YouTube.",
    lblPass: "MOT DE PASSE",
    btnUnlock: "ENTRER",
    adminOpen: "CABINE OUVERTE",
    btnLock: "FERMER",
    tabDirect: "AUDIO DIRECT",
    tabExternal: "LIEN EXTERNE",
    dropTitle: "GLISSE OU CHOISIS L'AUDIO",
    lblSessTitle: "TITRE *",
    lblGenre: "STYLE",
    lblArtist: "ARTISTE / SOIRÉE",
    lblSessDate: "DATE",
    lblNotes: "NOTES (OPTIONNEL)",
    btnPublish: "PUBLIER LA SESSION",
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
  if (nav.startsWith("fr")) return "fr";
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
