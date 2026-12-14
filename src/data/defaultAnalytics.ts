import { BrandAnalyticsData, DWMetricRecord, CreativePerformanceItem, SearchTermInsight, StrategicInsight, ChannelMetricSummary } from '../types';

interface DwClientSeed {
  brandId: string;
  brandName: string;
  dwDatabase: string;
  dwLastSync: string;
  heroAsin: string;
  heroProductName: string;
  heroImage: string;
  topCampaignName: string;
  topCampaignSpend: number;
  topCampaignSales: number;
  topCampaignSource: 'AMS_AMZ' | 'DSP_AMZ' | 'MELI';
  topCreativeName?: string;
  topCreativeSource?: 'AMS_AMZ' | 'DSP_AMZ' | 'MELI';
  topSearchTerm: string;
  channels: {
    source: 'AMS_AMZ' | 'DSP_AMZ' | 'MELI';
    label: string;
    spend: number;
    sales: number;
    impressions: number;
    clicks: number;
    conversions: number;
    campaigns: number;
  }[];
  blendedTacos: number;
  creativeHealthScore: number;
}

function buildBrandAnalytics(seed: DwClientSeed): BrandAnalyticsData {
  const activeChannels = seed.channels.filter(c => c.spend > 0 || c.sales > 0);
  const totalSpend = Math.round(activeChannels.reduce((sum, c) => sum + c.spend, 0));
  const totalRevenue = Math.round(activeChannels.reduce((sum, c) => sum + c.sales, 0));
  const totalClicks = activeChannels.reduce((sum, c) => sum + c.clicks, 0);
  const totalImpressions = activeChannels.reduce((sum, c) => sum + c.impressions, 0);
  const totalConversions = Math.max(1, activeChannels.reduce((sum, c) => sum + c.conversions, 0));

  const blendedRoas = totalSpend > 0 ? Number((totalRevenue / totalSpend).toFixed(2)) : 4.5;
  const blendedAcos = totalRevenue > 0 ? Number(((totalSpend / totalRevenue) * 100).toFixed(2)) : 20.0;
  const avgCtr = totalImpressions > 0 ? Number(((totalClicks / totalImpressions) * 100).toFixed(2)) : 1.85;
  const avgCpa = Number((totalSpend / totalConversions).toFixed(2));

  const channels: ChannelMetricSummary[] = seed.channels.map(c => ({
    channel: c.label,
    spend: Math.round(c.spend),
    roas: c.spend > 0 ? Number((c.sales / c.spend).toFixed(2)) : 0,
    conversions: c.conversions,
    activeCreatives: Math.max(2, Math.min(18, Math.round(c.campaigns / 2))),
    fatiguedCreatives: c.spend > 150000 ? 1 : 0
  }));

  const dwRecords: DWMetricRecord[] = seed.channels
    .filter(c => c.spend > 0)
    .map((c, idx) => {
      const cAcos = c.sales > 0 ? Number(((c.spend / c.sales) * 100).toFixed(1)) : 22.0;
      const cRoas = c.spend > 0 ? Number((c.sales / c.spend).toFixed(2)) : 0;
      const cCpc = c.clicks > 0 ? Number((c.spend / c.clicks).toFixed(2)) : 2.5;
      return {
        id: `dw-${seed.brandId}-${idx}`,
        date: '2026-11-30',
        clientDatabase: seed.dwDatabase,
        advertiserId: `${seed.brandName} (${c.source})`,
        source: c.source,
        dataSourceType: 'CAMPAIGN',
        campaignName: idx === 0 ? seed.topCampaignName : `${seed.brandName.split(' ')[0].toUpperCase()}_${c.source}_AON_2026`,
        asinOrMla: seed.heroAsin,
        impressions: c.impressions,
        clicks: c.clicks,
        spend: Math.round(c.spend),
        attributedSales14d: Math.round(c.sales),
        acos: cAcos,
        roas: cRoas,
        cpc: cCpc,
        topSearchTerms: [seed.topSearchTerm, `${seed.brandName.split(' ')[0].toLowerCase()} tienda oficial`]
      };
    });

  const topCampRoas = seed.topCampaignSpend > 0 ? Number((seed.topCampaignSales / seed.topCampaignSpend).toFixed(2)) : blendedRoas;

  const creatives: CreativePerformanceItem[] = [
    {
      id: `${seed.brandId}-perf-1`,
      formatId: 'fmt-1',
      name: seed.topCreativeName || `Nano Banana / SBV: ${seed.heroProductName.slice(0, 46)}`,
      channel: 'Amazon Ads',
      aspectRatio: '16:9 Landscape',
      thumbnailUrl: seed.heroImage,
      spend: Math.round(seed.topCampaignSpend),
      revenue: Math.round(seed.topCampaignSales),
      roas: topCampRoas,
      ctr: avgCtr,
      cpa: avgCpa,
      impressions: Math.max(120000, Math.round(totalImpressions * 0.45)),
      frequency: 2.1,
      fatigueScore: 18,
      status: 'top_performer',
      winningHook: `${seed.heroProductName.slice(0, 52)} — Envío Prime / Full`,
      recommendedAction: 'Escalar variantes Nano Banana + Imagen 3 con señales del DW',
      suggestedPrompt: `Escalar hook ganador de ${seed.brandName} para "${seed.topCampaignName}" (${seed.heroAsin}): reforzar beneficios clave y badges Prime / Full.`
    },
    {
      id: `${seed.brandId}-perf-2`,
      formatId: 'fmt-5',
      name: `MELI Brand & Product Ads: ${seed.brandName.split(' ')[0]}`,
      channel: 'Amazon Ads',
      aspectRatio: '1440x480 / 1:1',
      thumbnailUrl: seed.heroImage,
      spend: Math.round(totalSpend * 0.28),
      revenue: Math.round(totalRevenue * 0.24),
      roas: Number((blendedRoas * 0.88).toFixed(2)),
      ctr: Number((avgCtr * 0.85).toFixed(2)),
      cpa: Number((avgCpa * 1.15).toFixed(2)),
      impressions: Math.max(85000, Math.round(totalImpressions * 0.25)),
      frequency: 4.3,
      fatigueScore: 76,
      status: 'fatigued',
      winningHook: `Tienda Oficial ${seed.brandName} — Compra Protegida`,
      recommendedAction: 'Rotar creatividad con Nano Banana (paleta cálida + urgencia Envío Full)',
      suggestedPrompt: `Re-generar creativo anti-fatiga para ${seed.brandName} con Nano Banana: agregar distintivo Envío Full Mañana, MSI y alto contraste visual.`
    }
  ];

  const searchTerms: SearchTermInsight[] = [
    {
      id: `${seed.brandId}-st-1`,
      term: seed.topSearchTerm,
      channel: 'Amazon Ads',
      impressions: Math.max(42000, Math.round(totalImpressions * 0.12)),
      clicks: Math.max(2400, Math.round(totalClicks * 0.14)),
      ctr: Number(Math.max(4.5, avgCtr * 2.2).toFixed(2)),
      roas: topCampRoas,
      conversionRate: 12.4,
      coverageStatus: 'covered',
      intentCategory: 'problem_solution',
      suggestedPrompt: `Crear suite Nano Banana & Imagen 3 orientada al search term "${seed.topSearchTerm}" para ${seed.brandName} (${seed.heroAsin}).`
    },
    {
      id: `${seed.brandId}-st-2`,
      term: `${seed.brandName.split(' ')[0].toLowerCase()} oferta amazon prime full`,
      channel: 'Amazon Ads',
      impressions: Math.max(24000, Math.round(totalImpressions * 0.08)),
      clicks: Math.max(1400, Math.round(totalClicks * 0.09)),
      ctr: Number(Math.max(3.8, avgCtr * 1.8).toFixed(2)),
      roas: Number((blendedRoas * 1.1).toFixed(2)),
      conversionRate: 9.8,
      coverageStatus: 'uncovered',
      intentCategory: 'urgency',
      suggestedPrompt: `Oportunidad sin cobertura dedicada: generar creativos con código promocional y badge Entrega Mañana para ${seed.brandName}.`
    }
  ];

  const aiStrategicInsights: StrategicInsight[] = [
    {
      id: `${seed.brandId}-ins-1`,
      type: 'scale',
      title: `Escalamiento Data-Driven: ${seed.topCampaignName.slice(0, 38)}`,
      description: `Campaña líder en ${seed.topCampaignSource} con $${Math.round(seed.topCampaignSales).toLocaleString()} MXN en ventas recientes (ROAS ${topCampRoas}x).`,
      metricImpact: `Proyección de +28% en ventas atribuidas al desplegar variantes Nano Banana + Veo 10s.`,
      actionLabel: 'Generar en Studio',
      promptToExecute: `Generar 12 creativos Retail Media + Video Veo 10s para ${seed.brandName} enfocados en ${seed.heroProductName} (${seed.heroAsin}).`
    },
    {
      id: `${seed.brandId}-ins-2`,
      type: 'opportunity',
      title: `Optimización de ACOS (${blendedAcos.toFixed(1)}%) en Retail Media`,
      description: `Cobertura activa en ${activeChannels.map(c => c.source).join(' + ')} sincronizada con retail_media_dw (${seed.dwLastSync.split('(')[0].trim()}).`,
      metricImpact: `Reducir ACOS objetivo en 1.8 pts mediante rotación semanal con Nano Banana.`,
      actionLabel: 'Aplicar Nano Banana',
      promptToExecute: `Aplicar refinamiento Nano Banana anti-fatiga para ${seed.brandName} destacando ${seed.topSearchTerm} y Envío Full / Prime.`
    }
  ];

  return {
    brandId: seed.brandId,
    blendedRoas,
    blendedAcos,
    blendedTacos: seed.blendedTacos,
    attributedSales14d: totalRevenue,
    totalSpend,
    totalRevenue,
    avgCpa,
    avgCtr,
    creativeHealthScore: seed.creativeHealthScore,
    dwConnected: true,
    dwLastSync: seed.dwLastSync,
    channels,
    dwRecords,
    creatives,
    searchTerms,
    aiStrategicInsights
  };
}

