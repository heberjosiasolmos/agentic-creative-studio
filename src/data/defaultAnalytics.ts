import { BrandAnalyticsData, DWMetricRecord } from '../types';

export const DEFAULT_ANALYTICS: Record<string, BrandAnalyticsData> = {
  // 1. NAOS México (Bioderma) — Direct connection to retail_media_dw
  'brand-naos': {
    brandId: 'brand-naos',
    blendedRoas: 5.43,
    blendedAcos: 18.4,
    blendedTacos: 8.7,
    attributedSales14d: 1450280,
    totalSpend: 266850,
    totalRevenue: 1450280,
    avgCpa: 42.10,
    avgCtr: 3.84,
    creativeHealthScore: 88,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:25 hrs (CDC Pipeline MySQL RDS retail_media_dw)',
    channels: [
      {
        channel: 'Amazon Ads (AMS_AMZ - SP, SB, SD)',
        spend: 148500,
        roas: 5.82,
        conversions: 3240,
        activeCreatives: 8,
        fatiguedCreatives: 1
      },
      {
        channel: 'Amazon DSP (DSP_AMZ - Video & Display)',
        spend: 78350,
        roas: 4.95,
        conversions: 1580,
        activeCreatives: 4,
        fatiguedCreatives: 1
      },
      {
        channel: 'Mercado Libre Ads (MELI-711 - Brand & Product Ads)',
        spend: 40000,
        roas: 5.25,
        conversions: 890,
        activeCreatives: 4,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: 'dw-naos-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'NAOS México (1777416950448364)',
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_AMS_SP_Sensibio_Brand_TopTerms',
        asinOrMla: 'B000Z61N5W',
        impressions: 482000,
        clicks: 19800,
        spend: 49500,
        attributedSales14d: 297000,
        acos: 16.6,
        roas: 6.00,
        cpc: 2.50,
        topSearchTerms: ['agua micelar', 'sensibio h2o bioderma', 'desmaquillante piel sensible']
      },
      {
        id: 'dw-naos-rec-2',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'Bioderma (589209297193229028)',
        source: 'DSP_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_DSP_Sensibio_Video_InFeed_16x9',
        asinOrMla: 'B000Z61N5W',
        impressions: 890000,
        clicks: 28400,
        spend: 42000,
        attributedSales14d: 218400,
        acos: 19.2,
        roas: 5.20,
        cpc: 1.48,
        topSearchTerms: ['bioderma sensibio h2o', 'agua micelar dermatologica']
      },
      {
        id: 'dw-naos-rec-3',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'MLM Bioderma (MELI-711)',
        source: 'MELI',
        dataSourceType: 'PRODUCT',
        campaignName: 'MELI_BrandAds_Header_Atoderm_ShowerOil',
        asinOrMla: 'MLM991823719',
        impressions: 340000,
        clicks: 14200,
        spend: 28000,
        attributedSales14d: 154000,
        acos: 18.1,
        roas: 5.50,
        cpc: 1.97,
        topSearchTerms: ['aceite de ducha atoderm', 'bioderma atoderm 1l']
      }
    ],
    creatives: [
      {
        id: 'naos-perf-1',
        formatId: 'amz-sbv-16x9',
        name: 'Sponsored Brands Video 16:9: Pureza Sensibio H2O',
        channel: 'Amazon Ads',
        aspectRatio: '16:9 Landscape',
        thumbnailUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
        spend: 49500,
        revenue: 297000,
        roas: 6.00,
        ctr: 4.11,
        cpa: 15.28,
        impressions: 482000,
        frequency: 1.9,
        fatigueScore: 16,
        status: 'top_performer',
        winningHook: 'Captura el 99% de impurezas respetando la barrera cutánea (pH 5.5)',
        recommendedAction: 'Escalar presupuesto en Amazon Search Top-of-Search y adaptar formato a 9:16 para Amazon Inspire',
        suggestedPrompt: 'Escalar hook ganador de NAOS Bioderma: resaltar macro-gotas de agua micelar, botella con bomba dosificadora y badge Amazon Prime Oficial.'
      },
      {
        id: 'naos-perf-2',
        formatId: 'meli-brand-header',
        name: 'Brand Ads Header MELI: Rutina Piel Seca Atoderm',
        channel: 'Amazon Ads',
        aspectRatio: '1440x480 Super Banner',
        thumbnailUrl: 'https://images.unsplash.com/photo-1608248597359-5f284c478431?auto=format&fit=crop&w=600&q=80',
        spend: 28000,
        revenue: 154000,
        roas: 5.50,
        ctr: 4.18,
        cpa: 31.46,
        impressions: 340000,
        frequency: 2.3,
        fatigueScore: 22,
        status: 'scaling',
        winningHook: '24 horas de nutrición continua para piel muy seca con Atoderm Huile de Douche',
        recommendedAction: 'Ampliar cobertura a carrusel de Product Ads en Mercado Libre con distintivo Envío Full',
        suggestedPrompt: 'Generar carrusel Mercado Libre Product Ads para Atoderm 1L con llamada de Envío Full al día siguiente y textura de espuma sedosa.'
      }
    ],
    searchTerms: [
      {
        id: 'naos-st-1',
        term: 'agua micelar sensibio h2o bioderma 500ml',
        channel: 'Amazon Ads',
        impressions: 68400,
        clicks: 7920,
        ctr: 11.58,
        roas: 6.42,
        conversionRate: 14.8,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Crear Sponsored Brand Video enfocado en búsqueda exacta "agua micelar sensibio h2o": resaltar formato 500ml y sello Prime.'
      },
      {
        id: 'naos-st-2',
        term: 'jabon para dermatitis atopica bebe y adulto',
        channel: 'Amazon Ads',
        impressions: 34200,
        clicks: 2950,
        ctr: 8.62,
        roas: 5.80,
        conversionRate: 11.2,
        coverageStatus: 'uncovered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Oportunidad de alta conversión: Atoderm Huile de Douche para búsqueda "jabon dermatitis atopica". Enfatizar aval pediátrico y 1L.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'naos-ins-1',
        type: 'scale',
        title: 'Optimización de ACOS en Amazon Sponsored Brands Video',
        description: 'La campaña de Sensibio H2O mantiene un ACOS de 16.6% (por debajo del objetivo de 18%), liberando $35,000 MXN para reinversión en Top-of-Search.',
        metricImpact: 'Proyección de +$180,000 MXN en ventas atribuidas de 14 días sin elevar el CPC promedio de $2.50 MXN.',
        actionLabel: 'Escalar en Creative Studio',
        promptToExecute: 'Generar variantes de video 16:9 y 9:16 para Sensibio H2O destacando la patente D.A.F. y entrega al día siguiente en Amazon MX.'
      }
    ]
  },

  // 2. MGA Entertainment México
  'brand-mga': {
    brandId: 'brand-mga',
    blendedRoas: 6.12,
    blendedAcos: 16.3,
    blendedTacos: 7.2,
    attributedSales14d: 2150000,
    totalSpend: 351300,
    totalRevenue: 2150000,
    avgCpa: 58.40,
    avgCtr: 4.25,
    creativeHealthScore: 92,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:20 hrs (MySQL RDS retail_media_dw: MLM_MGAE)',
    channels: [
      {
        channel: 'Amazon Ads AMS (Sponsored Products & Brands)',
        spend: 185000,
        roas: 6.45,
        conversions: 3100,
        activeCreatives: 6,
        fatiguedCreatives: 0
      },
      {
        channel: 'Amazon DSP MX (Video & High-Impact Display)',
        spend: 96300,
        roas: 5.60,
        conversions: 1420,
        activeCreatives: 4,
        fatiguedCreatives: 1
      },
      {
        channel: 'Mercado Libre MLM_MGAE (MELI-916)',
        spend: 70000,
        roas: 6.00,
        conversions: 1250,
        activeCreatives: 4,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: 'dw-mga-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'MGA ENTERTAINMENT MEXICO (1018070240770483)',
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_AMS_SBV_LOL_Neonlicious_Q4',
        asinOrMla: 'B085B2WXY8',
        impressions: 720000,
        clicks: 34500,
        spend: 86250,
        attributedSales14d: 560625,
        acos: 15.38,
        roas: 6.50,
        cpc: 2.50,
        topSearchTerms: ['lol surprise omg', 'muñeca lol sorpresa', 'regalos navidad niñas']
      }
    ],
    creatives: [
      {
        id: 'mga-perf-1',
        formatId: 'amz-sbv-16x9',
        name: 'Sponsored Brands Video: Unboxing L.O.L. Surprise Neon',
        channel: 'Amazon Ads',
        aspectRatio: '16:9 Landscape',
        thumbnailUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80',
        spend: 86250,
        revenue: 560625,
        roas: 6.50,
        ctr: 4.79,
        cpa: 27.82,
        impressions: 720000,
        frequency: 2.1,
        fatigueScore: 12,
        status: 'top_performer',
        winningHook: '¡Descubre 20 sorpresas de moda neón! Producto 100% Original MGA',
        recommendedAction: 'Ampliar presupuesto +40% durante temporada de fin de año',
        suggestedPrompt: 'Crear variaciones de unboxing acelerado para L.O.L. Surprise Neonlicious con luces neón y badges de Tienda Oficial MGA.'
      }
    ],
    searchTerms: [
      {
        id: 'mga-st-1',
        term: 'muñecas lol surprise originales amazon prime',
        channel: 'Amazon Ads',
        impressions: 92000,
        clicks: 12400,
        ctr: 13.47,
        roas: 7.10,
        conversionRate: 18.2,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Alinear creativo con el término "originales amazon prime": destacar sello de autenticidad MGA y envío garantizado al día siguiente.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'mga-ins-1',
        type: 'scale',
        title: 'Escalar Campañas de Temporada Navideña en MELI y Amazon',
        description: 'La categoría Juguetes coleccionables registra un ROAS récord de 6.5x en video Sponsored Brands. Alta demanda de productos originales.',
        metricImpact: 'Potencial de capturar +$450,000 MXN en venta incremental activando creativos generados en Veo e Imagen 3.',
        actionLabel: 'Generar Nuevas Variantes',
        promptToExecute: 'Generar suite de creativos navideños para MGA México destacando L.O.L. Surprise, Bratz y Miniverse.'
      }
    ]
  },

  // 3. Biologic Group / Tree Hut
  'brand-treehut': {
    brandId: 'brand-treehut',
    blendedRoas: 5.75,
    blendedAcos: 17.39,
    blendedTacos: 7.8,
    attributedSales14d: 1890000,
    totalSpend: 328600,
    totalRevenue: 1890000,
    avgCpa: 39.80,
    avgCtr: 3.92,
    creativeHealthScore: 89,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:18 hrs (MySQL RDS retail_media_dw: Biologic Group)',
    channels: [
      {
        channel: 'Amazon DSP (DSP_AMZ - Tree Hut 593005480091418378)',
        spend: 185000,
        roas: 5.90,
        conversions: 2750,
        activeCreatives: 6,
        fatiguedCreatives: 1
      },
      {
        channel: 'Amazon Ads AMS (Biologic Group 2393806983227590)',
        spend: 143600,
        roas: 5.55,
        conversions: 2100,
        activeCreatives: 4,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: 'dw-th-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'Tree Hut (593005480091418378)',
        source: 'DSP_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_DSP_TreeHut_Scrub_MoroccanRose_Lifestyle',
        asinOrMla: 'B01B057H7W',
        impressions: 980000,
        clicks: 39200,
        spend: 98000,
        attributedSales14d: 588000,
        acos: 16.66,
        roas: 6.00,
        cpc: 2.50,
        topSearchTerms: ['tree hut scrub moroccan rose', 'exfoliante corporal cafe y azucar']
      }
    ],
    creatives: [
      {
        id: 'th-perf-1',
        formatId: 'amz-storefront-header',
        name: 'Amazon Storefront Header: Ritual Moroccan Rose',
        channel: 'Amazon Ads',
        aspectRatio: '3000x600 Header',
        thumbnailUrl: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&q=80',
        spend: 98000,
        revenue: 588000,
        roas: 6.00,
        ctr: 4.00,
        cpa: 35.63,
        impressions: 980000,
        frequency: 2.2,
        fatigueScore: 18,
        status: 'top_performer',
        winningHook: 'Transforma tu piel en un ritual de spa con auténtico karité y azúcar',
        recommendedAction: 'Mantener activo y alimentar campañas de DSP con nuevos formatos dinámicos',
        suggestedPrompt: 'Generar visuales de textura cremosa con granos de azúcar rosada y pétalos de rosa para Tree Hut Storefront.'
      }
    ],
    searchTerms: [
      {
        id: 'th-st-1',
        term: 'tree hut exfoliante corporal moroccan rose',
        channel: 'Amazon Ads',
        impressions: 74000,
        clicks: 8800,
        ctr: 11.89,
        roas: 6.25,
        conversionRate: 15.1,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Reforzar creativos con el término "tree hut exfoliante": destacar textura de azúcar y aroma perdurable.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'th-ins-1',
        type: 'scale',
        title: 'Liderazgo en Categoría Body Scrub en Amazon México',
        description: 'Tree Hut mantiene una cuota de impresiones del 42% en términos de búsqueda de exfoliación corporal con un ACOS de 16.6%.',
        metricImpact: 'Reasignar excedente presupuestal a la nueva línea Tropic Glow para replicar el éxito de Moroccan Rose.',
        actionLabel: 'Activar Tropic Glow',
        promptToExecute: 'Generar creativos para Tree Hut Tropic Glow con estética dorada brillante y aroma a pistache/caramelo.'
      }
    ]
  },

  // 4. Chicco México
  'brand-chicco': {
    brandId: 'brand-chicco',
    blendedRoas: 6.80,
    blendedAcos: 14.7,
    blendedTacos: 6.5,
    attributedSales14d: 3420000,
    totalSpend: 502900,
    totalRevenue: 3420000,
    avgCpa: 142.00,
    avgCtr: 3.45,
    creativeHealthScore: 94,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:15 hrs (MySQL RDS retail_media_dw: Chicco Mexico)',
    channels: [
      {
        channel: 'Amazon Ads AMS 1P (Chicco Mexico 1883111734610955)',
        spend: 320000,
        roas: 7.10,
        conversions: 1480,
        activeCreatives: 8,
        fatiguedCreatives: 0
      },
      {
        channel: 'Amazon DSP 1P/3P (Chicco 585138744442339961)',
        spend: 182900,
        roas: 6.30,
        conversions: 820,
        activeCreatives: 4,
        fatiguedCreatives: 1
      }
    ],
    dwRecords: [
      {
        id: 'dw-ch-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'Chicco Mexico (1883111734610955)',
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_AMS_SP_BravoTrio_TravelSystem_HighIntent',
        asinOrMla: 'B07D3V7NQP',
        impressions: 540000,
        clicks: 18900,
        spend: 113400,
        attributedSales14d: 816480,
        acos: 13.88,
        roas: 7.20,
        cpc: 6.00,
        topSearchTerms: ['carriola chicco bravo trio', 'sistema de viaje para bebe']
      }
    ],
    creatives: [
      {
        id: 'ch-perf-1',
        formatId: 'amz-sbv-16x9',
        name: 'Sponsored Brands Video: Bravo Trio Travel System Click-In',
        channel: 'Amazon Ads',
        aspectRatio: '16:9 Landscape',
        thumbnailUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80',
        spend: 113400,
        revenue: 816480,
        roas: 7.20,
        ctr: 3.50,
        cpa: 76.62,
        impressions: 540000,
        frequency: 1.8,
        fatigueScore: 14,
        status: 'top_performer',
        winningHook: 'Seguridad italiana #1: Plegado ultrarrápido con una mano y autoasiento KeyFit 30',
        recommendedAction: 'Escalar inversión en búsquedas de alta intención para futuros padres',
        suggestedPrompt: 'Generar video demostrativo de plegado instantáneo con una sola mano de Chicco Bravo Trio.'
      }
    ],
    searchTerms: [
      {
        id: 'ch-st-1',
        term: 'carriola chicco bravo trio travel system',
        channel: 'Amazon Ads',
        impressions: 48000,
        clicks: 5200,
        ctr: 10.83,
        roas: 7.50,
        conversionRate: 8.9,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Crear anuncio enfocado en la calificación #1 de seguridad de Consumer Reports para Chicco Bravo.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'ch-ins-1',
        type: 'scale',
        title: 'ROAS Excepcional de 7.2x en Sistemas de Viaje Chicco',
        description: 'La categoría de carriolas y autoasientos muestra la mayor rentabilidad del portafolio con un ticket promedio de $11,499 MXN.',
        metricImpact: 'Potencial de incrementar la facturación mensual en +$600,000 MXN mediante campañas de Sponsored Display en páginas de producto competidoras.',
        actionLabel: 'Diseñar Creativos de Conquista',
        promptToExecute: 'Generar banners Sponsored Display para Chicco comparando ergonomía y certificaciones de choque.'
      }
    ]
  },

  // 5. Sarelly Sarelly
  'brand-sarelly': {
    brandId: 'brand-sarelly',
    blendedRoas: 4.88,
    blendedAcos: 20.49,
    blendedTacos: 9.8,
    attributedSales14d: 890000,
    totalSpend: 182370,
    totalRevenue: 890000,
    avgCpa: 82.50,
    avgCtr: 3.65,
    creativeHealthScore: 84,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:10 hrs (MySQL RDS retail_media_dw: Sarelly MX)',
    channels: [
      {
        channel: 'Amazon Ads AMS (Sarelly MX 584352351621019217)',
        spend: 110000,
        roas: 5.10,
        conversions: 840,
        activeCreatives: 4,
        fatiguedCreatives: 0
      },
      {
        channel: 'Amazon DSP (SARELLY SARELLY 2084798537661244)',
        spend: 72370,
        roas: 4.55,
        conversions: 480,
        activeCreatives: 3,
        fatiguedCreatives: 1
      }
    ],
    dwRecords: [
      {
        id: 'dw-ss-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'Sarelly MX (584352351621019217)',
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MX_AMS_SB_BaguetteBag_FashionEditorial',
        asinOrMla: 'B0C77KLM90',
        impressions: 410000,
        clicks: 14760,
        spend: 44280,
        attributedSales14d: 225828,
        acos: 19.6,
        roas: 5.10,
        cpc: 3.00,
        topSearchTerms: ['bolsa baguette piel vegana', 'sarelly sarelly bolsa']
      }
    ],
    creatives: [
      {
        id: 'ss-perf-1',
        formatId: 'amz-storefront-header',
        name: 'Amazon Storefront Header: Sarelly Baguette Collection',
        channel: 'Amazon Ads',
        aspectRatio: '3000x600 Header',
        thumbnailUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
        spend: 44280,
        revenue: 225828,
        roas: 5.10,
        ctr: 3.60,
        cpa: 52.71,
        impressions: 410000,
        frequency: 2.4,
        fatigueScore: 26,
        status: 'scaling',
        winningHook: 'Diseño mexicano de autor en piel vegana de nopal libre de crueldad',
        recommendedAction: 'Rotar estilismo fotográfico cada 3 semanas para preservar engagement',
        suggestedPrompt: 'Generar composiciones de moda de alto contraste para la bolsa baguette de Sarelly Sarelly.'
      }
    ],
    searchTerms: [
      {
        id: 'ss-st-1',
        term: 'bolsa de hombro mujer diseño de marca mexicana',
        channel: 'Amazon Ads',
        impressions: 32000,
        clicks: 3400,
        ctr: 10.62,
        roas: 5.30,
        conversionRate: 6.8,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Crear anuncio destacando el diseño nacional y la certificación Cruelty-Free de PETA.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'ss-ins-1',
        type: 'opportunity',
        title: 'Expansión de Catálogo en Mercado Libre Moda',
        description: 'Búsquedas de bolsos sustentables crecieron 68% este mes. Apertura de la Tienda Oficial en MELI representará una nueva vía de aceleración.',
        metricImpact: 'Proyección de +$240,000 MXN en GMV mensual con activación de Brand Ads Header.',
        actionLabel: 'Generar Headers MELI',
        promptToExecute: 'Generar Brand Ads Header de 1440x480 para Mercado Libre Moda con bolsos Sarelly Sarelly.'
      }
    ]
  },

  // 6. Bachoco (Campi Alimentos)
  'brand-bachoco': {
    brandId: 'brand-bachoco',
    blendedRoas: 4.65,
    blendedAcos: 21.5,
    blendedTacos: 9.1,
    attributedSales14d: 640000,
    totalSpend: 137600,
    totalRevenue: 640000,
    avgCpa: 45.20,
    avgCtr: 3.20,
    creativeHealthScore: 82,
    dwConnected: true,
    dwLastSync: 'Hoy, 13:05 hrs (MySQL RDS retail_media_dw: MLM Bachoco / Campi)',
    channels: [
      {
        channel: 'Mercado Libre (MLM Bachoco MELI-349607)',
        spend: 78000,
        roas: 4.80,
        conversions: 940,
        activeCreatives: 4,
        fatiguedCreatives: 0
      },
      {
        channel: 'Amazon Ads AMS (Campi Alimentos 2614729331169238)',
        spend: 59600,
        roas: 4.45,
        conversions: 680,
        activeCreatives: 3,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: 'dw-bac-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'MLM Bachoco (MELI-349607)',
        source: 'MELI',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'MELI_ProductAds_Campi_PerroAdulto_15kg',
        asinOrMla: 'MLM349607111',
        impressions: 380000,
        clicks: 13300,
        spend: 39900,
        attributedSales14d: 191520,
        acos: 20.8,
        roas: 4.80,
        cpc: 3.00,
        topSearchTerms: ['alimento para perro campi 15kg', 'croquetas bachoco envio full']
      }
    ],
    creatives: [
      {
        id: 'bac-perf-1',
        formatId: 'meli-product-carousel',
        name: 'Mercado Libre Product Ads: Campi Perro Adulto 15kg Envío Full',
        channel: 'Amazon Ads',
        aspectRatio: '1:1 Cuadrado',
        thumbnailUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80',
        spend: 39900,
        revenue: 191520,
        roas: 4.80,
        ctr: 3.50,
        cpa: 42.45,
        impressions: 380000,
        frequency: 2.1,
        fatigueScore: 19,
        status: 'top_performer',
        winningHook: 'Nutrición con proteína de pollo Bachoco. Bulto de 15kg directo a tu puerta con Envío Full',
        recommendedAction: 'Aumentar bid en palabras clave con término "envío gratis"',
        suggestedPrompt: 'Generar imagen para Campi Alimentos destacando perro sano corriendo y bulto de 15kg con sello Bachoco.'
      }
    ],
    searchTerms: [
      {
        id: 'bac-st-1',
        term: 'comida para perro bulto grande envio a domicilio',
        channel: 'Amazon Ads',
        impressions: 41000,
        clicks: 3900,
        ctr: 9.51,
        roas: 5.10,
        conversionRate: 12.4,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Crear creativo enfatizando la comodidad de no cargar bultos gracias al envío Full gratis de Mercado Libre.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'bac-ins-1',
        type: 'opportunity',
        title: 'Crecimiento de Campi Alimentos en Mercado Libre Full',
        description: 'La conveniencia del envío a domicilio de bultos pesados genera una tasa de conversión 35% mayor a productos regulares.',
        metricImpact: 'Escalar presencia en carruseles patrocinados durante ventas especiales para captar +$190,000 MXN en venta mensual.',
        actionLabel: 'Generar Creativos de Conveniencia',
        promptToExecute: 'Generar anuncios enfocados en entrega rápida y sin esfuerzo de bultos de alimento para mascotas.'
      }
    ]
  },

  // 7. Lumière Botanics (Legacy Default)
  'brand-lumiere': {
    brandId: 'brand-lumiere',
    blendedRoas: 4.52,
    blendedAcos: 22.12,
    blendedTacos: 9.8,
    attributedSales14d: 157386,
    totalSpend: 34820,
    totalRevenue: 157386,
    avgCpa: 18.40,
    avgCtr: 3.28,
    creativeHealthScore: 78,
    dwConnected: true,
    dwLastSync: 'Hoy, 12:45 hrs (Simulated DW)',
    channels: [
      {
        channel: 'Amazon Sponsored Brands',
        spend: 12500,
        roas: 4.95,
        conversions: 410,
        activeCreatives: 4,
        fatiguedCreatives: 1
      },
      {
        channel: 'Meta Ads (Advantage+)',
        spend: 14500,
        roas: 4.40,
        conversions: 620,
        activeCreatives: 4,
        fatiguedCreatives: 1
      },
      {
        channel: 'Google Ads (Demand Gen)',
        spend: 7820,
        roas: 4.10,
        conversions: 280,
        activeCreatives: 2,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: 'dw-lum-rec-1',
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: 'Lumiere Botanics MX',
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: 'AMS_SBV_GlowSerum_Artic',
        asinOrMla: 'B09X7K99LM',
        impressions: 210000,
        clicks: 8400,
        spend: 12500,
        attributedSales14d: 61875,
        acos: 20.2,
        roas: 4.95,
        cpc: 1.48,
        topSearchTerms: ['serum facial acido hialuronico', 'serum vitamina c y niacinamida']
      }
    ],
    creatives: [
      {
        id: 'lum-perf-1',
        formatId: 'ig-story-vertical',
        name: 'Glow Serum: Evidencia Clínica 72h',
        channel: 'Amazon Ads',
        aspectRatio: '9:16 Vertical',
        thumbnailUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
        spend: 6420,
        revenue: 34796,
        roas: 5.42,
        ctr: 4.15,
        cpa: 15.20,
        impressions: 420000,
        frequency: 2.1,
        fatigueScore: 24,
        status: 'top_performer',
        winningHook: 'Validación dermatológica: +120% hidratación celular en 72h',
        recommendedAction: 'Escalar presupuesto +30% y derivar variaciones para Amazon SBV',
        suggestedPrompt: 'Escalar hook ganador de Lumière Botanics con macro-fotografía de gota de serum y aval dermatológico.'
      }
    ],
    searchTerms: [
      {
        id: 'lum-st-1',
        term: 'serum antiedad con acido hialuronico y peptidos',
        channel: 'Amazon Ads',
        impressions: 38200,
        clicks: 3400,
        ctr: 8.90,
        roas: 5.60,
        conversionRate: 11.4,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: 'Crear anuncio destacando complejo de 5 péptidos biofermentados.'
      }
    ],
    aiStrategicInsights: [
      {
        id: 'lum-ins-1',
        type: 'scale',
        title: 'Escalamiento en Retail Media para Sérum Celular',
        description: 'El formato de video en Amazon registra un ROAS de 4.95x con excelente recepción en la audiencia de belleza limpia.',
        metricImpact: 'Proyección de incremento del 28% en ventas atribuidas con nuevas variaciones generadas.',
        actionLabel: 'Escalar en Creative Studio',
        promptToExecute: 'Generar 4 variaciones de Sponsored Brands Video para Lumière Botanics.'
      }
    ]
  }
};

