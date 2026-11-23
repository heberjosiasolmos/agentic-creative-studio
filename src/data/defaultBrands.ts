import { FullBrandContext, PlatformConnection } from '../types';

export function getDefaultPlatformConnections(brandName: string, domain: string): PlatformConnection[] {
  const slug = brandName.toLowerCase().replace(/[^a-z0-9]/g, '');

  return [
    {
      platform: 'sightline_dw',
      platformName: 'Sightline DW (RDS MySQL retail_media_dw + Postgres)',
      status: 'connected',
      accountId: `rds_dw_${slug.substring(0, 5)}_prod`,
      accountName: `${brandName} — retail_media_dw.fact_metrics`,
      authType: 'service_account',
      lastSyncedAt: 'Hoy, hace 4 min (Live CDC Pipeline)',
      syncFrequencyHours: 1,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['fact_metrics:read', 'fact_brand_analytics:read', 'dimension_product:read']
    },
    {
      platform: 'amazon_ads',
      platformName: 'Amazon Advertising API (AMS + Amazon DSP MX)',
      status: 'connected',
      accountId: `amz_ent_${Math.floor(1000000 + Math.random() * 9000000)}`,
      accountName: `${brandName} — Amazon Brand Registry & DSP`,
      authType: 'api_key',
      lastSyncedAt: 'Hoy, hace 12 min (Sincronizado)',
      syncFrequencyHours: 6,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['advertising::campaign_management', 'advertising::reports', 'dsp::creative_write']
    },
    {
      platform: 'meli_ads',
      platformName: 'Mercado Libre Ads API (Product Ads & Brand Ads)',
      status: 'connected',
      accountId: `MELI-${Math.floor(100 + Math.random() * 900)}`,
      accountName: `${brandName} — Tienda Oficial Mercado Libre México`,
      authType: 'oauth2',
      lastSyncedAt: 'Hoy, hace 18 min (Sincronizado)',
      syncFrequencyHours: 4,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['advertising_campaigns', 'items_read', 'orders_read']
    },
    {
      platform: 'meta_ads',
      platformName: 'Meta Marketing API (Advantage+ & IG)',
      status: 'connected',
      accountId: `act_${slug.substring(0, 4)}_${Math.floor(100000000 + Math.random() * 900000000)}`,
      accountName: `${brandName} — Meta Advantage+ Portfolio`,
      authType: 'oauth2',
      lastSyncedAt: 'Hoy, hace 25 min',
      syncFrequencyHours: 6,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['ads_management', 'ads_read', 'pages_read_engagement']
    },
    {
      platform: 'google_ads',
      platformName: 'Google Ads API (Demand Gen & YouTube)',
      status: 'connected',
      accountId: `${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`,
      accountName: `${brandName} — Google Cloud MCC Production`,
      authType: 'oauth2',
      lastSyncedAt: 'Hoy, hace 30 min',
      syncFrequencyHours: 6,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['https://www.googleapis.com/auth/adwords']
    },
    {
      platform: 'shopify',
      platformName: 'Shopify / Google Merchant Center Sync',
      status: 'connected',
      accountId: `${slug}.myshopify.com`,
      accountName: `${brandName} — Live Product Catalog`,
      authType: 'oauth2',
      lastSyncedAt: 'En tiempo real (Webhook Activo)',
      syncFrequencyHours: 1,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['read_products', 'read_inventory', 'read_orders']
    }
  ];
}

