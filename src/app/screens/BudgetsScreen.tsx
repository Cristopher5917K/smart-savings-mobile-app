import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Target, Plus, Edit2, Check, X } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { toast } from 'sonner';

type Budget = { id: number; category: string; emoji: string; limit: number; spent: number; color: string };

const initialBudgets: Budget[] = [
  { id: 1, category: 'Alimentación', emoji: '🛒', limit: 4000, spent: 2850, color: '#F59E0B' },
  { id: 2, category: 'Transporte', emoji: '🚗', limit: 2000, spent: 1750, color: '#3B82F6' },
  { id: 3, category: 'Entretenimiento', emoji: '🎬', limit: 1500, spent: 620, color: '#8B5CF6' },
  { id: 4, category: 'Hogar', emoji: '🏠', limit: 3500, spent: 2148, color: '#10B981' },
  { id: 5, category: 'Servicios', emoji: '⚡', limit: 1200, spent: 538, color: '#EF4444' },
];

export function BudgetsScreen() {
  const navigate = useNavigate();
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const startEdit = (b: Budget) => { setEditingId(b.id); setEditValue(String(b.limit)); };
  const saveEdit = (id: number) => {
    const val = parseFloat(editValue);
    if (!isNaN(val) && val > 0) {
      setBudgets((prev) => prev.map((b) => b.id === id ? { ...b, limit: val } : b));
      toast.success('Presupuesto actualizado');
    }
    setEditingId(null);
  };

  const totalLimit = budgets.reduce((a, b) => a + b.limit, 0);
  const totalSpent = budgets.reduce((a, b) => a + b.spent, 0);
  const globalPct = Math.round((totalSpent / totalLimit) * 100);

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}
      >
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#27AE60' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Mis presupuestos</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Límites mensuales por categoría</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(39,174,96,0.25)', border: '1px solid rgba(39,174,96,0.3)' }}>
            <Target size={16} color="white" />
          </div>
        </div>

        {/* Global summary inside header */}
        <div className="mx-4 mt-4 px-4 py-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.12)' }}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/70 text-[10px] font-semibold">Gasto total vs presupuesto</span>
            <span className="text-white font-extrabold text-xs">{globalPct}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.15)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${globalPct}%`,
                background: globalPct > 85 ? '#E74C3C' : globalPct > 65 ? '#F59E0B' : '#27AE60',
              }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-white/50 text-[9px]">${totalSpent.toLocaleString()} gastados</span>
            <span className="text-white/50 text-[9px]">${totalLimit.toLocaleString()} límite</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        <div className="flex flex-col gap-3">
          {budgets.map((b) => {
            const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
            const over = b.spent > b.limit;
            return (
              <div key={b.id} className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${b.color}12` }}>
                    {b.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold" style={{ color: '#0D2B55' }}>{b.category}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[10px] font-semibold" style={{ color: over ? '#E74C3C' : '#64748B' }}>
                        ${b.spent.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-gray-300">/</span>
                      {editingId === b.id ? (
                        <div className="flex items-center gap-1">
                          <span className="text-[10px] text-gray-400">$</span>
                          <input
                            type="number"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-16 text-[10px] font-bold outline-none border-b"
                            style={{ borderColor: b.color, color: '#0D2B55' }}
                            autoFocus
                          />
                          <button onClick={() => saveEdit(b.id)}><Check size={12} color="#27AE60" /></button>
                          <button onClick={() => setEditingId(null)}><X size={12} color="#94A3B8" /></button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400">${b.limit.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold" style={{ color: over ? '#E74C3C' : b.color }}>{pct}%</span>
                    {editingId !== b.id && (
                      <button onClick={() => startEdit(b)} className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${b.color}10` }}>
                        <Edit2 size={11} color={b.color} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: '#F1F5F9' }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct}%`,
                      background: over
                        ? 'linear-gradient(90deg, #E74C3C, #ff6b6b)'
                        : pct > 80
                        ? 'linear-gradient(90deg, #F59E0B, #fbbf24)'
                        : `linear-gradient(90deg, ${b.color}, ${b.color}cc)`,
                    }}
                  />
                </div>
                {over && (
                  <p className="text-[9px] font-bold mt-1.5" style={{ color: '#E74C3C' }}>
                    ⚠️ Excediste tu límite por ${(b.spent - b.limit).toLocaleString()}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <button
          onClick={() => toast.info('Agrega una nueva categoría de presupuesto')}
          className="w-full flex items-center justify-center gap-2 py-4 mt-3 rounded-2xl border-2 border-dashed cursor-pointer"
          style={{ borderColor: 'rgba(13,43,85,0.15)', color: '#0D2B55' }}
        >
          <Plus size={16} />
          <span className="text-sm font-bold">Nueva categoría</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
