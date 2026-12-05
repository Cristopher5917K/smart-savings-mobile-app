import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  LogOut, Bell, Shield, ChevronRight, CreditCard, HelpCircle,
  Star, Edit3, Target, TrendingUp, Award, CalendarDays, Check, X, Camera,
} from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { CircularProgress } from '../components/CircularProgress';
import { FinancialCalendar } from '../components/FinancialCalendar';
import { toast } from 'sonner';

const menuSections = [
  {
    title: 'Finanzas',
    items: [
      { icon: CreditCard, label: 'Métodos de pago', description: '2 tarjetas vinculadas', color: '#3B82F6', route: '/perfil/pagos' },
      { icon: Target, label: 'Mis presupuestos', description: 'Configura límites mensuales', color: '#27AE60', route: '/perfil/presupuestos' },
      { icon: TrendingUp, label: 'Historial completo', description: 'Todos tus movimientos', color: '#8B5CF6', route: '/perfil/historial' },
    ],
  },
  {
    title: 'Configuración',
    items: [
      { icon: Bell, label: 'Notificaciones', description: 'Alertas y recordatorios', color: '#F59E0B', route: '/perfil/notificaciones' },
      { icon: Shield, label: 'Seguridad', description: 'PIN, biometría, contraseña', color: '#E74C3C', route: '/perfil/seguridad' },
      { icon: Star, label: 'Membresía Premium', description: 'Smart Savings Pro · Activo', color: '#F59E0B', route: '/perfil/premium' },
    ],
  },
  {
    title: 'Soporte',
    items: [
      { icon: HelpCircle, label: 'Centro de ayuda', description: 'Preguntas frecuentes', color: '#64748B', route: '/perfil/ayuda' },
    ],
  },
];

