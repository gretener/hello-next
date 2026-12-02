// ─────────────────────────────────────────────────────────────
//  ALL TEXT AND PROJECTS OF THE WEBSITE LIVE IN THIS FILE.
//  Change the words here, run `npm run build`, upload `out`.
// ─────────────────────────────────────────────────────────────

export const site = {
  url: "https://ivogretener.ch",
  name: "Ivo Gretener",
  email: "gretener@gmail.com",
  phone: "+41 76 240 64 72",
  phoneLink: "+41762406472",
  // Portrait on the About page (in public/fotos/portrait/)
  portrait: { file: "ivo-gretener-architekturfotograf.jpg", w: 400, h: 500 },
  // Address shown in the imprint
  street: "Chumgässli 1",
  town: "3703 Aeschi bei Spiez",
  // Set to true once real photos and project texts are in.
  // While false, Google is asked NOT to list the site yet,
  // so placeholder pages never show up in search results.
  readyForGoogle: false,
};

// ── Projects ────────────────────────────────────────────────
// One block per project. `slug` is the web address:
// slug "wohnhaus-zuerich" → ivogretener.ch/projekte/wohnhaus-zuerich
// Photos: put them in  public/fotos/<slug>/  and list the file
// names under `photos`. The first photo is the cover image.
// `alt` describes the photo in words – Google reads this.
export const projects = [
  {
    slug: "haus-flawil",
    name: "Haus Gö., Flawil",
    architect: "Wespi de Meuron Romeo Architetti",
    architectUrl: "https://wdmra.ch/architetti/umbau-haus-go-flawil-sg-2000-0003970.html",
    location: { de: "Flawil, SG", en: "Flawil, St. Gallen" },
    year: "2000",
    use: { de: "Wohnhaus, Umbau", en: "House, conversion" },
    shot: { de: "Mai 2026", en: "May 2026" },
    text: {
      de: "Um 1950 als eines der ersten Holz-Fertighäuser der Schweiz gebaut, wurde das Haus im Jahr 2000 umgebaut – mit Holz für die Fassade und den gesamten Innenausbau. Nach Süden öffnet es sich weit, die anderen Seiten bleiben fast geschlossen. Ein Raster aus horizontalen Holzlamellen schützt vor Blicken von der Strasse und vor der Sommersonne und erinnert an eine Scheune in der Landschaft. Der Umbau wurde vielfach ausgezeichnet und publiziert. Ich habe das Haus im Mai 2026 fotografiert, gut 25 Jahre nach Fertigstellung.",
      en: "Built around 1950 as one of Switzerland's first prefabricated timber houses, it was converted in 2000 using wood for the facade and the entire interior. The house opens wide to the south while the other sides stay almost closed. A screen of horizontal timber slats shields it from the road and the summer sun, recalling a barn in the open landscape. The conversion has won awards and been widely published. I photographed the house in May 2026, more than 25 years after completion.",
    },
    // The first photo is the cover. w and h are the pixel size.
    photos: [
      { file: "haus-flawil-giebel-lamellen-obstgarten.jpg", w: 2560, h: 1706, alt: { de: "Giebelfassade mit Holzlamellen zwischen Obstbäumen", en: "Gable facade with timber slats between fruit trees" } },
      { file: "haus-flawil-luftbild-obstgarten.jpg", w: 2560, h: 1920, alt: { de: "Luftaufnahme: Holzhaus mit Blechdach, Obstgarten und Hügeln", en: "Aerial view: timber house with metal roof, orchard and hills" } },
      { file: "haus-flawil-strassenansicht.jpg", w: 2560, h: 1706, alt: { de: "Ansicht von der Strasse über die Bruchsteinmauer", en: "View from the road over the stone wall" } },
      { file: "haus-flawil-aussentreppe-lamellen.jpg", w: 1706, h: 2560, alt: { de: "Aussentreppe aus Beton vor dem Lamellenraster", en: "Concrete outdoor stair in front of the slatted screen" } },
      { file: "haus-flawil-luftbild-hochformat.jpg", w: 1920, h: 2560, alt: { de: "Luftaufnahme des Hauses mit grauer Holzschalung", en: "Aerial view of the house with grey timber cladding" } },
      { file: "haus-flawil-lamellen-detail.jpg", w: 2560, h: 1706, alt: { de: "Detail der verwitterten Holzlamellen vor blauem Himmel", en: "Detail of weathered timber slats against blue sky" } },
      { file: "haus-flawil-fenster-holzfassade.jpg", w: 2560, h: 1706, alt: { de: "Liegendes Fenster in der Holzfassade mit Betonscheibe", en: "Horizontal window in the timber facade next to a concrete wall" } },
      { file: "haus-flawil-holzfassade-eingang.jpg", w: 2560, h: 1706, alt: { de: "Holzfassade mit Eingang und Betonwand", en: "Timber facade with entrance and concrete wall" } },
      { file: "haus-flawil-luftbild-seitenansicht.jpg", w: 2560, h: 1803, alt: { de: "Seitenansicht aus der Luft mit Lamellenturm", en: "Aerial side view with the slatted tower" } },
      { file: "haus-flawil-eingang-beton-holz.jpg", w: 1706, h: 2560, alt: { de: "Eingangsbereich mit Betonwand und Holzbalkendecke", en: "Entrance with concrete wall and timber beam ceiling" } },
      { file: "haus-flawil-kueche.jpg", w: 2560, h: 1706, alt: { de: "Küche in Holz und Chromstahl mit Fensterband", en: "Kitchen in wood and stainless steel with ribbon window" } },
      { file: "haus-flawil-dachgeschoss-arbeitsplatz.jpg", w: 2560, h: 1706, alt: { de: "Dachgeschoss mit Arbeitstisch vor dem Giebelfenster", en: "Attic with desk in front of the gable window" } },
      { file: "haus-flawil-wohnraum-kamin.jpg", w: 2560, h: 1706, alt: { de: "Wohnraum mit Holzwand, Kamin und hohem Fenster", en: "Living room with timber wall, fireplace and tall window" } },
      { file: "haus-flawil-fenster-garten.jpg", w: 2560, h: 1706, alt: { de: "Fenster zum Garten über einer Betonbrüstung", en: "Window to the garden above a concrete sill" } },
    ],
    // How the photos are laid out on the project page, after the cover:
    // one name per row = full width; two names = side by side.
    rows: [
      ["haus-flawil-luftbild-obstgarten.jpg"],
      ["haus-flawil-strassenansicht.jpg"],
      ["haus-flawil-aussentreppe-lamellen.jpg", "haus-flawil-luftbild-hochformat.jpg"],
      ["haus-flawil-lamellen-detail.jpg", "haus-flawil-fenster-holzfassade.jpg"],
      ["haus-flawil-holzfassade-eingang.jpg"],
      ["haus-flawil-luftbild-seitenansicht.jpg"],
      ["haus-flawil-eingang-beton-holz.jpg"],
      ["haus-flawil-kueche.jpg"],
      ["haus-flawil-dachgeschoss-arbeitsplatz.jpg"],
      ["haus-flawil-wohnraum-kamin.jpg", "haus-flawil-fenster-garten.jpg"],
    ],
  },
  {
    slug: "projekt-2",
    name: "[Projektname 2]",
    architect: "[Architekturbüro]",
    location: { de: "[Ort, Kanton]", en: "[Place, Canton]" },
    year: "[Jahr]",
    use: { de: "[z. B. Schule]", en: "[e.g. School]" },
    shot: { de: "[Monat Jahr]", en: "[Month Year]" },
    text: { de: "[Text zum Projekt]", en: "[Project text]" },
    photos: [
      { file: "", alt: { de: "Innenraum mit Tageslicht", en: "Interior in daylight" } },
      { file: "", alt: { de: "Fassade", en: "Facade" } },
      { file: "", alt: { de: "Treppenhaus", en: "Staircase" } },
    ],
  },
  {
    slug: "projekt-3",
    name: "[Projektname 3]",
    architect: "[Architekturbüro]",
    location: { de: "[Ort, Kanton]", en: "[Place, Canton]" },
    year: "[Jahr]",
    use: { de: "[Nutzung]", en: "[Use]" },
    shot: { de: "[Monat Jahr]", en: "[Month Year]" },
    text: { de: "[Text zum Projekt]", en: "[Project text]" },
    photos: [
      { file: "", alt: { de: "Fassadendetail", en: "Facade detail" } },
      { file: "", alt: { de: "Aussenansicht", en: "Exterior" } },
      { file: "", alt: { de: "Innenraum", en: "Interior" } },
    ],
  },
  {
    slug: "projekt-4",
    name: "[Projektname 4]",
    architect: "[Architekturbüro]",
    location: { de: "[Ort, Kanton]", en: "[Place, Canton]" },
    year: "[Jahr]",
    use: { de: "[Nutzung]", en: "[Use]" },
    shot: { de: "[Monat Jahr]", en: "[Month Year]" },
    text: { de: "[Text zum Projekt]", en: "[Project text]" },
    photos: [
      { file: "", alt: { de: "Treppenhaus", en: "Staircase" } },
      { file: "", alt: { de: "Aussenansicht", en: "Exterior" } },
      { file: "", alt: { de: "Detail", en: "Detail" } },
    ],
  },
];

