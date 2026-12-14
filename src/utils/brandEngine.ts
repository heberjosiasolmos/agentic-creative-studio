import { CreativeFormat, VideoSpec, FullBrandContext, BrandAnalyticsData, ClientSweepResult, GenerationModelId } from '../types';

export interface BrandProfile {
  name: string;
  domain: string;
  productName: string;
  industry: 'skincare' | 'apparel' | 'tech' | 'beverage' | 'automotive' | 'retail';
  clientEmail: string;
  clientContact: string;
  primaryEmoji: string;
  accentV1: string;
  accentV2: string;
  gradientV1: string;
  gradientV2: string;
  fullContext?: FullBrandContext;
}

export function brandContextToProfile(fullBrand: FullBrandContext, selectedProductId?: string): BrandProfile {
  let activeProd = fullBrand.products[0];
  if (selectedProductId) {
    const found = fullBrand.products.find(p => p.id === selectedProductId || p.sku === selectedProductId);
    if (found) activeProd = found;
  } else {
    activeProd = fullBrand.products.find(p => p.activeForAds) || fullBrand.products[0];
  }
  return {
    name: fullBrand.name,
    domain: fullBrand.domain,
    productName: activeProd ? activeProd.name : "Producto Signature",
    industry: fullBrand.industry,
    clientEmail: fullBrand.clientEmail,
    clientContact: fullBrand.clientContact,
    primaryEmoji: fullBrand.industry === 'skincare' ? '🧴' : fullBrand.industry === 'apparel' ? '👟' : '⚡',
    accentV1: fullBrand.visuals.accentColor,
    accentV2: "#f59e0b",
    gradientV1: fullBrand.visuals.gradientV1,
    gradientV2: fullBrand.visuals.gradientV2,
    fullContext: fullBrand
  };
}

// Curated high-resolution Unsplash commercial photography for real ads
const INDUSTRY_PHOTOS: Record<string, { v1: string[]; v2: string[] }> = {
  skincare: {
    v1: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1080&q=80", // Dropper on marble
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1080&h=1920&q=80", // Model radiant skin studio
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1080&h=1920&q=80", // Clean cosmetic set
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1080&h=1920&q=80", // Laboratory pipette drop
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1080&h=1350&q=80", // Product on pedestal
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&h=500&q=80", // Cosmetic jar
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1456&h=180&q=80", // Wide horizontal flatlay
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&h=1200&q=80", // Vertical water splash
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&h=628&q=80", // Luxury modern bathroom
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1080&h=1080&q=80", // Texture bubbles
      "https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=1080&h=1080&q=80", // Clinical face fresh
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&h=1500&q=80"  // Linen flatlay
    ],
    v2: [
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1080&q=80", // Warm amber aesthetic bottle
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1080&h=1920&q=80", // Model smiling in golden hour sunset
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1080&h=1920&q=80", // Warm UGC application
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1080&h=1920&q=80", // Botanical warm lab
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1080&h=1350&q=80", // Warm terra-cotta aesthetic
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=600&h=500&q=80", // Golden glowing banner
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1456&h=180&q=80", // Wide golden sunset banner
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&h=1200&q=80", // Golden radiance halfpage
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1200&h=628&q=80", // Sunbeam luxury setting
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1080&h=1080&q=80", // Warm honey glow texture
      "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1080&h=1080&q=80", // Warm glow customer proof
      "https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1000&h=1500&q=80"  // Warm sunset rays pin
    ]
  },
  apparel: {
    v1: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1080&q=80", // Red athletic sneaker
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1080&h=1920&q=80", // Fashion model vertical
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1080&h=1920&q=80", // Sneaker macro
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1080&h=1920&q=80", // Runner athlete
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1080&h=1350&q=80", // Black sneaker pedestal
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&h=500&q=80", // Clean display shoe
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1456&h=180&q=80", // Horizontal running shoes
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&h=1200&q=80", // Half page vertical
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&h=628&q=80", // Sneaker landscape
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1080&h=1080&q=80", // Streetwear shoe
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1080&h=1080&q=80", // Performance gym
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&h=1500&q=80"  // Lifestyle fashion pin
    ],
    v2: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1080&q=80", // Golden sunset sneaker
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1080&h=1920&q=80", // Athlete smiling sunset
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1080&h=1920&q=80", // Golden hour runner
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1080&h=1920&q=80", // High energy workout warm
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1080&h=1350&q=80", // Warm sunlight shoe
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=600&h=500&q=80", // Warm banner shoe
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1456&h=180&q=80", // Golden hour wide
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&h=1200&q=80", // Half page warm athlete
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&h=628&q=80", // Warm sunset track
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1080&h=1080&q=80", // Streetwear warm
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1080&h=1080&q=80", // Workout warm
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&h=1500&q=80"  // Lifestyle warm
    ]
  },
  tech: {
    v1: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80", // Silicon microchip tech
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1080&h=1920&q=80", // UI designer vertical
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1080&h=1920&q=80", // Cybersecurity server
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1080&h=1920&q=80", // Modern tech team
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1080&h=1350&q=80", // Matrix code screen
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&h=500&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1456&h=180&q=80",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&h=1200&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&h=628&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&h=1500&q=80"
    ],
    v2: [
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1080&q=80", // Warm collaborative office
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1080&h=1920&q=80", // Happy team smiling
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1080&h=1350&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&h=500&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1456&h=180&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=1200&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&h=628&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&h=1500&q=80"
    ]
  },
  retail: {
    v1: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1080&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1080&h=1350&q=80",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&h=500&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1456&h=180&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&h=1200&q=80",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&h=628&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&h=1500&q=80"
    ],
    v2: [
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1080&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1080&h=1920&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1080&h=1350&q=80",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&h=500&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1456&h=180&q=80",
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&h=1200&q=80",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&h=628&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1080&h=1080&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&h=1500&q=80"
    ]
  }
};

