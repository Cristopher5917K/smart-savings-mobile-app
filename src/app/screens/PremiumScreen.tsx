import { useNavigate } from 'react-router';
import { ChevronLeft, Star, Check, Zap, BarChart2, Shield, Bell, Headphones } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { toast } from 'sonner';

const features = [
  { icon: BarChart2, label: 'Análisis avanzado de gastos', desc: 'Gráficas detalladas y predicciones IA' },
  { icon: Zap, label: 'Ahorro automático inteligente', desc: 'Reglas automáticas según tus patrones' },
  { icon: Shield, label: 'Protección contra fraudes', desc: 'Alertas en tiempo real y bloqueo rápido' },
  { icon: Bell, label: 'Notificaciones ilimitadas', desc: 'Sin restricciones en alertas personalizadas' },
  { icon: Headphones, label: 'Soporte prioritario 24/7', desc: 'Chat directo con asesor financiero' },
];

const plans = [
  { id: 'mensual', label: 'Mensual', price: '$99', period: '/mes', note: 'Sin permanencia', highlight: false },
  { id: 'anual', label: 'Anual', price: '$799', period: '/año', note: 'Ahorra 33%', highlight: true },
];

export function PremiumScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          background: 'linear-gradient(160deg, #7c3a00 0%, #b45309 50%, #d97706 100%)',
          paddingBottom: '32px',
        }}
      >
        <div className="absolute -top-10 -right-10 rounded-full opacity-20" style={{ width: 160, height: 160, background: '#fbbf24' }} />
        <div className="absolute bottom-0 left-0 right-0 h-16 opacity-10" style={{ background: 'linear-gradient(to top, white, transparent)' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4 mb-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Smart Savings Pro</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.6)' }}>Tu membresía Premium · Activa</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
            <Star size={16} color="white" fill="white" />
          </div>
        </div>

        {/* Active badge */}
        <div className="mx-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
            <Check size={16} color="white" />
          </div>
          <div className="flex-1">
            <p className="text-white text-xs font-extrabold">Plan Anual activo</p>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.6)' }}>Próxima renovación: 12 de enero 2026 · $799</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Features */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Lo que incluye tu plan</p>
        <div className="rounded-2xl overflow-hidden mb-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          {features.map((f, idx) => (
            <div key={f.label} className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: idx < features.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(245,158,11,0.1)' }}>
                <f.icon size={16} color="#F59E0B" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>{f.label}</p>
                <p className="text-[10px] text-gray-400">{f.desc}</p>
              </div>
              <Check size={14} color="#27AE60" />
            </div>
          ))}
        </div>

        {/* Plan options */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Cambiar plan</p>
        <div className="flex gap-3 mb-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="flex-1 rounded-2xl p-4 relative"
              style={{
                background: plan.highlight ? 'linear-gradient(135deg, rgba(180,83,9,0.08), rgba(217,119,6,0.05))' : 'white',
                border: plan.highlight ? '2px solid rgba(180,83,9,0.3)' : '2px solid #E2E8F0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
            >
              {plan.highlight && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[9px] font-extrabold px-2.5 py-0.5 rounded-full text-white" style={{ background: '#b45309' }}>
                  Recomendado
                </span>
              )}
              <p className="text-xs font-extrabold mb-1" style={{ color: '#0D2B55' }}>{plan.label}</p>
              <div className="flex items-end gap-0.5 mb-1">
                <span className="text-xl font-extrabold" style={{ color: plan.highlight ? '#b45309' : '#0D2B55' }}>{plan.price}</span>
                <span className="text-[10px] text-gray-400 mb-0.5">{plan.period}</span>
              </div>
              <p className="text-[10px]" style={{ color: plan.highlight ? '#b45309' : '#94A3B8' }}>{plan.note}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => toast.info('Administrando suscripción…')}
          className="w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #b45309, #d97706)', color: 'white', boxShadow: '0 8px 24px rgba(180,83,9,0.3)' }}
        >
          <Star size={16} fill="white" />
          Administrar membresía
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