export const DEFAULT_BRANDS: FullBrandContext[] = [
  // 1. NAOS México (Bioderma, Institut Esthederm)
  {
    id: "brand-naos",
    name: "NAOS México (Bioderma)",
    domain: "bioderma.mx",
    industry: "skincare",
    tagline: "El Cuidado Dermatológico y Ecobiológico de la Piel",
    description: "Líder global en dermatología y ecobiología. Creadores del agua micelar original Sensibio H2O y tratamientos clínicos para la barrera cutánea. Cuentas activas en Amazon Ads (AMS_AMZ), Amazon DSP y Mercado Libre Oficial (MELI-711).",
    clientEmail: "valeria.cardenas@naos.com",
    clientContact: "Valeria Cárdenas (Media Lead NAOS MX)",
    visuals: {
      primaryColor: "#0284c7", // Bioderma Blue
      secondaryColor: "#e11d48", // Sensibio Pink/Rose
      accentColor: "#f59e0b", // Atoderm Warm Amber
      backgroundColor: "#0a101d",
      gradientV1: "from-sky-950 via-blue-950/70 to-slate-950",
      gradientV2: "from-rose-950/80 via-pink-950/50 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Dermatólogo Ecobiológico Confiable",
      toneOfVoice: [
        "Científico y Avalado por Dermatólogos",
        "Empático con Pieles Sensibles",
        "Claro, Conciso y Clínicamente Riguroso"
      ],
      targetAudience: {
        demographics: "Hombres y mujeres 22-54 años en México, compradores frecuentes en Amazon Prime y Mercado Libre Full, interesados en skincare clínico.",
        painPoints: [
          "Sensibilidad, rojeces y tirantez después de desmaquillarse",
          "Deshidratación cutánea severa por agua dura o clima seco",
          "Miedo a fórmulas que alteren el pH o causen irritación ocular"
        ],
        desires: [
          "Limpieza profunda sin agredir la barrera cutánea",
          "Fórmulas hipoalergénicas recomendadas por dermatólogos",
          "Formatos de alta conveniencia (500ml y 1L con dosificador pump)"
        ]
      }
    },
    guardrails: {
      dos: [
        "Mencionar 'Recomendado por 9 de cada 10 dermatólogos en México'",
        "Destacar patente D.A.F. y agua altamente purificada de grado farmacéutico",
        "Incluir distintivos Prime, Compra Recurrente Subscribe & Save y Envío Full en MELI",
        "Mostrar textura micelar ligera y gota de agua cristalina sin residuo oleoso"
      ],
      donts: [
        "No prometer 'elimina arrugas de la noche a la mañana'",
        "No usar términos cosméticos superficiales como 'pócima mágica' o 'maquillaje milagro'",
        "No comparar directamente con marcas competidoras (La Roche-Posay o Garnier)"
      ],
      mandatoryDisclaimers: [
        "Testado bajo estricto control dermatológico y oftalmológico.",
        "Aprobado por COFEPRIS en México. Hipoalergénico y sin perfume."
      ],
      prohibitedWords: [
        "cura definitiva",
        "magia",
        "fármaco milagroso",
        "elimina 100% el envejecimiento"
      ]
    },
    products: [
      {
        id: "prod-naos-1",
        name: "Sensibio H2O Agua Micelar Dermatológica 500ml",
        sku: "NAOS-SENSIBIO-500",
        asin: "B000Z61N5W",
        mlaId: "MLM883192410",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "agua micelar",
          "sensibio h2o bioderma",
          "desmaquillante piel sensible",
          "bioderma 500ml oferta"
        ],
        category: "Dermatología / Limpieza Facial",
        price: 485.00,
        marginPercent: 68,
        stockStatus: "in_stock",
        uvp: "El agua micelar dermatológica de culto: captura impurezas respetando el equilibrio fisiológico de la piel sensible con pH 5.5.",
        keyBenefits: [
          "Limpia y desmaquilla el 99% de partículas contaminantes",
          "Calma y alivia la irritación al instante",
          "Sin necesidad de enjuague y sin residuo grasoso"
        ],
        approvedClaims: [
          "Patente D.A.F. que aumenta el umbral de tolerancia cutánea",
          "Calificación 4.9 estrellas con más de 24,000 reseñas en Amazon MX"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "prod-naos-2",
        name: "Atoderm Huile de Douche Aceite de Ducha 1L",
        sku: "NAOS-ATODERM-1L",
        asin: "B01M3PLM69",
        mlaId: "MLM991823719",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "aceite de ducha atoderm",
          "bioderma atoderm hidratante",
          "jabon para piel seca dermatitis",
          "atoderm 1 litro amazon"
        ],
        category: "Higiene Corporal / Piel Muy Seca",
        price: 619.00,
        marginPercent: 64,
        stockStatus: "in_stock",
        uvp: "Higiene nutritiva de 24 horas que relipidiza la barrera cutánea desde la primera ducha para toda la familia.",
        keyBenefits: [
          "Hidratación continua por 24 horas comprobada",
          "Textura sedosa no grasa con biolípidos vegetales",
          "Fórmula biodegradable para cuerpo y rostro"
        ],
        approvedClaims: [
          "Patente Skin Barrier Therapy que limita la proliferación bacteriana",
          "Top Seller en Amazon MX y Mercado Libre Categoría Dermocosmética"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1608248597359-5f284c478431?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para NAOS Bioderma, priorizar formato Retail Media Sponsored Brands Video (16:9 y 9:16) y Brand Ads Header en MELI. Resaltar la confianza del dermatólogo, la pureza del agua micelar y los distintivos de conveniencia (Prime, Envío Full, ACOS objetivo < 18%).",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 2. MGA Entertainment México
  {
    id: "brand-mga",
    name: "MGA Entertainment México",
    domain: "mgae.com",
    industry: "retail",
    tagline: "Innovación, Moda y Sorpresa en Juguetes Coleccionables",
    description: "Gigante global de juguetes y entretenimiento infantil: L.O.L. Surprise!, Bratz, Miniverse y Rainbow High. Telemetría directa en retail_media_dw (MLM_MGAE, Amazon AMS y DSP).",
    clientEmail: "carlos.mendoza@mga.com",
    clientContact: "Carlos Mendoza (Growth Director LATAM)",
    visuals: {
      primaryColor: "#ec4899", // Neon Hot Pink
      secondaryColor: "#8b5cf6", // Electric Purple
      accentColor: "#06b6d4", // Bright Cyan
      backgroundColor: "#110e1b",
      gradientV1: "from-pink-950 via-purple-950/80 to-slate-950",
      gradientV2: "from-fuchsia-950 via-indigo-950/70 to-zinc-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Creador de Tendencias Divertidas (Trendsetter Creator)",
      toneOfVoice: [
        "Vibrante, Energético y Emocionante",
        "Enfocado en Unboxing, Coleccionismo y Moda",
        "Lenguaje amigable para padres compradores y niños entusiastas"
      ],
      targetAudience: {
        demographics: "Madres y padres 25-45 años buscando regalos, coleccionistas y público infantil en México durante temporadas clave (Navidad, Buen Fin, Día del Niño).",
        painPoints: [
          "Temor a comprar imitaciones o piratería en marketplaces no oficiales",
          "Regalos repetidos o sin el factor de sorpresa auténtico",
          "Altos costos de envío o entregas tardías en fechas festivas"
        ],
        desires: [
          "Juguetes 100% originales con garantía oficial MGA",
          "Experiencia de unboxing única con múltiples accesorios sorpresa",
          "Entrega inmediata al día siguiente con Prime y Mercado Envíos Full"
        ]
      }
    },
    guardrails: {
      dos: [
        "Siempre mostrar el sello 'Producto 100% Original MGA Entertainment'",
        "Destacar el número de sorpresas que incluye cada producto (+15 sorpresas, +20 sorpresas)",
        "Resaltar 'Tienda Oficial en Mercado Libre' y 'Amazon Prime Oficial'"
      ],
      donts: [
        "No mostrar piezas pequeñas sin la advertencia de edad correspondiente",
        "No usar lenguaje violento ni estereotipos anticuados",
        "No prometer que una caja específica contiene un modelo ultra-raro si es surtido ciego"
      ],
      mandatoryDisclaimers: [
        "Para mayores de 4 años. Contiene piezas pequeñas. Peligro de asfixia.",
        "Tienda Oficial MGA Entertainment México en Amazon y Mercado Libre."
      ],
      prohibitedWords: [
        "pirata",
        "imitación",
        "copia barata",
        "peligroso"
      ]
    },
    products: [
      {
        id: "prod-mga-1",
        name: "L.O.L. Surprise! O.M.G. Neonlicious Fashion Doll",
        sku: "MGA-LOL-OMG-NEON",
        asin: "B085B2WXY8",
        mlaId: "MLM789012345",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "lol surprise omg",
          "muñeca lol navidad",
          "juguetes niñas oferta amazon",
          "lol neonlicious original meli"
        ],
        category: "Juguetes / Muñecas de Colección",
        price: 899.00,
        marginPercent: 58,
        stockStatus: "in_stock",
        uvp: "La muñeca de moda más icónica con 20 sorpresas de estilo neón, cabello bicolor y empaque que se transforma en vestidor.",
        keyBenefits: [
          "20 sorpresas de moda y accesorios de alta calidad",
          "Vestidor interactivo reutilizable para guardar atuendos",
          "Manos removibles para vestir con facilidad"
        ],
        approvedClaims: [
          "Juguete del Año nominado por TOTY Awards",
          "Garantía oficial MGA Entertainment México"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para MGA Entertainment México, generar anuncios de Retail Media con alto impacto visual, paleta neón brillante (rosa fuchsia, morado y cian), llamadas claras de 'Tienda Oficial' y badges de Prime / Envío Full.",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 3. Biologic Group / Tree Hut
  {
    id: "brand-treehut",
    name: "Biologic Group (Tree Hut)",
    domain: "treehut.com.mx",
    industry: "skincare",
    tagline: "El Cuidado Corporal Natural con Karité Orgánico Certificado",
    description: "Distribuidor oficial de Tree Hut, Water Wipes y Real Techniques en México. La base de datos de mayor volumen en retail_media_dw (~28M de filas en DSP y AMS).",
    clientEmail: "patricia.rios@biologic.mx",
    clientContact: "Patricia Ríos (Brand Lead Tree Hut)",
    visuals: {
      primaryColor: "#d97706", // Amber / Rose Gold
      secondaryColor: "#f43f5e", // Moroccan Rose Coral
      accentColor: "#10b981", // Organic Botanical Green
      backgroundColor: "#140e0c",
      gradientV1: "from-amber-950 via-rose-950/70 to-neutral-950",
      gradientV2: "from-orange-950/80 via-pink-950/50 to-stone-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Amante de la Belleza Sensorial (Sensory Bodycare)",
      toneOfVoice: [
        "Sensorial, Delicioso y Cálido",
        "Enfocado en Aromaterapia y Suavidad",
        "Accesible pero con sensación de Spa de Lujo en Casa"
      ],
      targetAudience: {
        demographics: "Mujeres 18-42 años en México, fanáticas del ritual de baño 'Everything Shower', compradoras en Amazon MX y Mercado Libre.",
        painPoints: [
          "Piel áspera, descamada o con 'fresa' en brazos y piernas",
          "Exfoliantes agresivos que raspan o resecan la piel",
          "Fragancias que desaparecen de inmediato tras la ducha"
        ],
        desires: [
          "Piel ultra suave y radiante con un brillo natural satinado",
          "Aromas irresistibles y duraderos como Moroccan Rose y Tropic Glow",
          "Formulaciones con azúcar natural y manteca de karité 100% pura"
        ]
      }
    },
    guardrails: {
      dos: [
        "Destacar 'Manteca de Karité 100% Pura Certificada'",
        "Mencionar 'Sin sulfatos, sin parabenos, sin donantes de formaldehído'",
        "Promover la rutina completa: Exfoliante + Body Wash + Crema Reafirmante",
        "Resaltar Buy Box ganada y entrega garantizada al día siguiente"
      ],
      donts: [
        "No aplicar en piel lesionada o recién depilada",
        "No promocionar para uso en el rostro sensible"
      ],
      mandatoryDisclaimers: [
        "Para uso externo corporal únicamente. No ingerir.",
        "Fabricado en EE.UU. con manteca de karité orgánica certificada."
      ],
      prohibitedWords: [
        "adelgazante",
        "elimina celulitis al 100%",
        "cirugía en tarro"
      ]
    },
    products: [
      {
        id: "prod-treehut-1",
        name: "Tree Hut Shea Sugar Scrub Moroccan Rose 510g",
        sku: "TH-SCRUB-ROSE-510",
        asin: "B01B057H7W",
        mlaId: "MLM112233445",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "tree hut scrub moroccan rose",
          "exfoliante corporal cafe y rosa",
          "body scrub amazon prime",
          "tree hut oferta buen fin"
        ],
        category: "Cuidado Corporal / Exfoliantes",
        price: 369.00,
        marginPercent: 62,
        stockStatus: "in_stock",
        uvp: "El exfoliante de azúcar número 1: remueve células muertas revelando un brillo radiante con aceite de rosa de Marruecos y karité puro.",
        keyBenefits: [
          "Exfoliación suave pero profunda con granos de azúcar natural",
          "Nutrición intensiva con 6 aceites naturales: almendra, onagra, macadamia",
          "Aroma seductor y sofisticado a rosa marroquí"
        ],
        approvedClaims: [
          "Exfoliante Corporal #1 en ventas en Amazon México y EE.UU.",
          "Libre de parabenos, sulfatos y crueldad animal (Cruelty-Free)"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para Biologic Group Tree Hut, destacar la textura rica del azúcar cristalizado, los aceites naturales y el efecto luminoso en la piel. Maximizar ROAS en DSP y Sponsored Brands Video.",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 4. Chicco México
  {
    id: "brand-chicco",
    name: "Chicco México",
    domain: "chicco.com.mx",
    industry: "retail",
    tagline: "Donde Hay un Bebé, Hay Chicco",
    description: "Referente mundial en puericultura, sistemas de viaje, autoasientos y accesorios de maternidad con diseño y tecnología italiana. Conexión dual en retail_media_dw (AMS_AMZ cuentas 1P/3P y Amazon DSP).",
    clientEmail: "mariana.torres@chicco.com.mx",
    clientContact: "Mariana Torres (E-Commerce Manager Chicco)",
    visuals: {
      primaryColor: "#1d4ed8", // Chicco Royal Blue
      secondaryColor: "#dc2626", // Chicco Accent Red
      accentColor: "#f59e0b",
      backgroundColor: "#0d131f",
      gradientV1: "from-blue-950 via-slate-900 to-slate-950",
      gradientV2: "from-sky-950/80 via-indigo-950/60 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Protector Sabio de la Familia (Caring Family Guardian)",
      toneOfVoice: [
        "Cálido, Confiable y Maternal/Paternal",
        "Enfocado en Seguridad, Certificaciones y Ergonomía",
        "Diseño Italiano Elegante y Funcional"
      ],
      targetAudience: {
        demographics: "Futuros padres y familias con bebés 0-4 años en México, compradores de categorías de alta inversión en Amazon y Mercado Libre.",
        painPoints: [
          "Preocupación absoluta por la seguridad vial infantil en el automóvil",
          "Dificultad para plegar carriolas o instalarlas con una sola mano",
          "Productos de mala calidad que no resisten el crecimiento del bebé"
        ],
        desires: [
          "Autoasiento con máxima calificación de seguridad (LATCH/SuperCinch)",
          "Sistemas de viaje 3 en 1 con compatibilidad 'Click-In' instantánea",
          "Materiales hipoalergénicos, fáciles de limpiar en lavadora"
        ]
      }
    },
    guardrails: {
      dos: [
        "Destacar siempre certificaciones internacionales de seguridad en choque",
        "Mencionar tecnología patentada 'SuperCinch' y ajuste con una mano",
        "Incluir sellos de garantía y asesoría de instalación oficial Chicco"
      ],
      donts: [
        "Nunca mostrar un autoasiento mal instalado o con correas flojas",
        "No alarmar de manera sensacionalista con accidentes"
      ],
      mandatoryDisclaimers: [
        "Cumple y excede las normas federales de seguridad vial FMVSS 213.",
        "Garantía oficial de 1 año con soporte técnico Chicco México."
      ],
      prohibitedWords: [
        "peligro de muerte",
        "indestructible",
        "cero riesgo garantizado"
      ]
    },
    products: [
      {
        id: "prod-chicco-1",
        name: "Sistema de Viaje Bravo Trio Travel System",
        sku: "CH-BRAVO-TRIO",
        asin: "B07D3V7NQP",
        mlaId: "MLM998877665",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "carriola chicco bravo trio",
          "sistema de viaje para bebe",
          "autoasiento chicco keyfit",
          "carriola 3 en 1 oferta amazon"
        ],
        category: "Puericultura / Sistemas de Viaje",
        price: 11499.00,
        marginPercent: 48,
        stockStatus: "in_stock",
        uvp: "El sistema de viaje mejor calificado: carriola premium con plegado a una mano y el premiado autoasiento KeyFit 30.",
        keyBenefits: [
          "Plegado inteligente ultrarrápido con una sola mano y soporte autónomo",
          "Autoasiento KeyFit 30 #1 en seguridad en EE.UU. y México",
          "Canastilla extragrande accesible desde el frente y parte trasera"
        ],
        approvedClaims: [
          "Calificación #1 en seguridad por Consumer Reports",
          "Top Seller en Amazon México en Sistemas de Viaje"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para Chicco México, priorizar la elegancia del diseño italiano y la tranquilidad de los padres primerizos. Enfatizar la solidez del sistema Bravo Trio y el anclaje seguro.",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 5. Sarelly Sarelly
  {
    id: "brand-sarelly",
    name: "Sarelly Sarelly",
    domain: "sarellysarelly.com",
    industry: "apparel",
    tagline: "Moda y Belleza Consciente, Streetwear de Autor",
    description: "Marca de autor mexicana fundada por Anna Sarelly: bolsos en piel vegana cruelty-free, cosméticos limpios y piezas de diseño atemporal. Métricas en retail_media_dw (Sarelly MX AMS y DSP).",
    clientEmail: "lucia.valdez@sarellysarelly.com",
    clientContact: "Lucía Valdez (Marketing Director)",
    visuals: {
      primaryColor: "#a855f7", // Lilac / Purple
      secondaryColor: "#14b8a6", // Mint Teal
      accentColor: "#f43f5e",
      backgroundColor: "#120f18",
      gradientV1: "from-purple-950 via-neutral-900 to-black",
      gradientV2: "from-fuchsia-950/70 via-stone-900 to-zinc-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Creador Estético Contemporáneo (Aesthetic Maverick)",
      toneOfVoice: [
        "Fresco, Editorial y Sin Filtros",
        "Consciente, Sostenible y Empoderador",
        "Comunidad apasionada de moda y belleza urbana"
      ],
      targetAudience: {
        demographics: "Gen Z y Millennials 19-35 años en México y LATAM que buscan moda consciente con alta propuesta estética.",
        painPoints: [
          "Moda rápida de baja calidad que daña el medio ambiente",
          "Bolsos que no combinan versatilidad con diseño moderno",
          "Falta de marcas mexicanas de autor con estándar internacional"
        ],
        desires: [
          "Piezas de edición limitada que complementan cualquier outfit",
          "Materiales sostenibles certificados cruelty-free",
          "Experiencia de unboxing de colección"
        ]
      }
    },
    guardrails: {
      dos: [
        "Destacar la manufactura y diseño 100% mexicano",
        "Resaltar piel vegana premium libre de crueldad animal",
        "Transmitir vibra de pasarela urbana editorial minimalista"
      ],
      donts: [
        "No usar clichés publicitarios anticuados de ofertas de remate",
        "No descuidar la estética tipográfica y el espaciado editorial"
      ],
      mandatoryDisclaimers: [
        "Diseñado en México. Piel vegana certificada cruelty-free.",
        "Piezas de edición limitada hasta agotar existencias."
      ],
      prohibitedWords: [
        "baratija",
        "imitación piel de vaca",
        "desechable"
      ]
    },
    products: [
      {
        id: "prod-sarelly-1",
        name: "Everyday Baguette Bag en Piel Vegana",
        sku: "SS-BAG-BAGUETTE-BLK",
        asin: "B0C77KLM90",
        mlaId: "MLM889900112",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "bolsa baguette piel vegana",
          "sarelly sarelly bolsa",
          "bolsa de hombro negra moda",
          "bolsas mexicanas de marca"
        ],
        category: "Accesorios / Bolsos de Autor",
        price: 2450.00,
        marginPercent: 72,
        stockStatus: "in_stock",
        uvp: "La silueta baguette perfecta: confeccionada en piel vegana de nopal ultra resistente con herrajes plateados cromados.",
        keyBenefits: [
          "Diseño versátil para usar al hombro o cruzada",
          "Piel vegana sostenible resistente al agua y rasguños",
          "Compartimento interior acolchado con cierre de alta seguridad"
        ],
        approvedClaims: [
          "Certificación PETA Cruelty-Free & Vegan",
          "Sold out en sus primeras 3 colecciones en tiempo récord"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para Sarelly Sarelly, crear imágenes editoriales limpias con iluminación de estudio de alta costura, sombras nítidas y estética contemporánea mexicana.",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 6. Bachoco (Campi Alimentos)
  {
    id: "brand-bachoco",
    name: "Bachoco (Campi Alimentos)",
    domain: "bachoco.com.mx",
    industry: "retail",
    tagline: "Proteína y Nutrición de Confianza para Todas las Familias",
    description: "Líder agroalimentario nacional: proteína avícola y nutrición balanceada para mascotas Campi Alimentos. Telemetría en retail_media_dw (MLM Bachoco MELI-349607 y Campi Alimentos AMS_AMZ).",
    clientEmail: "roberto.navarro@bachoco.net",
    clientContact: "Roberto Navarro (Digital Trade Lead)",
    visuals: {
      primaryColor: "#ea580c", // Bachoco Orange
      secondaryColor: "#15803d", // Campi Field Green
      accentColor: "#eab308", // Golden Yellow
      backgroundColor: "#14110d",
      gradientV1: "from-orange-950 via-amber-950/70 to-stone-950",
      gradientV2: "from-emerald-950/80 via-stone-950 to-neutral-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Proveedor Familiar Nutritivo (Trusted Sustainer)",
      toneOfVoice: [
        "Familiar, Cercano y Transparente",
        "Enfocado en Nutrición, Energía y Sabor",
        "Orgullo mexicano y valor por tu dinero"
      ],
      targetAudience: {
        demographics: "Familias mexicanas y dueños de mascotas que buscan nutrición de alta calidad a un precio justo con entrega a domicilio.",
        painPoints: [
          "Cargar bultos pesados de 15kg o 20kg desde el supermercado",
          "Alimentos con exceso de harinas y baja proteína real",
          "Falta de disponibilidad constante de stock en tiendas físicas"
        ],
        desires: [
          "Envío directo a casa sin costo extra con Mercado Envíos Full y Prime",
          "Fórmulas con proteína de pollo de origen garantizado Bachoco",
          "Pelo brillante, digestión óptima y vitalidad para sus mascotas"
        ]
      }
    },
    guardrails: {
      dos: [
        "Destacar 'Con proteína de pollo 100% mexicana Bachoco'",
        "Promover la comodidad del envío directo a domicilio en bultos de 15kg y 20kg",
        "Incluir sello de Tienda Oficial Bachoco en Mercado Libre y Amazon"
      ],
      donts: [
        "No prometer que sustituye tratamientos veterinarios para enfermedades crónicas"
      ],
      mandatoryDisclaimers: [
        "Consulte periódicamente a su médico veterinario zootecnista.",
        "Tienda Oficial Bachoco México. Registro SAGARPA."
      ],
      prohibitedWords: [
        "cura enfermedades",
        "carne de desecho",
        "químicos dañinos"
      ]
    },
    products: [
      {
        id: "prod-bachoco-1",
        name: "Campi Alimento Premium para Perro Adulto 15kg",
        sku: "CAMPI-DOG-ADULT-15",
        asin: "B0D1123456",
        mlaId: "MLM349607111",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "alimento para perro campi 15kg",
          "croquetas bachoco campi",
          "comida para perro meli full",
          "croquetas economicas buenas para perro"
        ],
        category: "Mascotas / Nutrición Canina",
        price: 749.00,
        marginPercent: 44,
        stockStatus: "in_stock",
        uvp: "Nutrición integral con proteína de pollo Bachoco, prebióticos y ácidos grasos Omega 3 y 6 para una vida activa y saludable.",
        keyBenefits: [
          "21% de proteína balanceada de alta digestibilidad",
          "Pelaje brillante y heces firmes con extracto de Yucca Schidigera",
          "Bulto de 15kg con envío Full gratis directo a tu puerta"
        ],
        approvedClaims: [
          "Formulado por médicos veterinarios con proteína de origen garantizado",
          "Top Seller en Crecimiento en Mercado Libre Mascotas México"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para Bachoco Campi Alimentos, enfocar en la felicidad de mascotas saludables, la proteína de calidad de Bachoco y la conveniencia de no cargar bultos pesados gracias al envío Full.",
    updatedAt: "2026-11-23T12:00:00Z"
  },

  // 7. Lumière Botanics (Legacy Client Preserved)
  {
    id: "brand-lumiere",
    name: "Lumière Botanics",
    domain: "lumiere-botanics.com",
    industry: "skincare",
    tagline: "Biotecnología Botánica Nórdica para una Piel de Cristal",
    description: "Marca premium de cuidado de la piel formulada con activos botánicos orgánicos recolectados en el Círculo Polar Ártico, validados dermatológicamente.",
    clientEmail: "sofia.martinez@lumiere-botanics.com",
    clientContact: "Sofía Martínez (Head of Marketing)",
    visuals: {
      primaryColor: "#0f766e", // Deep Teal
      secondaryColor: "#115e59",
      accentColor: "#f59e0b", // Warm Amber
      backgroundColor: "#0d1117",
      gradientV1: "from-slate-900 via-teal-950/70 to-slate-950",
      gradientV2: "from-amber-950/80 via-orange-950/60 to-stone-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80",
    },
    persona: {
      archetype: "El Alquimista Limpio (Clean Science)",
      toneOfVoice: [
        "Aspiracional y Sofisticado",
        "Científico pero Accesible",
        "Calmo, Sereno y Minimalista"
      ],
      targetAudience: {
        demographics: "Mujeres y hombres de 25-45 años con poder adquisitivo medio-alto, interesados en longevidad celular y cosmética limpia.",
        painPoints: [
          "Piel opaca y cansada por estrés urbano y luz azul",
          "Líneas de expresión tempranas",
          "Sensibilidad a fragancias sintéticas y químicos agresivos"
        ],
        desires: [
          "Efecto 'Glass Skin' luminoso y saludable al despertar",
          "Ingredientes 100% rastreables y empaques circulares de vidrio reciclado",
          "Resultados clínicos visibles en 14 días"
        ]
      }
    },
    guardrails: {
      dos: [
        "Siempre mencionar 'Respaldado por biotecnología ártica'",
        "Usar paleta con tonos esmeralda nórdico, ámbar dorado y fondo oscuro elegante",
        "Resaltar 'Envase de cristal 100% reciclable con recarga sostenible'"
      ],
      donts: [
        "No prometer 'elimina arrugas de la noche a la mañana'",
        "No usar términos invasivos como 'cura', 'milagro' o 'inyecciones'"
      ],
      mandatoryDisclaimers: [
        "Probado dermatológicamente en 120 participantes durante 28 días.",
        "Resultados individuales pueden variar según tipo de piel."
      ],
      prohibitedWords: [
        "cura",
        "botox casero",
        "milagroso",
        "inmediato"
      ]
    },
    products: [
      {
        id: "prod-lum-1",
        name: "Sérum Celular Bio-Activo Ártico 30ml",
        sku: "LB-SERUM-001",
        asin: "B09X7K99LM",
        mlaId: "MLM209182341",
        buyBoxWinner: true,
        topConvertingSearchTerms: [
          "serum antiedad con acido hialuronico",
          "serum vitamina c y niacinamida",
          "glass skin serum clean beauty"
        ],
        category: "Sérums Faciales",
        price: 89.00,
        marginPercent: 78,
        stockStatus: "in_stock",
        uvp: "Complejo de 5 péptidos bio-fermentados en agua glaciar que estimulan la síntesis de colágeno un 42% en 14 días.",
        keyBenefits: [
          "Luminosidad 'Glass Skin' en la primera aplicación",
          "Reducción visible de líneas finas en 14 días",
          "Barrera de defensa contra polución urbana y luz azul"
        ],
        approvedClaims: [
          "+42% síntesis de colágeno comprobada in-vitro",
          "98% de ingredientes de origen natural certificado por ECOCERT"
        ],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Para Lumière Botanics, enfatizar la pureza nórdica, la ciencia limpia y el empaque premium de cristal con fondo oscuro de alto contraste.",
    updatedAt: "2026-10-26T12:00:00Z"
  }
];

export const BRAND_STORAGE_KEY = 'gemini_agentic_brand_vault_v2_retail_media';

export function loadStoredBrands(): FullBrandContext[] {
  try {
    const raw = localStorage.getItem(BRAND_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const withConnections = parsed.map((b: FullBrandContext) => ({
          ...b,
          platformConnections: b.platformConnections && b.platformConnections.length > 0
            ? b.platformConnections
            : getDefaultPlatformConnections(b.name, b.domain)
        }));

        // Merge missing real DW brands into user's session if absent
        const storedIds = new Set(withConnections.map((b: any) => b.id));
        const missingDefaults = DEFAULT_BRANDS.filter(b => !storedIds.has(b.id)).map(b => ({
          ...b,
          platformConnections: b.platformConnections || getDefaultPlatformConnections(b.name, b.domain)
        }));
        if (missingDefaults.length > 0) {
          const merged = [...withConnections, ...missingDefaults];
          localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(merged));
          return merged;
        }
        return withConnections;
      }
    }
  } catch (e) {
    console.error("Error loading stored brands from localStorage:", e);
  }
  return DEFAULT_BRANDS.map(b => ({
    ...b,
    platformConnections: b.platformConnections || getDefaultPlatformConnections(b.name, b.domain)
  }));
}

export function saveBrandsToStorage(brands: FullBrandContext[]): void {
  try {
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(brands));
  } catch (e) {
    console.error("Error saving brands to localStorage:", e);
  }
}