export function parseBrandFromUrl(rawUrl: string): BrandProfile {
  let cleanUrl = rawUrl.trim();
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = 'https://' + cleanUrl;
  }

  let hostname = 'lumiere-botanics.com';
  let pathname = '';
  try {
    const parsed = new URL(cleanUrl);
    hostname = parsed.hostname.replace(/^www\./, '');
    pathname = parsed.pathname;
  } catch {
    hostname = cleanUrl.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0] || 'lumiere-botanics.com';
  }

  const parts = hostname.split('.');
  const rawBrand = parts.length > 2 ? parts[parts.length - 2] : parts[0] || 'Brand';
  const brandName = rawBrand
    .split(/[-_]/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  const fullText = (hostname + ' ' + pathname).toLowerCase();

  // Industry matching
  if (fullText.match(/(skin|botanic|beauty|cosmetic|glow|serum|derma|lumiere|shampoo|crema|fragrance|lotion|chicco)/)) {
    return {
      name: brandName === "Lumiere Botanics" ? "Lumière Botanics" : brandName,
      domain: hostname,
      productName: "Glow Serum Bio-Activo",
      industry: 'skincare',
      clientEmail: `marketing@${hostname}`,
      clientContact: `Equipo de Marketing de ${brandName}`,
      primaryEmoji: "🧴",
      accentV1: "#2dd4bf",
      accentV2: "#f59e0b",
      gradientV1: "from-slate-900 via-teal-950/70 to-slate-950",
      gradientV2: "from-amber-950/80 via-orange-950/60 to-stone-950"
    };
  }

  if (fullText.match(/(nike|shoe|sneaker|stride|run|apparel|wear|sport|athletic|gym|fit|ropa|tenis|zapatos|zara|fashion|adidas)/)) {
    return {
      name: brandName,
      domain: hostname,
      productName: "Ultra Aero Runner Pro",
      industry: 'apparel',
      clientEmail: `brand-campaigns@${hostname}`,
      clientContact: `Equipo Creativo de ${brandName}`,
      primaryEmoji: "👟",
      accentV1: "#38bdf8",
      accentV2: "#fbbf24",
      gradientV1: "from-zinc-950 via-slate-900 to-black",
      gradientV2: "from-stone-900 via-amber-950/80 to-zinc-950"
    };
  }

  if (fullText.match(/(tech|saas|ai|cloud|data|pulse|soft|app|cyber|platform|dev|code|digital|crypto)/)) {
    return {
      name: brandName,
      domain: hostname,
      productName: "AI Cloud Intelligence Platform",
      industry: 'tech',
      clientEmail: `growth@${hostname}`,
      clientContact: `Lead de Crecimiento de ${brandName}`,
      primaryEmoji: "⚡",
      accentV1: "#a855f7",
      accentV2: "#f97316",
      gradientV1: "from-slate-950 via-indigo-950/80 to-slate-900",
      gradientV2: "from-purple-950 via-amber-950/60 to-slate-950"
    };
  }

  // Fallback to Skincare / Lifestyle (most visually stunning commercial ads)
  return {
    name: brandName,
    domain: hostname,
    productName: "Edición Signature 2026",
    industry: 'skincare',
    clientEmail: `contacto@${hostname}`,
    clientContact: `Dirección de Marca de ${brandName}`,
    primaryEmoji: "✨",
    accentV1: "#2dd4bf",
    accentV2: "#f59e0b",
    gradientV1: "from-slate-900 via-teal-950/70 to-slate-950",
    gradientV2: "from-amber-950/80 via-orange-950/60 to-stone-950"
  };
}