// ── Web addresses per language ──────────────────────────────
export const paths = {
  de: { home: "/", projects: "/projekte/", project: (s) => `/projekte/${s}/`, about: "/ueber-mich/", imprint: "/impressum/", privacy: "/datenschutz/" },
  en: { home: "/en/", projects: "/en/projects/", project: (s) => `/en/projects/${s}/`, about: "/en/about/", imprint: "/en/imprint/", privacy: "/en/privacy/" },
};

// ── Words on the pages ──────────────────────────────────────
export const t = {
  de: {
    tagline: "Architekturfotografie",
    nav: { projects: "Projekte", services: "Leistungen", about: "Über mich", contact: "Kontakt" },
    homeTitle: "Ivo Gretener – Architekturfotograf Schweiz",
    homeDescription: "Architekturfotografie für Architekturbüros und Bauherrschaften in der ganzen Schweiz: Aussen- und Innenaufnahmen für Publikationen, Wettbewerbe, Awards und Portfolio.",
    heroAlt: "Architekturfotografie von Ivo Gretener",
    heroTitle: "Architektur, so wie sie gedacht wurde.",
    heroText: "Fotografie für Architektinnen, Architekten und Bauherrschaften in der ganzen Schweiz – für Publikationen, Wettbewerbe, Awards und das eigene Portfolio.",
    ctaRequest: "Projekt anfragen",
    ctaProjects: "Projekte ansehen",
    stanceLabel: "Haltung",
    stanceQuote: "Fotografie ist die Fortsetzung der Architektur in einem anderen Medium.",
    stanceText: "Ich fotografiere Gebäude so, dass ihre Idee lesbar wird: Proportion, Material, Licht und der Bezug zum Ort. Mit präzisen Linien, ruhiger Bildsprache und viel Zeit vor Ort – damit Ihre Arbeit in Publikationen und Wettbewerben so wirkt, wie Sie sie entworfen haben.",
    selected: "Ausgewählte Projekte",
    allProjects: "Alle Projekte",
    servicesTitle: "Leistungen",
    services: [
      ["Architekturfotografie", "Aussen- und Innenaufnahmen fertiggestellter Bauten, geplant nach Sonnenstand und Tageszeit."],
      ["Wettbewerbe & Publikationen", "Bildserien für Fachzeitschriften, Awards, Monografien und Wettbewerbseingaben."],
      ["Baudokumentation", "Begleitung vom Rohbau bis zur Übergabe – Etappen, Details und Handwerk festgehalten."],
      ["Architekturfilm", "Ruhige Kurzfilme und Drohnenaufnahmen, die Raumfolgen und Kontext zeigen."],
    ],
    processLabel: "Arbeitsweise",
    process: [
      ["1 · Gespräch", "Wir besprechen Entwurfsidee, Schlüsselansichten und Verwendung der Bilder."],
      ["2 · Besichtigung", "Standorte und Licht werden vorab geprüft, der Aufnahmetag danach geplant."],
      ["3 · Aufnahme", "Fotografie am geplanten Tag, abgestimmt auf Licht und die vereinbarten Schlüsselansichten."],
      ["4 · Bildbearbeitung", "Sorgfältige Ausarbeitung und Lieferung druckfertig, inklusive klar geregelter Nutzungsrechte."],
    ],
    clientsLabel: "Auftraggeber",
    clients: "[Namen von Architekturbüros – nur mit deren Einverständnis]",
    ctaBand: "Sie haben ein Gebäude, das gesehen werden soll?",
    projectsTitle: "Projekte – Architekturfotografie | Ivo Gretener",
    projectsDescription: "Ausgewählte Architekturfotografie-Projekte von Ivo Gretener für Architekturbüros in der Schweiz.",
    projectsHeading: "Projekte",
    back: "← Alle Projekte",
    facts: { architect: "Architektur", location: "Ort", year: "Fertigstellung", use: "Nutzung", shot: "Aufnahmen" },
    aboutProject: "Zum Projekt",
    prev: "Vorheriges Projekt",
    next: "Nächstes Projekt",
    projectCta: "Bilder in dieser Qualität für Ihr nächstes Projekt?",
    aboutTitle: "Über mich & Kontakt – Ivo Gretener, Architekturfotograf",
    aboutDescription: "Ivo Gretener fotografiert seit 2003 Architektur in der ganzen Schweiz. BFA in Photography, Art Institute of Boston. Beratung auf Deutsch, Englisch und Französisch.",
    aboutLabel: "Über mich",
    aboutHeading: "Ich fotografiere Architektur seit über 20 Jahren.",
    aboutText: [
      "Architekturfotografie ist für mich Kunst und Handwerk zugleich. Meine Aufgabe ist es, das Konzept eines Bauwerks so ins Bild zu setzen, dass es auch ohne Erklärung verstanden wird – für Fachpublikationen, Wettbewerbe und Ihr Portfolio.",
      "Ich arbeite seit 2003 als selbstständiger Fotograf in der ganzen Schweiz und berate auf Deutsch, Englisch und Französisch.",
    ],
    portraitAlt: "Ivo Gretener, Architekturfotograf, mit Kamera",
    cv: [
      ["Ausbildung", "BFA in Photography, Art Institute of Boston at Lesley University (1999–2003) · Vorkurs, Schule für Gestaltung Biel (1997–1998)"],
      ["Selbstständig", "seit 2003"],
      ["Sprachen", "Deutsch, Englisch, Französisch"],
    ],
    contactHeading: "Erzählen Sie mir von Ihrem Projekt.",
    contactText: "Schreiben Sie mir kurz, um welches Gebäude es geht, wo es steht und wofür Sie die Bilder brauchen. Sie erhalten eine Offerte mit Aufwand, Termin und Nutzungsrechten.",
    mailSubject: "Anfrage Architekturfotografie",
    writeEmail: "E-Mail schreiben",
    imprint: "Impressum",
    privacy: "Datenschutz",
    switchTo: "EN",
    switchLabel: "English version",
  },
  en: {
    tagline: "Architectural Photography",
    nav: { projects: "Projects", services: "Services", about: "About", contact: "Contact" },
    homeTitle: "Ivo Gretener – Architectural Photographer Switzerland",
    homeDescription: "Architectural photography for architects and developers across Switzerland: exterior and interior photography for publications, competitions, awards and portfolios.",
    heroAlt: "Architectural photography by Ivo Gretener",
    heroTitle: "Architecture, as it was intended.",
    heroText: "Photography for architects and developers across Switzerland – for publications, competitions, awards and your own portfolio.",
    ctaRequest: "Request a shoot",
    ctaProjects: "View projects",
    stanceLabel: "Approach",
    stanceQuote: "Photography is the continuation of architecture in another medium.",
    stanceText: "I photograph buildings so their idea becomes legible: proportion, material, light and their relationship to the site. With precise lines, a calm visual language and plenty of time on site – so your work looks in publications and competitions the way you designed it.",
    selected: "Selected Projects",
    allProjects: "All projects",
    servicesTitle: "Services",
    services: [
      ["Architectural photography", "Exterior and interior photography of completed buildings, planned around the sun and time of day."],
      ["Competitions & publications", "Image series for journals, awards, monographs and competition entries."],
      ["Construction documentation", "From shell to handover – stages, details and craftsmanship recorded."],
      ["Architectural film", "Calm short films and drone footage that show sequences of space and context."],
    ],
    processLabel: "Process",
    process: [
      ["1 · Briefing", "We discuss the design idea, key views and how the images will be used."],
      ["2 · Site visit", "Viewpoints and light are checked in advance and the shoot day is planned around them."],
      ["3 · Shoot", "Photography on the planned day, timed to the light and the agreed key views."],
      ["4 · Post-production", "Careful editing, delivered print-ready with clearly defined usage rights."],
    ],
    clientsLabel: "Clients",
    clients: "[Names of architecture practices – only with their permission]",
    ctaBand: "Have a building that deserves to be seen?",
    projectsTitle: "Projects – Architectural Photography | Ivo Gretener",
    projectsDescription: "Selected architectural photography projects by Ivo Gretener for architecture practices in Switzerland.",
    projectsHeading: "Projects",
    back: "← All projects",
    facts: { architect: "Architects", location: "Location", year: "Completed", use: "Use", shot: "Photographed" },
    aboutProject: "About the project",
    prev: "Previous project",
    next: "Next project",
    projectCta: "Images like these for your next project?",
    aboutTitle: "About & Contact – Ivo Gretener, Architectural Photographer",
    aboutDescription: "Ivo Gretener has photographed architecture across Switzerland since 2003. BFA in Photography, Art Institute of Boston. Working in German, English and French.",
    aboutLabel: "About",
    aboutHeading: "I have been photographing architecture for over 20 years.",
    aboutText: [
      "To me, architectural photography is both art and craft. My job is to capture the concept of a building so it can be understood without explanation – for journals, competitions and your portfolio.",
      "I have worked as a freelance photographer across Switzerland since 2003 and work in German, English and French.",
    ],
    portraitAlt: "Ivo Gretener, architectural photographer, with camera",
    cv: [
      ["Education", "BFA in Photography, Art Institute of Boston at Lesley University (1999–2003) · Foundation course, Schule für Gestaltung Biel (1997–1998)"],
      ["Freelance", "since 2003"],
      ["Languages", "German, English, French"],
    ],
    contactHeading: "Tell me about your project.",
    contactText: "Send me a short note about the building, where it is and what you need the images for. You will receive a quote covering scope, date and usage rights.",
    mailSubject: "Architectural photography enquiry",
    writeEmail: "Write an email",
    imprint: "Imprint",
    privacy: "Privacy",
    switchTo: "DE",
    switchLabel: "Deutsche Version",
  },
};