export function ProfileScreen() {
  const navigate = useNavigate();
  const [showCalendar, setShowCalendar] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [name, setName] = useState('Cristian Méndez');
  const [email, setEmail] = useState('cristian@smartsavings.mx');
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');

  const openEdit = () => {
    setNameInput(name);
    setEmailInput(email);
    setShowEditProfile(true);
  };

  const saveEdit = () => {
    if (nameInput.trim()) setName(nameInput.trim());
    if (emailInput.trim()) setEmail(emailInput.trim());
    setShowEditProfile(false);
    toast.success('Perfil actualizado');
  };

  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      {showCalendar && <FinancialCalendar onClose={() => setShowCalendar(false)} />}

      {/* Edit profile modal */}
      {showEditProfile && (
        <div className="absolute inset-0 z-50 flex items-end" style={{ background: 'rgba(13,43,85,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full rounded-t-3xl p-5" style={{ background: 'white' }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-extrabold text-sm" style={{ color: '#0D2B55' }}>Editar perfil</h3>
              <button onClick={() => setShowEditProfile(false)}><X size={18} color="#94A3B8" /></button>
            </div>

            {/* Avatar change */}
            <div className="flex flex-col items-center mb-5">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-extrabold text-white" style={{ background: 'linear-gradient(135deg, #27AE60, #2ecc71)' }}>
                  {initials}
                </div>
                <button
                  onClick={() => toast.info('Selecciona una foto de tu galería')}
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ background: '#0D2B55', border: '2px solid white' }}
                >
                  <Camera size={12} color="white" />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2">Toca para cambiar foto</p>
            </div>

            <div className="flex flex-col gap-3 mb-5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: '#94A3B8' }}>Nombre completo</label>
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-semibold outline-none"
                  style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#0D2B55' }}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: '#94A3B8' }}>Correo electrónico</label>
                <input
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl text-sm font-semibold outline-none"
                  style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#0D2B55' }}
                  type="email"
                />
              </div>
            </div>

            <button
              onClick={saveEdit}
              className="w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #0D2B55, #1a4a8a)', boxShadow: '0 8px 24px rgba(13,43,85,0.3)' }}
            >
              <Check size={16} />
              Guardar cambios
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '20px' }}
      >
        <div className="absolute -top-6 -right-6 rounded-full opacity-10" style={{ width: 100, height: 100, background: '#27AE60' }} />

        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 4, 5, 4].map((h, i) => (
                <div key={i} className="w-1 rounded-sm" style={{ height: `${h * 2}px`, background: 'rgba(255,255,255,0.6)' }} />
              ))}
            </div>
            <div className="flex items-center rounded-sm px-1 py-0.5" style={{ border: '1px solid rgba(255,255,255,0.4)', gap: '2px' }}>
              <div className="rounded-sm" style={{ width: '12px', height: '6px', background: 'rgba(255,255,255,0.7)' }} />
              <div className="rounded-r-sm" style={{ width: '2px', height: '4px', background: 'rgba(255,255,255,0.4)' }} />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-5 pt-4">
          <h1 className="text-white text-xl font-extrabold">Mi Perfil</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCalendar(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl cursor-pointer"
              style={{ background: 'rgba(39,174,96,0.2)', border: '1px solid rgba(39,174,96,0.3)' }}
            >
              <CalendarDays size={13} color="#27AE60" />
              <span className="text-[11px] font-semibold" style={{ color: '#27AE60' }}>Calendario</span>
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <LogOut size={13} color="rgba(255,255,255,0.7)" />
              <span className="text-[11px] text-white/70 font-semibold">Salir</span>
            </button>
          </div>
        </div>

        {/* Profile card */}
        <div className="mx-4 mt-4">
          <div
            className="rounded-2xl p-4 flex items-center gap-4"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <div className="relative">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-extrabold text-white"
                style={{ background: 'linear-gradient(135deg, #27AE60, #2ecc71)' }}
              >
                {initials}
              </div>
              <button
                onClick={openEdit}
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: '#0D2B55', border: '2px solid rgba(255,255,255,0.2)' }}
              >
                <Edit3 size={10} color="white" />
              </button>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-white font-extrabold text-base">{name}</p>
              <p className="text-white/60 text-xs">{email}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span
                  className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.2)', color: '#F59E0B' }}
                >
                  <Star size={9} fill="#F59E0B" />
                  Premium Pro
                </span>
                <span className="text-[10px] text-white/40">· Miembro desde 2023</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Stats row — clickable */}
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <h3 className="text-xs font-extrabold mb-3" style={{ color: '#0D2B55' }}>Resumen financiero</h3>
          <div className="grid grid-cols-3 gap-3">
            <button onClick={() => navigate('/perfil/presupuestos')} className="flex flex-col items-center gap-1 cursor-pointer">
              <CircularProgress percentage={68} color="#27AE60" size={56} strokeWidth={5} />
              <span className="text-[10px] text-gray-400 text-center">Ahorro</span>
            </button>
            <button onClick={() => navigate('/metas')} className="flex flex-col items-center gap-1 cursor-pointer">
              <CircularProgress percentage={82} color="#3B82F6" size={56} strokeWidth={5} />
              <span className="text-[10px] text-gray-400 text-center">Metas</span>
            </button>
            <button onClick={() => navigate('/perfil/presupuestos')} className="flex flex-col items-center gap-1 cursor-pointer">
              <CircularProgress percentage={45} color="#F59E0B" size={56} strokeWidth={5} />
              <span className="text-[10px] text-gray-400 text-center">Presupuesto</span>
            </button>
          </div>
        </div>

        {/* Achievement badge — clickable → premium */}
        <button
          onClick={() => navigate('/perfil/premium')}
          className="w-full rounded-2xl p-4 mb-4 flex items-center gap-3 text-left"
          style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(251,191,36,0.05))',
            border: '1.5px solid rgba(245,158,11,0.2)',
          }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(245,158,11,0.15)' }}>
            <Award size={20} color="#F59E0B" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-extrabold" style={{ color: '#0D2B55' }}>¡Ahorrador del mes! 🏆</p>
            <p className="text-[10px] text-gray-400">Lograste un 68% de capacidad de ahorro en abril. ¡Sigue así!</p>
          </div>
          <ChevronRight size={14} color="#CBD5E1" />
        </button>

        {/* Menu sections */}
        {menuSections.map((section) => (
          <div key={section.title} className="mb-4">
            <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>
              {section.title}
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              {section.items.map((item, idx) => (
                <button
                  key={item.label}
                  onClick={() => navigate(item.route)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 cursor-pointer transition-all text-left"
                  style={{ borderBottom: idx < section.items.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}12` }}>
                    <item.icon size={16} color={item.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>{item.label}</p>
                    <p className="text-[10px] text-gray-400">{item.description}</p>
                  </div>
                  <ChevronRight size={14} color="#CBD5E1" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <p className="text-center text-[10px] text-gray-300 mt-2 mb-2">
          Smart Savings v2.1.0 · Machine Intelligence Logical Frameworks
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
