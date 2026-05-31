import type { TranslationSchema } from './en';

const fr: TranslationSchema = {
  nav: {
    home: 'Accueil',
    products: 'Produits',
    supplyChain: 'Chaîne d\'Approvisionnement',
    about: 'À Propos',
    contact: 'Contact',
    requestSample: 'Demander un Échantillon',
  },
  home: {
    hero: {
      headline: 'Moules de Semelles de Précision pour les Marques Mondiales de Chaussures',
      subheadline: 'Prix directs d\'usine · Échantillonnage en 7–10 jours · Garantie moule 10 ans',
      ctaPrimary: 'Demander un Échantillon',
      ctaSecondary: 'Voir les Capacités',
    },
    counters: [
      { value: '13M+', label: 'Paires / An' },
      { value: '20+', label: 'Ans d\'Expérience' },
      { value: '15+', label: 'Machines d\'Injection' },
      { value: '50+', label: 'Partenaires de Marque' },
    ],
    differentiators: {
      title: 'Pourquoi les Fabricants Choisissent Hongrui',
      items: [
        {
          icon: 'factory',
          title: 'Sans Intermédiaires',
          description:
            'L\'accès direct à l\'usine élimine les marges de distribution — les clients économisent 15 à 25% par rapport à la sourcing via des intermédiaires.',
        },
        {
          icon: 'science',
          title: 'Expertise en Science des Matériaux',
          description:
            'Spécialistes en formulation TPU, PVC, Caoutchouc et EVA. Nous identifions les problèmes potentiels de moule avant le début de la production.',
        },
        {
          icon: 'design',
          title: 'Conception Proactive des Moules',
          description:
            'Nos ingénieurs analysent les points faibles des clients et fournissent des solutions qui réduisent les coûts d\'essais et accélèrent le développement.',
        },
        {
          icon: 'chain',
          title: 'Production Intégrée',
          description:
            'Co-moulage, Stock Fitting (3-en-1), Découpe de Semelle et Meulage EVA sous un même toit. Simplifiez votre chaîne d\'approvisionnement.',
        },
      ],
    },
    capabilities: {
      title: 'Capacités de Fabrication',
      items: [
        { title: 'Moules de Semelles TPR / TPU', description: 'Moules haute précision pour semelles thermoplastiques.' },
        { title: 'Semelles en Caoutchouc et PVC', description: 'Production de semelles en caoutchouc vulcanisé et PVC.' },
        { title: 'Co-moulage / Multicouleur', description: 'Technologie d\'injection double densité et multicouleur.' },
        { title: 'Stock Fitting (3-en-1)', description: 'Assemblage intégré de dessus, semelle intercalaire et semelle extérieure.' },
        { title: 'Découpe de Semelle', description: 'Découpe de précision pour plaques EVA et formes complexes.' },
        { title: 'Meulage / Ponçage EVA', description: 'Finition de surface, rainurage et meulage pour EVA et mousse.' },
      ],
    },
    brandTrust: {
      title: 'La Confiance des Marques Mondiales de Chaussures',
      subtitle:
        'Nous avons servi des marques internationales dont Zara, H&M, Deckers, Keen, Ralph Lauren et d\'autres dans la mode, le casual, l\'outdoor et la chaussure de sport.',
      brands: ['ZARA', 'H&M', 'DECKERS', 'KEEN', 'RALPH LAUREN', 'SKECHERS', 'COLUMBIA', 'MERRELL'],
    },
    process: {
      title: 'De la Demande à la Production',
      steps: [
        { number: '01', title: 'Demande & Exigences', description: 'Soumettez vos spécifications' },
        { number: '02', title: 'Revue de Conception', description: 'Revue d\'ingénierie et retour DFM' },
        { number: '03', title: 'Échantillonnage (7–10 Jours)', description: 'Production d\'échantillon physique' },
        { number: '04', title: 'Approbation Client', description: 'Révision, corrections et signature' },
        { number: '05', title: 'Production de Masse', description: 'Production à grande échelle avec points de contrôle' },
        { number: '06', title: 'CQ & Expédition', description: 'Inspection finale et livraison mondiale' },
      ],
    },
    supplyChain: {
      title: 'Au-delà des Semelles — Services Complets de Chaîne d\'Approvisionnement',
      footwear: {
        title: 'Chaîne d\'Approvisionnement Chaussures',
        description: 'Approvisionnement de bout en bout pour tiges, doublures, semelles intérieures, quincaillerie et emballages.',
        cta: 'En Savoir Plus',
      },
      bags: {
        title: 'Chaîne d\'Approvisionnement Sacs et Accessoires',
        description: 'Approvisionnement OEM/ODM pour sacs à main, totes, sacs à dos et accessoires.',
        cta: 'En Savoir Plus',
      },
    },
  },
  products: {
    title: 'Catégories de Produits',
    subtitle: 'Solutions de semelles de précision dans chaque catégorie de matériaux',
    tabs: [
      {
        id: 'tpr-tpu',
        label: 'Moules TPR / TPU',
        hero: 'Moules de Semelles TPR et TPU',
        description: 'Nos capacités de moules TPR et TPU couvrent toute la gamme des applications de semelles thermoplastiques.',
        specs: [
          { label: 'Matériaux', value: 'TPR, TPU, TPEE' },
          { label: 'Plage de Dureté', value: '45–85 Shore A' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Délai (Moule)', value: '25–35 jours' },
          { label: 'Délai (Échantillon)', value: '7–10 jours' },
          { label: 'Commande Minimum', value: '500 paires/couleur' },
        ],
      },
      {
        id: 'rubber-pvc',
        label: 'Caoutchouc et PVC',
        hero: 'Semelles en Caoutchouc et PVC',
        description: 'Semelles en caoutchouc vulcanisé et PVC pour les applications où la durabilité et l\'adhérence sont primordiales.',
        specs: [
          { label: 'Matériaux', value: 'Caoutchouc Naturel, SBR, PVC' },
          { label: 'Plage de Dureté', value: '50–90 Shore A' },
          { label: 'Certifications', value: 'REACH, Test d\'Abrasion' },
          { label: 'Délai (Moule)', value: '30–40 jours' },
          { label: 'Délai (Échantillon)', value: '7–12 jours' },
          { label: 'Commande Minimum', value: '300 paires/couleur' },
        ],
      },
      {
        id: 'comold',
        label: 'Co-moulage Multicouleur',
        hero: 'Semelles Co-moulage et Multicouleur',
        description: 'Technologie d\'injection double densité et multicouleur pour des architectures de semelles complexes.',
        specs: [
          { label: 'Matériaux', value: 'TPR+TPU, Caoutchouc+EVA, PVC+TPR' },
          { label: 'Couleurs par Semelle', value: 'Jusqu\'à 4 couleurs' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Délai (Moule)', value: '35–45 jours' },
          { label: 'Délai (Échantillon)', value: '10–14 jours' },
          { label: 'Commande Minimum', value: '500 paires/coloris' },
        ],
      },
      {
        id: 'stock-fitting',
        label: 'Stock Fitting',
        hero: 'Stock Fitting (Assemblage 3-en-1)',
        description: 'Notre service 3-en-1 intègre l\'assemblage de la tige, le collage de la semelle intercalaire et la fixation de la semelle extérieure.',
        specs: [
          { label: 'Type d\'Assemblage', value: 'Collé, Injection, Strobel' },
          { label: 'Matériaux de Tige', value: 'Cuir, Mesh, Synthétique' },
          { label: 'Options Semelle Inter.', value: 'EVA, PU, Phylon' },
          { label: 'Délai', value: '30–50 jours' },
          { label: 'Délai (Échantillon)', value: '10–15 jours' },
          { label: 'Commande Minimum', value: '300 paires/style' },
        ],
      },
      {
        id: 'sole-cutting',
        label: 'Découpe de Semelle',
        hero: 'Découpe de Semelle (Découpe à l\'Emporte-Pièce)',
        description: 'Services de découpe à l\'emporte-pièce haute précision pour plaques EVA, composants en mousse et formes complexes.',
        specs: [
          { label: 'Matériaux', value: 'EVA, Mousse PE, Latex, Liège' },
          { label: 'Épaisseur', value: '2mm – 40mm' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Délai (Matrices)', value: '7–14 jours' },
          { label: 'Délai (Échantillon)', value: '3–5 jours' },
          { label: 'Commande Minimum', value: '1 000 paires' },
        ],
      },
      {
        id: 'eva-processing',
        label: 'Traitement EVA',
        hero: 'Ponçage / Meulage / Rainurage EVA',
        description: 'Post-traitement EVA complet incluant ponçage de surface, meulage périphérique et rainurage.',
        specs: [
          { label: 'Procédés', value: 'Ponçage, Meulage, Rainurage' },
          { label: 'Matériaux', value: 'EVA, Phylon, Mousse PU' },
          { label: 'Tolérance', value: '±0,3mm' },
          { label: 'Délai', value: '5–10 jours' },
          { label: 'Commande Minimum', value: '500 paires' },
          { label: 'Certifications', value: 'REACH, RoHS' },
        ],
      },
    ],
    requestQuote: 'Demander un Devis',
    specHighlights: 'Points Forts des Spécifications',
  },
  supplyChain: {
    title: 'Services Intégrés de Chaîne d\'Approvisionnement',
    subtitle: 'Au-delà de la fabrication de semelles — votre point de contact unique pour l\'approvisionnement complet',
    footwear: {
      badge: 'Chaussures',
      title: 'Chaîne d\'Approvisionnement Chaussures',
      headline: 'Approvisionnement Complet en Chaussures depuis Dongguan',
      description: 'Fort de notre présence de 20 ans à Dongguan, nous offrons des services complets de chaîne d\'approvisionnement pour les marques de chaussures de toutes tailles.',
      features: [
        { title: 'Tiges et Doublures', description: 'Production de tiges en cuir, mesh, synthétique et tricot.' },
        { title: 'Semelles Intérieures', description: 'Approvisionnement en OrthoLite, mousse à mémoire, EVA et PU.' },
        { title: 'Quincaillerie et Accessoires', description: 'Boucles, anneaux D, œillets, lacets, étiquettes — tout sous contrôle qualité.' },
        { title: 'Emballage et Boîtes', description: 'Emballage personnalisé, papier de soie, étiquettes volantes.' },
        { title: 'Flexibilité MOQ', description: 'Solutions pour petites et moyennes marques dès 300 paires.' },
        { title: 'Assurance Qualité', description: 'Inspection en ligne et finale aux normes EU/US avant expédition.' },
      ],
      cta: 'Demande d\'Approvisionnement Chaussures',
    },
    bags: {
      badge: 'Sacs et Accessoires',
      title: 'Chaîne d\'Approvisionnement Sacs et Accessoires',
      headline: 'Approvisionnement OEM/ODM pour Sacs et Accessoires',
      description: 'Notre division accessoires étend notre expertise de fabrication aux sacs à main, totes, sacs à dos et accessoires de mode.',
      features: [
        { title: 'Sacs à Main et Totes', description: 'Sacs structurés et non structurés en PU et cuir véritable.' },
        { title: 'Sacs à Dos', description: 'Sacs à dos techniques, mode et voyage avec quincaillerie personnalisée.' },
        { title: 'Approvisionnement en Matériaux', description: 'Cuir PU, cuir pleine fleur, toile, nylon et tissus spéciaux.' },
        { title: 'Quincaillerie et Finitions', description: 'Fermetures éclair, attaches, bandoulières chaîne et composants métalliques gravés.' },
        { title: 'Support OEM / ODM', description: 'Développement complet pour marque blanche ou marque propre.' },
        { title: 'Production en Petites Séries', description: 'Ordres de développement dès 100 unités.' },
      ],
      cta: 'Demande d\'Approvisionnement Sacs',
    },
  },
  about: {
    title: 'À Propos de Hongrui',
    subtitle: 'Deux décennies de fabrication de précision au cœur de l\'industrie chaussure chinoise',
    story: {
      title: 'Notre Histoire',
      paragraphs: [
        'Hongrui Shoe Materials Co., Ltd. a été fondée en 2005 à Daojiao Town, Dongguan — la capitale incontestée de la fabrication de chaussures en Chine.',
        'Au cours des 20 dernières années, nous avons développé une expertise approfondie en science des matériaux de semelles, ingénierie des moules et coordination de la chaîne d\'approvisionnement.',
        'Aujourd\'hui, notre installation de 4 500 m² exploite 15 machines à injection de précision et 8 machines automatiques, produisant plus de 13 millions de paires par an.',
      ],
    },
    facility: {
      title: 'Installations et Équipements',
      stats: [
        { value: '4 500 m²', label: 'Surface de Production' },
        { value: '15', label: 'Machines d\'Injection' },
        { value: '8', label: 'Machines Automatiques' },
        { value: '13M+', label: 'Capacité Annuelle' },
      ],
    },
    quality: {
      title: 'Contrôle Qualité',
      description: 'Des salles de test internes dans chaque atelier de production permettent une vérification de la qualité en temps réel. Notre système QC est aligné sur les normes d\'importation UE et US.',
      items: [
        'Stations de test internes par atelier',
        'Conformité aux normes UE et US',
        'Conformité des matériaux REACH et RoHS',
        'Tests de résistance à l\'abrasion',
        'Tests de cohérence des couleurs et d\'adhérence',
        'Inspection de précision dimensionnelle',
      ],
    },
    certifications: {
      title: 'Certifications et Conformité',
      items: [
        { label: 'Conforme REACH', description: 'Conformité à la réglementation européenne sur la sécurité chimique' },
        { label: 'Conforme RoHS', description: 'Restriction des substances dangereuses dans les matériaux de production' },
        { label: 'QC Aligné ISO', description: 'Processus de gestion qualité alignés sur ISO 9001' },
        { label: 'Aligné BSCI', description: 'Conformité sociale et préparation aux audits d\'usine' },
      ],
    },
    team: {
      title: 'Notre Équipe',
      description: 'Notre équipe d\'ingénieurs de moules, de chimistes des matériaux, de spécialistes des couleurs et de professionnels du QC apporte en moyenne 12+ ans d\'expérience en fabrication de chaussures.',
    },
    shipping: {
      title: 'Expédition Mondiale',
      description: 'Nous expédions par air, mer et terre vers des clients du monde entier. Notre équipe logistique gère tous les documents d\'exportation, la coordination douanière et le suivi des livraisons.',
      modes: ['Fret Aérien', 'Fret Maritime (FCL et LCL)', 'Terrestre / Multimodal', 'Messagerie Express'],
    },
  },
  contact: {
    title: 'Prendre Contact',
    subtitle: 'Prêt à discuter de vos besoins en semelles ou en chaîne d\'approvisionnement ? Notre équipe répond dans les 24 heures.',
    info: {
      title: 'Informations de Contact',
      name: 'Leo Liu',
      role: 'Responsable des Ventes Internationales',
      email: 'leo.liu@solemakers.vip',
      whatsapp: '+86 137 1196 4075',
      location: 'Daojiao Town, Dongguan, Guangdong, Chine',
    },
    form: {
      title: 'Envoyer une Demande',
      name: 'Nom Complet',
      company: 'Nom de l\'Entreprise',
      country: 'Pays',
      email: 'Adresse E-mail',
      whatsapp: 'Numéro WhatsApp',
      productInterest: 'Intérêt Produit',
      productOptions: [
        { value: 'sole-molds', label: 'Moules de Semelles' },
        { value: 'supply-chain', label: 'Services de Chaîne d\'Approvisionnement' },
        { value: 'both', label: 'Les Deux / Demande Générale' },
      ],
      message: 'Parlez-nous de votre projet',
      submit: 'Envoyer la Demande',
      success: 'Merci ! Nous vous contacterons dans les 24 heures.',
      errors: {
        required: 'Ce champ est obligatoire',
        email: 'Veuillez saisir une adresse e-mail valide',
      },
    },
  },
  footer: {
    tagline: 'Fabrication de Précision depuis 2005',
    quickLinks: 'Liens Rapides',
    contact: 'Contact',
    language: 'Langue',
    copyright: '© 2026 Hongrui Shoe Materials Co., Ltd. Tous droits réservés.',
    compliance: ['Conforme REACH', 'Conforme RoHS', 'QC Aligné ISO'],
  },
};

export default fr;