const DW_CLIENT_SEEDS: DwClientSeed[] = [
  {
    brandId: 'brand-naos',
    brandName: 'NAOS México (Bioderma)',
    dwDatabase: 'retail_media_dw (naos)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'MELI-MLM3439496775',
    heroProductName: 'Bioderma Sensibio Gel Moussant Micelar',
    heroImage: 'https://m.media-amazon.com/images/I/614QmauZW8L.jpg',
    topCampaignName: 'AON_DCA_Bio (MELI-711)',
    topCampaignSpend: 163251,
    topCampaignSales: 555574,
    topCampaignSource: 'MELI',
    topCreativeName: 'Retargeting_DCA • Bioderma Sensibio',
    topCreativeSource: 'DSP_AMZ',
    topSearchTerm: 'bioderma sensibio gel moussant micelar',
    channels: [
      { source: 'MELI', label: 'Mercado Libre (MELI-711 MLM Bioderma)', spend: 743925, sales: 3091123, impressions: 31411775, clicks: 63925, conversions: 5610, campaigns: 33 },
      { source: 'AMS_AMZ', label: 'Amazon Ads (NAOS México AMS)', spend: 0, sales: 0, impressions: 0, clicks: 0, conversions: 0, campaigns: 40 }
    ],
    blendedTacos: 9.4,
    creativeHealthScore: 87
  },
  {
    brandId: 'brand-mga',
    brandName: 'MGA Entertainment México',
    dwDatabase: 'retail_media_dw (mga)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B006HC9VZ0',
    heroProductName: 'Bratz Neon Runway & L.O.L. Surprise! Tweens',
    heroImage: 'https://m.media-amazon.com/images/I/81ZJpk11aTL.jpg',
    topCampaignName: 'MGA-Bratz-VIS-PADS',
    topCampaignSpend: 177925,
    topCampaignSales: 659520,
    topCampaignSource: 'MELI',
    topCreativeName: 'LittleTikes • Video & Display Suite',
    topCreativeSource: 'DSP_AMZ',
    topSearchTerm: 'bratz muneca coleccionista lol surprise',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (MGA ENTERTAINMENT MEXICO)', spend: 325889, sales: 5955414, impressions: 18008290, clicks: 160006, conversions: 12226, campaigns: 106 },
      { source: 'MELI', label: 'Mercado Libre (MLM_MGAE MELI-916)', spend: 1300089, sales: 4479274, impressions: 168879957, clicks: 287201, conversions: 5929, campaigns: 55 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (MGA MX)', spend: 215744, sales: 1192879, impressions: 9513540, clicks: 20409, conversions: 2827, campaigns: 5 }
    ],
    blendedTacos: 7.8,
    creativeHealthScore: 93
  },
  {
    brandId: 'brand-bio',
    brandName: 'Biologic Group (Tree Hut & Water Wipes)',
    dwDatabase: 'retail_media_dw (bio)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B007DGRT3K',
    heroProductName: 'Tree Hut Tropical Mango Shea Sugar Scrub',
    heroImage: 'https://m.media-amazon.com/images/I/61Ra-FXLexL.jpg',
    topCampaignName: 'Tree Hut_PYW_AON_2026_CONV_AMZ_REC',
    topCampaignSpend: 44778,
    topCampaignSales: 491786,
    topCampaignSource: 'DSP_AMZ',
    topCreativeName: 'WW_RECs_AON_2026_B0GR1STFRB',
    topCreativeSource: 'DSP_AMZ',
    topSearchTerm: 'tree hut shea sugar scrub waterwipes',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Biologic Group S.A de C.V.)', spend: 479154, sales: 3704578, impressions: 8976394, clicks: 101863, conversions: 14922, campaigns: 162 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Tree Hut / Water Wipes)', spend: 153778, sales: 1743655, impressions: 11002574, clicks: 24154, conversions: 6448, campaigns: 8 }
    ],
    blendedTacos: 7.4,
    creativeHealthScore: 91
  },
  {
    brandId: 'brand-chicco',
    brandName: 'Chicco México (Artsana)',
    dwDatabase: 'retail_media_dw (chicco)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B09TDTR3NG',
    heroProductName: 'Chicco Carriola Modular Bravo Primo 3 en 1',
    heroImage: 'https://m.media-amazon.com/images/I/61Ip80tavcL.jpg',
    topCampaignName: 'CHICCO_AON_2026_CONV_AMZ_MIX',
    topCampaignSpend: 80045,
    topCampaignSales: 1643314,
    topCampaignSource: 'DSP_AMZ',
    topCreativeName: 'CHICCO_RECs_AON_10_2026_Silla-PollyArmonia',
    topCreativeSource: 'DSP_AMZ',
    topSearchTerm: 'carriola chicco bravo primo autoasiento myfit',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Chicco Mexico 1P/3P)', spend: 222966, sales: 3508855, impressions: 4649957, clicks: 30235, conversions: 1915, campaigns: 132 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Chicco 1P/3P)', spend: 116103, sales: 2015949, impressions: 3494558, clicks: 5147, conversions: 1319, campaigns: 4 }
    ],
    blendedTacos: 5.9,
    creativeHealthScore: 95
  },
  {
    brandId: 'brand-sarelly',
    brandName: 'Sarelly Sarelly (Creativo Lab)',
    dwDatabase: 'retail_media_dw (sarelly)',
    dwLastSync: '2026-11-29 (CDC Live RDS MySQL)',
    heroAsin: 'B0FJVG6WYW',
    heroProductName: 'SARELLY Máscara Volume Horse & Long Cow Lashes',
    heroImage: 'https://m.media-amazon.com/images/I/61EEiV2B-rL.jpg',
    topCampaignName: 'SarellySarelly_AON_2026_CONV_AMZ_REC',
    topCampaignSpend: 185608,
    topCampaignSales: 1108119,
    topCampaignSource: 'DSP_AMZ',
    topSearchTerm: 'sarelly mascara de pestanas waterproof',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Sarelly MX)', spend: 255683, sales: 1524695, impressions: 8920384, clicks: 68082, conversions: 4805, campaigns: 57 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (SARELLY SARELLY)', spend: 219902, sales: 1314769, impressions: 4877951, clicks: 12078, conversions: 3991, campaigns: 3 }
    ],
    blendedTacos: 10.2,
    creativeHealthScore: 88
  },
  {
    brandId: 'brand-bachoco',
    brandName: 'Bachoco (Campi Alimentos)',
    dwDatabase: 'retail_media_dw (bachoco)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B01G8AOBKK',
    heroProductName: 'CanPro CAMPI Croquetas Perro Adulto 25kg',
    heroImage: 'https://m.media-amazon.com/images/I/71ER0mM2arL.jpg',
    topCampaignName: 'STV_Video_PureNutrition-y-Marca_AWA_2026',
    topCampaignSpend: 68252,
    topCampaignSales: 310966,
    topCampaignSource: 'MELI',
    topCreativeName: 'BrandAds_Campi_Automatic_10_2026',
    topCreativeSource: 'MELI',
    topSearchTerm: 'croquetas campi 25kg patas de pollo bachoco',
    channels: [
      { source: 'MELI', label: 'Mercado Libre (MLM Bachoco MELI-349607)', spend: 361780, sales: 1295397, impressions: 14079339, clicks: 26325, conversions: 2462, campaigns: 26 },
      { source: 'AMS_AMZ', label: 'Amazon Ads (Campi Alimentos)', spend: 14655, sales: 17023, impressions: 143917, clicks: 744, conversions: 48, campaigns: 8 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (CAMPI)', spend: 10288, sales: 1460, impressions: 426839, clicks: 681, conversions: 6, campaigns: 1 }
    ],
    blendedTacos: 9.1,
    creativeHealthScore: 83
  },
  {
    brandId: 'brand-nintendo',
    brandName: 'Nintendo LATAM (Latamel)',
    dwDatabase: 'retail_media_dw (nintendo MX)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B0BJSYZG2X',
    heroProductName: 'Super Mario Party™ Jamboree + Switch OLED',
    heroImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'HS_Nintendo_Black_nov_26 (MX)',
    topCampaignSpend: 215400,
    topCampaignSales: 3890000,
    topCampaignSource: 'MELI',
    topSearchTerm: 'nintendo switch oled super mario party jamboree',
    channels: [
      { source: 'MELI', label: 'Mercado Libre MX (Latamel MELI-472192)', spend: 411752, sales: 6842000, impressions: 19733478, clicks: 90687, conversions: 3420, campaigns: 38 },
      { source: 'AMS_AMZ', label: 'Amazon Ads (Latamel Distribuidora)', spend: 43154, sales: 1157737, impressions: 5025789, clicks: 42327, conversions: 1377, campaigns: 31 },
      { source: 'DSP_AMZ', label: 'Amazon DSP MX (Nintendo)', spend: 69368, sales: 1383204, impressions: 6362418, clicks: 26239, conversions: 1538, campaigns: 9 }
    ],
    blendedTacos: 5.5,
    creativeHealthScore: 96
  },
  {
    brandId: 'brand-littmann',
    brandName: 'Littmann (3M México)',
    dwDatabase: 'retail_media_dw (littmann)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B000F4OYEE',
    heroProductName: '3M Littmann Estetoscopio Master Cardiology',
    heroImage: 'https://m.media-amazon.com/images/I/61F3AwVg-tL.jpg',
    topCampaignName: 'MG | SP | M | KW | Branded | Littmann | Classic III',
    topCampaignSpend: 82396,
    topCampaignSales: 1944741,
    topCampaignSource: 'AMS_AMZ',
    topCreativeName: 'Littmann_RecPersonalizado_CardiologyIV',
    topCreativeSource: 'DSP_AMZ',
    topSearchTerm: 'estetoscopio littmann classic iii cardiology iv',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (3M Mexico AMS)', spend: 193163, sales: 4179011, impressions: 3020229, clicks: 35054, conversions: 1835, campaigns: 85 },
      { source: 'MELI', label: 'Mercado Libre (MLM_3M_Littman)', spend: 102872, sales: 853388, impressions: 524041, clicks: 6484, conversions: 337, campaigns: 3 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Littmann)', spend: 88776, sales: 432154, impressions: 1922314, clicks: 8283, conversions: 182, campaigns: 3 }
    ],
    blendedTacos: 6.4,
    creativeHealthScore: 94
  },
  {
    brandId: 'brand-bose',
    brandName: 'Bose México',
    dwDatabase: 'retail_media_dw (bose)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B0D6W8GSL3',
    heroProductName: 'Bose SoundLink Flex & QuietComfort Wireless',
    heroImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'BOSE_Wearables_AON_2026_CONV_AMZ_MIX',
    topCampaignSpend: 91830,
    topCampaignSales: 5140221,
    topCampaignSource: 'DSP_AMZ',
    topSearchTerm: 'bose quietcomfort audifonos bocina soundlink',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Bose AMS)', spend: 101214, sales: 2664685, impressions: 787257, clicks: 9727, conversions: 748, campaigns: 48 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (BOSE MX)', spend: 129563, sales: 5488005, impressions: 3955426, clicks: 11358, conversions: 1593, campaigns: 7 }
    ],
    blendedTacos: 4.8,
    creativeHealthScore: 97
  },
  {
    brandId: 'brand-duracell',
    brandName: 'Duracell México',
    dwDatabase: 'retail_media_dw (duracell)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B010DPDLKC',
    heroProductName: 'Duracell Copper Pilas Alcalinas Multipack',
    heroImage: 'https://images.unsplash.com/photo-1619641805634-98e82914084c?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'Duracell_Influencers PV & AMS TopTerms',
    topCampaignSpend: 112227,
    topCampaignSales: 498000,
    topCampaignSource: 'AMS_AMZ',
    topSearchTerm: 'pilas duracell aa aaa multipack amazon',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Ddi Batteries Mexico)', spend: 286219, sales: 1264745, impressions: 964514, clicks: 15140, conversions: 4521, campaigns: 134 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Duracell)', spend: 237541, sales: 1111906, impressions: 8376221, clicks: 19323, conversions: 4724, campaigns: 5 }
    ],
    blendedTacos: 11.2,
    creativeHealthScore: 84
  },
  {
    brandId: 'brand-beckmann',
    brandName: 'Dr. Beckmann (Bekax)',
    dwDatabase: 'retail_media_dw (beckmann)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B084H5H7V4',
    heroProductName: 'Dr. Beckmann Súper Blanco & Limpia Lavadoras',
    heroImage: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'Dr Beckmann_AON_2026_CONV_AMZ_MIX',
    topCampaignSpend: 13631,
    topCampaignSales: 275502,
    topCampaignSource: 'DSP_AMZ',
    topSearchTerm: 'dr beckmann limpia lavadoras blanqueador',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (Corporacion Bekax)', spend: 53595, sales: 265341, impressions: 670171, clicks: 9412, conversions: 2683, campaigns: 33 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Dr Beckmann)', spend: 13631, sales: 275502, impressions: 485942, clicks: 452, conversions: 2800, campaigns: 2 },
      { source: 'MELI', label: 'Mercado Libre (BEKAX CORPORACION)', spend: 15669, sales: 105817, impressions: 1258553, clicks: 5108, conversions: 526, campaigns: 8 }
    ],
    blendedTacos: 8.6,
    creativeHealthScore: 90
  },
  {
    brandId: 'brand-luckyly',
    brandName: 'Luckyly México',
    dwDatabase: 'retail_media_dw (luckyly)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B0CGQ5G3SV',
    heroProductName: 'LuckyLy Termo Inoxidable & Taza Regalo 500ml',
    heroImage: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'Luckyly_AON_2026_CONV_AMZ_REC',
    topCampaignSpend: 17425,
    topCampaignSales: 215232,
    topCampaignSource: 'DSP_AMZ',
    topSearchTerm: 'termo luckyly acero inoxidable tazas regalo',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (LuckyLy)', spend: 100631, sales: 394214, impressions: 13925219, clicks: 60935, conversions: 937, campaigns: 437 },
      { source: 'MELI', label: 'Mercado Libre (TS_LuckyLy MELI-3354)', spend: 67977, sales: 236874, impressions: 11178933, clicks: 24917, conversions: 355, campaigns: 31 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Luckyly / Luckman)', spend: 24930, sales: 251808, impressions: 1066387, clicks: 3738, conversions: 593, campaigns: 3 }
    ],
    blendedTacos: 10.9,
    creativeHealthScore: 86
  },
  {
    brandId: 'brand-msa',
    brandName: 'MSA de México (Safety)',
    dwDatabase: 'retail_media_dw (msa)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'MELI-MLM4196860050',
    heroProductName: 'Casco Seguridad MSA V-Gard H1 + Barbiquejo',
    heroImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'MSA-Security-REN-PADS',
    topCampaignSpend: 1326,
    topCampaignSales: 19566,
    topCampaignSource: 'MELI',
    topSearchTerm: 'casco seguridad msa v-gard h1 barbiquejo',
    channels: [
      { source: 'MELI', label: 'Mercado Libre (MSA de Mexico MELI-1176559)', spend: 4535, sales: 67497, impressions: 349463, clicks: 1067, conversions: 97, campaigns: 7 }
    ],
    blendedTacos: 5.2,
    creativeHealthScore: 91
  },
  {
    brandId: 'brand-vasconia',
    brandName: 'Grupo Vasconia (Ekco & Presto)',
    dwDatabase: 'retail_media_dw (vasconia)',
    dwLastSync: '2026-11-30 (CDC Live RDS MySQL)',
    heroAsin: 'B0C1PS9XCZ',
    heroProductName: 'Vasconia Batería Urban 11 Pzas + Ekco Olla Express',
    heroImage: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'Ekco_OllaExpress_AON_2026_CONV_AMZ_REC',
    topCampaignSpend: 14147,
    topCampaignSales: 176181,
    topCampaignSource: 'DSP_AMZ',
    topSearchTerm: 'bateria cocina vasconia olla express ekco',
    channels: [
      { source: 'DSP_AMZ', label: 'Amazon DSP (Presto / Vasconia / Ekco)', spend: 93536, sales: 674532, impressions: 5423634, clicks: 18956, conversions: 915, campaigns: 10 }
    ],
    blendedTacos: 8.8,
    creativeHealthScore: 89
  },
  {
    brandId: 'brand-3m',
    name_ignore: undefined,
    brandName: '3M MX (Scotch-Brite / Post-it / Command)',
    dwDatabase: 'retail_media_dw (3m_mx)',
    dwLastSync: '2026-11-30 (RDS Multi-División MX)',
    heroAsin: 'B07519X42Q',
    heroProductName: '3M Command Tiras + Scotch-Brite Cero Rayaduras',
    heroImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
    topCampaignName: '3M_MX_Consumer_Command_ScotchBrite_AON',
    topCampaignSpend: 98400,
    topCampaignSales: 688800,
    topCampaignSource: 'AMS_AMZ',
    topSearchTerm: 'tiras command 3m scotch brite cero rayas',
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (3M Divisiones MX)', spend: 145000, sales: 986000, impressions: 4200000, clicks: 38500, conversions: 2890, campaigns: 42 },
      { source: 'DSP_AMZ', label: 'Amazon DSP (Command & Post-it)', spend: 68000, sales: 442000, impressions: 3100000, clicks: 12400, conversions: 1120, campaigns: 6 },
      { source: 'MELI', label: 'Mercado Libre (3M Oficial MX)', spend: 42000, sales: 268800, impressions: 2800000, clicks: 14200, conversions: 780, campaigns: 12 }
    ],
    blendedTacos: 8.1,
    creativeHealthScore: 90
  } as DwClientSeed & { name_ignore?: undefined },
  {
    brandId: 'brand-roku',
    brandName: 'Roku LATAM',
    dwDatabase: 'Postgres Amazon-Ads (meli_campaigns)',
    dwLastSync: '2026-11-30 (PostgreSQL data-macarta)',
    heroAsin: 'MELI-2093',
    heroProductName: 'Roku Streaming Stick 4K & Express Full HD',
    heroImage: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80',
    topCampaignName: 'ROKU_MX_AR_CL_CO_ProductAds_AON',
    topCampaignSpend: 124500,
    topCampaignSales: 796800,
    topCampaignSource: 'MELI',
    topSearchTerm: 'roku streaming stick 4k express mercado libre',
    channels: [
      { source: 'MELI', label: 'Mercado Libre LATAM (MX, AR, CL, CO)', spend: 186000, sales: 1190400, impressions: 8450000, clicks: 41200, conversions: 1480, campaigns: 16 }
    ],
    blendedTacos: 7.9,
    creativeHealthScore: 89
  }
];

