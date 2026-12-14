import { FullBrandContext, PlatformConnection } from '../types';

export function getDefaultPlatformConnections(
  brandName: string,
  domain: string,
  activeSources: ('AMS_AMZ' | 'DSP_AMZ' | 'MELI')[] = ['AMS_AMZ', 'DSP_AMZ', 'MELI'],
  dwSlug?: string
): PlatformConnection[] {
  const slug = (dwSlug || brandName).toLowerCase().replace(/[^a-z0-9]/g, '');
  const hasAmazon = activeSources.includes('AMS_AMZ') || activeSources.includes('DSP_AMZ');
  const hasMeli = activeSources.includes('MELI');

  return [
    {
      platform: 'sightline_dw',
      platformName: 'Sightline DW (RDS MySQL retail_media_dw + Postgres)',
      status: 'connected',
      accountId: `rds_dw_${slug.substring(0, 10)}_prod`,
      accountName: `${brandName} — retail_media_dw.fact_metrics`,
      authType: 'service_account',
      lastSyncedAt: 'Hoy, sincronizado (CDC Live 2026-11-30)',
      syncFrequencyHours: 1,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['fact_metrics:read', 'retail_media_dw_aux:read', 'dimension_product:read']
    },
    {
      platform: 'amazon_ads',
      platformName: 'Amazon Advertising API (AMS + Amazon DSP MX)',
      status: hasAmazon ? 'connected' : 'disconnected',
      accountId: hasAmazon ? `amz_mx_${slug.substring(0, 6)}` : 'no_configured',
      accountName: hasAmazon ? `${brandName} — Amazon Brand Registry & DSP` : `${brandName} — Sin cuenta Amazon activa`,
      authType: 'api_key',
      lastSyncedAt: hasAmazon ? 'Hoy, hace 8 min (Sincronizado)' : undefined,
      syncFrequencyHours: 6,
      autoDispatchEnabled: hasAmazon,
      webhookEnabled: hasAmazon,
      scopes: ['advertising::campaign_management', 'advertising::reports', 'dsp::creative_write']
    },
    {
      platform: 'meli_ads',
      platformName: 'Mercado Libre Ads API (Product Ads & Brand Ads)',
      status: hasMeli ? 'connected' : 'disconnected',
      accountId: hasMeli ? `MELI-${slug.toUpperCase().substring(0, 6)}` : 'no_configured',
      accountName: hasMeli ? `${brandName} — Tienda Oficial Mercado Libre` : `${brandName} — Canal MELI inactivo`,
      authType: 'oauth2',
      lastSyncedAt: hasMeli ? 'Hoy, hace 12 min (Sincronizado)' : undefined,
      syncFrequencyHours: 4,
      autoDispatchEnabled: hasMeli,
      webhookEnabled: hasMeli,
      scopes: ['advertising_campaigns', 'items_read', 'orders_read']
    },
    {
      platform: 'meta_ads',
      platformName: 'Meta Marketing API (Advantage+ & IG)',
      status: 'connected',
      accountId: `act_${slug.substring(0, 5)}_892401`,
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
      accountId: `mcc_${slug.substring(0, 4)}_4821`,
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
      platformName: 'Marketplace Catalog & Keepa Buy Box Sync',
      status: 'connected',
      accountId: `catalog.${domain}`,
      accountName: `${brandName} — Live Product & ASIN Catalog`,
      authType: 'oauth2',
      lastSyncedAt: 'En tiempo real (Webhook Activo)',
      syncFrequencyHours: 1,
      autoDispatchEnabled: true,
      webhookEnabled: true,
      scopes: ['read_products', 'read_inventory', 'read_buybox']
    }
  ];
}

