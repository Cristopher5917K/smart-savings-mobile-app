import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Bell, TrendingDown, Target, PiggyBank, CreditCard, Zap } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

type NotifSetting = { id: string; icon: React.ElementType; iconColor: string; label: string; description: string; enabled: boolean };

const initialSettings: NotifSetting[] = [
  { id: 'gastos', icon: TrendingDown, iconColor: '#E74C3C', label: 'Alertas de gastos', description: 'Aviso cuando superes el 80% de tu presupuesto', enabled: true },
  { id: 'metas', icon: Target, iconColor: '#3B82F6', label: 'Progreso de metas', description: 'Actualizaciones semanales de tus metas', enabled: true },
  { id: 'ahorro', icon: PiggyBank, iconColor: '#27AE60', label: 'Recordatorio de ahorro', description: 'Aviso el día programado para depositar', enabled: false },
  { id: 'pagos', icon: CreditCard, iconColor: '#F59E0B', label: 'Pagos próximos', description: '3 días antes de cada pago fijo', enabled: true },
  { id: 'noticias', icon: Zap, iconColor: '#8B5CF6', label: 'Consejos financieros', description: 'Tips semanales personalizados', enabled: false },
];

const recentAlerts = [
  { id: 1, text: 'Excediste el 80% de Transporte', time: 'Hace 2h', color: '#E74C3C', emoji: '⚠️' },
  { id: 2, text: 'Meta Vacaciones al 65%', time: 'Ayer', color: '#3B82F6', emoji: '🎯' },
  { id: 3, text: 'Pago Netflix en 3 días', time: 'Hace 2 días', color: '#F59E0B', emoji: '📅' },
];

export function NotificationsScreen() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<NotifSetting[]>(initialSettings);

  const toggle = (id: string) => {
    setSettings((prev) => prev.map((s) => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div className="relative overflow-hidden flex-shrink-0" style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}>
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#F59E0B' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Notificaciones</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Alertas y recordatorios</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.25)', border: '1px solid rgba(245,158,11,0.3)' }}>
            <Bell size={16} color="white" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Recent alerts */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Alertas recientes</p>
        <div className="rounded-2xl overflow-hidden mb-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          {recentAlerts.map((a, idx) => (
            <div
              key={a.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: idx < recentAlerts.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${a.color}10` }}>
                {a.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: '#1e293b' }}>{a.text}</p>
                <p className="text-[10px] text-gray-400">{a.time}</p>
              </div>
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: a.color }} />
            </div>
          ))}
        </div>

        {/* Toggle settings */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Configurar alertas</p>
        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          {settings.map((s, idx) => (
            <div
              key={s.id}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: idx < settings.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${s.iconColor}12` }}>
                <s.icon size={16} color={s.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>{s.label}</p>
                <p className="text-[10px] text-gray-400">{s.description}</p>
              </div>
              {/* Toggle */}
              <button
                onClick={() => toggle(s.id)}
                className="relative flex-shrink-0 rounded-full transition-all cursor-pointer"
                style={{
                  width: '42px', height: '24px',
                  background: s.enabled ? '#27AE60' : '#E2E8F0',
                }}
              >
                <div
                  className="absolute top-1 rounded-full bg-white transition-all"
                  style={{ width: '16px', height: '16px', left: s.enabled ? '22px' : '4px' }}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
