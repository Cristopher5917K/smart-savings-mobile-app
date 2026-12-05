import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, TrendingUp, TrendingDown, Search, Filter, Utensils, Car, Coffee, Zap, ShoppingBag } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';

type Tx = { id: number; name: string; category: string; amount: number; date: string; icon: React.ReactNode; color: string };

const allTx: Tx[] = [
  { id: 1, name: 'Supermercado Chedraui', category: 'Alimentación', amount: -850, date: '3 May', icon: <Utensils size={15} />, color: '#F59E0B' },
  { id: 2, name: 'Sueldo Mensual', category: 'Ingreso', amount: 22500, date: '1 May', icon: <TrendingUp size={15} />, color: '#27AE60' },
  { id: 3, name: 'Starbucks', category: 'Entretenimiento', amount: -185, date: '2 May', icon: <Coffee size={15} />, color: '#8B5CF6' },
  { id: 4, name: 'Netflix', category: 'Servicios', amount: -289, date: '1 May', icon: <Zap size={15} />, color: '#EF4444' },
  { id: 5, name: 'Uber', category: 'Transporte', amount: -320, date: '30 Abr', icon: <Car size={15} />, color: '#3B82F6' },
  { id: 6, name: 'Freelance proyecto', category: 'Ingreso', amount: 8500, date: '28 Abr', icon: <TrendingUp size={15} />, color: '#27AE60' },
  { id: 7, name: 'Walmart', category: 'Alimentación', amount: -1240, date: '27 Abr', icon: <ShoppingBag size={15} />, color: '#F59E0B' },
  { id: 8, name: 'Spotify', category: 'Servicios', amount: -99, date: '26 Abr', icon: <Zap size={15} />, color: '#EF4444' },
  { id: 9, name: 'Gasolina Shell', category: 'Transporte', amount: -780, date: '25 Abr', icon: <Car size={15} />, color: '#3B82F6' },
  { id: 10, name: 'Restaurante El Greco', category: 'Alimentación', amount: -465, date: '24 Abr', icon: <Utensils size={15} />, color: '#F59E0B' },
];

const filters = ['Todos', 'Ingresos', 'Gastos'];

export function HistoryScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');

  const filtered = allTx.filter((tx) => {
    const matchQuery = tx.name.toLowerCase().includes(query.toLowerCase()) || tx.category.toLowerCase().includes(query.toLowerCase());
    const matchFilter =
      activeFilter === 'Todos' ? true :
      activeFilter === 'Ingresos' ? tx.amount > 0 :
      tx.amount < 0;
    return matchQuery && matchFilter;
  });

  const totalIn = allTx.filter((t) => t.amount > 0).reduce((a, b) => a + b.amount, 0);
  const totalOut = allTx.filter((t) => t.amount < 0).reduce((a, b) => a + Math.abs(b.amount), 0);

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div className="relative overflow-hidden flex-shrink-0" style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}>
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#8B5CF6' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Historial completo</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Todos tus movimientos</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.25)', border: '1px solid rgba(139,92,246,0.3)' }}>
            <Filter size={16} color="white" />
          </div>
        </div>

        {/* Summary row */}
        <div className="flex gap-3 mx-4 mt-4">
          <div className="flex-1 px-3 py-2.5 rounded-2xl" style={{ background: 'rgba(39,174,96,0.15)', border: '1px solid rgba(39,174,96,0.2)' }}>
            <div className="flex items-center gap-1.5 mb-0.5">
              <TrendingUp size={11} color="#27AE60" />
              <span className="text-[9px] font-semibold text-white/60">Ingresos</span>
            </div>
            <p className="text-sm font-extrabold" style={{ color: '#27AE60' }}>+${totalIn.toLocaleString()}</p>
          </div>
          <div className="flex-1 px-3 py-2.5 rounded-2xl" style={{ background: 'rgba(231,76,60,0.15)', border: '1px solid rgba(231,76,60,0.2)' }}>
            <div className="flex items-center gap-1.5 mb-0.5">
              <TrendingDown size={11} color="#E74C3C" />
              <span className="text-[9px] font-semibold text-white/60">Gastos</span>
            </div>
            <p className="text-sm font-extrabold" style={{ color: '#E74C3C' }}>-${totalOut.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-2xl mb-3" style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <Search size={14} color="#94A3B8" />
          <input
            className="flex-1 text-xs outline-none bg-transparent placeholder-gray-300"
            style={{ color: '#334155' }}
            placeholder="Buscar transacción…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-3 py-1.5 rounded-full text-[11px] font-bold cursor-pointer"
              style={
                activeFilter === f
                  ? { background: '#0D2B55', color: 'white' }
                  : { background: 'white', color: '#94A3B8', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {/* Transaction list */}
        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          {filtered.length === 0 ? (
            <p className="text-center text-xs text-gray-300 py-8">Sin resultados</p>
          ) : (
            filtered.map((tx, idx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 px-4 py-3.5"
                style={{ borderBottom: idx < filtered.length - 1 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${tx.color}15` }}>
                  <span style={{ color: tx.color }}>{tx.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: '#1e293b' }}>{tx.name}</p>
                  <p className="text-[10px] text-gray-400">{tx.category} · {tx.date}</p>
                </div>
                <span className="text-xs font-extrabold flex-shrink-0" style={{ color: tx.amount > 0 ? '#27AE60' : '#E74C3C' }}>
                  {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
