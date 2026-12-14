import React, { useState, useMemo } from 'react';
import {
  FullBrandContext,
  BrandAnalyticsData,
  ClientSweepResult,
  CreativeFormat,
  GenerationModelId
} from '../types';
import { ALL_GENERATION_MODELS, runClientSweep } from '../utils/brandEngine';
import {
  Zap,
  Sparkles,
  Layers,
  Film,
  Database,
  CheckCircle2,
  Play,
  Search,
  Filter,
  ArrowRight,
  Eye,
  TrendingUp,
  Target,
  Cpu,
  Clock,
  RefreshCw,
  UserCheck
} from 'lucide-react';

interface PortfolioSweepProps {
  brands: FullBrandContext[];
  analyticsMap: Record<string, BrandAnalyticsData>;
  sweepResults: ClientSweepResult[];
  onUpdateSweepResults: (results: ClientSweepResult[]) => void;
  onOpenClientInStudio: (brandId: string, versionMode?: 'v1' | 'v2') => void;
  onInspectCreative: (creative: CreativeFormat, brandId: string, versionMode?: 'v1' | 'v2') => void;
  onSendToApproval: (brandId: string) => void;
}

const MODEL_META: Record<GenerationModelId, { label: string; short: string; color: string; desc: string }> = {
  nano_banana: {
    label: 'Nano Banana',
    short: 'Nano Banana',
    color: 'amber',
    desc: 'Variantes rápidas v2, badges Prime/Full, promo y banners Display'
  },
  imagen_3: {
    label: 'Imagen 3',
    short: 'Imagen 3',
    color: 'purple',
    desc: 'Síntesis fotorrealista para Amazon SBV, Storefront y MELI Brand Ads'
  },
  gemini_2_flash: {
    label: 'Gemini 2.0 Flash',
    short: 'Gemini 2.0',
    color: 'blue',
    desc: 'Grounding DW, minería de search terms, copywriting y Guardrails QA'
  },
  google_veo: {
    label: 'Google Veo (10s)',
    short: 'Veo 10s',
    color: 'rose',
    desc: 'Render cinemático 9:16 60FPS adaptado a Sponsored Brands Video'
  }
};

