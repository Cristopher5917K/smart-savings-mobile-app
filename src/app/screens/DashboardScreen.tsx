import { Bell, TrendingUp, TrendingDown, ChevronRight, Car, ShoppingBag, Zap, Lightbulb, ArrowUpRight, ArrowDownRight, Coffee, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router';
import { BottomNav } from '../components/BottomNav';
import { PriceComparator } from '../components/PriceComparator';

const recommendations = [
  {
    id: 1,
    icon: <Car size={18} color="#E74C3C" />,
    bg: 'rgba(231,76,60,0.1)',
    title: 'Reduce gasto en transporte',
    description: 'Gastaste 42% más que el mes pasado en Uber y taxi.',
    tag: 'Ahorra hasta $1,200',
    tagBg: 'rgba(231,76,60,0.1)',
    tagColor: '#E74C3C',
  },
  {
    id: 2,
    icon: <ShoppingBag size={18} color="#F39C12" />,
    bg: 'rgba(243,156,18,0.1)',
    title: 'Evita compras impulsivas',
    description: 'Detectamos 8 compras >$500 en los últimos 15 días.',
    tag: 'Alto impacto',
    tagBg: 'rgba(243,156,18,0.1)',
    tagColor: '#F39C12',
  },
  {
    id: 3,
    icon: <Zap size={18} color="#27AE60" />,
    bg: 'rgba(39,174,96,0.1)',
    title: 'Activa ahorro automático',
    description: 'Con $500/semana alcanzarías tu Fondo de Emergencia en 4 meses.',
    tag: 'Recomendado',
    tagBg: 'rgba(39,174,96,0.1)',
    tagColor: '#27AE60',
  },
];

const transactions = [
  { id: 1, name: 'Supermercado Chedraui', category: 'Alimentación', amount: -850, icon: <Utensils size={16} />, color: '#E74C3C', date: 'Hoy, 8:30 AM' },
  { id: 2, name: 'Sueldo Mensual', category: 'Ingreso', amount: 22500, icon: <TrendingUp size={16} />, color: '#27AE60', date: 'Ayer, 9:00 AM' },
  { id: 3, name: 'Starbucks', category: 'Entretenimiento', amount: -185, icon: <Coffee size={16} />, color: '#E74C3C', date: 'Ayer, 2:15 PM' },
  { id: 4, name: 'Netflix', category: 'Servicios', amount: -289, icon: <Zap size={16} />, color: '#E74C3C', date: '01 May' },
];

export function DashboardScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      {/* Header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)',
          paddingBottom: '56px',
        }}
      >
        {/* Decorative circle */}
        <div
          className="absolute -top-12 -right-12 rounded-full opacity-10"
          style={{ width: 160, height: 160, background: '#27AE60' }}
        />
        <div
          className="absolute -bottom-8 -left-8 rounded-full opacity-5"
          style={{ width: 120, height: 120, background: '#2980b9' }}
        />

        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-8 pb-0 text-white/50 text-xs">
          <span className="font-semibold text-white/70">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 4, 5, 4].map((h, i) => (
                <div key={i} className="w-1 rounded-sm bg-white/60" style={{ height: `${h * 2}px` }} />
              ))}
            </div>
            <svg viewBox="0 0 24 12" width="20" height="10" fill="white" opacity={0.6}>
              <rect x="0" y="3" width="4" height="9" rx="1" />
              <rect x="6" y="2" width="4" height="10" rx="1" />
              <rect x="12" y="0" width="4" height="12" rx="1" />
              <rect x="18" y="0" width="4" height="12" rx="1" />
            </svg>
            <div
              className="flex items-center rounded-sm px-1 py-0.5"
              style={{ border: '1px solid rgba(255,255,255,0.4)', gap: '2px' }}
            >
              <div className="bg-white/70 rounded-sm" style={{ width: '12px', height: '6px' }} />
              <div
                className="rounded-r-sm"
                style={{ width: '2px', height: '4px', background: 'rgba(255,255,255,0.4)' }}
              />
            </div>
          </div>
        </div>

        {/* Greeting */}
        <div className="flex justify-between items-start px-5 pt-4">
          <div>
            <p className="text-blue-200/70 text-[11px] mb-0.5">Domingo, 3 de mayo de 2025</p>
            <h2 className="text-white text-xl font-extrabold">Hola, Cristian 👋</h2>
          </div>
          <button
            onClick={() => navigate('/perfil/notificaciones')}
            className="relative w-10 h-10 rounded-2xl flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <Bell size={18} color="white" strokeWidth={1.5} />
            <span
              className="absolute top-2 right-2 w-2 h-2 rounded-full"
              style={{ background: '#E74C3C', border: '1.5px solid #0D2B55' }}
            />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-2" style={{ scrollbarWidth: 'none' }}>
        {/* Balance card — overlaps header */}
        <div className="px-4 -mt-12">
          <div
            className="rounded-3xl p-5"
            style={{
              background: 'white',
              boxShadow: '0 8px 32px rgba(13,43,85,0.12)',
            }}
          >
            <div className="flex justify-between items-start mb-1">
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">
                Saldo disponible
              </p>
              <span
                className="text-xs font-bold px-2 py-1 rounded-full"
                style={{ background: 'rgba(39,174,96,0.1)', color: '#27AE60' }}
              >
                ↑ +12.5%
              </span>
            </div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-extrabold tracking-tight" style={{ color: '#0D2B55' }}>
                $24,850
              </span>
              <span className="text-base font-bold mb-0.5" style={{ color: '#94A3B8' }}>
                .00
              </span>
            </div>
            <p className="text-gray-300 text-xs">Actualizado hoy · 9:41 AM</p>

            {/* Mini cards */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                onClick={() => navigate('/ingresos/nuevo')}
                className="rounded-2xl p-3.5 text-left cursor-pointer transition-all"
                style={{ background: 'rgba(39,174,96,0.07)', border: '1px solid rgba(39,174,96,0.15)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(39,174,96,0.15)' }}
                  >
                    <ArrowUpRight size={14} color="#27AE60" strokeWidth={2.5} />
                  </div>
                  <span className="text-[10px] font-semibold text-gray-500">Ingresos del mes</span>
                </div>
                <p className="text-sm font-extrabold" style={{ color: '#27AE60' }}>
                  $32,500.00
                </p>
              </button>

              <button
                onClick={() => navigate('/gastos/nuevo')}
                className="rounded-2xl p-3.5 text-left cursor-pointer transition-all"
                style={{ background: 'rgba(231,76,60,0.07)', border: '1px solid rgba(231,76,60,0.15)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-7 h-7 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(231,76,60,0.15)' }}
                  >
                    <ArrowDownRight size={14} color="#E74C3C" strokeWidth={2.5} />
                  </div>
                  <span className="text-[10px] font-semibold text-gray-500">Gastos del mes</span>
                </div>
                <p className="text-sm font-extrabold" style={{ color: '#E74C3C' }}>
                  $7,650.00
                </p>
              </button>
            </div>
          </div>
        </div>

        {/* Savings capacity */}
        <div className="px-4 mt-4">
          <div
            className="rounded-2xl p-4"
            style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
          >
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-sm font-bold" style={{ color: '#0D2B55' }}>
                  Capacidad de ahorro
                </h3>
                <p className="text-[10px] text-gray-400">Este mes</p>
              </div>
              <span className="text-lg font-extrabold" style={{ color: '#27AE60' }}>
                68%
              </span>
            </div>
            <div className="relative h-3 rounded-full overflow-hidden" style={{ background: '#F1F5F9' }}>
              <div
                className="absolute left-0 top-0 h-full rounded-full transition-all"
                style={{
                  width: '68%',
                  background: 'linear-gradient(90deg, #27AE60, #2ecc71)',
                }}
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-[10px] text-gray-400">$16,850 ahorrados</span>
              <span className="text-[10px] text-gray-400">Meta: $24,779</span>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="px-4 mt-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(39,174,96,0.1)' }}
              >
                <Lightbulb size={13} color="#27AE60" />
              </div>
              <h3 className="text-sm font-bold" style={{ color: '#0D2B55' }}>
                Recomendaciones inteligentes
              </h3>
            </div>
            <button onClick={() => navigate('/perfil/presupuestos')} className="text-[10px] font-semibold cursor-pointer" style={{ color: '#27AE60' }}>
              Ver todo
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="flex items-start gap-3 p-3.5 rounded-2xl"
                style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
              >
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: rec.bg }}
                >
                  {rec.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold" style={{ color: '#0D2B55' }}>
                    {rec.title}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{rec.description}</p>
                  <span
                    className="inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: rec.tagBg, color: rec.tagColor }}
                  >
                    {rec.tag}
                  </span>
                </div>
                <ChevronRight size={14} color="#CBD5E1" className="flex-shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>

        {/* Price Comparator */}
        <PriceComparator />

        {/* Recent transactions */}
        <div className="px-4 mt-4 mb-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold" style={{ color: '#0D2B55' }}>
              Transacciones recientes
            </h3>
            <button onClick={() => navigate('/perfil/historial')} className="text-[10px] font-semibold cursor-pointer" style={{ color: '#27AE60' }}>
              Ver todo
            </button>
          </div>

          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
          >
            {transactions.map((tx, idx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 px-4 py-3.5"
                style={{
                  borderBottom:
                    idx < transactions.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none',
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${tx.color}15` }}
                >
                  <span style={{ color: tx.color }}>{tx.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: '#1e293b' }}>
                    {tx.name}
                  </p>
                  <p className="text-[10px] text-gray-400">{tx.date}</p>
                </div>
                <span
                  className="text-xs font-extrabold flex-shrink-0"
                  style={{ color: tx.amount > 0 ? '#27AE60' : '#E74C3C' }}
                >
                  {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}.00
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
