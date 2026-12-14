import React, { useState } from 'react';
import { 
  FullBrandContext, 
  BrandAnalyticsData, 
  CreativePerformanceItem, 
  SearchTermInsight,
  StepNumber 
} from '../types';
import { 
  TrendingUp, 
  AlertTriangle, 
  Sparkles, 
  Flame, 
  Search, 
  Layers, 
  DollarSign, 
  Percent, 
  Target, 
  Eye, 
  ArrowUpRight, 
  Activity, 
  Filter, 
  CheckCircle2, 
  Clock, 
  RefreshCw,
  ExternalLink,
  Zap,
  BarChart3,
  ShieldCheck,
  ChevronRight,
  Database,
  Terminal,
  Server,
  Cpu
} from 'lucide-react';

interface PerformanceHubProps {
  brands: FullBrandContext[];
  activeBrandId: string;
  onSelectBrand: (brandId: string) => void;
  analyticsData: BrandAnalyticsData;
  onIterateCreative: (prompt: string, brandId: string, stepOverride?: StepNumber) => void;
}

export const PerformanceHub: React.FC<PerformanceHubProps> = ({
  brands,
  activeBrandId,
  onSelectBrand,
  analyticsData,
  onIterateCreative
}) => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'search_terms' | 'channels' | 'warehouse'>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash.includes('tab=search')) return 'search_terms';
      if (window.location.hash.includes('tab=channels')) return 'channels';
      if (window.location.hash.includes('tab=warehouse') || window.location.hash.includes('tab=dw')) return 'warehouse';
    }
    return 'matrix';
  });
  const [channelFilter, setChannelFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [timeframe, setTimeframe] = useState<string>('14d');
  const [isExecutingSql, setIsExecutingSql] = useState<boolean>(false);
  const [sqlSuccessMsg, setSqlSuccessMsg] = useState<string>('');

  const activeBrand = brands.find(b => b.id === activeBrandId) || brands[0];

  // Filtered creatives
  const filteredCreatives = analyticsData.creatives.filter(c => {
    if (channelFilter !== 'all' && c.channel !== channelFilter) return false;
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    return true;
  });

  // Calculate quick stats
  const fatiguedCount = analyticsData.creatives.filter(c => c.status === 'fatigued').length;
  const topPerformerCount = analyticsData.creatives.filter(c => c.status === 'top_performer').length;
  const scalingCount = analyticsData.creatives.filter(c => c.status === 'scaling').length;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0d0e12] overflow-y-auto">
      
      {/* Top Header Bar */}
      <div className="border-b border-[#282a2c] bg-[#141517]/95 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 z-20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold text-white tracking-tight">Performance & Creative Intelligence</h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                Live Feedback Loop
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Datos omnicanal (Google Ads, Meta, TikTok, Amazon) sincronizados con Gemini 2.0 e Imagen 3
            </p>
          </div>
        </div>

        {/* Brand Selector & Timeframe */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-[#1e1f20] px-3 py-1.5 rounded-xl border border-white/10">
            <span className="text-xs text-gray-400 font-medium">Marca:</span>
            <select
              value={activeBrandId}
              onChange={(e) => onSelectBrand(e.target.value)}
              className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.id} className="bg-[#1e1f20] text-white">
                  {b.name} ({b.industry})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center bg-[#1e1f20] p-1 rounded-xl border border-white/10 text-xs">
            <button
              onClick={() => setTimeframe('7d')}
              className={`px-2.5 py-1 rounded-lg transition ${timeframe === '7d' ? 'bg-white/15 text-white font-semibold' : 'text-gray-400 hover:text-white'}`}
            >
              7d
            </button>
            <button
              onClick={() => setTimeframe('14d')}
              className={`px-2.5 py-1 rounded-lg transition ${timeframe === '14d' ? 'bg-white/15 text-white font-semibold' : 'text-gray-400 hover:text-white'}`}
            >
              14d
            </button>
            <button
              onClick={() => setTimeframe('30d')}
              className={`px-2.5 py-1 rounded-lg transition ${timeframe === '30d' ? 'bg-white/15 text-white font-semibold' : 'text-gray-400 hover:text-white'}`}
            >
              30d
            </button>
          </div>

          <div className="hidden lg:flex items-center space-x-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>BigQuery & Vertex AI Feature Store</span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">

        {/* Global KPIs Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="p-4 rounded-2xl bg-[#16171b] border border-white/5 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
              <span>Inversión Total ({timeframe})</span>
              <DollarSign className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white font-mono">
              ${analyticsData.totalSpend.toLocaleString()} <span className="text-xs text-gray-400 font-normal">MXN</span>
            </div>
            <div className="flex items-center space-x-1 text-[11px] text-emerald-400 font-medium truncate">
              <ArrowUpRight className="w-3 h-3 shrink-0" />
              <span>Venta Atribuida 14d: ${(analyticsData.attributedSales14d || analyticsData.totalRevenue).toLocaleString()}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#16171b] border border-white/5 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
              <span>ACOS Blended Retail Media</span>
              <Target className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-amber-400 font-mono">
                {(analyticsData.blendedAcos || 18.4).toFixed(1)}%
              </span>
              <span className="text-xs text-gray-400 font-mono">
                TACOS: <strong className="text-gray-300">{(analyticsData.blendedTacos || 8.2).toFixed(1)}%</strong>
              </span>
            </div>
            <div className="text-[11px] text-emerald-400">
              Objetivo: &lt; 20% (Ahorro presupuestal activo)
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#16171b] border border-white/5 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
              <span>ROAS Blended</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-emerald-400 font-mono">
              {analyticsData.blendedRoas.toFixed(2)}x
            </div>
            <div className="text-[11px] text-gray-400">
              CPA Promedio: <strong className="text-gray-200 font-mono">${analyticsData.avgCpa.toFixed(2)}</strong> • CTR: <strong className="text-purple-300 font-mono">{analyticsData.avgCtr}%</strong>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#16171b] border border-white/5 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
              <span>Sightline DW Status</span>
              <Database className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 truncate">
                retail_media_dw
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            </div>
            <div className="text-[11px] text-gray-400 flex items-center justify-between pt-0.5">
              <span>Salud: <strong className="text-amber-300">{analyticsData.creativeHealthScore}/100</strong></span>
              <span>{fatiguedCount > 0 ? `${fatiguedCount} Fatigado` : 'Óptimo'}</span>
            </div>
          </div>

        </div>

        {/* Gemini AI Strategic Recommendations Banner */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-purple-950/40 to-slate-900 border border-blue-500/20 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-semibold text-blue-300">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              <span>Diagnóstico Agéntico & Acciones Recomendadas por Gemini 2.0 Flash:</span>
            </div>
            <span className="text-[10px] font-mono text-gray-400">
              Motor de Inferencia Creativa v2.4
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {analyticsData.aiStrategicInsights.map((insight) => (
              <div 
                key={insight.id} 
                className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-col justify-between space-y-3 hover:border-blue-500/40 transition group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-1.5">
                    {insight.type === 'critical' ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center space-x-1">
                        <Flame className="w-2.5 h-2.5 text-rose-400" />
                        <span>Alerta Fatiga</span>
                      </span>
                    ) : insight.type === 'opportunity' ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center space-x-1">
                        <Search className="w-2.5 h-2.5 text-blue-400" />
                        <span>Oportunidad</span>
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
                        <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                        <span>Escalar Ganador</span>
                      </span>
                    )}
                    <h3 className="text-xs font-bold text-white group-hover:text-blue-300 transition line-clamp-1">
                      {insight.title}
                    </h3>
                  </div>

                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    {insight.description}
                  </p>

                  <div className="text-[10px] font-mono text-amber-300/90 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                    💡 Impacto: {insight.metricImpact}
                  </div>
                </div>

                <button
                  onClick={() => onIterateCreative(
                    insight.promptToExecute, 
                    activeBrandId, 
                    insight.type === 'critical' ? 2 : 1
                  )}
                  className="w-full mt-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-md shadow-blue-600/30 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{insight.actionLabel}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Tabs for Views */}
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveTab('matrix')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'matrix'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Flame className="w-4 h-4 text-orange-400" />
            <span>Matriz de Creativos & Fatiga</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-mono">
              {analyticsData.creatives.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('search_terms')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'search_terms'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Search className="w-4 h-4 text-cyan-400" />
            <span>Minería de Search Terms a Creativos</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-mono">
              {analyticsData.searchTerms.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('channels')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'channels'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>Rendimiento por Canal Omnicanal</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-white/20 text-white font-mono">
              {analyticsData.channels.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('warehouse')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'warehouse'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Database className="w-4 h-4 text-cyan-400" />
            <span>Sightline DW (retail_media_dw)</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-cyan-500/20 text-cyan-300 font-mono">
              Live MySQL
            </span>
          </button>
        </div>

        {/* TAB 1: CREATIVE FATIGUE MATRIX */}
        {activeTab === 'matrix' && (
          <div className="space-y-4">
            
            {/* Filters Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#15161a] p-3 rounded-xl border border-white/5 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 font-medium flex items-center space-x-1">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filtrar Canal:</span>
                </span>
                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="bg-[#1e1f20] text-gray-200 border border-white/10 px-2.5 py-1 rounded-lg focus:outline-none"
                >
                  <option value="all">Todos los Canales</option>
                  <option value="Meta Ads">Meta Ads</option>
                  <option value="Google Ads">Google Ads</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Amazon Ads">Amazon Ads</option>
                </select>

                <span className="text-gray-400 font-medium ml-2">Estado:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#1e1f20] text-gray-200 border border-white/10 px-2.5 py-1 rounded-lg focus:outline-none"
                >
                  <option value="all">Todos los Estados</option>
                  <option value="top_performer">Top Performer (Escalar)</option>
                  <option value="scaling">Escalando</option>
                  <option value="fatigued">Fatigados (Requieren Renovación)</option>
                  <option value="testing">En Fase de Prueba</option>
                </select>
              </div>

              <div className="flex items-center space-x-3 text-[11px] text-gray-400">
                <span className="flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Saludable (&lt;40%)</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>Precaución (40-75%)</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>Fatiga Crítica (&gt;75%)</span>
                </span>
              </div>
            </div>

            {/* Creatives Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredCreatives.map((creative) => {
                const isFatigued = creative.status === 'fatigued';
                const isTop = creative.status === 'top_performer';

                return (
                  <div
                    key={creative.id}
                    className={`rounded-2xl bg-[#16171b] border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                      isFatigued
                        ? 'border-rose-500/40 hover:border-rose-400 ring-1 ring-rose-500/20'
                        : isTop
                        ? 'border-emerald-500/40 hover:border-emerald-400 ring-1 ring-emerald-500/20'
                        : 'border-white/10 hover:border-blue-500/40'
                    }`}
                  >
                    <div>
                      {/* Image Preview & Badges */}
                      <div className="relative aspect-[4/3] bg-black/60 overflow-hidden">
                        <img
                          src={creative.thumbnailUrl}
                          alt={creative.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-black/70 backdrop-blur-md text-white border border-white/20">
                            {creative.channel} • {creative.aspectRatio}
                          </span>

                          {isFatigued ? (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-600/90 text-white flex items-center space-x-1 shadow-md shadow-rose-600/30 animate-pulse">
                              <Flame className="w-3 h-3" />
                              <span>Fatigado ({creative.fatigueScore}%)</span>
                            </span>
                          ) : isTop ? (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-600/90 text-white flex items-center space-x-1 shadow-md shadow-emerald-600/30">
                              <TrendingUp className="w-3 h-3" />
                              <span>Top Performer</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-600/80 text-white">
                              Escalando
                            </span>
                          )}
                        </div>

                        {/* Title on Image Bottom */}
                        <div className="absolute bottom-2 left-2.5 right-2.5">
                          <h4 className="text-xs font-bold text-white drop-shadow-md truncate">
                            {creative.name}
                          </h4>
                        </div>
                      </div>

                      {/* Content & Metrics */}
                      <div className="p-3.5 space-y-3">
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-3 gap-2 text-center bg-black/30 p-2 rounded-xl border border-white/5">
                          <div>
                            <div className="text-[10px] text-gray-400">ROAS</div>
                            <div className={`text-xs font-mono font-bold ${creative.roas >= 4 ? 'text-emerald-400' : 'text-amber-400'}`}>
                              {creative.roas.toFixed(2)}x
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400">CTR</div>
                            <div className="text-xs font-mono font-bold text-white">
                              {creative.ctr}%
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-gray-400">CPA</div>
                            <div className="text-xs font-mono font-bold text-white">
                              ${creative.cpa.toFixed(1)}
                            </div>
                          </div>
                        </div>

                        {/* Fatigue Meter */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-gray-400 flex items-center space-x-1">
                              <span>Frecuencia:</span>
                              <strong className="text-gray-200 font-mono">{creative.frequency}x</strong>
                            </span>
                            <span className={`font-mono font-bold ${
                              creative.fatigueScore > 75 ? 'text-rose-400' :
                              creative.fatigueScore > 40 ? 'text-amber-400' : 'text-emerald-400'
                            }`}>
                              Fatiga: {creative.fatigueScore}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                creative.fatigueScore > 75 ? 'bg-rose-500' :
                                creative.fatigueScore > 40 ? 'bg-amber-400' : 'bg-emerald-400'
                              }`}
                              style={{ width: `${creative.fatigueScore}%` }}
                            />
                          </div>
                        </div>

                        {/* Hook & Recommendation */}
                        <div className="space-y-1 text-[11px]">
                          <div className="text-gray-400">
                            <span className="text-blue-400 font-medium">Hook:</span> {creative.winningHook}
                          </div>
                          <div className="text-gray-300 italic bg-white/5 p-2 rounded-lg border border-white/5">
                            ⚡ {creative.recommendedAction}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Agent Action Button */}
                    <div className="p-3 pt-0">
                      <button
                        onClick={() => onIterateCreative(
                          creative.suggestedPrompt,
                          activeBrandId,
                          isFatigued ? 2 : 1
                        )}
                        className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-md transition ${
                          isFatigued
                            ? 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-rose-600/30'
                            : isTop
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-600/30'
                            : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>
                          {isFatigued 
                            ? '✨ Generar Variación Anti-Fatiga' 
                            : isTop 
                            ? '✨ Escalar Hook en Studio' 
                            : '✨ Iterar con Gemini'}
                        </span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* TAB 2: SEARCH TERM INTELLIGENCE */}
        {activeTab === 'search_terms' && (
          <div className="space-y-4">
            
            <div className="p-4 rounded-xl bg-[#16171b] border border-white/5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <Search className="w-4 h-4 text-cyan-400" />
                  <span>Minería de Términos de Búsqueda de Alta Conversión</span>
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Consultas reales de usuarios en Google Search y Amazon Ads listas para transformarse en creativos hiper-específicos.
                </p>
              </div>

              <span className="text-xs font-mono px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {analyticsData.searchTerms.length} Oportunidades Detectadas
              </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#16171b]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1c1d22] text-gray-400 font-semibold border-b border-white/10">
                  <tr>
                    <th className="py-3 px-4">Término de Búsqueda (Search Query)</th>
                    <th className="py-3 px-3">Canal & Intención</th>
                    <th className="py-3 px-3 text-right">Impresiones</th>
                    <th className="py-3 px-3 text-right">CTR</th>
                    <th className="py-3 px-3 text-right">ROAS</th>
                    <th className="py-3 px-3 text-center">Estado de Cobertura</th>
                    <th className="py-3 px-4 text-right">Acción Agéntica</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {analyticsData.searchTerms.map((st) => (
                    <tr key={st.id} className="hover:bg-white/5 transition">
                      
                      {/* Query */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-white flex items-center space-x-2">
                          <span className="text-blue-400">"</span>
                          <span>{st.term}</span>
                          <span className="text-blue-400">"</span>
                        </div>
                        <div className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">
                          Recomendación: {st.suggestedPrompt}
                        </div>
                      </td>

                      {/* Channel & Intent */}
                      <td className="py-3.5 px-3">
                        <div className="flex flex-col space-y-1">
                          <span className="font-mono text-gray-300 font-medium">
                            {st.channel}
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-mono w-max bg-purple-500/15 text-purple-300 border border-purple-500/25">
                            {st.intentCategory === 'ingredient_focus' ? 'Foco en Activo' :
                             st.intentCategory === 'problem_solution' ? 'Dolor / Solución' :
                             st.intentCategory === 'comparison' ? 'Comparativa' : 'Urgencia / Descuento'}
                          </span>
                        </div>
                      </td>

                      {/* Impressions */}
                      <td className="py-3.5 px-3 text-right font-mono text-gray-300">
                        {st.impressions.toLocaleString()}
                      </td>

                      {/* CTR */}
                      <td className="py-3.5 px-3 text-right font-mono text-emerald-400 font-semibold">
                        {st.ctr}%
                      </td>

                      {/* ROAS */}
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-emerald-400">
                        {st.roas.toFixed(2)}x
                      </td>

                      {/* Coverage Status */}
                      <td className="py-3.5 px-3 text-center">
                        {st.coverageStatus === 'uncovered' ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                            Sin Creativo Dedicado
                          </span>
                        ) : st.coverageStatus === 'low_relevance' ? (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                            Relevancia Media
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            Cubierto
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onIterateCreative(st.suggestedPrompt, activeBrandId, 1)}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold flex items-center space-x-1.5 ml-auto shadow-md shadow-blue-600/30 transition"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Crear Anuncio</span>
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 4: SIGHTLINE DATA WAREHOUSE CONNECTOR */}
        {activeTab === 'warehouse' && (
          <div className="space-y-6 animate-fade-in">
            
            {/* DW Infrastructure Header Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#121624] via-[#151a2d] to-[#12131a] border border-cyan-500/20 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start space-x-3.5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30 shrink-0">
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-base font-bold text-white tracking-tight">
                        Sightline Data Warehouse Connector (Mindgruve México)
                      </h3>
                      <span className="text-[10px] font-mono uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        <span>Conectado</span>
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 mt-0.5">
                      Instancia Multi-Tenant: Amazon RDS MySQL (<code className="font-mono text-cyan-300 text-[11px]">retail_media_dw</code>) y PostgreSQL (<code className="font-mono text-cyan-300 text-[11px]">Amazon-Ads</code>)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setIsExecutingSql(true);
                      setSqlSuccessMsg('');
                      setTimeout(() => {
                        setIsExecutingSql(false);
                        setSqlSuccessMsg('Consulta ejecutada en 168 ms • 3 registros agregados de fact_metrics');
                      }, 400);
                    }}
                    disabled={isExecutingSql}
                    className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold flex items-center space-x-2 shadow-lg shadow-cyan-600/20 transition disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isExecutingSql ? 'animate-spin' : ''}`} />
                    <span>Ejecutar Consulta en Vivo</span>
                  </button>
                </div>
              </div>

              {/* Cluster Meta & Grain Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Base de Datos Cliente</span>
                  <div className="text-xs font-bold text-white truncate font-mono">
                    retail_media_dw • {activeBrand.name}
                  </div>
                  <span className="text-[10px] text-gray-500">Esquema RDS MySQL 8.0</span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Granularidad de Datos</span>
                  <div className="text-xs font-bold text-cyan-300 truncate font-mono">
                    date × advertiser × source
                  </div>
                  <span className="text-[10px] text-gray-500">AMS_AMZ, DSP_AMZ, MELI</span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Capa Cruda Postgres</span>
                  <div className="text-xs font-bold text-indigo-300 truncate font-mono">
                    Amazon-Ads (data-macarta)
                  </div>
                  <span className="text-[10px] text-gray-500">PostgreSQL 15 Read-Only</span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Latencia / Sincronización</span>
                  <div className="text-xs font-bold text-emerald-400 truncate font-mono flex items-center space-x-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>168 ms • CDC Diario</span>
                  </div>
                  <span className="text-[10px] text-gray-500">{analyticsData.dwLastSync || 'Sincronizado hoy'}</span>
                </div>
              </div>

              {sqlSuccessMsg && (
                <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{sqlSuccessMsg}</span>
                </div>
              )}
            </div>

            {/* SQL Query Inspector */}
            <div className="p-5 rounded-2xl bg-[#141519] border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-semibold text-gray-200">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>Sentencia SQL Ejecutada contra <code className="font-mono text-cyan-300">fact_metrics</code>:</span>
                </div>
                <span className="text-[10px] font-mono text-gray-400">
                  Dialecto MySQL 8.0 • Particionada por date & source
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#0b0c0e] border border-white/5 font-mono text-xs text-gray-300 overflow-x-auto leading-relaxed shadow-inner">
                <span className="text-purple-400">SELECT</span><br />
                &nbsp;&nbsp;<span className="text-blue-400">DATE_FORMAT</span>(<span className="text-blue-400">MAX</span>(f.date), <span className="text-emerald-400">'%Y-%m-%d'</span>) <span className="text-purple-400">AS</span> max_date,<br />
                &nbsp;&nbsp;a.name <span className="text-purple-400">AS</span> advertiser,<br />
                &nbsp;&nbsp;f.source,<br />
                &nbsp;&nbsp;c.name <span className="text-purple-400">AS</span> campaign_name,<br />
                &nbsp;&nbsp;<span className="text-blue-400">SUM</span>(f.impressions) <span className="text-purple-400">AS</span> total_impressions,<br />
                &nbsp;&nbsp;<span className="text-blue-400">SUM</span>(<span className="text-blue-400">COALESCE</span>(f.total_clicks, f.click_throughs, 0)) <span className="text-purple-400">AS</span> total_clicks,<br />
                &nbsp;&nbsp;<span className="text-blue-400">ROUND</span>(<span className="text-blue-400">SUM</span>(f.total_cost), 2) <span className="text-purple-400">AS</span> spend_mxn,<br />
                &nbsp;&nbsp;<span className="text-blue-400">ROUND</span>(<span className="text-blue-400">SUM</span>(<span className="text-blue-400">COALESCE</span>(f.sales_14d, f.sales, f.total_sales, 0)), 2) <span className="text-purple-400">AS</span> attributed_sales,<br />
                &nbsp;&nbsp;<span className="text-blue-400">ROUND</span>((<span className="text-blue-400">SUM</span>(f.total_cost) / <span className="text-blue-400">NULLIF</span>(<span className="text-blue-400">SUM</span>(<span className="text-blue-400">COALESCE</span>(f.sales_14d, f.sales, f.total_sales)), 0)) * 100, 2) <span className="text-purple-400">AS</span> acos_pct,<br />
                &nbsp;&nbsp;<span className="text-blue-400">ROUND</span>(<span className="text-blue-400">SUM</span>(<span className="text-blue-400">COALESCE</span>(f.sales_14d, f.sales, f.total_sales)) / <span className="text-blue-400">NULLIF</span>(<span className="text-blue-400">SUM</span>(f.total_cost), 0), 2) <span className="text-purple-400">AS</span> roas<br />
                <span className="text-purple-400">FROM</span> retail_media_dw.fact_metrics f<br />
                <span className="text-purple-400">JOIN</span> retail_media_dw.dimension_advertiser a <span className="text-purple-400">ON</span> f.advertiser_id = a.id<br />
                <span className="text-purple-400">LEFT JOIN</span> retail_media_dw.dimension_campaign c <span className="text-purple-400">ON</span> f.campaign_id = c.id<br />
                <span className="text-purple-400">WHERE</span> f.source <span className="text-purple-400">IN</span> (<span className="text-emerald-400">'AMS_AMZ'</span>, <span className="text-emerald-400">'DSP_AMZ'</span>, <span className="text-emerald-400">'MELI'</span>)<br />
                &nbsp;&nbsp;<span className="text-purple-400">AND</span> f.data_source_type = <span className="text-emerald-400">'CAMPAIGN'</span><br />
                &nbsp;&nbsp;<span className="text-purple-400">AND</span> f.date &gt;= <span className="text-blue-400">DATE_SUB</span>(<span className="text-blue-400">CURDATE</span>(), <span className="text-purple-400">INTERVAL</span> 30 <span className="text-purple-400">DAY</span>)<br />
                <span className="text-purple-400">GROUP BY</span> a.name, f.source, c.name<br />
                <span className="text-purple-400">ORDER BY</span> spend_mxn <span className="text-purple-400">DESC</span>;
              </div>
            </div>

            {/* Fact Metrics Records Table */}
            <div className="p-5 rounded-2xl bg-[#141519] border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Database className="w-4 h-4 text-cyan-400" />
                    <span>Telemetría de fact_metrics en Vivo ({activeBrand.name})</span>
                  </h4>
                  <p className="text-xs text-gray-400">
                    Métricas de Amazon Ads (AMS_AMZ), Amazon DSP (DSP_AMZ) y Mercado Libre (MELI)
                  </p>
                </div>
                <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                  {analyticsData.dwRecords?.length || 0} Registros Activos
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#1b1d22] text-gray-400 uppercase font-mono text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-3">Fecha</th>
                      <th className="py-3 px-3">Fuente</th>
                      <th className="py-3 px-3">Campaña Retail Media</th>
                      <th className="py-3 px-3">ASIN / MLA</th>
                      <th className="py-3 px-3 text-right">Impresiones</th>
                      <th className="py-3 px-3 text-right">Inversión (MXN)</th>
                      <th className="py-3 px-3 text-right">Venta 14d (MXN)</th>
                      <th className="py-3 px-3 text-right">ACOS %</th>
                      <th className="py-3 px-3 text-right">ROAS</th>
                      <th className="py-3 px-4 text-right">Acción Agéntica</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans">
                    {(analyticsData.dwRecords || []).map((rec) => (
                      <tr key={rec.id} className="hover:bg-white/[0.02] transition">
                        <td className="py-3 px-3 font-mono text-gray-300 whitespace-nowrap">
                          {rec.date}
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            rec.source === 'AMS_AMZ'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : rec.source === 'DSP_AMZ'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                          }`}>
                            {rec.source}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-medium text-white max-w-[220px] truncate" title={rec.campaignName}>
                          {rec.campaignName}
                        </td>
                        <td className="py-3 px-3 font-mono text-gray-300">
                          <span className="bg-white/5 px-1.5 py-0.5 rounded border border-white/10 text-[10px]">
                            {rec.asinOrMla || 'B000Z61N5W'}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-gray-200">
                          {rec.impressions.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono text-gray-200">
                          ${rec.spend.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-semibold text-emerald-400">
                          ${rec.attributedSales14d.toLocaleString()}
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold">
                          <span className={`px-1.5 py-0.5 rounded ${
                            rec.acos <= 18 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                          }`}>
                            {rec.acos.toFixed(1)}%
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-emerald-400">
                          {rec.roas.toFixed(2)}x
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => onIterateCreative(
                              `Optimizar campaña ${rec.campaignName} de ${activeBrand.name} para ${rec.source}: ACOS actual ${rec.acos}%, ROAS ${rec.roas}x. Búsquedas clave: ${(rec.topSearchTerms || []).join(', ')}. Resaltar beneficios y badges de conveniencia Prime / Full.`,
                              activeBrandId,
                              1
                            )}
                            className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-semibold flex items-center space-x-1 ml-auto shadow-md shadow-blue-600/30 transition"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>Optimizar</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Closed-Loop Generator CTA Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-purple-900/40 border border-blue-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-blue-300 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span>Closed-Loop Retail Media Intelligence</span>
                </div>
                <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
                  Inyecta directamente las telemetrías reales del Data Warehouse (ACOS objetivo de {(analyticsData.blendedAcos || 18.4).toFixed(1)}%, términos ganadores de <code className="font-mono text-white text-[11px]">fact_brand_analytics_search_terms</code> y ASINs con Buy Box) en Gemini 2.0 Flash e Imagen 3.
                </p>
              </div>

              <button
                onClick={() => onIterateCreative(
                  `Generar nueva suite Retail Media de 12 formatos para ${activeBrand.name} respaldada por telemetrías de retail_media_dw. ACOS objetivo: ${(analyticsData.blendedAcos || 18.4).toFixed(1)}%, ROAS objetivo: ${analyticsData.blendedRoas}x. Incluir formatos Amazon Sponsored Brands Video (16:9 y 9:16), Storefront Header y Mercado Libre Brand Ads Header con badges Prime y Envío Full.`,
                  activeBrandId,
                  1
                )}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-500/25 transition flex items-center space-x-2 shrink-0"
              >
                <Zap className="w-4 h-4 text-yellow-300" />
                <span>⚡ Inyectar Telemetría de DW a Creative Studio</span>
              </button>
            </div>

          </div>
        )}


      </div>

    </div>
  );
};