export function generateDefaultAnalyticsForBrand(brand: any): BrandAnalyticsData {
  const brandName = brand.name || 'Marca';
  const prod = brand.products && brand.products[0] ? brand.products[0] : null;
  const prodName = prod ? prod.name : 'Producto Estrella';
  const heroImg = prod && prod.heroImage ? prod.heroImage : 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80';
  const asinOrMla = prod?.asin || prod?.mlaId || 'B0REALESTATE';

  return {
    brandId: brand.id,
    blendedRoas: 5.25,
    blendedAcos: 19.05,
    blendedTacos: 8.4,
    attributedSales14d: 980000,
    totalSpend: 186600,
    totalRevenue: 980000,
    avgCpa: 48.00,
    avgCtr: 3.75,
    creativeHealthScore: 86,
    dwConnected: true,
    dwLastSync: 'Hoy, sincronización automática (retail_media_dw)',
    channels: [
      {
        channel: 'Amazon Ads (AMS_AMZ)',
        spend: 112000,
        roas: 5.50,
        conversions: 1850,
        activeCreatives: 6,
        fatiguedCreatives: 1
      },
      {
        channel: 'Amazon DSP (DSP_AMZ)',
        spend: 48600,
        roas: 4.80,
        conversions: 640,
        activeCreatives: 4,
        fatiguedCreatives: 0
      },
      {
        channel: 'Mercado Libre Ads (MELI)',
        spend: 26000,
        roas: 5.15,
        conversions: 420,
        activeCreatives: 3,
        fatiguedCreatives: 0
      }
    ],
    dwRecords: [
      {
        id: `dw-${brand.id}-rec-1`,
        date: '2026-11-20',
        clientDatabase: 'retail_media_dw',
        advertiserId: `${brandName} MX`,
        source: 'AMS_AMZ',
        dataSourceType: 'CAMPAIGN',
        campaignName: `MX_AMS_SP_${brandName.substring(0, 10)}_TopSales`,
        asinOrMla: asinOrMla,
        impressions: 420000,
        clicks: 16800,
        spend: 42000,
        attributedSales14d: 231000,
        acos: 18.18,
        roas: 5.50,
        cpc: 2.50,
        topSearchTerms: prod?.topConvertingSearchTerms || [`${prodName.toLowerCase()}`, `${brandName.toLowerCase()} oferta`]
      }
    ],
    creatives: [
      {
        id: `${brand.id}-perf-1`,
        formatId: 'amz-sbv-16x9',
        name: `Sponsored Brands Video: ${prodName}`,
        channel: 'Amazon Ads',
        aspectRatio: '16:9 Landscape',
        thumbnailUrl: heroImg,
        spend: 42000,
        revenue: 231000,
        roas: 5.50,
        ctr: 4.00,
        cpa: 22.70,
        impressions: 420000,
        frequency: 2.0,
        fatigueScore: 18,
        status: 'top_performer',
        winningHook: `Descubre la excelencia de ${brandName}: ${prod?.uvp || 'Máxima calidad y rendimiento comprobado'}`,
        recommendedAction: 'Escalar presupuesto en Amazon Search Top-of-Search',
        suggestedPrompt: `Generar variaciones de alto impacto para ${brandName} centradas en ${prodName} con distintivo de tienda oficial.`
      }
    ],
    searchTerms: [
      {
        id: `${brand.id}-st-1`,
        term: prod?.topConvertingSearchTerms?.[0] || `${prodName.toLowerCase()} comprar en linea`,
        channel: 'Amazon Ads',
        impressions: 36000,
        clicks: 3960,
        ctr: 11.0,
        roas: 5.75,
        conversionRate: 12.5,
        coverageStatus: 'covered',
        intentCategory: 'problem_solution',
        suggestedPrompt: `Crear anuncio enfocado en "${prod?.topConvertingSearchTerms?.[0] || prodName.toLowerCase()}": enfatizar entrega inmediata y garantía oficial.`
      }
    ],
    aiStrategicInsights: [
      {
        id: `${brand.id}-insight-1`,
        type: 'scale',
        title: `Oportunidad de Escalamiento Retail Media para ${brandName}`,
        description: `El producto ${prodName} mantiene un ACOS saludable del 18.2% en Amazon y MELI, permitiendo expansión en formatos de video in-feed.`,
        metricImpact: 'Proyección de incremento del 30% en ventas atribuidas mediante variaciones optimizadas.',
        actionLabel: 'Escalar en Creative Studio',
        promptToExecute: `Generar suite de 12 creativos Retail Media para ${brandName} centrados en ${prodName}.`
      }
    ]
  };
}

const STORAGE_KEY = 'gemini_creative_analytics_v2_retail_media';

export const loadStoredAnalytics = (): Record<string, BrandAnalyticsData> => {
  if (typeof window === 'undefined') return DEFAULT_ANALYTICS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ANALYTICS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ANALYTICS, ...parsed };
  } catch (err) {
    console.error('Error loading analytics from storage:', err);
    return DEFAULT_ANALYTICS;
  }
};

export const saveAnalyticsToStorage = (analytics: Record<string, BrandAnalyticsData>) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(analytics));
  } catch (err) {
    console.error('Error saving analytics to storage:', err);
  }
};
