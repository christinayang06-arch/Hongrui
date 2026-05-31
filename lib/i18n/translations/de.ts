import type { TranslationSchema } from './en';

const de: TranslationSchema = {
  nav: {
    home: 'Startseite',
    products: 'Produkte',
    supplyChain: 'Lieferkette',
    about: 'Über uns',
    contact: 'Kontakt',
    requestSample: 'Muster anfordern',
  },
  home: {
    hero: {
      headline: 'Präzise Sohlenwerkzeuge für globale Schuhmarken',
      subheadline: 'Direkter Fabrikpreis · Bemusterung in 7–10 Tagen · 10 Jahre Werkzeuggarantie',
      ctaPrimary: 'Muster anfordern',
      ctaSecondary: 'Fähigkeiten ansehen',
    },
    counters: [
      { value: '13M+', label: 'Paare / Jahr' },
      { value: '20+', label: 'Jahre Erfahrung' },
      { value: '15+', label: 'Spritzmaschinen' },
      { value: '50+', label: 'Markenpartner' },
    ],
    differentiators: {
      title: 'Warum Hersteller Hongrui wählen',
      items: [
        {
          icon: 'factory',
          title: 'Kein Zwischenhändler',
          description:
            'Direkter Werkszugang eliminiert Vertriebsaufschläge — Kunden sparen 15–25% gegenüber der Beschaffung über Intermediäre, mit voller Transparenz in die Produktion.',
        },
        {
          icon: 'science',
          title: 'Materialwissenschaftliche Expertise',
          description:
            'Spezialisten für TPU-, PVC-, Gummi- und EVA-Formulierungen. Wir identifizieren potenzielle Werkzeugprobleme, bevor die Produktion beginnt.',
        },
        {
          icon: 'design',
          title: 'Proaktives Werkzeugdesign',
          description:
            'Unsere Ingenieure analysieren Kundenproblemstellen frühzeitig und liefern Ingenieulösungen, die Versuchskosten senken und die Entwicklungszeit verkürzen.',
        },
        {
          icon: 'chain',
          title: 'Integrierte Produktion',
          description:
            'Co-Mold, Stock-Fitting (3-in-1), Sohlenschneiden und EVA-Schleifen unter einem Dach. Vereinfachen Sie Ihre Lieferkette mit einem einzigen Fertigungspartner.',
        },
      ],
    },
    capabilities: {
      title: 'Fertigungskapazitäten',
      items: [
        { title: 'TPR / TPU Sohlenwerkzeuge', description: 'Hochpräzise Werkzeuge für thermoplastische Gummi- und Polyurethansohlen.' },
        { title: 'Gummi & PVC Sohlen', description: 'Vulkanisierte Gummi- und PVC-Sohlenproduktion für anspruchsvolle Schuhkategorien.' },
        { title: 'Co-Mold / Mehrfarbig', description: 'Dual- und Mehr-Dichte-Injektionstechnologie für visuelle Schichtung.' },
        { title: 'Stock-Fitting (3-in-1)', description: 'Integrierte Montage von Obermaterial, Zwischensohle und Außensohle.' },
        { title: 'Sohlenschneiden', description: 'Präzises Stanzschneiden für EVA-Platten, Schaumstoffkomponenten und komplexe Formen.' },
        { title: 'EVA-Schleifen / Schärfen', description: 'Oberflächenbearbeitung, Einsägen und Schleifen für EVA und Schaumstoffkomponenten.' },
      ],
    },
    brandTrust: {
      title: 'Von globalen Schuhmarken vertraut',
      subtitle:
        'Wir haben internationale Marken wie Zara, H&M, Deckers, Keen, Ralph Lauren und andere in den Bereichen Mode, Freizeit, Outdoor und Sport bedient.',
      brands: ['ZARA', 'H&M', 'DECKERS', 'KEEN', 'RALPH LAUREN', 'SKECHERS', 'COLUMBIA', 'MERRELL'],
    },
    process: {
      title: 'Von der Anfrage zur Produktion',
      steps: [
        { number: '01', title: 'Anfrage & Anforderungen', description: 'Übermitteln Sie Ihre Spezifikationen' },
        { number: '02', title: 'Werkzeugdesign-Überprüfung', description: 'Ingenieurprüfung und DFM-Feedback' },
        { number: '03', title: 'Bemusterung (7–10 Tage)', description: 'Physische Musterproduktion und Fotografie' },
        { number: '04', title: 'Kundenfreigabe', description: 'Überprüfung, Revisionen und Freigabe' },
        { number: '05', title: 'Massenproduktion', description: 'Vollständige Produktion mit QS-Checkpoints' },
        { number: '06', title: 'QS & Versand', description: 'Endkontrolle, Verpackung und weltweite Lieferung' },
      ],
    },
    supplyChain: {
      title: 'Über Sohlen hinaus — Vollständige Lieferkettenservices',
      footwear: {
        title: 'Schuhlieferkette',
        description: 'End-to-End-Beschaffung für Obermaterialien, Futter, Einlagen, Hardware und Verpackung aus unserem verifizierten Netzwerk.',
        cta: 'Mehr erfahren',
      },
      bags: {
        title: 'Taschen & Accessoires Lieferkette',
        description: 'OEM/ODM-Beschaffung für Handtaschen, Totes, Rucksäcke und Accessoires aus PU, Echtleder, Canvas und Hardware.',
        cta: 'Mehr erfahren',
      },
    },
  },
  products: {
    title: 'Produktkategorien',
    subtitle: 'Präzisionsgefertigte Sohlenlösungen in jeder Materialkategorie',
    tabs: [
      {
        id: 'tpr-tpu',
        label: 'TPR / TPU Werkzeuge',
        hero: 'TPR & TPU Sohlenwerkzeuge',
        description:
          'Unsere TPR- und TPU-Werkzeugkapazitäten decken das gesamte Spektrum thermoplastischer Sohlenanwendungen ab — von modischen Freizeitschuhen bis hin zu sportlichen Performance-Stilen.',
        specs: [
          { label: 'Materialien', value: 'TPR, TPU, TPEE' },
          { label: 'Härtebereich', value: '45–85 Shore A' },
          { label: 'Zertifizierungen', value: 'REACH, RoHS' },
          { label: 'Werkzeug-Lieferzeit', value: '25–35 Tage' },
          { label: 'Muster-Lieferzeit', value: '7–10 Tage' },
          { label: 'Mindestbestellung', value: '500 Paar/Farbe' },
        ],
      },
      {
        id: 'rubber-pvc',
        label: 'Gummi & PVC',
        hero: 'Gummi & PVC Sohlen',
        description:
          'Vulkanisierte Gummi- und PVC-Sohlen für Anwendungen, bei denen Langlebigkeit und Grip entscheidend sind.',
        specs: [
          { label: 'Materialien', value: 'Naturkautschuk, SBR, PVC' },
          { label: 'Härtebereich', value: '50–90 Shore A' },
          { label: 'Zertifizierungen', value: 'REACH, Abriebgeprüft' },
          { label: 'Werkzeug-Lieferzeit', value: '30–40 Tage' },
          { label: 'Muster-Lieferzeit', value: '7–12 Tage' },
          { label: 'Mindestbestellung', value: '300 Paar/Farbe' },
        ],
      },
      {
        id: 'comold',
        label: 'Co-Mold & Mehrfarbig',
        hero: 'Co-Mold & Mehrfarbige Sohlen',
        description:
          'Dual-Dichte- und Mehrfarben-Injektionstechnologie ermöglicht komplexe Sohlenarchitekturen.',
        specs: [
          { label: 'Materialien', value: 'TPR+TPU, Gummi+EVA, PVC+TPR' },
          { label: 'Farben pro Sohle', value: 'Bis zu 4 Farben' },
          { label: 'Zertifizierungen', value: 'REACH, RoHS' },
          { label: 'Werkzeug-Lieferzeit', value: '35–45 Tage' },
          { label: 'Muster-Lieferzeit', value: '10–14 Tage' },
          { label: 'Mindestbestellung', value: '500 Paar/Farbkombination' },
        ],
      },
      {
        id: 'stock-fitting',
        label: 'Stock-Fitting',
        hero: 'Stock-Fitting (3-in-1 Montage)',
        description:
          'Unser 3-in-1 Stock-Fitting-Service integriert Obermaterialmontage, Zwischensohlenverbindung und Außensohlenanbringung in einem Workflow.',
        specs: [
          { label: 'Montagetyp', value: 'Geklebt, Injection, Strobel' },
          { label: 'Obermaterialien', value: 'Leder, Mesh, Synthetik' },
          { label: 'Zwischensohlenoptionen', value: 'EVA, PU, Phylon' },
          { label: 'Lieferzeit', value: '30–50 Tage' },
          { label: 'Muster-Lieferzeit', value: '10–15 Tage' },
          { label: 'Mindestbestellung', value: '300 Paar/Stil' },
        ],
      },
      {
        id: 'sole-cutting',
        label: 'Sohlenschneiden',
        hero: 'Sohlenschneiden (Stanzschneiden)',
        description:
          'Hochpräzise Stanzschneidservices für EVA-Platten, Schaumstoffkomponenten, Einlagenrohlinge und komplexe Sohlenformen.',
        specs: [
          { label: 'Materialien', value: 'EVA, PE-Schaum, Latex, Kork' },
          { label: 'Dickenbereich', value: '2mm – 40mm' },
          { label: 'Zertifizierungen', value: 'REACH, RoHS' },
          { label: 'Werkzeug-Lieferzeit', value: '7–14 Tage' },
          { label: 'Muster-Lieferzeit', value: '3–5 Tage' },
          { label: 'Mindestbestellung', value: '1.000 Paar' },
        ],
      },
      {
        id: 'eva-processing',
        label: 'EVA-Verarbeitung',
        hero: 'EVA Schleifen / Schärfen / Einsägen',
        description:
          'Umfassende EVA-Nachbearbeitung einschließlich Oberflächenschleifen für Haftung, Randschleifen für Maßgenauigkeit und Einsägen für Traktion.',
        specs: [
          { label: 'Prozesse', value: 'Schleifen, Schärfen, Einsägen' },
          { label: 'Materialien', value: 'EVA, Phylon, PU-Schaum' },
          { label: 'Toleranz', value: '±0,3mm' },
          { label: 'Lieferzeit', value: '5–10 Tage' },
          { label: 'Mindestbestellung', value: '500 Paar' },
          { label: 'Zertifizierungen', value: 'REACH, RoHS' },
        ],
      },
    ],
    requestQuote: 'Angebot anfordern',
    specHighlights: 'Spezifikationsübersicht',
  },
  supplyChain: {
    title: 'Integrierte Lieferkettenservices',
    subtitle: 'Über die Sohlenproduktion hinaus — Ihr einziger Ansprechpartner für umfassende Beschaffung',
    footwear: {
      badge: 'Schuhwerk',
      title: 'Schuhlieferkette',
      headline: 'Vollständige Schuhbeschaffung aus Dongguan',
      description:
        'Durch unsere 20-jährige Präsenz in Dongguan bieten wir umfassende Lieferkettenservices für Schuhmarken jeder Größe.',
      features: [
        { title: 'Obermaterialien & Futter', description: 'Leder-, Mesh-, Synthetik- und Strick-Obermaterialproduktion.' },
        { title: 'Einlagen & Zwischensohlen', description: 'OrthoLite, Memory-Schaum, EVA und PU-Einlagen.' },
        { title: 'Hardware & Accessoires', description: 'Schnallen, D-Ringe, Ösen, Schnürsenkel, Etiketten.' },
        { title: 'Verpackung & Schuhkartons', description: 'Individuelle Markenverpackung und Displaylösungen.' },
        { title: 'MOQ-Flexibilität', description: 'Lösungen für kleine und mittelgroße Marken ab 300 Paar.' },
        { title: 'Qualitätssicherung', description: 'Inline- und Endkontrolle nach EU-/US-Standards.' },
      ],
      cta: 'Schuhbeschaffung anfragen',
    },
    bags: {
      badge: 'Taschen & Accessoires',
      title: 'Taschen & Accessoires Lieferkette',
      headline: 'OEM/ODM-Beschaffung für Taschen und Accessoires',
      description:
        'Unser Accessoire-Beschaffungsarm erweitert unsere Fertigungsexpertise auf Handtaschen, Totes, Rucksäcke und Modeaccessoires.',
      features: [
        { title: 'Handtaschen & Totes', description: 'Strukturierte und unstrukturierte Taschen aus PU und Echtleder.' },
        { title: 'Rucksäcke', description: 'Technische, modische und Reiserucksäcke.' },
        { title: 'Materialbeschaffung', description: 'PU-Leder, Vollleder, Canvas, Nylon und Spezialgewebe.' },
        { title: 'Hardware & Besatz', description: 'Reißverschlüsse, Schnallen, Kettenriemen und gravierte Metallkomponenten.' },
        { title: 'OEM / ODM-Unterstützung', description: 'Vollständige Entwicklung für Private-Label oder Original-Marken.' },
        { title: 'Kleinserienproduktion', description: 'Entwicklungsaufträge ab 100 Einheiten.' },
      ],
      cta: 'Taschenbeschaffung anfragen',
    },
  },
  about: {
    title: 'Über Hongrui',
    subtitle: 'Zwei Jahrzehnte Präzisionsfertigung im Herzen der chinesischen Schuhindustrie',
    story: {
      title: 'Unsere Geschichte',
      paragraphs: [
        'Hongrui Shoe Materials Co., Ltd. wurde 2005 in Daojiao Town, Dongguan gegründet — Chinas unbestrittener Schuhindustriehauptstadt.',
        'In den letzten 20 Jahren haben wir tiefgreifende Expertise in Sohlenmaterialwissenschaft, Werkzeugentwicklung und Lieferkettenkoordination entwickelt.',
        'Heute betreibt unsere 4.500 qm große Anlage 15 Präzisionsspritzmaschinen und 8 Automatikmaschinen mit einer Jahreskapazität von über 13 Millionen Paar.',
      ],
    },
    facility: {
      title: 'Anlage & Ausrüstung',
      stats: [
        { value: '4.500 qm', label: 'Produktionsfläche' },
        { value: '15', label: 'Spritzmaschinen' },
        { value: '8', label: 'Automatikmaschinen' },
        { value: '13M+', label: 'Jahreskapazität' },
      ],
    },
    quality: {
      title: 'Qualitätskontrolle',
      description:
        'Hauseigene Prüfräume in jedem Produktionsworkshop ermöglichen Echtzeit-Qualitätsverifikation. Unser QS-System entspricht EU- und US-Importstandards.',
      items: [
        'Werkstattinterne Prüfstationen',
        'EU- und US-Standard-Compliance',
        'REACH- und RoHS-Materialkonformität',
        'Abriebfestigkeitsprüfung',
        'Farbkonsistenz- und Haftungsprüfung',
        'Maßhaltigkeitsinspektion',
      ],
    },
    certifications: {
      title: 'Zertifizierungen & Compliance',
      items: [
        { label: 'REACH-konform', description: 'EU-Chemikaliensicherheitsvorschriften für alle Materialien' },
        { label: 'RoHS-konform', description: 'Beschränkung gefährlicher Stoffe in Produktionsmaterialien' },
        { label: 'ISO-ausgerichtetes QM', description: 'Qualitätsmanagementsysteme nach ISO 9001-Prinzipien' },
        { label: 'BSCI-ausgerichtet', description: 'Soziale Compliance und Fabrikauditbereitschaft' },
      ],
    },
    team: {
      title: 'Unser Team',
      description:
        'Unser Team aus erfahrenen Werkzeugkonstrukteuren, Materialchemikern, Farbspezialisten und QS-Fachleuten bringt durchschnittlich 12+ Jahre Erfahrung in der Schuhproduktion mit.',
    },
    shipping: {
      title: 'Weltweiter Versand',
      description: 'Wir versenden per Luft, See und Land zu Kunden weltweit. Unser Logistikteam übernimmt alle Exportdokumente, Zollabwicklung und Lieferverfolgung.',
      modes: ['Luftfracht', 'Seefracht (FCL & LCL)', 'Land- / Multimodal', 'Expresslieferung'],
    },
  },
  contact: {
    title: 'Kontakt aufnehmen',
    subtitle: 'Bereit, Ihre Sohlen- oder Lieferkettenanforderungen zu besprechen? Unser Team antwortet innerhalb von 24 Stunden.',
    info: {
      title: 'Kontaktinformationen',
      name: 'Leo Liu',
      role: 'Internationaler Vertriebsleiter',
      email: 'leo.liu@solemakers.vip',
      whatsapp: '+86 137 1196 4075',
      location: 'Daojiao Town, Dongguan, Guangdong, China',
    },
    form: {
      title: 'Anfrage senden',
      name: 'Vollständiger Name',
      company: 'Firmenname',
      country: 'Land',
      email: 'E-Mail-Adresse',
      whatsapp: 'WhatsApp-Nummer',
      productInterest: 'Produktinteresse',
      productOptions: [
        { value: 'sole-molds', label: 'Sohlenwerkzeuge' },
        { value: 'supply-chain', label: 'Lieferkettenservices' },
        { value: 'both', label: 'Beides / Allgemeine Anfrage' },
      ],
      message: 'Beschreiben Sie Ihr Projekt',
      submit: 'Anfrage senden',
      success: 'Vielen Dank! Wir melden uns innerhalb von 24 Stunden.',
      errors: {
        required: 'Dieses Feld ist erforderlich',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
      },
    },
  },
  footer: {
    tagline: 'Präzisionsfertigung seit 2005',
    quickLinks: 'Schnelllinks',
    contact: 'Kontakt',
    language: 'Sprache',
    copyright: '© 2026 Hongrui Shoe Materials Co., Ltd. Alle Rechte vorbehalten.',
    compliance: ['REACH-konform', 'RoHS-konform', 'ISO-ausgerichtetes QM'],
  },
};

export default de;