export const PortfolioSweep: React.FC<PortfolioSweepProps> = ({
  brands,
  analyticsMap,
  sweepResults,
  onUpdateSweepResults,
  onOpenClientInStudio,
  onInspectCreative,
  onSendToApproval
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'AMS_AMZ' | 'DSP_AMZ' | 'MELI'>('all');
  const [modelFocus, setModelFocus] = useState<'all' | GenerationModelId>('all');
  const [previewVersion, setPreviewVersion] = useState<'v1' | 'v2'>('v2'); // v2 showcases Nano Banana by default
  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepProgress, setSweepProgress] = useState<{ done: number; total: number; currentClient: string; activeModels: GenerationModelId[] }>({
    done: sweepResults.length,
    total: brands.length,
    currentClient: '',
    activeModels: ALL_GENERATION_MODELS
  });

  const executeSweep = (modelsToRun: GenerationModelId[]) => {
    if (isSweeping) return;
    setIsSweeping(true);
    if (modelsToRun.includes('nano_banana') && modelsToRun.length === 1) {
      setPreviewVersion('v2');
      setModelFocus('nano_banana');
    } else {
      setModelFocus('all');
    }

    const total = brands.length;
    setSweepProgress({ done: 0, total, currentClient: brands[0]?.name || '', activeModels: modelsToRun });

    // Mark queued initially
    onUpdateSweepResults(
      sweepResults.map(r => ({ ...r, status: 'queued' as const }))
    );

    const accumulated: ClientSweepResult[] = [];
    let index = 0;

    const processNext = () => {
      if (index >= brands.length) {
        onUpdateSweepResults(accumulated);
        setSweepProgress({ done: total, total, currentClient: 'Completado', activeModels: modelsToRun });
        setIsSweeping(false);
        return;
      }

      const brand = brands[index];
      const res = runClientSweep(brand, analyticsMap[brand.id], modelsToRun);
      accumulated.push({ ...res, status: 'completed' });

      const merged = brands.map((b, i) => {
        if (i <= index) return accumulated[i];
        const prev = sweepResults.find(sr => sr.brandId === b.id);
        return prev
          ? { ...prev, status: (i === index + 1 ? 'running' : 'queued') as 'running' | 'queued' }
          : { ...runClientSweep(b, analyticsMap[b.id], modelsToRun), status: 'queued' as const };
      });

      onUpdateSweepResults(merged);
      setSweepProgress({
        done: index + 1,
        total,
        currentClient: brands[index + 1]?.name || brand.name,
        activeModels: modelsToRun
      });

      index += 1;
      setTimeout(processNext, 160);
    };

    setTimeout(processNext, 120);
  };

  const filteredResults = useMemo(() => {
    return sweepResults.filter(item => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.brandName.toLowerCase().includes(q) ||
        item.heroProductName.toLowerCase().includes(q) ||
        item.heroAsinOrMla.toLowerCase().includes(q) ||
        item.topSearchTerm.toLowerCase().includes(q);
      const matchesSource = sourceFilter === 'all' || item.dwSources.includes(sourceFilter);
      const matchesModel = modelFocus === 'all' || item.modelsExecuted.includes(modelFocus);
      return matchesSearch && matchesSource && matchesModel;
    });
  }, [sweepResults, searchQuery, sourceFilter, modelFocus]);

  const stats = useMemo(() => {
    const totalClients = sweepResults.length;
    const totalImages = sweepResults.reduce((acc, r) => acc + r.creatives.length * 2, 0); // v1 Imagen 3 + v2 Nano Banana
    const totalVideos = sweepResults.reduce((acc, r) => acc + r.veoCount, 0);
    const totalSpend = sweepResults.reduce((acc, r) => acc + r.historicalSpend, 0);
    const totalSales = sweepResults.reduce((acc, r) => acc + r.historicalSales, 0);
    const avgScore = totalClients > 0
      ? Math.round(sweepResults.reduce((acc, r) => acc + r.avgPredictiveScore, 0) / totalClients)
      : 95;
    const avgRoas = totalSpend > 0 ? (totalSales / totalSpend).toFixed(2) : '6.40';
    return { totalClients, totalImages, totalVideos, totalSpend, totalSales, avgScore, avgRoas };
  }, [sweepResults]);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0d0e12] overflow-y-auto">

      {/* Top Sticky Action Header */}
      <div className="sticky top-0 z-20 border-b border-[#26282c] bg-[#131417]/95 backdrop-blur-md px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-purple-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold text-white font-google tracking-tight">
                Barrido Global Multi-Cliente
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-semibold">
                {stats.totalClients} Clientes DW Conectados
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Generación masiva calibrada con Data Warehouse usando Nano Banana, Imagen 3, Gemini 2.0 Flash y Google Veo 10s
            </p>
          </div>
        </div>

        {/* Execution Triggers */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-[#1c1d21] p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setPreviewVersion('v2')}
              className={`px-2.5 py-1 rounded-lg font-medium transition flex items-center space-x-1 ${
                previewVersion === 'v2' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Zap className="w-3 h-3" />
              <span>Nano Banana (v2)</span>
            </button>
            <button
              onClick={() => setPreviewVersion('v1')}
              className={`px-2.5 py-1 rounded-lg font-medium transition flex items-center space-x-1 ${
                previewVersion === 'v1' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>Imagen 3 (v1)</span>
            </button>
          </div>

          <button
            onClick={() => executeSweep(['nano_banana', 'gemini_2_flash'])}
            disabled={isSweeping}
            className="px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center space-x-1.5 transition disabled:opacity-50"
          >
            <Zap className={`w-3.5 h-3.5 ${isSweeping ? 'animate-spin' : ''}`} />
            <span>Barrido Rápido Nano Banana</span>
          </button>

          <button
            onClick={() => executeSweep(ALL_GENERATION_MODELS)}
            disabled={isSweeping}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-blue-600/25 transition disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSweeping ? `Procesando (${sweepProgress.done}/${sweepProgress.total})...` : 'Ejecutar Barrido Completo (4 Modelos)'}</span>
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6 max-w-[1440px] mx-auto w-full">

        {/* Live Sweep Progress Bar */}
        {isSweeping && (
          <div className="p-4 rounded-2xl bg-[#15171e] border border-blue-500/30 space-y-2.5 shadow-xl">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2 text-blue-300 font-semibold">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
                <span>Ejecutando barrido sobre cliente: <strong className="text-white">{sweepProgress.currentClient}</strong></span>
              </div>
              <span className="font-mono text-gray-300">
                {sweepProgress.done} / {sweepProgress.total} Clientes ({Math.round((sweepProgress.done / Math.max(1, sweepProgress.total)) * 100)}%)
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-blue-500 to-purple-500 transition-all duration-200"
                style={{ width: `${Math.round((sweepProgress.done / Math.max(1, sweepProgress.total)) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Global Portfolio & Sweep KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#141519] border border-white/5 space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Clientes DW Conectados</span>
              <Database className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white font-google flex items-baseline space-x-2">
              <span>{stats.totalClients}</span>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% Online
              </span>
            </div>
            <p className="text-[11px] text-gray-500">14 MySQL RDS + Postgres Amazon-Ads</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#141519] border border-white/5 space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Variantes Generadas (1er Barrido)</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-amber-300 font-mono">
              {stats.totalImages + stats.totalVideos}
            </div>
            <p className="text-[11px] text-gray-400">
              {stats.totalImages / 2} Nano Banana • {stats.totalImages / 2} Imagen 3 • {stats.totalVideos} Veo
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#141519] border border-white/5 space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Ventas DW Atribuidas (30d)</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-emerald-400 font-mono">
              ${(stats.totalSales / 1_000_000).toFixed(2)}M <span className="text-xs text-gray-400 font-normal">MXN</span>
            </div>
            <p className="text-[11px] text-gray-400">
              ROAS Portfolio: <strong className="text-emerald-300 font-mono">{stats.avgRoas}x</strong> • Inversión ${(stats.totalSpend / 1_000_000).toFixed(2)}M
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#141519] border border-white/5 space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Score QA & Guardrails</span>
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">
              {stats.avgScore}<span className="text-sm text-gray-400">/100</span>
            </div>
            <p className="text-[11px] text-gray-400">
              4 modelos sincronizados sin violaciones de marca
            </p>
          </div>
        </div>

        {/* Active Models Overview Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ALL_GENERATION_MODELS.map((mId) => {
            const meta = MODEL_META[mId];
            const isSelected = modelFocus === mId;
            return (
              <button
                key={mId}
                onClick={() => setModelFocus(isSelected ? 'all' : mId)}
                className={`p-3.5 rounded-xl border text-left transition flex items-start space-x-3 ${
                  isSelected
                    ? 'bg-blue-600/15 border-blue-500/50 ring-1 ring-blue-500/30'
                    : 'bg-[#141519] border-white/5 hover:border-white/15'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  mId === 'nano_banana' ? 'bg-amber-500/20 text-amber-400' :
                  mId === 'imagen_3' ? 'bg-purple-500/20 text-purple-400' :
                  mId === 'gemini_2_flash' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-rose-500/20 text-rose-400'
                }`}>
                  {mId === 'nano_banana' ? <Zap className="w-4 h-4" /> :
                   mId === 'imagen_3' ? <Layers className="w-4 h-4" /> :
                   mId === 'gemini_2_flash' ? <Cpu className="w-4 h-4" /> :
                   <Film className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center justify-between space-x-2">
                    <span className="text-xs font-bold text-white truncate">{meta.label}</span>
                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded">
                      Activo
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 line-clamp-2 mt-0.5 leading-snug">
                    {meta.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search & Channel Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-[#141519] p-3.5 rounded-2xl border border-white/5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar cliente, producto estrella, ASIN / MLA o término DW..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1c1d22] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto">
            <span className="text-[11px] text-gray-400 flex items-center space-x-1 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Canal DW:</span>
            </span>
            {([
              { id: 'all', label: 'Todos (16)' },
              { id: 'AMS_AMZ', label: 'Amazon AMS' },
              { id: 'DSP_AMZ', label: 'Amazon DSP' },
              { id: 'MELI', label: 'Mercado Libre' }
            ] as const).map(f => (
              <button
                key={f.id}
                onClick={() => setSourceFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition ${
                  sourceFilter === f.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-[#1c1d22] text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid of All Connected Clients & Their Generated Assets */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredResults.map((res) => {
            // Pick primary Retail Media creative matching sourceFilter if selected
            const heroCreative = (sourceFilter === 'MELI'
              ? res.creatives.find(c => c.category === 'meli-retail')
              : res.creatives.find(c => c.category === 'amazon-retail')) || res.creatives[0];

            const isAmazonPackshot = res.heroProductImage.includes('m.media-amazon.com');
            const headline = previewVersion === 'v2' ? heroCreative.headlineV2 : heroCreative.headlineV1;
            const badge = previewVersion === 'v2' ? heroCreative.badgeV2 : heroCreative.badgeV1;
            const cta = previewVersion === 'v2' ? heroCreative.ctaV2 : heroCreative.ctaV1;
            const accent = previewVersion === 'v2' ? heroCreative.accentColorV2 : heroCreative.accentColorV1;
            const bgPhoto = previewVersion === 'v2' ? heroCreative.imageUrlV2 : heroCreative.imageUrlV1;

            return (
              <div
                key={res.brandId}
                className="rounded-2xl bg-[#141519] border border-[#26282c] hover:border-white/20 transition-all flex flex-col justify-between overflow-hidden shadow-lg"
              >
                {/* Card Header: Brand & DW Status */}
                <div className="p-4 border-b border-white/5 flex items-start justify-between gap-3">
                  <div className="flex items-center space-x-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl shrink-0 overflow-hidden border border-white/10 ${isAmazonPackshot ? 'bg-white p-1' : 'bg-black'}`}>
                      <img
                        src={res.heroProductImage}
                        alt={res.brandName}
                        className={`w-full h-full ${isAmazonPackshot ? 'object-contain' : 'object-cover'}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white truncate font-google">{res.brandName}</h3>
                      <div className="flex items-center space-x-1.5 text-[10px] text-gray-400 font-mono truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span className="truncate">{res.dwDatabase}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-end gap-1 shrink-0">
                    {res.dwSources.map(src => (
                      <span
                        key={src}
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold border ${
                          src === 'MELI'
                            ? 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30'
                            : src === 'DSP_AMZ'
                            ? 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                            : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        {src.replace('_AMZ', '')}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Creative Render Preview (Nano Banana v2 / Imagen 3 v1) */}
                <div className="p-4 space-y-3">
                  <div
                    onClick={() => onInspectCreative(heroCreative, res.brandId, previewVersion)}
                    className="relative h-44 rounded-xl overflow-hidden border border-white/10 bg-black cursor-pointer group"
                  >
                    <img
                      src={bgPhoto}
                      alt={headline}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        previewVersion === 'v2' ? 'brightness-105 contrast-105' : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/55" />

                    {/* Top badges */}
                    <div className="relative z-10 p-3 flex items-center justify-between">
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                        previewVersion === 'v2'
                          ? 'bg-amber-400 text-black border-amber-200'
                          : 'bg-black/65 text-white border-white/20'
                      }`}>
                        {badge}
                      </span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/65 text-gray-200 border border-white/15">
                        {res.heroAsinOrMla}
                      </span>
                    </div>

                    {/* Real Product Packshot floating cleanly in Retail Media ad */}
                    {isAmazonPackshot && (
                      <div className="absolute right-3 top-10 w-16 h-16 rounded-xl bg-white p-1.5 shadow-xl border border-white/40 z-10 flex items-center justify-center">
                        <img
                          src={res.heroProductImage}
                          alt={res.heroProductName}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}

                    {/* Copy Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-3 z-10 space-y-1.5">
                      <p className="text-xs font-bold text-white line-clamp-1 pr-16 font-google">
                        {headline}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className="px-2 py-0.5 rounded text-[10px] font-bold text-black shadow"
                          style={{ backgroundColor: accent }}
                        >
                          {cta}
                        </span>
                        <span className="text-[9px] font-mono text-gray-300 bg-black/60 px-1.5 py-0.5 rounded border border-white/10">
                          {previewVersion === 'v2' ? '⚡ Nano Banana' : '✨ Imagen 3'}
                        </span>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition flex items-center justify-center z-20">
                      <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold flex items-center space-x-1.5 border border-white/30">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspeccionar Creativo</span>
                      </span>
                    </div>
                  </div>

                  {/* DW Telemetry vs Predicted Sweep Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-center p-2.5 rounded-xl bg-[#191b20] border border-white/5">
                    <div>
                      <span className="text-[9px] uppercase text-gray-400 block">DW Real (30d)</span>
                      <span className="text-xs font-mono font-bold text-white">
                        {res.historicalRoas.toFixed(1)}x
                      </span>
                      <span className="text-[9px] text-gray-500 block font-mono">
                        ${Math.round(res.historicalSpend / 1000)}k inv.
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-gray-400 block">ROAS Est.</span>
                      <span className="text-xs font-mono font-bold text-emerald-400">
                        {res.avgPredictedRoas}x
                      </span>
                      <span className="text-[9px] text-amber-300 block font-mono">
                        ACOS {res.targetAcos}%
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase text-gray-400 block">Entregables</span>
                      <span className="text-xs font-mono font-bold text-blue-300">
                        {res.creatives.length * 2 + res.veoCount}
                      </span>
                      <span className="text-[9px] text-emerald-400 block font-mono">
                        QA {res.avgPredictiveScore}%
                      </span>
                    </div>
                  </div>

                  {/* Models Executed Pills */}
                  <div className="flex items-center justify-between text-[10px] text-gray-400 pt-0.5">
                    <div className="flex items-center space-x-1">
                      {res.modelsExecuted.map(m => (
                        <span
                          key={m}
                          className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 font-mono text-[9px]"
                        >
                          {MODEL_META[m].short}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[9px] text-gray-500 flex items-center space-x-1">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{res.completedAt}</span>
                    </span>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-4 py-3 bg-[#111216] border-t border-white/5 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenClientInStudio(res.brandId, previewVersion)}
                    className="flex-1 py-2 px-3 rounded-xl bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Abrir 12+1 en Studio</span>
                  </button>

                  <button
                    onClick={() => onSendToApproval(res.brandId)}
                    className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-medium flex items-center space-x-1 transition"
                    title="Enviar lote del cliente a Portal de Aprobación"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-purple-400" />
                    <span>Aprobar</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