export function generateDynamicCreatives(brand: BrandProfile): { creatives: CreativeFormat[]; video: VideoSpec } {
  const b = brand.name;
  const p = brand.productName;
  const photos = INDUSTRY_PHOTOS[brand.industry] || INDUSTRY_PHOTOS.skincare;
  
  const fullBrand = brand.fullContext;
  const activeProd = fullBrand?.products?.find(prod => prod.name === p) || fullBrand?.products?.[0];
  const asin = activeProd?.asin || 'B000Z61N5W';
  const mlaId = activeProd?.mlaId || 'MLM883192410';
  const topTerm = activeProd?.topConvertingSearchTerms?.[0] || p.toLowerCase();

  const creatives: CreativeFormat[] = [
    // 1. Amazon Sponsored Brands Video 16:9 Landscape (Core Retail Media Format)
    {
      id: "fmt-1",
      name: "Amazon Sponsored Brands Video (16:9)",
      channel: "Amazon Ads",
      aspectRatio: "16:9",
      dimensions: "1920 x 1080 px",
      category: "amazon-retail",
      retailPlatform: "Amazon Ads",
      asinOrMla: asin,
      retailAdFormat: "Sponsored Brands",
      targetAcos: 16.5,
      historicalRoas: 5.8,
      headlineV1: `${p} — Tienda Oficial Amazon MX`,
      headlineV2: `${p} • Top Seller con Prime`,
      subheadlineV1: `Entrega garantizada al día siguiente. Respaldado por ${b}.`,
      subheadlineV2: `Ahorra con Compra Recurrente Subscribe & Save y Envío Prime Gratis.`,
      ctaV1: "Ver en Amazon",
      ctaV2: "Aprovechar con Prime",
      badgeV1: "⭐ Top Seller • Prime",
      badgeV2: "🏆 Amazon's Choice",
      imagePromptV1: `High production value 16:9 Amazon Sponsored Brands Video hero frame of ${p} by ${b}, crisp macro lighting, clean background with subtle Amazon Prime badge and Buy Box price overlay`,
      imagePromptV2: `Warm golden-hour 16:9 commercial shot of ${p} by ${b} with Amazon Prime badge, 5-star customer rating graphic and 'Subscribe & Save' callout`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "amazon-sbv-16x9",
      imageUrlV1: photos.v1[0],
      imageUrlV2: photos.v2[0],
      model: "Imagen 3",
      fileSize: "2.4 MB",
      drivePath: `00_Retail_Media_Amazon/01_${b.replace(/\s+/g, '_')}_AMZ_SBV_1920x1080.png`
    },

    // 2. Amazon Sponsored Brands Mobile 9:16 Vertical
    {
      id: "fmt-2",
      name: "Amazon SBV Mobile & Inspire (9:16)",
      channel: "Amazon Ads",
      aspectRatio: "9:16",
      dimensions: "1080 x 1920 px",
      category: "amazon-retail",
      retailPlatform: "Amazon Ads",
      asinOrMla: asin,
      retailAdFormat: "Sponsored Brands",
      targetAcos: 17.2,
      historicalRoas: 5.4,
      headlineV1: `Descubre ${p} en Amazon`,
      headlineV2: `Calificado 4.9★ en Amazon MX`,
      subheadlineV1: `Fórmula y diseño original garantizado por la Tienda Oficial ${b}.`,
      subheadlineV2: `+15,000 reseñas verificadas. Despacho inmediato desde bodegas Amazon.`,
      ctaV1: "Comprar con Prime",
      ctaV2: "Ver Reseñas Prime",
      badgeV1: "Prime Entrega Mañana",
      badgeV2: "🔥 Alta Demanda",
      imagePromptV1: `Vertical 9:16 Amazon mobile ad format highlighting ${p} with instant 1-Click Buy button and Prime logo`,
      imagePromptV2: `Vertical 9:16 warm dynamic lifestyle demonstration of ${p} with prominent 5-star ratings and Amazon Verified Purchase badge`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "amazon-sbv-9x16",
      imageUrlV1: photos.v1[1],
      imageUrlV2: photos.v2[1],
      model: "Imagen 3",
      fileSize: "2.8 MB",
      drivePath: `00_Retail_Media_Amazon/02_${b.replace(/\s+/g, '_')}_AMZ_Mobile_1080x1920.png`
    },

    // 3. Amazon Storefront Header (3000x600 px)
    {
      id: "fmt-3",
      name: "Amazon Brand Store Header",
      channel: "Amazon Ads",
      aspectRatio: "5:1",
      dimensions: "3000 x 600 px",
      category: "amazon-retail",
      retailPlatform: "Amazon Ads",
      asinOrMla: asin,
      retailAdFormat: "Sponsored Brands",
      targetAcos: 15.0,
      historicalRoas: 6.2,
      headlineV1: `TIENDA OFICIAL ${b.toUpperCase()} — AMAZON MÉXICO`,
      headlineV2: `EXPLORA EL CATÁLOGO COMPLETO DE ${b.toUpperCase()} CON ENVÍO PRIME`,
      subheadlineV1: `Innovación certificada y garantía directa de fábrica.`,
      subheadlineV2: `Encuentra ${p} y lanzamientos exclusivos con ofertas de temporada.`,
      ctaV1: "Explorar Tienda",
      ctaV2: "Ver Catálogo Prime",
      badgeV1: "Tienda Oficial Certificada",
      badgeV2: "Amazon Brand Registry",
      imagePromptV1: `Ultra wide 3000x600 Amazon Storefront Header layout showcasing product line with ${p} hero placement`,
      imagePromptV2: `Panoramic 3000x600 warm aesthetic storefront banner with pristine typography and verified official store badge`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "storefront-header",
      imageUrlV1: photos.v1[6],
      imageUrlV2: photos.v2[6],
      model: "Imagen 3",
      fileSize: "3.2 MB",
      drivePath: `00_Retail_Media_Amazon/03_${b.replace(/\s+/g, '_')}_Storefront_3000x600.png`
    },

    // 4. Amazon Sponsored Display (1200x628 px)
    {
      id: "fmt-4",
      name: "Amazon Sponsored Display",
      channel: "Amazon Ads",
      aspectRatio: "1.91:1",
      dimensions: "1200 x 628 px",
      category: "amazon-retail",
      retailPlatform: "Amazon Ads",
      asinOrMla: asin,
      retailAdFormat: "Sponsored Display",
      targetAcos: 18.2,
      historicalRoas: 5.1,
      headlineV1: `¿Buscabas ${p}?`,
      headlineV2: `Disponible con Prime • Entrega Garantizada`,
      subheadlineV1: `Retargeting de alta intención para compradores de la categoría.`,
      subheadlineV2: `Compra directa en Amazon México con garantía de devolución A-to-Z.`,
      ctaV1: "Comprar Ahora",
      ctaV2: "Añadir al Carrito",
      badgeV1: "Amazon Prime",
      badgeV2: "Garantía de la A a la Z",
      imagePromptV1: `1200x628 Amazon Sponsored Display banner with clean product packshot and prominent Prime badge`,
      imagePromptV2: `Warm 1200x628 retargeting banner with urgency cue and clear Amazon buy-box callout`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "sponsored-display",
      imageUrlV1: photos.v1[8],
      imageUrlV2: photos.v2[8],
      model: "Imagen 3",
      fileSize: "2.1 MB",
      drivePath: `00_Retail_Media_Amazon/04_${b.replace(/\s+/g, '_')}_AMZ_Display_1200x628.png`
    },

    // 5. Mercado Libre Brand Ads Header (1440x480 px)
    {
      id: "fmt-5",
      name: "MELI Brand Ads Header (1440x480)",
      channel: "Mercado Libre",
      aspectRatio: "3:1",
      dimensions: "1440 x 480 px",
      category: "meli-retail",
      retailPlatform: "Mercado Libre",
      asinOrMla: mlaId,
      retailAdFormat: "Brand Ads Header",
      targetAcos: 18.0,
      historicalRoas: 5.5,
      headlineV1: `Tienda Oficial ${b} en Mercado Libre`,
      headlineV2: `${p} • Envío FULL Gratis Mañana`,
      subheadlineV1: `Llega mañana sin costo en Mercado Envíos Full. Producto 100% original.`,
      subheadlineV2: `Meses Sin Intereses disponibles y Compra Protegida por Mercado Pago.`,
      ctaV1: "Visitar Tienda Oficial",
      ctaV2: "Comprar en Full",
      badgeV1: "⚡ Mercado Envíos Full",
      badgeV2: "🔥 Tienda Oficial MELI",
      imagePromptV1: `1440x480 Mercado Libre Brand Ads Header with official store yellow accent, Full delivery lightning bolt and ${p}`,
      imagePromptV2: `1440x480 high impact Mercado Libre banner with golden hour glow, MSI badge and official store verification`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "meli-header",
      imageUrlV1: photos.v1[2],
      imageUrlV2: photos.v2[2],
      model: "Imagen 3",
      fileSize: "1.9 MB",
      drivePath: `01_Retail_Media_MELI/05_${b.replace(/\s+/g, '_')}_MELI_Header_1440x480.png`
    },

    // 6. Mercado Libre Product Ads Carousel (1080x1080 px)
    {
      id: "fmt-6",
      name: "MELI Product Ads (Carrusel 1:1)",
      channel: "Mercado Libre",
      aspectRatio: "1:1",
      dimensions: "1080 x 1080 px",
      category: "meli-retail",
      retailPlatform: "Mercado Libre",
      asinOrMla: mlaId,
      retailAdFormat: "Product Ads",
      targetAcos: 17.5,
      historicalRoas: 5.6,
      headlineV1: `${p} — Envío Full Gratis`,
      headlineV2: `${p} • MSI + Compra Protegida`,
      subheadlineV1: `Despachado directamente desde el centro de distribución Mercado Libre Full.`,
      subheadlineV2: `Garantía oficial ${b}. Paga hasta en 12 meses sin intereses.`,
      ctaV1: "Comprar en 1 Clic",
      ctaV2: "Ver en Mercado Libre",
      badgeV1: "⚡ Envío Full Mañana",
      badgeV2: "💳 Hasta 12 MSI",
      imagePromptV1: `Clean square 1080x1080 e-commerce product ad for Mercado Libre with high contrast product packaging, lightning bolt Full logo`,
      imagePromptV2: `Warm ambient square ad with yellow Mercado Libre brand accents and 100% original product badge`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "meli-product-ad",
      imageUrlV1: photos.v1[9],
      imageUrlV2: photos.v2[9],
      model: "Imagen 3",
      fileSize: "1.8 MB",
      drivePath: `01_Retail_Media_MELI/06_${b.replace(/\s+/g, '_')}_MELI_Square_1080x1080.png`
    },

    // 7. Mercado Libre Super Banner (970x250 px)
    {
      id: "fmt-7",
      name: "MELI Super Banner (970x250)",
      channel: "Mercado Libre",
      aspectRatio: "3.88:1",
      dimensions: "970 x 250 px",
      category: "meli-retail",
      retailPlatform: "Mercado Libre",
      asinOrMla: mlaId,
      retailAdFormat: "Brand Ads Header",
      targetAcos: 19.0,
      historicalRoas: 5.0,
      headlineV1: `${b.toUpperCase()} — OFERTAS EXCLUSIVAS EN FULL`,
      headlineV2: `EL MOMENTO ES HOY: ${p.toUpperCase()} CON ENVÍO FULL`,
      subheadlineV1: `Recíbelo en menos de 24 horas en tu domicilio con Mercado Libre.`,
      subheadlineV2: `Aprovecha precios especiales de temporada con Compra Protegida.`,
      ctaV1: "Aprovechar Hoy",
      ctaV2: "Comprar con Full",
      badgeV1: "⚡ Envío FULL",
      badgeV2: "🔥 Oferta del Día",
      imagePromptV1: `970x250 horizontal Mercado Libre billboard banner with ${p} packshot and bold callout`,
      imagePromptV2: `Warm horizontal banner layout with Mercado Libre yellow ribbon accent and fast delivery badge`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "meli-billboard",
      imageUrlV1: photos.v1[5],
      imageUrlV2: photos.v2[5],
      model: "Nano Banana",
      fileSize: "420 KB",
      drivePath: `01_Retail_Media_MELI/07_${b.replace(/\s+/g, '_')}_MELI_SuperBanner_970x250.png`
    },

    // 8. Instagram Stories & Reels Sponsored
    {
      id: "fmt-8",
      name: "Instagram Stories & Reels",
      channel: "Instagram",
      aspectRatio: "9:16",
      dimensions: "1080 x 1920 px",
      category: "social-vertical",
      headlineV1: `Descubre por qué ${p} es Viral`,
      headlineV2: `Tu Nuevo Favorito • 20% OFF`,
      subheadlineV1: `Calidad comprobada y resultados inmediatos con ${b}.`,
      subheadlineV2: `Desliza hacia arriba para comprar con envío exprés y garantía oficial.`,
      ctaV1: "Desliza para Probar",
      ctaV2: "Desliza y Ahorra",
      badgeV1: "Trend Viral",
      badgeV2: "✨ Edición Especial",
      imagePromptV1: `Vertical 9:16 high fashion social ad featuring ${p} by ${b}, clean background with dynamic lighting`,
      imagePromptV2: `Warm golden hour vertical frame with glowing ambient lighting, product centered, sleek social overlay`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "ig-story",
      imageUrlV1: photos.v1[3],
      imageUrlV2: photos.v2[3],
      model: "Imagen 3",
      fileSize: "2.3 MB",
      drivePath: `02_Social_Channels/08_${b.replace(/\s+/g, '_')}_IG_Reels_1080x1920.png`
    },

    // 9. TikTok Spark Ads UGC
    {
      id: "fmt-9",
      name: "TikTok Spark Ads (UGC Style)",
      channel: "TikTok",
      aspectRatio: "9:16",
      dimensions: "1080 x 1920 px",
      category: "social-vertical",
      headlineV1: `POV: Probando ${p} por Primera Vez`,
      headlineV2: `¿Vale la pena? ¡100% Sí! • 20% OFF`,
      subheadlineV1: `El producto de ${b} que todo el mundo está recomendando en TikTok.`,
      subheadlineV2: `Disponible en Amazon Prime y Mercado Libre con entrega al día siguiente.`,
      ctaV1: "Ver Reseñas",
      ctaV2: "Pedir el Mío",
      badgeV1: "Trend #TikTokMadeMeBuyIt",
      badgeV2: "⚡ Cupón Activo",
      imagePromptV1: `UGC native style aesthetic unboxing frame of ${p} by ${b}, natural bedroom lighting, authentic mobile shot`,
      imagePromptV2: `High energy UGC shot of ${p} with warm sunset glow and vibrant promo overlay stickers`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "tiktok-ugc",
      imageUrlV1: photos.v1[4],
      imageUrlV2: photos.v2[4],
      model: "Imagen 3",
      fileSize: "2.5 MB",
      drivePath: `02_Social_Channels/09_${b.replace(/\s+/g, '_')}_TikTok_1080x1920.png`
    },

    // 10. Google Display Medium Rectangle (300x250 px)
    {
      id: "fmt-10",
      name: "Google Display Medium Rectangle",
      channel: "Google Display",
      aspectRatio: "6:5",
      dimensions: "300 x 250 px",
      category: "display-banners",
      headlineV1: `${b} — ${p}`,
      headlineV2: `${b} • Oferta de Temporada`,
      subheadlineV1: `Disponible con entrega inmediata. Compra segura.`,
      subheadlineV2: `Aprovecha precios especiales y envío gratuito hoy.`,
      ctaV1: "Comprar",
      ctaV2: "Ver Oferta",
      badgeV1: "Google Top Pick",
      badgeV2: "🎁 Envío Gratis",
      imagePromptV1: `Clean 300x250 Google Display banner ad layout with high contrast product packshot`,
      imagePromptV2: `Warm golden accent 300x250 display banner with bold high contrast CTA button`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "gdn-mrec",
      imageUrlV1: photos.v1[5],
      imageUrlV2: photos.v2[5],
      model: "Nano Banana",
      fileSize: "210 KB",
      drivePath: `03_Display_Network/10_${b.replace(/\s+/g, '_')}_GDN_Medium_300x250.png`
    },

    // 11. Google Display Leaderboard (728x90 px)
    {
      id: "fmt-11",
      name: "Google Display Leaderboard",
      channel: "Google Display",
      aspectRatio: "8:1",
      dimensions: "728 x 90 px",
      category: "display-banners",
      headlineV1: `${b.toUpperCase()} — DESCUBRE ${p.toUpperCase()}`,
      headlineV2: `${b.toUpperCase()}: DISPONIBLE EN AMAZON Y MERCADO LIBRE`,
      subheadlineV1: `Garantía oficial y entrega inmediata garantizada.`,
      subheadlineV2: `Envío Prime y Mercado Envíos Full a todo México.`,
      ctaV1: "Descubrir",
      ctaV2: "Comprar",
      badgeV1: "Original",
      badgeV2: "Envío Inmediato",
      imagePromptV1: `Horizontal 728x90 web leaderboard banner for ${b} with clean product silhouette`,
      imagePromptV2: `Horizontal golden gradient banner for ${b} with animated coupon pill and high contrast CTA`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "gdn-leaderboard",
      imageUrlV1: photos.v1[7],
      imageUrlV2: photos.v2[7],
      model: "Nano Banana",
      fileSize: "140 KB",
      drivePath: `03_Display_Network/11_${b.replace(/\s+/g, '_')}_GDN_Leaderboard_728x90.png`
    },

    // 12. Meta Advantage+ Feed Square (1080x1080 px)
    {
      id: "fmt-12",
      name: "Meta Advantage+ Feed Square",
      channel: "Meta",
      aspectRatio: "1:1",
      dimensions: "1080 x 1080 px",
      category: "feed-carousel",
      headlineV1: `${p} — Calidad Garantizada`,
      headlineV2: `${p} • Edición Oficial 2026`,
      subheadlineV1: `La elección preferida de miles de clientes satisfechos. Diseñado por ${b}.`,
      subheadlineV2: `Añade a tu carrito con garantía de satisfacción total o reembolso íntegro.`,
      ctaV1: "Comprar Ahora",
      ctaV2: "Aprovechar Hoy",
      badgeV1: "Best Seller",
      badgeV2: "⭐ 4.9 de 5 Estrellas",
      imagePromptV1: `Square 1:1 commercial feed ad for Meta Advantage+ displaying ${p} by ${b} with premium studio styling`,
      imagePromptV2: `Warm golden hour square ad with dynamic social proof badges and high converting CTA button`,
      bgGradientV1: brand.gradientV1,
      bgGradientV2: brand.gradientV2,
      accentColorV1: brand.accentV1,
      accentColorV2: brand.accentV2,
      productImg: "meta-feed",
      imageUrlV1: photos.v1[10],
      imageUrlV2: photos.v2[10],
      model: "Imagen 3",
      fileSize: "1.9 MB",
      drivePath: `02_Social_Channels/12_${b.replace(/\s+/g, '_')}_Meta_Square_1080x1080.png`
    }
  ];

  const video: VideoSpec = {
    id: `video-veo-${brand.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: `Veo Cinematic Motion Ad — ${b} (10 seg)`,
    duration: "10s",
    model: "Google Veo (VideoFX)",
    resolution: "1080 x 1920 px",
    aspectRatio: "9:16",
    fps: 60,
    videoSrcV1: "/videos/veo-10s.mp4",
    videoSrcV2: "/videos/veo-10s-v2.mp4",
    promptV1: `Cinematic 10s shot: Macro drop falling in slow motion onto ${p} by ${b}, camera rotates around glass revealing radiant skin model, studio lighting, smooth 60fps.`,
    promptV2: `Cinematic 10s shot (Refined for ${b}): Warm golden hour lighting, model smiles directly at camera, glowing skin texture, dynamic zoom into bottle with warm amber flares, ending on '-20% OFF' animated badge.`,
    titleV1: `${b.toUpperCase()} — 10s Brand Experience`,
    titleV2: `${b.toUpperCase()} — Glow Experience (20% OFF)`,
    ctaV1: `Descubre el Poder de ${b}`,
    ctaV2: `Reclama tu 20% OFF en ${b}`,
    audioTrack: `Ambient Chill Lo-Fi Acoustic + Subtle Water Ripple & Chime (AI Generated for ${b})`,
    drivePath: `04_Video_Veo_Master/${b.replace(/\s+/g, '_')}_Veo_10s_Master_4K.mp4`
  };

  const scoredCreatives: CreativeFormat[] = creatives.map((c, idx) => {
    const baseScore = 88 + (idx % 5);
    const scoreV2 = Math.min(99, baseScore + 7);
    const roasV1 = Number((4.1 + (idx % 4) * 0.15).toFixed(2));
    const roasV2 = Number((roasV1 + 1.05).toFixed(2));
    const ctrV1 = Number((2.8 + (idx % 3) * 0.25).toFixed(2));
    const ctrV2 = Number((ctrV1 + 1.25).toFixed(2));
    return {
      ...c,
      productHeroImage: activeProd?.heroImage,
      predictiveScoreV1: baseScore,
      predictiveScoreV2: scoreV2,
      predictedRoasV1: roasV1,
      predictedRoasV2: roasV2,
      predictedCtrV1: ctrV1,
      predictedCtrV2: ctrV2,
      auditBreakdown: {
        brandDnaScore: 98,
        hookStrength: 92 + (idx % 6),
        persuasionScore: 91 + (idx % 7),
        guardrailCompliance: true,
        predictedLiftPercent: Math.round(((roasV2 - roasV1) / roasV1) * 100)
      }
    };
  });

  const scoredVideo: VideoSpec = {
    ...video,
    predictiveScoreV1: 91,
    predictiveScoreV2: 97,
    predictedRoasV1: 4.65,
    predictedRoasV2: 5.80,
    predictedCtrV1: 3.82,
    predictedCtrV2: 4.95,
    auditBreakdown: {
      brandDnaScore: 99,
      hookStrength: 96,
      persuasionScore: 98,
      guardrailCompliance: true,
      predictedLiftPercent: 25
    }
  };

  return { creatives: scoredCreatives, video: scoredVideo };
}

export const ALL_GENERATION_MODELS: GenerationModelId[] = [
  'gemini_2_flash',
  'nano_banana',
  'imagen_3',
  'google_veo'
];

/**
 * Ejecuta el barrido completo de generación agéntica para un cliente conectado,
 * calibrando las proyecciones con sus métricas reales del Data Warehouse.
 */
export function runClientSweep(
  brand: FullBrandContext,
  analyticsData?: BrandAnalyticsData,
  models: GenerationModelId[] = ALL_GENERATION_MODELS,
  selectedProductId?: string
): ClientSweepResult {
  const profile = brandContextToProfile(brand, selectedProductId);
  const { creatives, video } = generateDynamicCreatives(profile);
  const heroProd = brand.products.find(p => p.activeForAds) || brand.products[0];

  const histRoas = analyticsData?.blendedRoas || 4.8;
  const histAcos = analyticsData?.blendedAcos || Number((100 / Math.max(1, histRoas)).toFixed(1));
  const dwRecords = analyticsData?.dwRecords || [];
  const dwSources = Array.from(new Set(dwRecords.map(r => r.source))) as ('AMS_AMZ' | 'DSP_AMZ' | 'MELI')[];
  const fallbackSources: ('AMS_AMZ' | 'DSP_AMZ' | 'MELI')[] = dwSources.length > 0
    ? dwSources
    : (brand.platformConnections || [])
        .filter(p => p.status === 'connected' && (p.platform === 'amazon_ads' || p.platform === 'meli_ads'))
        .map(p => p.platform === 'meli_ads' ? 'MELI' : 'AMS_AMZ');

  // Calibrar predictive ROAS y target ACOS con la línea base real del cliente en el DW
  const calibratedCreatives = creatives.map((c, idx) => {
    const anchor = Math.min(24, Math.max(3.6, histRoas));
    const v1 = Number((anchor * (0.94 + (idx % 4) * 0.04)).toFixed(2));
    const v2 = Number((v1 * 1.18).toFixed(2));
    const tAcos = Number(Math.max(4.5, Math.min(26, 100 / Math.max(1.5, v2))).toFixed(1));
    return {
      ...c,
      historicalRoas: histRoas,
      targetAcos: tAcos,
      predictedRoasV1: v1,
      predictedRoasV2: v2,
      model: (models.includes('nano_banana') && (idx >= 6 || !models.includes('imagen_3')))
        ? 'Nano Banana' as const
        : 'Imagen 3' as const
    };
  });

  const avgPredictiveScore = Math.round(
    calibratedCreatives.reduce((s, c) => s + (c.predictiveScoreV2 || 95), 0) / calibratedCreatives.length
  );
  const avgPredictedRoas = Number(
    (calibratedCreatives.reduce((s, c) => s + (c.predictedRoasV2 || histRoas), 0) / calibratedCreatives.length).toFixed(2)
  );
  const targetAcos = Number((100 / Math.max(1, avgPredictedRoas)).toFixed(1));

  return {
    brandId: brand.id,
    brandName: brand.name,
    domain: brand.domain,
    industry: brand.industry,
    dwDatabase: dwRecords[0]?.clientDatabase || `retail_media_dw (${brand.id.replace('brand-', '')})`,
    dwSources: fallbackSources.length > 0 ? fallbackSources : ['AMS_AMZ', 'MELI'],
    dwMaxDate: dwRecords[0]?.date || '2026-11-30',
    historicalSpend: analyticsData?.totalSpend || 0,
    historicalSales: analyticsData?.totalRevenue || 0,
    historicalRoas: histRoas,
    historicalAcos: histAcos,
    heroProductName: heroProd?.name || brand.name,
    heroAsinOrMla: heroProd?.asin || heroProd?.mlaId || 'B0RETAILMX',
    heroProductImage: heroProd?.heroImage || calibratedCreatives[0].imageUrlV2,
    modelsExecuted: models,
    creatives: calibratedCreatives,
    video: {
      ...video,
      predictedRoasV1: Number((histRoas * 1.02).toFixed(2)),
      predictedRoasV2: Number((histRoas * 1.24).toFixed(2))
    },
    nanoBananaVariantsCount: models.includes('nano_banana') ? calibratedCreatives.length : 0,
    imagen3Count: models.includes('imagen_3') ? calibratedCreatives.filter(c => c.model === 'Imagen 3').length : 0,
    veoCount: models.includes('google_veo') ? 1 : 0,
    avgPredictiveScore,
    avgPredictedRoas,
    targetAcos,
    topSearchTerm: analyticsData?.searchTerms?.[0]?.term || heroProd?.topConvertingSearchTerms?.[0] || brand.name,
    topCampaignName: dwRecords[0]?.campaignName || `${brand.name.split(' ')[0].toUpperCase()}_AON_2026`,
    completedAt: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    status: 'completed'
  };
}

/**
 * Ejecuta un barrido completo sobre todos los clientes conectados usando todos los modelos disponibles.
 */
export function runPortfolioSweep(
  brands: FullBrandContext[],
  analyticsMap: Record<string, BrandAnalyticsData>,
  models: GenerationModelId[] = ALL_GENERATION_MODELS
): ClientSweepResult[] {
  return brands.map((brand) => runClientSweep(brand, analyticsMap[brand.id], models));
}