export const DEFAULT_BRANDS: FullBrandContext[] = [
  // 1. NAOS México (Bioderma)
  {
    id: "brand-naos",
    name: "NAOS México (Bioderma)",
    domain: "bioderma.mx",
    industry: "skincare",
    tagline: "Cuidado Dermatológico y Ecobiológico de la Piel",
    description: "Líder global en dermatología. Cuentas conectadas en retail_media_dw (NAOS México 1777416950448364, Bioderma 589209297193229028 y MLM Bioderma MELI-711). Venta líder en MELI con $3.09M MXN (30d).",
    clientEmail: "valeria.cardenas@naos.com",
    clientContact: "Valeria Cárdenas (Media Lead NAOS MX)",
    visuals: {
      primaryColor: "#0284c7",
      secondaryColor: "#e11d48",
      accentColor: "#f59e0b",
      backgroundColor: "#0a101d",
      gradientV1: "from-sky-950 via-blue-950/70 to-slate-950",
      gradientV2: "from-rose-950/80 via-pink-950/50 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/614QmauZW8L.jpg"
    },
    persona: {
      archetype: "El Dermatólogo Ecobiológico Confiable",
      toneOfVoice: ["Científico y Avalado por Dermatólogos", "Empático con Pieles Sensibles", "Clínicamente Riguroso"],
      targetAudience: {
        demographics: "Compradores de skincare dermatológico en Amazon Prime y Mercado Libre Full México (22-54 años).",
        painPoints: ["Rojeces y sensibilidad cutánea", "Tirantez post-limpieza", "Miedo a irritación ocular"],
        desires: ["Limpieza micelar que respeta pH 5.5", "Aval dermatológico real", "Envío Full / Prime al día siguiente"]
      }
    },
    guardrails: {
      dos: [
        "Destacar patente D.A.F. y tolerancia dermatológica",
        "Resaltar Envío Full en Mercado Libre y Amazon Prime",
        "Mostrar textura acuosa cristalina y empaque oficial Bioderma"
      ],
      donts: ["No prometer efectos médicos curativos", "No comparar con marcas competidoras"],
      mandatoryDisclaimers: ["Testado bajo control dermatológico y oftalmológico. Tienda Oficial NAOS México."],
      prohibitedWords: ["cura definitiva", "magia", "milagroso"]
    },
    products: [
      {
        id: "prod-naos-1",
        name: "Bioderma Sensibio Gel Moussant Micelar 500ml",
        sku: "NAOS-SENSIBIO-GEL",
        asin: "B01I4OSYJ2",
        mlaId: "MLM3439496775",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["bioderma sensibio gel moussant", "limpiador facial piel sensible", "agua micelar bioderma"],
        category: "8500 Prestige Skin Care",
        price: 485,
        marginPercent: 68,
        stockStatus: "in_stock",
        uvp: "Limpiador micelar suave para piel sensible: limpia impurezas e hidrata al instante sin alterar la barrera cutánea.",
        keyBenefits: ["Refuerza hidratación natural en 72h", "Fórmula sin jabón ni perfume con pH fisiológico", "Top Seller en Mercado Libre Full"],
        approvedClaims: ["Patente D.A.F. dermatológica", "ROAS comprobado 5.37x en MELI Product Ads"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/614QmauZW8L.jpg"
      },
      {
        id: "prod-naos-2",
        name: "Bioderma Sébium Gel Moussant 200ml Pump",
        sku: "NAOS-SEBIUM-200",
        asin: "B000TUNMW4",
        mlaId: "MLM5768781292",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["bioderma sebium gel", "limpiador piel mixta grasa", "bioderma sensibio ar"],
        category: "8500 Prestige Skin Care",
        price: 429,
        marginPercent: 66,
        stockStatus: "in_stock",
        uvp: "Gel purificante que limpia suavemente y regula el exceso de sebo sin resecar.",
        keyBenefits: ["Desobstruye poros", "No comedogénico", "Fórmula patentada Fluidactiv"],
        approvedClaims: ["Recomendado por dermatólogos", "Tienda Oficial Bioderma México"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/61wcdL9cmoL.jpg"
      }
    ],
    agentDirectives: "Priorizar Mercado Libre Brand Ads Header y Product Ads 1:1 (canal con $3.09M MXN en ventas recientes) y Amazon SBV con insignias Prime/Full.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("NAOS México (Bioderma)", "bioderma.mx", ["AMS_AMZ", "MELI"], "naos")
  },

  // 2. MGA Entertainment México
  {
    id: "brand-mga",
    name: "MGA Entertainment México",
    domain: "mgae.com",
    industry: "retail",
    tagline: "Innovación, Moda y Sorpresa en Juguetes Coleccionables",
    description: "Cuentas activas en retail_media_dw: MLM_MGAE (MELI-916), MGA ENTERTAINMENT MEXICO (1018070240770483) y MGA DSP (582186887570001097). $11.63M MXN en ventas atribuidas (30d).",
    clientEmail: "carlos.mendoza@mga.com",
    clientContact: "Carlos Mendoza (Growth Director LATAM)",
    visuals: {
      primaryColor: "#ec4899",
      secondaryColor: "#8b5cf6",
      accentColor: "#06b6d4",
      backgroundColor: "#110e1b",
      gradientV1: "from-pink-950 via-purple-950/80 to-slate-950",
      gradientV2: "from-fuchsia-950 via-indigo-950/70 to-zinc-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/81ZJpk11aTL.jpg"
    },
    persona: {
      archetype: "El Creador de Tendencias Divertidas",
      toneOfVoice: ["Vibrante, Energético y Emocionante", "Enfocado en Unboxing y Moda", "Garantía 100% Original"],
      targetAudience: {
        demographics: "Padres compradores de regalos y coleccionistas en Amazon MX y Mercado Libre (24-45 años).",
        painPoints: ["Miedo a piratería en marketplaces", "Regalos sin factor sorpresa", "Entregas lentas en temporada"],
        desires: ["Muñecas y juguetes Little Tikes / Bratz / LOL 100% originales", "Envío al día siguiente Prime y Full"]
      }
    },
    guardrails: {
      dos: ["Mostrar sello 'Tienda Oficial MGA'", "Destacar +20 sorpresas y edición coleccionista", "Resaltar Prime y Envío Full"],
      donts: ["No omitir edad recomendada", "No prometer modelos específicos en empaques sorpresa ciegos"],
      mandatoryDisclaimers: ["Para mayores de 4 años. Tienda Oficial MGA Entertainment México."],
      prohibitedWords: ["pirata", "imitación", "copia"]
    },
    products: [
      {
        id: "prod-mga-1",
        name: "Bratz Neon Runway & L.O.L. Surprise! Tweens Swap",
        sku: "MGA-BRATZ-NEON",
        asin: "B006HC9VZ0",
        mlaId: "MLM-MGAE-916",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["bratz muneca coleccionista", "lol surprise tweens", "little tikes juguetes jardin"],
        category: "1000 Dolls/Girls Toys",
        price: 899,
        marginPercent: 58,
        stockStatus: "in_stock",
        uvp: "Muñecas icónicas de colección con estilos intercambiable y accesorios de pasarela originales MGA.",
        keyBenefits: ["Empaque de lujo coleccionable", "Incluye outfits y accesorios exclusivos", "ROAS 18.2x en Amazon AMS"],
        approvedClaims: ["Tienda Oficial MGA México", "Top Seller en Temporada Q4"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/81ZJpk11aTL.jpg"
      },
      {
        id: "prod-mga-2",
        name: "Little Tikes Columpio 2-en-1 Snug 'n Secure",
        sku: "MGA-LT-SWING",
        asin: "B00007B5EL",
        mlaId: "MLM789012345",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["little tikes columpio", "mesa de agua little tikes", "juguetes exterior ninos"],
        category: "5000 Outdoor & Sports Toys",
        price: 1149,
        marginPercent: 54,
        stockStatus: "in_stock",
        uvp: "Juguete de exterior ultra resistente con arnés de seguridad para niños de 9 meses a 4 años.",
        keyBenefits: ["Uso interior y exterior", "Fácil de limpiar", "Alta durabilidad MGA"],
        approvedClaims: ["Marca #1 de juegos exteriores infantiles"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/71JVblRLlOL.jpg"
      }
    ],
    agentDirectives: "Mantener estética de alto impacto neón para MGA-Bratz-VIS-PADS y tonos cálidos familiares para Little Tikes en Amazon DSP, AMS y MELI.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("MGA Entertainment México", "mgae.com", ["AMS_AMZ", "DSP_AMZ", "MELI"], "mga")
  },

  // 3. Biologic Group (Tree Hut / Water Wipes)
  {
    id: "brand-bio",
    name: "Biologic Group (Tree Hut & Water Wipes)",
    domain: "biologicgroup.mx",
    industry: "skincare",
    tagline: "Cuidado Corporal Sensorial y Pureza Certificada",
    description: "Distribuidor multi-marca líder en retail_media_dw (Tree Hut, Water Wipes, Biologic Group AMS, Real Techniques, Hask). $5.45M MXN en ventas atribuidas con 8.61x ROAS.",
    clientEmail: "patricia.rios@biologic.mx",
    clientContact: "Patricia Ríos (Brand Lead Biologic)",
    visuals: {
      primaryColor: "#d97706",
      secondaryColor: "#0284c7",
      accentColor: "#10b981",
      backgroundColor: "#140e0c",
      gradientV1: "from-amber-950 via-rose-950/70 to-neutral-950",
      gradientV2: "from-orange-950/80 via-sky-950/50 to-stone-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/61Ra-FXLexL.jpg"
    },
    persona: {
      archetype: "El Curador Sensorial y Puro",
      toneOfVoice: ["Sensorial, Fresco y Confiable", "Enfocado en Ingredientes Puros (Karité / 99.9% Agua)"],
      targetAudience: {
        demographics: "Compradores en Amazon MX de bodycare (Tree Hut) y cuidado familiar puro (WaterWipes).",
        painPoints: ["Piel reseca por exfoliantes agresivos", "Toallitas con alcohol o fragancias irritantes"],
        desires: ["Exfoliación luminosa con azúcar y karité orgánico", "Pureza clínica de agua 99.9%"]
      }
    },
    guardrails: {
      dos: ["Mencionar karité orgánico certificado en Tree Hut", "Resaltar 99.9% agua purificada en WaterWipes", "Incluir badges Prime"],
      donts: ["No mezclar claims de WaterWipes bebé con exfoliantes Tree Hut en la misma pieza"],
      mandatoryDisclaimers: ["Distribuidor oficial Biologic Group México en Amazon."],
      prohibitedWords: ["milagro", "elimina celulitis 100%"]
    },
    products: [
      {
        id: "prod-bio-1",
        name: "Tree Hut Tropical Mango Shea Sugar Scrub 510g",
        sku: "BIO-TH-MANGO",
        asin: "B007DGRT3K",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["tree hut exfoliante", "tree hut shea sugar scrub", "exfoliante corporal mango"],
        category: "8500 Prestige Skin Care",
        price: 369,
        marginPercent: 62,
        stockStatus: "in_stock",
        uvp: "Exfoliante corporal #1 de azúcar natural y manteca de karité orgánica para una piel radiante y suave.",
        keyBenefits: ["Sin sulfatos ni parabenos", "Hidratación profunda con 6 aceites naturales", "ROAS 10.98x en campaña Tree Hut PYW"],
        approvedClaims: ["Exfoliante #1 en Amazon México", "Cruelty-Free certificado"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/61Ra-FXLexL.jpg"
      },
      {
        id: "prod-bio-2",
        name: "WaterWipes Toallitas Húmedas Sensitive+ On The Go",
        sku: "BIO-WW-SENS",
        asin: "B0FXP5VGFL",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["waterwipes toallitas humedas", "toallitas bebe piel sensible"],
        category: "Baby & Family Care",
        price: 299,
        marginPercent: 58,
        stockStatus: "in_stock",
        uvp: "Las toallitas húmedas más puras del mundo con 99.9% de agua purificada y una gota de extracto de fruta.",
        keyBenefits: ["Seguras para recién nacidos", "Aprobadas por asociaciones dermatológicas", "Práctico empaque On The Go"],
        approvedClaims: ["Top ventas en Amazon AMS y DSP (ROAS 11.3x DSP)"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/71bdVk1kOGL.jpg"
      }
    ],
    agentDirectives: "Segmentar creativos entre Tree Hut (estética spa cálida / Nano Banana golden glow) y WaterWipes (limpieza azul minimalista).",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Biologic Group", "biologicgroup.mx", ["AMS_AMZ", "DSP_AMZ"], "bio")
  },

  // 4. Chicco México (Artsana)
  {
    id: "brand-chicco",
    name: "Chicco México (Artsana)",
    domain: "chicco.com.mx",
    industry: "retail",
    tagline: "Donde Hay un Bebé, Hay Chicco",
    description: "Puericultura italiana líder en Amazon 1P y 3P (Chicco Mexico 1883111734610955, Chicco 1P/3P DSP). $5.52M MXN en ventas atribuidas con 16.29x ROAS.",
    clientEmail: "mariana.torres@chicco.com.mx",
    clientContact: "Mariana Torres (E-Commerce Manager Chicco)",
    visuals: {
      primaryColor: "#1d4ed8",
      secondaryColor: "#dc2626",
      accentColor: "#f59e0b",
      backgroundColor: "#0d131f",
      gradientV1: "from-blue-950 via-slate-900 to-slate-950",
      gradientV2: "from-sky-950/80 via-indigo-950/60 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/61Ip80tavcL.jpg"
    },
    persona: {
      archetype: "El Protector Sabio de la Familia",
      toneOfVoice: ["Cálido, Confiable y Seguro", "Diseño e Ingeniería Italiana", "Practicidad para Padres"],
      targetAudience: {
        demographics: "Futuros padres y familias en México (24-42 años) comprando carriolas, autoasientos y cuidado infantil en Amazon.",
        painPoints: ["Preocupación por seguridad vial en auto", "Carriolas pesadas difíciles de plegar"],
        desires: ["Certificación de seguridad internacional", "Sistema modular 3-en-1 con entrega inmediata Amazon Prime"]
      }
    },
    guardrails: {
      dos: ["Destacar certificaciones de seguridad FMVSS 213", "Mostrar producto armado correctamente", "Incluir garantía Chicco México"],
      donts: ["Nunca mostrar arneses sueltos", "No usar lenguaje alarmista"],
      mandatoryDisclaimers: ["Garantía oficial Chicco México. Cumple estándares internacionales de seguridad infantil."],
      prohibitedWords: ["indestructible", "cero riesgo"]
    },
    products: [
      {
        id: "prod-chicco-1",
        name: "Chicco Carriola Modular Bravo Primo Springhill 3 en 1",
        sku: "CH-BRAVO-PRIMO",
        asin: "B09TDTR3NG",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["carriola chicco bravo", "sistema de viaje chicco 3 en 1", "autoasiento myfit chicco"],
        category: "Puericultura / Travel Systems",
        price: 11499,
        marginPercent: 48,
        stockStatus: "in_stock",
        uvp: "Sistema de viaje modular italiano con plegado inteligente con una mano y autoasiento premium incluido.",
        keyBenefits: ["Plegado autónomo en un segundo", "Máxima calificación de seguridad en impacto lateral", "ROAS 20.5x en campaña CHICCO_AON_MIX"],
        approvedClaims: ["Top Seller Amazon México Puericultura", "Calificación 4.9★"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/61Ip80tavcL.jpg"
      },
      {
        id: "prod-chicco-2",
        name: "Chicco Autoasiento MyFit Fathom con Arnés y Booster",
        sku: "CH-MYFIT-FATHOM",
        asin: "B07DGPGQXN",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["autoasiento chicco myfit", "silla para auto nino"],
        category: "Autoasientos",
        price: 6899,
        marginPercent: 46,
        stockStatus: "in_stock",
        uvp: "Crece con tu hijo desde arnés de 5 puntos hasta booster con anclaje SuperCinch.",
        keyBenefits: ["4 posiciones de reclinado", "Espuma DuoGuard de doble protección", "Fácil instalación"],
        approvedClaims: ["Certificado de seguridad vial"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/814k3TeqZ3L.jpg"
      }
    ],
    agentDirectives: "Mantener sobriedad italiana y calidez familiar. Destacar Silla Polly Armonía, Bravo Primo y MyFit con métricas de alta eficiencia (ROAS >15x).",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Chicco México", "chicco.com.mx", ["AMS_AMZ", "DSP_AMZ"], "chicco")
  },

  // 5. Sarelly Sarelly
  {
    id: "brand-sarelly",
    name: "Sarelly Sarelly (Creativo Lab)",
    domain: "sarellysarelly.com",
    industry: "apparel",
    tagline: "Cosméticos Limpios y Diseño de Autor Mexicano",
    description: "Marca mexicana de belleza y accesorios (Sarelly MX 584352351621019217 y DSP 2084798537661244). $2.84M MXN en ventas atribuidas con 5.97x ROAS en Amazon.",
    clientEmail: "lucia.valdez@sarellysarelly.com",
    clientContact: "Lucía Valdez (Marketing Director)",
    visuals: {
      primaryColor: "#a855f7",
      secondaryColor: "#14b8a6",
      accentColor: "#f43f5e",
      backgroundColor: "#120f18",
      gradientV1: "from-purple-950 via-neutral-900 to-black",
      gradientV2: "from-fuchsia-950/70 via-stone-900 to-zinc-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/61EEiV2B-rL.jpg"
    },
    persona: {
      archetype: "El Creador Estético Contemporáneo",
      toneOfVoice: ["Fresco, Editorial y Auténtico", "Cruelty-Free y Hecho en México", "Beauty & Streetwear de Autor"],
      targetAudience: {
        demographics: "Gen Z y Millennials (18-35 años) buscando máscaras waterproof, skincare y bolsos veganos en Amazon MX.",
        painPoints: ["Rímel que se corre durante el día", "Fórmulas con ingredientes irritantes"],
        desires: ["Pestañas extralargas a prueba de agua con aceites naturales", "Diseño mexicano icónico"]
      }
    },
    guardrails: {
      dos: ["Resaltar fórmula waterproof con argán, ricino y coco", "Destacar diseño y creación mexicana", "Mantener estética editorial limpia"],
      donts: ["No usar estética genérica de descuentos baratos", "No descuidar tipografía moderna"],
      mandatoryDisclaimers: ["Sarelly Creativo Lab México. Libre de crueldad animal (Cruelty-Free)."],
      prohibitedWords: ["baratija", "desechable"]
    },
    products: [
      {
        id: "prod-sarelly-1",
        name: "SARELLY Máscara de Pestañas Volume Horse Waterproof",
        sku: "SS-MASC-HORSE",
        asin: "B0FJVG6WYW",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["sarelly mascara de pestanas", "rimel long cow lashes", "sarelly sarelly amazon"],
        category: "Cosméticos / Ojos",
        price: 389,
        marginPercent: 74,
        stockStatus: "in_stock",
        uvp: "Máscara de pestañas extranegra waterproof enriquecida con aceites naturales para volumen y rizado duradero.",
        keyBenefits: ["No baja el rizo ni se corre", "Nutre las pestañas con argán y ricino", "Top 1 y 2 de ventas en Sarelly Amazon MX"],
        approvedClaims: ["Cruelty-Free certificado", "Bestseller Sarelly Creativo Lab"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/61EEiV2B-rL.jpg"
      },
      {
        id: "prod-sarelly-2",
        name: "SARELLY Desmaquillante de Ojos Lavadero",
        sku: "SS-DESMAQ-LAV",
        asin: "B0D4832K3G",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["desmaquillante sarelly", "limpiador rimel waterproof"],
        category: "Skincare / Limpieza",
        price: 349,
        marginPercent: 72,
        stockStatus: "in_stock",
        uvp: "Retira rímel waterproof sin esfuerzo ni ardor en ojos.",
        keyBenefits: ["Complemento perfecto de Long Cow Lashes", "Suave con pestañas y piel", "Embalaje icónico Sarelly"],
        approvedClaims: ["Aprobado oftalmológicamente"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/51G4ugwn14L.jpg"
      }
    ],
    agentDirectives: "Usar estética de moda mexicana contemporánea y resaltar Long Cow Lashes / Volume Horse con Amazon Prime.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Sarelly Sarelly", "sarellysarelly.com", ["AMS_AMZ", "DSP_AMZ"], "sarelly")
  },

  // 6. Bachoco (Campi Alimentos)
  {
    id: "brand-bachoco",
    name: "Bachoco (Campi Alimentos)",
    domain: "bachoco.com.mx",
    industry: "retail",
    tagline: "Proteína y Nutrición de Confianza para Todas las Familias",
    description: "Cuentas activas en retail_media_dw: MLM Bachoco (MELI-349607), Campi Alimentos (2614729331169238) y CAMPI DSP. $1.31M MXN en ventas (98% MELI).",
    clientEmail: "roberto.navarro@bachoco.net",
    clientContact: "Roberto Navarro (Digital Trade Lead)",
    visuals: {
      primaryColor: "#ea580c",
      secondaryColor: "#15803d",
      accentColor: "#eab308",
      backgroundColor: "#14110d",
      gradientV1: "from-orange-950 via-amber-950/70 to-stone-950",
      gradientV2: "from-emerald-950/80 via-stone-950 to-neutral-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/71ER0mM2arL.jpg"
    },
    persona: {
      archetype: "El Proveedor Familiar Nutritivo",
      toneOfVoice: ["Familiar, Cercano y Transparente", "Proteína de Pollo Mexicana Bachoco", "Conveniencia Envío Full"],
      targetAudience: {
        demographics: "Dueños de mascotas en México que compran bultos grandes de 15kg-25kg y premios en Mercado Libre Full y Amazon.",
        painPoints: ["Cargar bultos pesados del súper", "Alimento con baja proteína real"],
        desires: ["Envío gratis hasta la puerta con Mercado Envíos Full", "Proteína Bachoco garantizada"]
      }
    },
    guardrails: {
      dos: ["Destacar Envío Full sin cargar costales pesados", "Resaltar proteína de pollo Bachoco", "Usar distintivos Tienda Oficial"],
      donts: ["No prometer curación de enfermedades veterinarias"],
      mandatoryDisclaimers: ["Tienda Oficial Bachoco & Campi Alimentos en Mercado Libre y Amazon."],
      prohibitedWords: ["cura enfermedades", "carne de desecho"]
    },
    products: [
      {
        id: "prod-bachoco-1",
        name: "CanPro CAMPI Croquetas Perro Adulto Sabor Pollo 25kg",
        sku: "CAMPI-CANPRO-25KG",
        asin: "B01G8AOBKK",
        mlaId: "MLM2083528295",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["croquetas campi 25kg", "premios perro patas de pollo bachoco", "alimento perro envio full"],
        category: "Mascotas / Nutrición",
        price: 899,
        marginPercent: 45,
        stockStatus: "in_stock",
        uvp: "Alimento balanceado con proteína de pollo Bachoco, vitaminas y minerales con entrega Full directa a domicilio.",
        keyBenefits: ["No cargues bultos de 25kg: envío gratis a tu puerta", "Alta palatabilidad y energía", "Líder en Mercado Libre Mascotas"],
        approvedClaims: ["Calidad garantizada Grupo Bachoco", "Más de $1.29M MXN en ventas MELI recientes"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/71ER0mM2arL.jpg"
      }
    ],
    agentDirectives: "Enfocar 80% de formatos en Mercado Libre Product Ads & Brand Ads (canal principal con 98% del revenue) y Amazon Campi.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Bachoco (Campi Alimentos)", "bachoco.com.mx", ["MELI", "AMS_AMZ", "DSP_AMZ"], "bachoco")
  },

  // 7. Nintendo LATAM (Latamel)
  {
    id: "brand-nintendo",
    name: "Nintendo LATAM (Latamel)",
    domain: "nintendo.com",
    industry: "retail",
    tagline: "Sonrisas y Entretenimiento Familiar Oficial",
    description: "Distribuidor autorizado Latamel en Amazon MX (AMS + DSP) y Mercado Libre LATAM (MX, CL, CO, AR, PE, BR). Volumen récord en Buen Fin / Q4.",
    clientEmail: "latam.marketing@nintendo.com",
    clientContact: "Gabriel Solís (Latamel Media Lead)",
    visuals: {
      primaryColor: "#e60012",
      secondaryColor: "#111827",
      accentColor: "#facc15",
      backgroundColor: "#160b0c",
      gradientV1: "from-red-950 via-zinc-900 to-black",
      gradientV2: "from-rose-950/80 via-stone-900 to-zinc-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Mago de la Diversión Familiar",
      toneOfVoice: ["Emocionante, Dinámico y Familiar", "Garantía Oficial Latamel México", "Meses Sin Intereses"],
      targetAudience: {
        demographics: "Gamers y familias en LATAM buscando consolas Switch OLED y videojuegos originales en temporadas pico.",
        painPoints: ["Riesgo de consolas importadas sin garantía nacional", "Falta de MSI"],
        desires: ["Producto sellado oficial Latamel", "Envío inmediato Full y Prime", "Bundles Super Mario Party Jamboree"]
      }
    },
    guardrails: {
      dos: ["Indicar distribución oficial Latamel", "Destacar MSI y Envío Full / Prime", "Mostrar rojo icónico Nintendo"],
      donts: ["No insinuar emulación", "No comparar negativamente con otras consolas"],
      mandatoryDisclaimers: ["Distribución Oficial Latamel México. Garantía nacional de 1 año."],
      prohibitedWords: ["chipiado", "emulador", "pirata"]
    },
    products: [
      {
        id: "prod-nintendo-1",
        name: "Super Mario Party™ Jamboree + Nintendo Switch OLED",
        sku: "NIN-JAMBOREE-OLED",
        asin: "B0BJSYZG2X",
        mlaId: "MLM472192",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["nintendo switch oled", "super mario party jamboree", "nintendo tienda oficial meli"],
        category: "Videojuegos / Consolas",
        price: 7999,
        marginPercent: 38,
        stockStatus: "in_stock",
        uvp: "La experiencia multijugador definitiva en pantalla OLED de 7 pulgadas con distribución oficial y garantía en México.",
        keyBenefits: ["Diversión familiar instantánea", "Pago a Meses Sin Intereses", "Entrega Full y Amazon Prime"],
        approvedClaims: ["Tienda Oficial Nintendo Latamel", "Top 1 Ventas Temporada Q4"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Generar banners de alto impacto para Mercado Libre Brand Ads, Super Banners y Amazon DSP con rojo Nintendo e insignias de MSI.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Nintendo LATAM", "nintendo.com", ["AMS_AMZ", "DSP_AMZ", "MELI"], "nintendo")
  },

  // 8. Littmann (3M Salud)
  {
    id: "brand-littmann",
    name: "Littmann (3M México)",
    domain: "littmann.com.mx",
    industry: "tech",
    tagline: "Precisión Acústica de Grado Clínico para Profesionales",
    description: "Cuentas conectadas en retail_media_dw: 3M Mexico AMS (1223499570477189), Littmann DSP (5078920260001) y MLM_3M_Littman (MELI-928). $5.46M MXN en ventas (14.2x ROAS).",
    clientEmail: "salud.mx@mmm.com",
    clientContact: "Andrea Morales (Healthcare Trade Lead 3M)",
    visuals: {
      primaryColor: "#0f766e",
      secondaryColor: "#1e3a8a",
      accentColor: "#ef4444",
      backgroundColor: "#0b131e",
      gradientV1: "from-teal-950 via-slate-900 to-black",
      gradientV2: "from-blue-950/80 via-emerald-950/60 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://m.media-amazon.com/images/I/61F3AwVg-tL.jpg"
    },
    persona: {
      archetype: "El Especialista Médico de Precisión",
      toneOfVoice: ["Técnico, Clínico y Autoritativo", "Autenticidad Garantizada 3M", "Ergonomía Hospitalaria"],
      targetAudience: {
        demographics: "Médicos especialistas, cardiólogos, enfermeros y estudiantes de medicina en México comprando equipo original en Amazon y MELI.",
        painPoints: ["Riesgo de estetoscopios falsificados sin garantía 3M", "Baja sensibilidad acústica en guardias ruidosas"],
        desires: ["Estetoscopio Littmann Classic III y Cardiology IV 100% original", "Garantía oficial 3M de hasta 7 años"]
      }
    },
    guardrails: {
      dos: ["Destacar número de serie auténtico y garantía oficial 3M México", "Especificar sensibilidad acústica (ej. Cardiology IV / Classic III)"],
      donts: ["No prometer diagnósticos automáticos sin criterio médico"],
      mandatoryDisclaimers: ["Producto médico original certificado por 3M México. Registro sanitario vigente."],
      prohibitedWords: ["imitación", "genérico barato"]
    },
    products: [
      {
        id: "prod-littmann-1",
        name: "3M Littmann Estetoscopio Master Cardiology / Cardiology IV",
        sku: "3M-LITT-CARD4",
        asin: "B000F4OYEE",
        mlaId: "MELI-928",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["estetoscopio littmann classic iii", "littmann cardiology iv original", "estetoscopio medico amazon"],
        category: "Equipo Médico / Diagnóstico",
        price: 4890,
        marginPercent: 46,
        stockStatus: "in_stock",
        uvp: "Acústica sobresaliente con diafragma sintonizable de una pieza para detectar sonidos sutiles cardíacos y pulmonares.",
        keyBenefits: ["Garantía 3M México de 7 años", "Libre de látex de caucho natural", "ROAS 23.6x en campaña Branded Classic III / Cardiology IV"],
        approvedClaims: ["Marca #1 elegida por cardiólogos", "Tienda Oficial 3M Salud"],
        activeForAds: true,
        heroImage: "https://m.media-amazon.com/images/I/61F3AwVg-tL.jpg"
      }
    ],
    agentDirectives: "Resaltar sobriedad médica, macro del estetoscopio Cardiology IV / Classic III y el sello de autenticidad 3M en Amazon y Mercado Libre.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Littmann (3M)", "littmann.com.mx", ["AMS_AMZ", "DSP_AMZ", "MELI"], "littmann")
  },

  // 9. Bose México
  {
    id: "brand-bose",
    name: "Bose México",
    domain: "bose.mx",
    industry: "tech",
    tagline: "Sonido Inmersivo y Cancelación de Ruido Legendaria",
    description: "Cuentas en retail_media_dw: BOSE MX DSP (577468054080356997) y Bose AMS (2879884090869011). $8.15M MXN en ventas atribuidas con 35.33x ROAS.",
    clientEmail: "uriel.audio@bose.mx",
    clientContact: "Uriel Hernández (Retail Audio Lead)",
    visuals: {
      primaryColor: "#111827",
      secondaryColor: "#3b82f6",
      accentColor: "#f59e0b",
      backgroundColor: "#090a0d",
      gradientV1: "from-zinc-900 via-slate-900 to-black",
      gradientV2: "from-slate-900 via-amber-950/40 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Ingeniero Acústico Minimalista",
      toneOfVoice: ["Sofisticado, Inmersivo y Premium", "Enfocado en Ingeniería de Sonido Real"],
      targetAudience: {
        demographics: "Audiófilos, ejecutivos y deportistas en México (22-50 años) comprando audífonos QuietComfort y altavoces SoundLink en Amazon.",
        painPoints: ["Ruido ambiental en vuelos u oficina", "Audio plano sin graves profundos"],
        desires: ["Cancelación activa de ruido clase mundial", "Tienda Oficial Bose en Amazon Prime con MSI"]
      }
    },
    guardrails: {
      dos: ["Mantener minimalismo limpio y fondos oscuros elegantes", "Resaltar garantía oficial Bose México y MSI"],
      donts: ["No saturar visuales con stickers estridentes"],
      mandatoryDisclaimers: ["Tienda Oficial Bose México en Amazon."],
      prohibitedWords: ["económico", "barato"]
    },
    products: [
      {
        id: "prod-bose-1",
        name: "Bose SoundLink Flex & Audífonos Inalámbricos QuietComfort",
        sku: "BOSE-SL-FLEX",
        asin: "B0D6W8GSL3",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["bose quietcomfort amazon", "bocina bose soundlink flex", "audifonos cancelacion ruido bose"],
        category: "Audio Premium / Wearables",
        price: 3499,
        marginPercent: 42,
        stockStatus: "in_stock",
        uvp: "Ingeniería acústica Bose con graves nítidos, diseño resistente IP67 al agua/polvo y audio espacial inmersivo.",
        keyBenefits: ["Tecnología PositionIQ", "Hasta 12h de batería continua", "ROAS 55.9x en campaña BOSE_Wearables_AON"],
        approvedClaims: ["Líder en Audio Personal en Amazon MX", "Garantía oficial Bose"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Visuales oscuros de estudio acústico de alta gama destacando textura metálica y ondas sonoras sutiles.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Bose México", "bose.mx", ["AMS_AMZ", "DSP_AMZ"], "bose")
  },

  // 10. Duracell México
  {
    id: "brand-duracell",
    name: "Duracell México",
    domain: "duracell.com.mx",
    industry: "tech",
    tagline: "Energía Confiable Hasta 10 Veces Más Duración",
    description: "Cuentas conectadas en retail_media_dw: Ddi Batteries Mexico (4271417020153237) y Duracell DSP (2573955080901). $2.38M MXN en ventas Amazon (4.54x ROAS).",
    clientEmail: "trade.latam@duracell.com",
    clientContact: "Fernando Silva (Retail Media Manager)",
    visuals: {
      primaryColor: "#b45309",
      secondaryColor: "#111827",
      accentColor: "#f59e0b",
      backgroundColor: "#120d08",
      gradientV1: "from-amber-950 via-stone-950 to-black",
      gradientV2: "from-orange-950 via-amber-900/60 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1619641805634-98e82914084c?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Motor de Energía Imparable",
      toneOfVoice: ["Directo, Potente y Confiable", "Enfoque en Ahorro con Multipacks", "Cobre y Negro Icónico"],
      targetAudience: {
        demographics: "Hogares, gamers (controles Xbox) y padres compradores de juguetes en Amazon MX buscando packs AA/AAA/D de alto rendimiento.",
        painPoints: ["Pilas genéricas que sulfatan controles o juguetes", "Quedarse sin batería en momentos clave"],
        desires: ["Tecnología Duralock que conserva energía hasta 10 años", "Multipacks Subscribe & Save en Amazon Prime"]
      }
    },
    guardrails: {
      dos: ["Mantener estética icónica cobre/negro Duracell", "Destacar packs familiares y ahorro por unidad", "Incluir Prime"],
      donts: ["No mezclar con baterías industriales sin ficha técnica"],
      mandatoryDisclaimers: ["Tienda Oficial Duracell México en Amazon. Garantía contra fugas."],
      prohibitedWords: ["eterna", "infinita"]
    },
    products: [
      {
        id: "prod-duracell-1",
        name: "Duracell Copper Pilas Alcalinas Multipack AA/AAA/D",
        sku: "DUR-COPPER-MULTI",
        asin: "B010DPDLKC",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["pilas duracell aa paquete", "baterias duracell aaa amazon", "pilas tipo d alcalinas"],
        category: "Electrónica / Energía Hogar",
        price: 349,
        marginPercent: 52,
        stockStatus: "in_stock",
        uvp: "Máxima duración para controles, juguetes y dispositivos de alto drenaje con conservación Duralock de hasta 10 años.",
        keyBenefits: ["Evita derrames dañinos en tus equipos", "Multipacks de máximo ahorro", "Entrega al día siguiente Amazon Prime"],
        approvedClaims: ["Marca #1 de confianza en México", "Más de 9,200 órdenes recientes en Amazon"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1619641805634-98e82914084c?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Resaltar el color cobre metálico y negro de Duracell junto con llamadas de multipack ahorro y entrega Prime.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Duracell México", "duracell.com.mx", ["AMS_AMZ", "DSP_AMZ", "MELI"], "duracell")
  },

  // 11. Dr. Beckmann (Corporación Bekax)
  {
    id: "brand-beckmann",
    name: "Dr. Beckmann (Bekax)",
    domain: "dr-beckmann.com.mx",
    industry: "retail",
    tagline: "Expertos Alemanes en Limpieza y Quitamancheo Profundo",
    description: "Cuentas activas en retail_media_dw: Corporacion Bekax AMS, Dr Beckmann DSP y BEKAX MELI. $646k MXN en ventas con 7.80x ROAS omnicanal.",
    clientEmail: "marketing@bekax.com.mx",
    clientContact: "Claudia Herrera (Brand Manager Bekax)",
    visuals: {
      primaryColor: "#0369a1",
      secondaryColor: "#15803d",
      accentColor: "#facc15",
      backgroundColor: "#09131c",
      gradientV1: "from-sky-950 via-blue-950 to-slate-950",
      gradientV2: "from-emerald-950/70 via-sky-950/60 to-slate-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Científico Alemán del Hogar Impecable",
      toneOfVoice: ["Eficaz, Alemán y Solucionador de Problemas", "Cuidado de Lavadoras y Prendas Finas"],
      targetAudience: {
        demographics: "Hogares en México buscando soluciones especializadas de lavandería (limpia lavadoras, quitamanchas Mago, súper blanco) en Amazon y MELI.",
        painPoints: ["Manchas imposibles de vino/grasa", "Mal olor y sarro en lavadoras modernas"],
        desires: ["Fórmulas alemanas biodegradables especializadas", "Blancura sin cloro agresivo"]
      }
    },
    guardrails: {
      dos: ["Resaltar tecnología alemana especializada", "Mostrar prenda impecable o tambor brillante", "Destacar Super Blanco Sin Cloro y Limpia Lavadoras"],
      donts: ["No exagerar quitado de manchas químicas permanentes como pintura acrílica seca"],
      mandatoryDisclaimers: ["Tecnología alemana Dr. Beckmann. Tienda Oficial Corporación Bekax."],
      prohibitedWords: ["tóxico", "corrosivo"]
    },
    products: [
      {
        id: "prod-beckmann-1",
        name: "Dr. Beckmann Súper Blanco Sin Cloro & Limpia Lavadoras",
        sku: "BEK-BLANCO-LAV",
        asin: "B084H5H7V4",
        mlaId: "MELI-510145",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["dr beckmann limpia lavadoras", "blanqueador sin cloro ropa blanca", "mago quitamanchas"],
        category: "Hogar / Lavandería Especializada",
        price: 189,
        marginPercent: 56,
        stockStatus: "in_stock",
        uvp: "Fórmulas alemanas que devuelven el blanco brillante sin cloro y eliminan 99.9% de residuos y olores en tu lavadora.",
        keyBenefits: ["No daña fibras delicadas", "Fácil aplicación en sobrecitos o polvo", "ROAS 20.2x en DSP Dr Beckmann AON"],
        approvedClaims: ["Marca Alemana #1 en Cuidado Especializado", "Biodegradable"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Visuales luminosos azul cristalino y blanco puro destacando resultados antes/después en lavandería.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Dr. Beckmann", "dr-beckmann.com.mx", ["AMS_AMZ", "DSP_AMZ", "MELI"], "beckmann")
  },

  // 12. Luckyly
  {
    id: "brand-luckyly",
    name: "Luckyly México",
    domain: "luckyly.mx",
    industry: "retail",
    tagline: "Estilo, Termos y Regalos con Actitud para tu Día a Día",
    description: "Cuentas conectadas en retail_media_dw: LuckyLy AMS, Luckman/Luckyly DSP y TS_LuckyLy MELI-3354. $883k MXN en ventas atribuidas (4.56x ROAS).",
    clientEmail: "claudia@luckyly.mx",
    clientContact: "Claudia Morales (E-Commerce Director)",
    visuals: {
      primaryColor: "#db2777",
      secondaryColor: "#0891b2",
      accentColor: "#f59e0b",
      backgroundColor: "#140d15",
      gradientV1: "from-pink-950 via-cyan-950/60 to-slate-950",
      gradientV2: "from-amber-950/70 via-rose-950/60 to-neutral-950",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Amigo Creativo Lifestyle",
      toneOfVoice: ["Divertido, Moderno y Regalo Perfecto", "Colores Vibrantes y Alta Funcionalidad Térmica"],
      targetAudience: {
        demographics: "Jóvenes y profesionistas (20-40 años) en México comprando termos térmicos, tazas y accesorios de oficina en Amazon y MELI.",
        painPoints: ["Bebidas que se enfrían rápido", "Regalos aburridos sin personalidad"],
        desires: ["Termos de acero inoxidable que mantienen temperatura 12h+", "Tazas con diseño divertido listas para regalar"]
      }
    },
    guardrails: {
      dos: ["Mostrar colores vibrantes del catálogo LuckyLy", "Destacar acero inoxidable libre de BPA y caja de regalo"],
      donts: ["No prometer retención térmica fuera de especificaciones"],
      mandatoryDisclaimers: ["Tienda Oficial LuckyLy en Amazon México y Mercado Libre."],
      prohibitedWords: ["plástico barato", "desechable"]
    },
    products: [
      {
        id: "prod-luckyly-1",
        name: "LuckyLy Termo Acero Inoxidable & Taza Café 500ml",
        sku: "LCK-TERMO-TAZA",
        asin: "B0CGQ5G3SV",
        mlaId: "MELI-3354",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["termo luckyly acero inoxidable", "tazas originales regalo amazon", "termo cafe envio full"],
        category: "Hogar y Cocina / Drinkware",
        price: 389,
        marginPercent: 60,
        stockStatus: "in_stock",
        uvp: "Diseño divertido con aislamiento térmico de doble pared que mantiene tu bebida fría o caliente todo el día.",
        keyBenefits: ["Acero inoxidable grado alimenticio", "Empaque ideal para regalo", "ROAS 12.3x en campaña Luckyly DSP AON"],
        approvedClaims: ["Top ventas Regalos Amazon MX", "Envío Full y Prime"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Imágenes lifestyle alegres con bebidas calientes/frías, destacando colores pastel y acabados mate de LuckyLy.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Luckyly", "luckyly.mx", ["AMS_AMZ", "DSP_AMZ", "MELI"], "luckyly")
  },

  // 13. MSA de México (Seguridad Industrial)
  {
    id: "brand-msa",
    name: "MSA de México (Safety)",
    domain: "msamexico.com",
    industry: "tech",
    tagline: "Protección Industrial Certificada Líder Mundial",
    description: "Cuenta conectada en retail_media_dw: MSA de Mexico (MELI-1176559). $67.5k MXN en ventas recientes MELI con 14.88x ROAS.",
    clientEmail: "industria@msasafety.com",
    clientContact: "Uriel Hernández (B2B Marketplace Lead)",
    visuals: {
      primaryColor: "#15803d",
      secondaryColor: "#0f172a",
      accentColor: "#facc15",
      backgroundColor: "#09110d",
      gradientV1: "from-emerald-950 via-slate-900 to-black",
      gradientV2: "from-yellow-950/60 via-zinc-900 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Ingeniero en Seguridad Industrial",
      toneOfVoice: ["Técnico, Normativo y Confiable", "Certificaciones ANSI/NOM Vigentes", "Facturación Inmediata"],
      targetAudience: {
        demographics: "Ingenieros de obra, contratistas y empresas en México comprando cascos V-Gard, barbiquejos y EPP en Mercado Libre.",
        painPoints: ["Cascos sin certificación que fallan inspección en obra", "Proveedores que no facturan"],
        desires: ["Cascos MSA V-Gard 100% originales con factura", "Envío inmediato a obra con Mercado Envíos Full"]
      }
    },
    guardrails: {
      dos: ["Indicar norma ANSI/ISEA Z89.1 y NOM-115-STPS", "Resaltar facturación disponible y Envío Full"],
      donts: ["No mostrar trabajadores sin equipo de seguridad completo"],
      mandatoryDisclaimers: ["Equipo de Protección Personal certificado MSA Safety. Facturamos todas tus compras."],
      prohibitedWords: ["económico sin norma", "casco sencillo"]
    },
    products: [
      {
        id: "prod-msa-1",
        name: "Casco Seguridad MSA V-Gard / H1 + Barbiquejo 10 Pack",
        sku: "MSA-VGARD-H1",
        mlaId: "MELI-MLM4196860050",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["casco msa v-gard original", "casco seguridad ventilado msa", "barbiquejo msa pack"],
        category: "Seguridad Industrial / EPP",
        price: 749,
        marginPercent: 52,
        stockStatus: "in_stock",
        uvp: "El casco industrial más reconocido del mundo con suspensión Fas-Trac III de ajuste superior y certificación ANSI.",
        keyBenefits: ["Protección eléctrica e impacto certificada", "Facturación automática CFDI", "ROAS 14.88x en Mercado Libre Ads"],
        approvedClaims: ["Estándar de oro en construcción e industria", "Tienda Oficial MSA México"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Enfocar 100% en formatos Mercado Libre Product Ads & Brand Ads destacando certificación normativa y facturación B2B.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("MSA de México", "msamexico.com", ["MELI"], "msa")
  },

  // 14. Grupo Vasconia (Presto / Vasconia / Ekco)
  {
    id: "brand-vasconia",
    name: "Grupo Vasconia (Ekco & Presto)",
    domain: "vasconia.com",
    industry: "retail",
    tagline: "Tradición e Innovación en Cada Cocina Mexicana",
    description: "Cuentas conectadas en retail_media_dw DSP: Presto (585387464098975539), Vasconia (589850899721102835) y Ekco (588984611347475523). $675k MXN en ventas Amazon DSP (7.21x ROAS).",
    clientEmail: "ecommerce@vasconia.com",
    clientContact: "Alejandro Vega (Digital Brands Lead)",
    visuals: {
      primaryColor: "#dc2626",
      secondaryColor: "#1f2937",
      accentColor: "#f59e0b",
      backgroundColor: "#150e0d",
      gradientV1: "from-red-950 via-stone-900 to-black",
      gradientV2: "from-amber-950/70 via-neutral-900 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Anfitrión Experto de la Cocina",
      toneOfVoice: ["Cálido, Práctico y Orgullosamente Mexicano", "Durabilidad Antiadherente y Seguridad en Ollas Express"],
      targetAudience: {
        demographics: "Familias y entusiastas de la cocina en México (25-55 años) comprando baterías, sartenes Ekco y ollas express en Amazon.",
        painPoints: ["Sartenes que pierden el antiadherente en meses", "Comida que se pega"],
        desires: ["Baterías de 11 piezas resistentes para inducción y gas", "Ollas Express Ekco seguras de alta eficiencia"]
      }
    },
    guardrails: {
      dos: ["Mostrar cocinas reales luminosas y comida apetitosa", "Destacar sellos de seguridad en ollas de presión Ekco"],
      donts: ["No prometer antiadherencia con utensilios metálicos filosos"],
      mandatoryDisclaimers: ["Grupo Vasconia México. Garantía oficial en Amazon México."],
      prohibitedWords: ["irrompible", "eterno"]
    },
    products: [
      {
        id: "prod-vasconia-1",
        name: "Vasconia Batería de Cocina Urban 11 Piezas + Ekco Olla Express",
        sku: "VAS-URBAN-11",
        asin: "B0C1PS9XCZ",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["bateria de cocina vasconia 11 piezas", "olla express ekco amazon", "tabla bambu vasconia"],
        category: "Hogar y Cocina / Baterías",
        price: 2199,
        marginPercent: 50,
        stockStatus: "in_stock",
        uvp: "Cocina más rápido y saludable con antiadherente de alto desempeño Duraflon y ollas de presión certificadas.",
        keyBenefits: ["Fácil de limpiar", "Distribución uniforme de calor", "ROAS 12.45x en campaña Ekco OllaExpress DSP"],
        approvedClaims: ["Marca mexicana líder en cocina", "Envío gratis Amazon Prime"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Enfocar en Amazon DSP Display & Video mostrando las 3 marcas (Vasconia, Ekco, Presto) con cálida luz de cocina mexicana.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Grupo Vasconia", "vasconia.com", ["DSP_AMZ"], "vasconia")
  },

  // 15. 3M MX Multimarca (Scotch-Brite, Command, Post-it, Nexcare)
  {
    id: "brand-3m",
    name: "3M MX (Scotch-Brite / Post-it / Command)",
    domain: "3m.com.mx",
    industry: "retail",
    tagline: "Ciencia Aplicada a Cada Espacio de tu Hogar y Oficina",
    description: "Portafolio multimarca de 3M México (Scotch-Brite, Command, Scotch-Mount, Post-it, Scotch, Nexcare) conectado a Sightline DW multi-división (MX & BR).",
    clientEmail: "consumer.mx@mmm.com",
    clientContact: "Andrea Morales (3M Consumer Media)",
    visuals: {
      primaryColor: "#dc2626",
      secondaryColor: "#eab308",
      accentColor: "#16a34a",
      backgroundColor: "#141010",
      gradientV1: "from-red-950 via-neutral-900 to-black",
      gradientV2: "from-amber-950/70 via-green-950/60 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Solucionador Ingenioso del Hogar",
      toneOfVoice: ["Práctico, Inteligente y Solucionador", "Cuelga Sin Dañar / Limpia Sin Rayar"],
      targetAudience: {
        demographics: "Hogares, estudiantes y oficinas en México comprando organización Command, Post-it y limpieza Scotch-Brite.",
        painPoints: ["Clavos que arruinan paredes", "Esponjas que rayan sartenes nuevos"],
        desires: ["Adhesivos removibles Command sin rastro", "Fibras cero rayaduras Scotch-Brite"]
      }
    },
    guardrails: {
      dos: ["Resaltar 'Sin dañar tus paredes' en Command y 'Cero Rayas' en Scotch-Brite", "Mantener colores de cada submarca"],
      donts: ["No exceder el peso máximo indicado por cada gancho Command"],
      mandatoryDisclaimers: ["Marcas registradas de 3M. Tienda Oficial 3M México."],
      prohibitedWords: ["pegamento eterno que rompe pared"]
    },
    products: [
      {
        id: "prod-3m-1",
        name: "3M Command Tiras & Scotch-Brite Cero Rayaduras Pack",
        sku: "3M-CMD-SB-PACK",
        asin: "B07519X42Q",
        mlaId: "MLM-3M-MX",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["tiras command para cuadros sin clavos", "post it notas adhesivas 3m", "scotch brite cero rayas"],
        category: "Hogar y Oficina / Organización",
        price: 329,
        marginPercent: 54,
        stockStatus: "in_stock",
        uvp: "Soluciones inteligentes 3M: fija cuadros sin taladrar con Command y limpia ollas delicadas con Scotch-Brite.",
        keyBenefits: ["Se retira limpio sin marcas", "Multipacks convenientes para hogar", "Presencia omnicanal AMS + DSP + MELI"],
        approvedClaims: ["Líderes en tecnología adhesiva 3M", "Amazon's Choice"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Diferenciar claramente los beneficios funcionales de Command, Post-it y Scotch-Brite en campañas Search/DSP y MELI.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("3M MX Multimarca", "3m.com.mx", ["AMS_AMZ", "DSP_AMZ", "MELI"], "3m")
  },

  // 16. Roku LATAM
  {
    id: "brand-roku",
    name: "Roku LATAM",
    domain: "roku.com",
    industry: "tech",
    tagline: "La Forma Más Fácil de Ver Streaming en Cualquier TV",
    description: "Cuentas conectadas vía Postgres Amazon-Ads (meli_campaigns) en 4 países LATAM: México (2093), Argentina (1089863), Chile (1983) y Colombia (457768).",
    clientEmail: "latam.growth@roku.com",
    clientContact: "Martín Navarro (LATAM Streaming Lead)",
    visuals: {
      primaryColor: "#662d91",
      secondaryColor: "#9333ea",
      accentColor: "#facc15",
      backgroundColor: "#130b1d",
      gradientV1: "from-purple-950 via-indigo-950 to-black",
      gradientV2: "from-violet-950 via-fuchsia-950/60 to-black",
      primaryFont: "Google Sans",
      secondaryFont: "Inter",
      logoUrl: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=200&q=80"
    },
    persona: {
      archetype: "El Anfitrión del Entretenimiento Simple",
      toneOfVoice: ["Simple, Accesible y Divertido", "Convierte Cualquier TV en Smart TV 4K", "Plug & Play en Minutos"],
      targetAudience: {
        demographics: "Consumidores en MX, AR, CL y CO comprando Roku Express / Streaming Stick 4K en Mercado Libre Product Ads.",
        painPoints: ["Smart TVs antiguas lentas que pierden apps", "Controles remotos complicados"],
        desires: ["Roku Express o Stick 4K rápido con un solo control", "Entrega Full en 24h en Mercado Libre"]
      }
    },
    guardrails: {
      dos: ["Mantener color morado icónico Roku (#662d91)", "Enfatizar facilidad de instalación HDMI y miles de canales gratis + apps"],
      donts: ["No garantizar contenido de pago incluido sin suscripción del proveedor"],
      mandatoryDisclaimers: ["Roku Streaming Player Oficial. Disponible en Mercado Libre LATAM."],
      prohibitedWords: ["iptv gratis ilegal", "pirata"]
    },
    products: [
      {
        id: "prod-roku-1",
        name: "Roku Streaming Stick 4K & Express Full HD",
        sku: "ROKU-STICK-4K",
        asin: "B09BKCDWL9",
        mlaId: "MELI-2093",
        buyBoxWinner: true,
        topConvertingSearchTerms: ["roku express mercado libre", "roku streaming stick 4k", "convertidor smart tv roku"],
        category: "Electrónica / Streaming TV",
        price: 1199,
        marginPercent: 40,
        stockStatus: "in_stock",
        uvp: "Convierte cualquier televisor en una Smart TV ultrarrápida con imagen 4K HDR, Dolby Vision y control por voz.",
        keyBenefits: ["Instalación en 3 minutos vía HDMI", "Control remoto con botones directos", "Cobertura en MX, AR, CL y CO en MELI Product Ads"],
        approvedClaims: ["Reproductor de streaming #1 en México", "Envío Full Mercado Libre"],
        activeForAds: true,
        heroImage: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80"
      }
    ],
    agentDirectives: "Foco 100% Mercado Libre Product Ads multi-país (MX, AR, CL, CO) con morado Roku icónico y badge Envío Full.",
    updatedAt: "2026-12-01T15:00:00Z",
    platformConnections: getDefaultPlatformConnections("Roku LATAM", "roku.com", ["MELI"], "roku")
  }
];

export const BRAND_STORAGE_KEY = 'gemini_agentic_brand_vault_v3_all_clients';
const LEGACY_BRAND_STORAGE_KEY = 'gemini_agentic_brand_vault_v2_retail_media';

export function loadStoredBrands(): FullBrandContext[] {
  if (typeof window === 'undefined') return DEFAULT_BRANDS;
  try {
    const raw = localStorage.getItem(BRAND_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const storedIds = new Set(parsed.map((b: FullBrandContext) => b.id));
        const missingDefaults = DEFAULT_BRANDS.filter(b => !storedIds.has(b.id));
        const merged = [...parsed, ...missingDefaults];
        if (missingDefaults.length > 0) {
          localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(merged));
        }
        return merged;
      }
    }

    // Migrate any custom user-created brands from v2 storage (preserve user creations!)
    const legacyRaw = localStorage.getItem(LEGACY_BRAND_STORAGE_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed)) {
        const defaultIds = new Set(DEFAULT_BRANDS.map(b => b.id));
        const customCreated = legacyParsed.filter((b: FullBrandContext) => !defaultIds.has(b.id) && b.id !== 'brand-lumiere');
        const combined = [...DEFAULT_BRANDS, ...customCreated];
        localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(combined));
        return combined;
      }
    }
  } catch (e) {
    console.error("Error loading stored brands from localStorage:", e);
  }
  return DEFAULT_BRANDS;
}

export function saveBrandsToStorage(brands: FullBrandContext[]): void {
  try {
    localStorage.setItem(BRAND_STORAGE_KEY, JSON.stringify(brands));
  } catch (e) {
    console.error("Error saving brands to localStorage:", e);
  }
}
