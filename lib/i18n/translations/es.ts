import type { TranslationSchema } from './en';

const es: TranslationSchema = {
  nav: {
    home: 'Inicio',
    products: 'Productos',
    supplyChain: 'Cadena de Suministro',
    about: 'Nosotros',
    contact: 'Contacto',
    requestSample: 'Solicitar Muestra',
  },
  home: {
    hero: {
      headline: 'Moldes de Suela de Precisión para Marcas Globales de Calzado',
      subheadline: 'Precio directo de fábrica · Muestreo en 7–10 días · Garantía de molde de 10 años',
      ctaPrimary: 'Solicitar Muestra',
      ctaSecondary: 'Ver Capacidades',
    },
    counters: [
      { value: '13M+', label: 'Pares / Año' },
      { value: '20+', label: 'Años de Experiencia' },
      { value: '15+', label: 'Máquinas de Inyección' },
      { value: '50+', label: 'Socios de Marca' },
    ],
    differentiators: {
      title: 'Por Qué los Fabricantes Eligen Hongrui',
      items: [
        {
          icon: 'factory',
          title: 'Sin Intermediarios',
          description:
            'El acceso directo a fábrica elimina los márgenes de distribución — los clientes ahorran entre un 15 y un 25% en comparación con la compra a través de intermediarios.',
        },
        {
          icon: 'science',
          title: 'Experiencia en Ciencia de Materiales',
          description:
            'Especialistas en formulación de TPU, PVC, Caucho y EVA. Identificamos problemas potenciales del molde antes de que comience la producción.',
        },
        {
          icon: 'design',
          title: 'Diseño Proactivo de Moldes',
          description:
            'Nuestros ingenieros analizan los puntos débiles del cliente y ofrecen soluciones que reducen los costes de prueba y aceleran el tiempo de desarrollo.',
        },
        {
          icon: 'chain',
          title: 'Producción Integrada',
          description:
            'Co-molde, Stock Fitting (3 en 1), Corte de Suela y Pulido de EVA bajo un mismo techo. Simplifique su cadena de suministro.',
        },
      ],
    },
    capabilities: {
      title: 'Capacidades de Fabricación',
      items: [
        { title: 'Moldes de Suela TPR / TPU', description: 'Moldes de alta precisión para suelas termoplásticas.' },
        { title: 'Suelas de Caucho y PVC', description: 'Producción de suelas de caucho vulcanizado y PVC.' },
        { title: 'Co-molde / Multicolor', description: 'Tecnología de inyección dual y multi-densidad.' },
        { title: 'Stock Fitting (3 en 1)', description: 'Ensamblaje integrado de capellada, entresuela y suela.' },
        { title: 'Corte de Suela', description: 'Corte de precisión para placas de EVA y formas complejas.' },
        { title: 'Pulido / Rectificado EVA', description: 'Acabado superficial, ranurado y rectificado de EVA.' },
      ],
    },
    brandTrust: {
      title: 'La Confianza de Marcas Globales de Calzado',
      subtitle:
        'Hemos servido a marcas internacionales como Zara, H&M, Deckers, Keen, Ralph Lauren y otras en moda, casual, outdoor y calzado deportivo.',
      brands: ['ZARA', 'H&M', 'DECKERS', 'KEEN', 'RALPH LAUREN', 'SKECHERS', 'COLUMBIA', 'MERRELL'],
    },
    process: {
      title: 'De la Consulta a la Producción',
      steps: [
        { number: '01', title: 'Consulta y Requisitos', description: 'Envíe sus especificaciones' },
        { number: '02', title: 'Revisión del Diseño', description: 'Revisión de ingeniería y comentarios DFM' },
        { number: '03', title: 'Muestreo (7–10 Días)', description: 'Producción de muestra física' },
        { number: '04', title: 'Aprobación del Cliente', description: 'Revisión, revisiones y firma' },
        { number: '05', title: 'Producción en Masa', description: 'Producción a escala con puntos de control' },
        { number: '06', title: 'QC y Envío', description: 'Inspección final y entrega global' },
      ],
    },
    supplyChain: {
      title: 'Más Allá de las Suelas — Servicios Completos de Cadena de Suministro',
      footwear: {
        title: 'Cadena de Suministro de Calzado',
        description: 'Aprovisionamiento completo de capelladas, forros, plantillas, herrajes y embalajes de nuestra red verificada.',
        cta: 'Saber Más',
      },
      bags: {
        title: 'Cadena de Suministro de Bolsos',
        description: 'Aprovisionamiento OEM/ODM de bolsos de mano, totes, mochilas y accesorios en PU, cuero genuino y canvas.',
        cta: 'Saber Más',
      },
    },
  },
  products: {
    title: 'Categorías de Productos',
    subtitle: 'Soluciones de suela de precisión en cada categoría de material',
    tabs: [
      {
        id: 'tpr-tpu',
        label: 'Moldes TPR / TPU',
        hero: 'Moldes de Suela TPR y TPU',
        description: 'Nuestras capacidades de molde TPR y TPU cubren toda la gama de aplicaciones de suelas termoplásticas.',
        specs: [
          { label: 'Materiales', value: 'TPR, TPU, TPEE' },
          { label: 'Rango de Dureza', value: '45–85 Shore A' },
          { label: 'Certificaciones', value: 'REACH, RoHS' },
          { label: 'Plazo (Molde)', value: '25–35 días' },
          { label: 'Plazo (Muestra)', value: '7–10 días' },
          { label: 'Pedido Mínimo', value: '500 pares/color' },
        ],
      },
      {
        id: 'rubber-pvc',
        label: 'Caucho y PVC',
        hero: 'Suelas de Caucho y PVC',
        description: 'Suelas de caucho vulcanizado y PVC para aplicaciones donde la durabilidad y el agarre son primordiales.',
        specs: [
          { label: 'Materiales', value: 'Caucho Natural, SBR, PVC' },
          { label: 'Rango de Dureza', value: '50–90 Shore A' },
          { label: 'Certificaciones', value: 'REACH, Probado por Abrasión' },
          { label: 'Plazo (Molde)', value: '30–40 días' },
          { label: 'Plazo (Muestra)', value: '7–12 días' },
          { label: 'Pedido Mínimo', value: '300 pares/color' },
        ],
      },
      {
        id: 'comold',
        label: 'Co-molde y Multicolor',
        hero: 'Suelas Co-molde y Multicolor',
        description: 'Tecnología de inyección dual-densidad y multicolor para arquitecturas complejas de suela.',
        specs: [
          { label: 'Materiales', value: 'TPR+TPU, Caucho+EVA, PVC+TPR' },
          { label: 'Colores por Suela', value: 'Hasta 4 colores' },
          { label: 'Certificaciones', value: 'REACH, RoHS' },
          { label: 'Plazo (Molde)', value: '35–45 días' },
          { label: 'Plazo (Muestra)', value: '10–14 días' },
          { label: 'Pedido Mínimo', value: '500 pares/colorway' },
        ],
      },
      {
        id: 'stock-fitting',
        label: 'Stock Fitting',
        hero: 'Stock Fitting (Ensamblaje 3 en 1)',
        description: 'Nuestro servicio 3 en 1 integra el ensamblaje de la capellada, el pegado de la entresuela y la fijación de la suela.',
        specs: [
          { label: 'Tipo de Ensamblaje', value: 'Cementado, Inyección, Strobel' },
          { label: 'Materiales de Capellada', value: 'Cuero, Mesh, Sintético' },
          { label: 'Opciones de Entresuela', value: 'EVA, PU, Phylon' },
          { label: 'Plazo', value: '30–50 días' },
          { label: 'Plazo (Muestra)', value: '10–15 días' },
          { label: 'Pedido Mínimo', value: '300 pares/estilo' },
        ],
      },
      {
        id: 'sole-cutting',
        label: 'Corte de Suela',
        hero: 'Corte de Suela (Corte por Troquel)',
        description: 'Servicios de corte por troquel de alta precisión para planchas de EVA, componentes de espuma y formas complejas.',
        specs: [
          { label: 'Materiales', value: 'EVA, Espuma PE, Látex, Corcho' },
          { label: 'Rango de Grosor', value: '2mm – 40mm' },
          { label: 'Certificaciones', value: 'REACH, RoHS' },
          { label: 'Plazo (Troqueles)', value: '7–14 días' },
          { label: 'Plazo (Muestra)', value: '3–5 días' },
          { label: 'Pedido Mínimo', value: '1.000 pares' },
        ],
      },
      {
        id: 'eva-processing',
        label: 'Procesamiento EVA',
        hero: 'Pulido / Rectificado / Ranurado EVA',
        description: 'Postprocesamiento completo de EVA incluyendo pulido superficial, rectificado perimetral y ranurado.',
        specs: [
          { label: 'Procesos', value: 'Pulido, Rectificado, Ranurado' },
          { label: 'Materiales', value: 'EVA, Phylon, Espuma PU' },
          { label: 'Tolerancia', value: '±0,3mm' },
          { label: 'Plazo', value: '5–10 días' },
          { label: 'Pedido Mínimo', value: '500 pares' },
          { label: 'Certificaciones', value: 'REACH, RoHS' },
        ],
      },
    ],
    requestQuote: 'Solicitar Cotización',
    specHighlights: 'Especificaciones Destacadas',
  },
  supplyChain: {
    title: 'Servicios Integrados de Cadena de Suministro',
    subtitle: 'Más allá de la fabricación de suelas — su punto de contacto único para aprovisionamiento integral',
    footwear: {
      badge: 'Calzado',
      title: 'Cadena de Suministro de Calzado',
      headline: 'Aprovisionamiento Completo de Calzado desde Dongguan',
      description: 'Aprovechando nuestra presencia de 20 años en Dongguan, ofrecemos servicios integrales de cadena de suministro para marcas de calzado de todos los tamaños.',
      features: [
        { title: 'Capelladas y Forros', description: 'Producción de capelladas de cuero, malla, sintético y punto.' },
        { title: 'Plantillas y Entresuela', description: 'Aprovisionamiento de OrthoLite, espuma viscoelástica, EVA y PU.' },
        { title: 'Herrajes y Accesorios', description: 'Hebillas, aros D, ojetes, cordones, etiquetas — todo bajo control de calidad.' },
        { title: 'Embalaje y Cajas', description: 'Embalaje personalizado de marca, papel de seda, etiquetas colgantes.' },
        { title: 'Flexibilidad de MOQ', description: 'Soluciones para marcas pequeñas y medianas desde 300 pares.' },
        { title: 'Garantía de Calidad', description: 'Inspección en línea y final según estándares EU/US antes del envío.' },
      ],
      cta: 'Consultar sobre Calzado',
    },
    bags: {
      badge: 'Bolsos y Accesorios',
      title: 'Cadena de Suministro de Bolsos y Accesorios',
      headline: 'Aprovisionamiento OEM/ODM de Bolsos y Accesorios',
      description: 'Nuestra división de accesorios extiende nuestra experiencia de fabricación hacia bolsos de mano, totes, mochilas y accesorios de moda.',
      features: [
        { title: 'Bolsos y Totes', description: 'Bolsos estructurados y no estructurados en PU y cuero genuino.' },
        { title: 'Mochilas', description: 'Mochilas técnicas, de moda y de viaje con herrajes personalizados.' },
        { title: 'Aprovisionamiento de Materiales', description: 'Cuero PU, cuero genuino, canvas, nylon y telas especiales.' },
        { title: 'Herrajes y Guarniciones', description: 'Cremalleras, cierres, correas de cadena y componentes metálicos grabados.' },
        { title: 'Soporte OEM / ODM', description: 'Desarrollo completo para marca blanca o marca propia.' },
        { title: 'Producción en Pequeños Lotes', description: 'Pedidos de desarrollo desde 100 unidades.' },
      ],
      cta: 'Consultar sobre Bolsos',
    },
  },
  about: {
    title: 'Sobre Hongrui',
    subtitle: 'Dos décadas de fabricación de precisión en el corazón de la industria del calzado de China',
    story: {
      title: 'Nuestra Historia',
      paragraphs: [
        'Hongrui Shoe Materials Co., Ltd. fue fundada en 2005 en Daojiao Town, Dongguan — la indiscutible capital de la fabricación de calzado de China.',
        'Durante los últimos 20 años, hemos desarrollado una profunda experiencia en ciencia de materiales de suela, ingeniería de moldes y coordinación de cadena de suministro.',
        'Hoy, nuestra instalación de 4.500 m² opera con 15 máquinas de inyección de precisión y 8 máquinas automáticas, produciendo más de 13 millones de pares anuales.',
      ],
    },
    facility: {
      title: 'Instalaciones y Equipos',
      stats: [
        { value: '4.500 m²', label: 'Planta de Producción' },
        { value: '15', label: 'Máquinas de Inyección' },
        { value: '8', label: 'Máquinas Automáticas' },
        { value: '13M+', label: 'Capacidad Anual' },
      ],
    },
    quality: {
      title: 'Control de Calidad',
      description: 'Las salas de pruebas internas en cada taller de producción permiten la verificación de calidad en tiempo real. Nuestro sistema de QC cumple con los estándares de importación de la UE y EE.UU.',
      items: [
        'Estaciones de prueba internas por taller',
        'Cumplimiento de estándares EU y US',
        'Conformidad de materiales REACH y RoHS',
        'Pruebas de resistencia a la abrasión',
        'Pruebas de consistencia de color y adhesión',
        'Inspección de precisión dimensional',
      ],
    },
    certifications: {
      title: 'Certificaciones y Cumplimiento',
      items: [
        { label: 'Conforme con REACH', description: 'Cumplimiento de la normativa de seguridad química de la UE' },
        { label: 'Conforme con RoHS', description: 'Restricción de sustancias peligrosas en materiales de producción' },
        { label: 'QC Alineado con ISO', description: 'Procesos de gestión de calidad alineados con ISO 9001' },
        { label: 'Alineado con BSCI', description: 'Cumplimiento social y preparación para auditorías de fábrica' },
      ],
    },
    team: {
      title: 'Nuestro Equipo',
      description: 'Nuestro equipo de ingenieros de moldes, químicos de materiales, especialistas en color y profesionales de QC tiene un promedio de 12+ años de experiencia en fabricación de calzado.',
    },
    shipping: {
      title: 'Envío Global',
      description: 'Enviamos por aire, mar y tierra a clientes de todo el mundo. Nuestro equipo logístico gestiona toda la documentación de exportación, coordinación aduanera y seguimiento de entregas.',
      modes: ['Carga Aérea', 'Carga Marítima (FCL y LCL)', 'Terrestre / Multimodal', 'Mensajería Express'],
    },
  },
  contact: {
    title: 'Póngase en Contacto',
    subtitle: 'Listo para discutir sus requisitos de suela o cadena de suministro. Nuestro equipo responde en 24 horas.',
    info: {
      title: 'Información de Contacto',
      name: 'Leo Liu',
      role: 'Gerente de Ventas Internacional',
      email: 'leo.liu@solemakers.vip',
      whatsapp: '+86 137 1196 4075',
      location: 'Daojiao Town, Dongguan, Guangdong, China',
    },
    form: {
      title: 'Enviar una Consulta',
      name: 'Nombre Completo',
      company: 'Nombre de la Empresa',
      country: 'País',
      email: 'Dirección de Correo Electrónico',
      whatsapp: 'Número de WhatsApp',
      productInterest: 'Interés de Producto',
      productOptions: [
        { value: 'sole-molds', label: 'Moldes de Suela' },
        { value: 'supply-chain', label: 'Servicios de Cadena de Suministro' },
        { value: 'both', label: 'Ambos / Consulta General' },
      ],
      message: 'Cuéntenos sobre su proyecto',
      submit: 'Enviar Consulta',
      success: '¡Gracias! Nos pondremos en contacto en 24 horas.',
      errors: {
        required: 'Este campo es obligatorio',
        email: 'Por favor ingrese una dirección de correo electrónico válida',
      },
    },
  },
  footer: {
    tagline: 'Fabricación de Precisión desde 2005',
    quickLinks: 'Enlaces Rápidos',
    contact: 'Contacto',
    language: 'Idioma',
    copyright: '© 2026 Hongrui Shoe Materials Co., Ltd. Todos los derechos reservados.',
    compliance: ['Conforme con REACH', 'Conforme con RoHS', 'QC Alineado con ISO'],
  },
};

export default es;