export const DEFAULT_ANALYTICS: Record<string, BrandAnalyticsData> = Object.fromEntries(
  DW_CLIENT_SEEDS.map(seed => [seed.brandId, buildBrandAnalytics(seed)])
);

export function generateDefaultAnalyticsForBrand(brand: any): BrandAnalyticsData {
  if (DEFAULT_ANALYTICS[brand.id]) {
    return DEFAULT_ANALYTICS[brand.id];
  }
  const prod = brand.products?.[0];
  return buildBrandAnalytics({
    brandId: brand.id,
    brandName: brand.name || 'Cliente Retail Media',
    dwDatabase: `retail_media_dw (${brand.id.replace('brand-', '')})`,
    dwLastSync: 'Hoy, sincronización automática',
    heroAsin: prod?.asin || prod?.mlaId || 'B0RETAILMX',
    heroProductName: prod?.name || 'Producto Estrella',
    heroImage: prod?.heroImage || 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    topCampaignName: `${(brand.name || 'BRAND').split(' ')[0].toUpperCase()}_AON_RETAIL_2026`,
    topCampaignSpend: 42000,
    topCampaignSales: 231000,
    topCampaignSource: 'AMS_AMZ',
    topSearchTerm: prod?.topConvertingSearchTerms?.[0] || `${(brand.name || 'producto').toLowerCase()} tienda oficial`,
    channels: [
      { source: 'AMS_AMZ', label: 'Amazon Ads (AMS_AMZ)', spend: 112000, sales: 616000, impressions: 2800000, clicks: 28000, conversions: 1850, campaigns: 14 },
      { source: 'MELI', label: 'Mercado Libre Ads (MELI)', spend: 48000, sales: 249600, impressions: 1950000, clicks: 15400, conversions: 640, campaigns: 6 }
    ],
    blendedTacos: 8.5,
    creativeHealthScore: 86
  });
}

const STORAGE_KEY = 'gemini_creative_analytics_v3_all_clients';

export const loadStoredAnalytics = (): Record<string, BrandAnalyticsData> => {
  if (typeof window === 'undefined') return DEFAULT_ANALYTICS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ANALYTICS;
    const parsed = JSON.parse(raw);
    return { ...parsed, ...DEFAULT_ANALYTICS };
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
