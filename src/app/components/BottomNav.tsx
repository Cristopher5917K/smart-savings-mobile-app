import { Home, CreditCard, TrendingUp, Target, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

const navItems = [
  { icon: Home, label: 'Inicio', path: '/dashboard' },
  { icon: CreditCard, label: 'Gastos', path: '/gastos/nuevo' },
  { icon: TrendingUp, label: 'Ingresos', path: '/ingresos/nuevo' },
  { icon: Target, label: 'Metas', path: '/metas' },
  { icon: User, label: 'Perfil', path: '/perfil' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/gastos/nuevo') return location.pathname.startsWith('/gastos');
    if (path === '/ingresos/nuevo') return location.pathname.startsWith('/ingresos');
    return location.pathname === path;
  };

  return (
    <div
      className="flex items-center justify-around px-2 py-2"
      style={{
        background: 'white',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.06)',
      }}
    >
      {navItems.map((item) => {
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition-all cursor-pointer relative"
            style={active ? { color: '#27AE60' } : { color: '#94A3B8' }}
          >
            {active && (
              <div
                className="absolute inset-0 rounded-2xl"
                style={{ background: 'rgba(39,174,96,0.08)' }}
              />
            )}
            <item.icon size={20} strokeWidth={active ? 2.5 : 1.5} />
            <span
              className="text-[10px] font-semibold leading-none"
              style={{ fontWeight: active ? 700 : 500 }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
