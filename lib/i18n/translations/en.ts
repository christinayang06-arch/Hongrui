const en = {
  nav: {
    home: 'Home',
    products: 'Products',
    supplyChain: 'Supply Chain',
    about: 'About',
    contact: 'Contact',
    requestSample: 'Request a Sample',
  },
  home: {
    hero: {
      headline: 'Precision Sole Molds for Global Footwear Brands',
      subheadline: 'Direct factory pricing · 7–10 day sampling · 10-year mold warranty',
      ctaPrimary: 'Request a Sample',
      ctaSecondary: 'View Capabilities',
    },
    counters: [
      { value: '13M+', label: 'Pairs / Year' },
      { value: '20+', label: 'Years Experience' },
      { value: '15+', label: 'Injection Machines' },
      { value: '50+', label: 'Brand Partners' },
    ],
    differentiators: {
      title: 'Why Manufacturers Choose Hongrui',
      items: [
        {
          icon: 'factory',
          title: 'Skip the Middleman',
          description:
            'Direct factory access eliminates distribution markup — clients save 15–25% versus sourcing through intermediaries, with full visibility into production.',
        },
        {
          icon: 'science',
          title: 'Material Science Expertise',
          description:
            'TPU, PVC, Rubber, and EVA formulation specialists. We identify potential mold issues before production begins, reducing your development risk.',
        },
        {
          icon: 'design',
          title: 'Proactive Mold Design',
          description:
            'Our engineers analyze client pain points early and deliver engineering solutions that cut trial costs and accelerate the path from concept to confirmed sample.',
        },
        {
          icon: 'chain',
          title: 'Integrated Production',
          description:
            'Co-mold, Stock Fitting (3-in-1), Sole Cutting, and EVA Buffing under one roof. Simplify your supply chain with a single trusted manufacturing partner.',
        },
      ],
    },
    capabilities: {
      title: 'Manufacturing Capabilities',
      items: [
        { title: 'TPR / TPU Sole Molds', description: 'High-precision molds for thermoplastic rubber and polyurethane soles across hardness ranges.' },
        { title: 'Rubber & PVC Soles', description: 'Vulcanized rubber and PVC sole production for durability-intensive footwear categories.' },
        { title: 'Co-mold / Multi-Color', description: 'Dual and multi-density injection technology for visual layering and functional zoning.' },
        { title: 'Stock Fitting (3-in-1)', description: 'Integrated assembly of upper, midsole, and outsole — consolidated production for efficiency.' },
        { title: 'Sole Cutting (Die Cutting)', description: 'Precision die-cutting for EVA sheets, foam components, and complex sole shapes.' },
        { title: 'EVA Buffing / Grinding', description: 'Surface finishing, siping, and grinding services for EVA and foam sole components.' },
      ],
    },
    brandTrust: {
      title: 'Trusted by Global Footwear Brands',
      subtitle:
        'We have served international brands including Zara, H&M, Deckers, Keen, Ralph Lauren, and others across fashion, casual, outdoor, and athletic footwear.',
      brands: ['ZARA', 'H&M', 'DECKERS', 'KEEN', 'RALPH LAUREN', 'SKECHERS', 'COLUMBIA', 'MERRELL'],
    },
    process: {
      title: 'From Inquiry to Production',
      steps: [
        { number: '01', title: 'Inquiry & Requirements', description: 'Submit your specs and requirements' },
        { number: '02', title: 'Mold Design Review', description: 'Engineering review and DFM feedback' },
        { number: '03', title: 'Sampling (7–10 Days)', description: 'Physical sample production and photography' },
        { number: '04', title: 'Client Approval', description: 'Review, revisions, and sign-off' },
        { number: '05', title: 'Mass Production', description: 'Full-scale production with QC checkpoints' },
        { number: '06', title: 'QC & Shipping', description: 'Final inspection, packaging, and global delivery' },
      ],
    },
    supplyChain: {
      title: 'Beyond Soles — Full Supply Chain Services',
      footwear: {
        title: 'Footwear Supply Chain',
        description: 'End-to-end sourcing for uppers, linings, insoles, hardware, and packaging from our verified Dongguan/Guangdong network.',
        cta: 'Learn More',
      },
      bags: {
        title: 'Bag & Accessories Supply Chain',
        description: 'OEM/ODM sourcing for handbags, totes, backpacks, and accessories in PU, genuine leather, canvas, and hardware.',
        cta: 'Learn More',
      },
    },
  },
  products: {
    title: 'Product Categories',
    subtitle: 'Precision-engineered sole solutions across every material category',
    tabs: [
      {
        id: 'tpr-tpu',
        label: 'TPR / TPU Molds',
        hero: 'TPR & TPU Sole Molds',
        description:
          'Our TPR and TPU mold capabilities cover the full spectrum of thermoplastic sole applications — from casual fashion footwear to performance athletic styles. With hardness ranges of 45–85 Shore A and multi-cavity tooling, we deliver consistent output at scale.',
        specs: [
          { label: 'Materials', value: 'TPR, TPU, TPEE' },
          { label: 'Hardness Range', value: '45–85 Shore A' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Lead Time (Mold)', value: '25–35 days' },
          { label: 'Sample Lead Time', value: '7–10 days' },
          { label: 'Min. Order (Mass)', value: '500 pairs/color' },
        ],
      },
      {
        id: 'rubber-pvc',
        label: 'Rubber & PVC',
        hero: 'Rubber & PVC Soles',
        description:
          'Vulcanized rubber and PVC soles for applications where durability and grip are paramount. We handle everything from classic leather shoe bottoms to outdoor boot soles with deep lug patterns and oil-resistant compounds.',
        specs: [
          { label: 'Materials', value: 'Natural Rubber, SBR, PVC' },
          { label: 'Hardness Range', value: '50–90 Shore A' },
          { label: 'Certifications', value: 'REACH, Abrasion Tested' },
          { label: 'Lead Time (Mold)', value: '30–40 days' },
          { label: 'Sample Lead Time', value: '7–12 days' },
          { label: 'Min. Order (Mass)', value: '300 pairs/color' },
        ],
      },
      {
        id: 'comold',
        label: 'Co-mold & Multi-Color',
        hero: 'Co-mold & Multi-Color Soles',
        description:
          'Dual-density and multi-color injection technology enables complex sole architectures — contrasting color zones, functional density variations, and branded styling elements — all in a single production step.',
        specs: [
          { label: 'Materials', value: 'TPR+TPU, Rubber+EVA, PVC+TPR' },
          { label: 'Colors per Sole', value: 'Up to 4 colors' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Lead Time (Mold)', value: '35–45 days' },
          { label: 'Sample Lead Time', value: '10–14 days' },
          { label: 'Min. Order (Mass)', value: '500 pairs/colorway' },
        ],
      },
      {
        id: 'stock-fitting',
        label: 'Stock Fitting',
        hero: 'Stock Fitting (3-in-1 Assembly)',
        description:
          'Our 3-in-1 stock fitting service integrates upper assembly, midsole bonding, and outsole attachment into a single streamlined workflow. Ideal for brands seeking to reduce vendor count and shorten production cycles.',
        specs: [
          { label: 'Assembly Type', value: 'Cemented, Injection, Strobel' },
          { label: 'Upper Materials', value: 'Leather, Mesh, Synthetic' },
          { label: 'Midsole Options', value: 'EVA, PU, Phylon' },
          { label: 'Lead Time', value: '30–50 days' },
          { label: 'Sample Lead Time', value: '10–15 days' },
          { label: 'Min. Order', value: '300 pairs/style' },
        ],
      },
      {
        id: 'sole-cutting',
        label: 'Sole Cutting',
        hero: 'Sole Cutting (Die Cutting)',
        description:
          'High-precision die-cutting services for EVA sheets, foam components, insole blanks, and complex sole shapes. Our cutting lines support both simple geometries and intricate multi-layer assemblies.',
        specs: [
          { label: 'Materials', value: 'EVA, PE Foam, Latex, Cork' },
          { label: 'Thickness Range', value: '2mm – 40mm' },
          { label: 'Certifications', value: 'REACH, RoHS' },
          { label: 'Lead Time (Dies)', value: '7–14 days' },
          { label: 'Sample Lead Time', value: '3–5 days' },
          { label: 'Min. Order', value: '1,000 pairs' },
        ],
      },
      {
        id: 'eva-processing',
        label: 'EVA Processing',
        hero: 'EVA Buffing / Grinding / Siping',
        description:
          'Comprehensive EVA post-processing including surface buffing for adhesion, peripheral grinding for dimensional accuracy, and siping for traction and flex grooves. Essential finishing for performance and fashion soles alike.',
        specs: [
          { label: 'Processes', value: 'Buffing, Grinding, Siping, Skiving' },
          { label: 'Materials', value: 'EVA, Phylon, PU Foam' },
          { label: 'Tolerance', value: '±0.3mm' },
          { label: 'Lead Time', value: '5–10 days' },
          { label: 'Min. Order', value: '500 pairs' },
          { label: 'Certifications', value: 'REACH, RoHS' },
        ],
      },
    ],
    requestQuote: 'Request Quote',
    specHighlights: 'Specification Highlights',
  },
  supplyChain: {
    title: 'Integrated Supply Chain Services',
    subtitle: 'Beyond sole manufacturing — your single point of contact for comprehensive footwear and accessories sourcing',
    footwear: {
      badge: 'Footwear',
      title: 'Footwear Supply Chain',
      headline: 'Full-Service Footwear Sourcing from Dongguan',
      description:
        'Leveraging our 20-year presence in Dongguan, China\'s footwear manufacturing capital, we offer comprehensive supply chain services for footwear brands at every scale. Our verified supplier network covers every component category.',
      features: [
        { title: 'Uppers & Linings', description: 'Leather, mesh, synthetic, and knit upper production from certified manufacturers.' },
        { title: 'Insoles & Midsoles', description: 'OrthoLite, memory foam, EVA, and PU insole sourcing and custom production.' },
        { title: 'Hardware & Accessories', description: 'Buckles, D-rings, eyelets, laces, labels — all sourced under quality control.' },
        { title: 'Packaging & Shoeboxes', description: 'Custom branded packaging, tissue, hangtags, and display solutions.' },
        { title: 'MOQ Flexibility', description: 'Solutions for small and mid-size brands — we work with MOQs from 300 pairs per style.' },
        { title: 'Quality Assurance', description: 'In-line and final inspection to EU/US standards before shipment.' },
      ],
      cta: 'Inquire About Footwear Sourcing',
    },
    bags: {
      badge: 'Bags & Accessories',
      title: 'Bag & Accessories Supply Chain',
      headline: 'OEM/ODM Sourcing for Bags and Accessories',
      description:
        'Our accessories sourcing arm extends our manufacturing expertise into handbags, totes, backpacks, and fashion accessories — connecting global brands with Guangdong\'s premier accessory manufacturers.',
      features: [
        { title: 'Handbags & Totes', description: 'Structured and unstructured bags in PU, genuine leather, and vegan alternatives.' },
        { title: 'Backpacks', description: 'Technical, fashion, and travel backpacks with custom hardware and lining.' },
        { title: 'Material Sourcing', description: 'PU leather, full-grain leather, canvas, nylon, and specialty fabrics.' },
        { title: 'Hardware & Trim', description: 'Zippers, clasps, chain straps, feet, and engraved metal components.' },
        { title: 'OEM / ODM Support', description: 'Full design-to-delivery for private label or original brand development.' },
        { title: 'Small Batch Production', description: 'Development orders from 100 units for sample and pre-launch programs.' },
      ],
      cta: 'Inquire About Bag Sourcing',
    },
  },
  about: {
    title: 'About Hongrui',
    subtitle: 'Two decades of precision manufacturing in the heart of China\'s footwear industry',
    story: {
      title: 'Our Story',
      paragraphs: [
        'Hongrui Shoe Materials Co., Ltd. was founded in 2005 in Daojiao Town, Dongguan — China\'s undisputed footwear manufacturing capital. What began as a focused sole mold operation has grown into a comprehensive shoe materials manufacturer serving over 50 international footwear brands.',
        'Over the past 20 years, we have developed deep expertise in sole materials science, mold engineering, and full-service supply chain coordination. Our senior technical team combines decades of hands-on factory experience with a forward-looking approach to material innovation.',
        'Today, our 4,500 sqm facility runs 15 precision injection machines and 8 automatic machines, producing over 13 million pairs annually for clients across Europe, North America, and Asia Pacific.',
      ],
    },
    facility: {
      title: 'Facility & Equipment',
      stats: [
        { value: '4,500 sqm', label: 'Factory Floor' },
        { value: '15', label: 'Injection Machines' },
        { value: '8', label: 'Automatic Machines' },
        { value: '13M+', label: 'Annual Capacity' },
      ],
    },
    quality: {
      title: 'Quality Control',
      description:
        'In-house testing rooms are located within each production workshop, enabling real-time quality verification at every process stage. Our QC system is aligned with EU and US import standards, and our materials meet REACH and RoHS compliance requirements.',
      items: [
        'Per-workshop in-house testing stations',
        'EU and US standard compliance verification',
        'REACH & RoHS material compliance',
        'Abrasion resistance testing',
        'Color consistency and adhesion testing',
        'Dimensional accuracy inspection',
      ],
    },
    certifications: {
      title: 'Certifications & Compliance',
      items: [
        { label: 'REACH Compliant', description: 'EU chemical safety regulation compliance for all materials' },
        { label: 'RoHS Compliant', description: 'Restriction of hazardous substances in production materials' },
        { label: 'ISO-Aligned QC', description: 'Quality management processes aligned with ISO 9001 principles' },
        { label: 'BSCI Aligned', description: 'Social compliance and factory audit readiness' },
      ],
    },
    team: {
      title: 'Our People',
      description:
        'Our team of senior mold engineers, material chemists, color specialists, and QC professionals brings an average of 12+ years of footwear manufacturing experience. This depth of expertise is what allows us to identify and resolve technical challenges before they impact your production timeline.',
    },
    shipping: {
      title: 'Global Shipping',
      description: 'We ship by air, sea, and land to clients worldwide. Our logistics team manages all export documentation, customs clearance coordination, and delivery tracking — so you receive your order on time, every time.',
      modes: ['Air Freight', 'Sea Freight (FCL & LCL)', 'Land / Multimodal', 'Express Courier'],
    },
  },
  contact: {
    title: 'Get in Touch',
    subtitle: 'Ready to discuss your sole or supply chain requirements? Our team responds within 24 hours.',
    info: {
      title: 'Contact Information',
      name: 'Leo Liu',
      role: 'International Sales Manager',
      email: 'leo.liu@solemakers.vip',
      whatsapp: '+86 137 1196 4075',
      location: 'Daojiao Town, Dongguan, Guangdong, China',
    },
    form: {
      title: 'Send an Inquiry',
      name: 'Full Name',
      company: 'Company Name',
      country: 'Country',
      email: 'Email Address',
      whatsapp: 'WhatsApp Number',
      productInterest: 'Product Interest',
      productOptions: [
        { value: 'sole-molds', label: 'Sole Molds' },
        { value: 'supply-chain', label: 'Supply Chain Services' },
        { value: 'both', label: 'Both / General Inquiry' },
      ],
      message: 'Tell us about your project',
      submit: 'Send Inquiry',
      success: 'Thank you! We\'ll be in touch within 24 hours.',
      errors: {
        required: 'This field is required',
        email: 'Please enter a valid email address',
      },
    },
  },
  footer: {
    tagline: 'Precision Manufacturing Since 2005',
    quickLinks: 'Quick Links',
    contact: 'Contact',
    language: 'Language',
    copyright: '© 2026 Hongrui Shoe Materials Co., Ltd. All rights reserved.',
    compliance: ['REACH Compliant', 'RoHS Compliant', 'ISO-Aligned QC'],
  },
};

export default en;
export type TranslationSchema = typeof en;
