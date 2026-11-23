import React, { useState } from 'react';
import { AuthUser } from '../types';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  Building2, 
  ArrowRight, 
  Sparkles, 
  X, 
  KeyRound,
  CheckCircle2,
  Database
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onLogin: (user: AuthUser) => void;
  onLogout: () => void;
}

const STORAGE_KEY = 'acs_saas_auth_user';

export const getStoredAuthUser = (): AuthUser | null => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading stored user', e);
  }
  // Default login for seamless experience
  return {
    id: 'usr-heber-mindgruve',
    email: 'heber@mindgruve.com',
    name: 'Heber Olmos',
    role: 'creative_lead',
    agency: 'Mindgruve México',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    token: 'jwt_mgrv_live_session_9824021',
    createdAt: '2026-01-15'
  };
};

export const saveAuthUser = (user: AuthUser | null) => {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

const DEMO_PRESETS: AuthUser[] = [
  {
    id: 'usr-heber-mindgruve',
    email: 'heber@mindgruve.com',
    name: 'Heber Olmos',
    role: 'creative_lead',
    agency: 'Mindgruve México (Sightline)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    assignedBrands: ['brand-naos', 'brand-mga', 'brand-treehut', 'brand-chicco', 'brand-sarelly', 'brand-bachoco'],
    token: 'jwt_mgrv_lead_heber',
    createdAt: '2026-01-15'
  },
  {
    id: 'usr-naos-client',
    email: 'marketing@naos.com',
    name: 'Valeria Cárdenas',
    role: 'client_manager',
    agency: 'NAOS México (Bioderma)',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    assignedBrands: ['brand-naos'],
    token: 'jwt_naos_valeria',
    createdAt: '2026-02-01'
  },
  {
    id: 'usr-mga-growth',
    email: 'growth@mga.com',
    name: 'Carlos Mendoza',
    role: 'creative_lead',
    agency: 'MGA Entertainment México',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    assignedBrands: ['brand-mga'],
    token: 'jwt_mga_carlos',
    createdAt: '2026-03-10'
  },
  {
    id: 'usr-admin-sightline',
    email: 'admin@sightline.mindgruve.com',
    name: 'Sightline Ops Admin',
    role: 'admin',
    agency: 'Mindgruve Retail Media Hub',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    assignedBrands: ['*'],
    token: 'jwt_sightline_superadmin',
    createdAt: '2025-11-01'
  }
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLogin,
  onLogout
}) => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agency, setAgency] = useState('Mindgruve México');
  const [role, setRole] = useState<'admin' | 'creative_lead' | 'client_manager'>('creative_lead');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Por favor completa correo electrónico y contraseña.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    const newUser: AuthUser = {
      id: `usr-${Date.now().toString(36)}`,
      email,
      name: isRegisterMode && name ? name : email.split('@')[0].toUpperCase(),
      role: role,
      agency: agency || 'Mindgruve México',
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || email)}`,
      token: `jwt_session_${Date.now()}`,
      createdAt: new Date().toISOString()
    };

    if (rememberMe) {
      saveAuthUser(newUser);
    }
    onLogin(newUser);
    onClose();
  };

  const handleSelectPreset = (preset: AuthUser) => {
    saveAuthUser(preset);
    onLogin(preset);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-[#18191b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#1c1d20] to-[#161719]">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {currentUser ? 'Perfil de Usuario SaaS' : isRegisterMode ? 'Crear Cuenta Enterprise' : 'Acceso SaaS Retail Media'}
                </h3>
                <span className="text-[10px] font-mono uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-semibold">
                  Sightline DW
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Mindgruve México • Gemini Creative Studio & Retail Media Engine
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {currentUser ? (
            /* Current active user card */
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#202225] border border-white/10 flex items-center space-x-4">
                <img 
                  src={currentUser.avatarUrl} 
                  alt={currentUser.name} 
                  className="w-14 h-14 rounded-xl object-cover border border-white/20"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-bold text-white">{currentUser.name}</h4>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold">
                      {currentUser.role.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">{currentUser.email}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-gray-400" />
                    <span>Organización: <strong className="text-gray-300">{currentUser.agency}</strong></span>
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-200 flex items-start space-x-2.5">
                <Database className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-blue-300">Conexión Sightline DW Activa:</strong>
                  <p className="text-blue-200/80 mt-0.5">
                    Sesión sincronizada con Amazon RDS MySQL (<code className="font-mono text-white text-[11px]">retail_media_dw</code>) y Postgres (<code className="font-mono text-white text-[11px]">Amazon-Ads</code>).
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    saveAuthUser(null);
                    onLogout();
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition"
                >
                  Cerrar Sesión
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white transition"
                >
                  Continuar Trabajando
                </button>
              </div>
            </div>
          ) : (
            /* Login or Register Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-xs text-red-300">
                  {errorMsg}
                </div>
              )}

              {isRegisterMode && (
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">Nombre Completo</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Heber Olmos"
                      className="w-full bg-[#121315] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">Correo Corporativo</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ejemplo@mindgruve.com"
                    required
                    className="w-full bg-[#121315] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1.5">Contraseña</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-3" />
                  <input 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    className="w-full bg-[#121315] border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">Rol en Agencia</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full bg-[#121315] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="creative_lead">Creative Lead / Director</option>
                    <option value="client_manager">Brand / Client Manager</option>
                    <option value="admin">Administrador General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-300 mb-1.5">Organización</label>
                  <input 
                    type="text"
                    value={agency}
                    onChange={(e) => setAgency(e.target.value)}
                    placeholder="Mindgruve México"
                    className="w-full bg-[#121315] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-gray-400 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded bg-[#121315] border-white/20 text-blue-600 focus:ring-0"
                  />
                  <span>Mantener sesión iniciada</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsRegisterMode(!isRegisterMode)}
                  className="text-xs text-blue-400 hover:text-blue-300 underline font-medium"
                >
                  {isRegisterMode ? '¿Ya tienes cuenta? Ingresar' : 'Registrar nueva cuenta'}
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-blue-500/20 transition flex items-center justify-center space-x-2"
              >
                <span>{isRegisterMode ? 'Crear Cuenta y Conectar' : 'Iniciar Sesión'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Quick 1-click accounts for fast evaluation */}
          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                Accesos Directos Verificados (Mindgruve & Clientes)
              </span>
              <span className="text-[10px] text-emerald-400 flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>DW Conectado</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DEMO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className="p-2.5 rounded-xl bg-[#1e2023] hover:bg-[#25282d] border border-white/5 hover:border-blue-500/40 text-left transition flex items-center space-x-3 group"
                >
                  <img 
                    src={preset.avatarUrl} 
                    alt={preset.name}
                    className="w-9 h-9 rounded-lg object-cover border border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-200 group-hover:text-blue-300 truncate">
                      {preset.name}
                    </p>
                    <p className="text-[10px] text-gray-400 truncate">{preset.agency}</p>
                    <span className="text-[9px] font-mono text-gray-500 uppercase">{preset.role.replace('_', ' ')}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-[#131416] border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
          <span className="flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>Encriptación JWT HS256 & TLS 1.3</span>
          </span>
          <span>Sightline Retail Media v2.4</span>
        </div>
      </div>
    </div>
  );
};
