import { useState } from 'react';
import { Plus, X, Check, ChevronRight } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { CircularProgress } from '../components/CircularProgress';
import { toast } from 'sonner';

interface Goal {
  id: number;
  name: string;
  emoji: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
  color: string;
  category: string;
}

const initialGoals: Goal[] = [
  {
    id: 1,
    name: 'Fondo de Emergencia',
    emoji: '🛡️',
    targetAmount: 50000,
    savedAmount: 21500,
    deadline: '2025-12-31',
    color: '#27AE60',
    category: 'Seguridad',
  },
  {
    id: 2,
    name: 'Viaje a Europa',
    emoji: '✈️',
    targetAmount: 35000,
    savedAmount: 12800,
    deadline: '2025-08-15',
    color: '#3B82F6',
    category: 'Viajes',
  },
  {
    id: 3,
    name: 'MacBook Pro',
    emoji: '💻',
    targetAmount: 28000,
    savedAmount: 25200,
    deadline: '2025-06-30',
    color: '#8B5CF6',
    category: 'Tecnología',
  },
  {
    id: 4,
    name: 'Entrada para casa',
    emoji: '🏠',
    targetAmount: 150000,
    savedAmount: 38000,
    deadline: '2027-01-01',
    color: '#F59E0B',
    category: 'Vivienda',
  },
];

function getDaysRemaining(deadline: string): number {
  const today = new Date('2025-05-03');
  const end = new Date(deadline);
  return Math.max(0, Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
}

function formatDeadline(deadline: string): string {
  const date = new Date(deadline);
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function GoalsScreen() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState<Goal | null>(null);
  const [contributeAmount, setContributeAmount] = useState('');

  const totalSaved = goals.reduce((sum, g) => sum + g.savedAmount, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);

  const handleContribute = () => {
    if (!contributeAmount || !showContributeModal) return;
    const amt = parseFloat(contributeAmount);
    setGoals((prev) =>
      prev.map((g) =>
        g.id === showContributeModal.id
          ? { ...g, savedAmount: Math.min(g.savedAmount + amt, g.targetAmount) }
          : g
      )
    );
    toast.success(`¡Aportaste $${amt.toLocaleString()} a "${showContributeModal.name}"! 🎉`);
    setContributeAmount('');
    setShowContributeModal(null);
  };

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      {/* Header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)',
          paddingBottom: '16px',
        }}
      >
        <div
          className="absolute -top-8 -right-8 rounded-full opacity-10"
          style={{ width: 120, height: 120, background: '#27AE60' }}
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
          </div>
        </div>

        <div className="px-5 pt-3">
          <h1 className="text-white text-xl font-extrabold">Mis Metas 🎯</h1>
          <p className="text-blue-200/60 text-[11px] mt-0.5">Sigue el progreso de tus objetivos</p>
        </div>

        {/* Summary */}
        <div className="px-5 mt-3">
          <div
            className="rounded-2xl px-3 py-2.5 flex items-center justify-between"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <div>
              <p className="text-white/50 text-[9px] font-semibold uppercase tracking-wider">
                Total ahorrado
              </p>
              <p className="text-white text-lg font-extrabold">
                ${totalSaved.toLocaleString()}.00
              </p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="text-white/50 text-[9px] font-semibold uppercase tracking-wider">
                Meta total
              </p>
              <p className="text-white text-lg font-extrabold">
                ${totalTarget.toLocaleString()}.00
              </p>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div>
              <p className="text-white/50 text-[9px] font-semibold uppercase tracking-wider">
                Progreso
              </p>
              <p className="text-lg font-extrabold" style={{ color: '#27AE60' }}>
                {Math.round((totalSaved / totalTarget) * 100)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable goals list */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        <div className="flex flex-col gap-3">
          {goals.map((goal) => {
            const pct = Math.round((goal.savedAmount / goal.targetAmount) * 100);
            const daysLeft = getDaysRemaining(goal.deadline);
            const isAlmostDone = pct >= 90;
            const isUrgent = daysLeft < 60 && pct < 80;

            return (
              <div
                key={goal.id}
                className="rounded-3xl p-4"
                style={{
                  background: 'white',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                }}
              >
                {/* Top row */}
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 text-xl"
                    style={{ background: `${goal.color}12` }}
                  >
                    {goal.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-extrabold truncate" style={{ color: '#0D2B55' }}>
                        {goal.name}
                      </h3>
                      {isAlmostDone && (
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: 'rgba(39,174,96,0.1)', color: '#27AE60' }}
                        >
                          ¡Casi listo!
                        </span>
                      )}
                      {isUrgent && !isAlmostDone && (
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: 'rgba(231,76,60,0.1)', color: '#E74C3C' }}
                        >
                          Urgente
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-0.5">{goal.category}</p>
                  </div>
                  <CircularProgress
                    percentage={pct}
                    color={goal.color}
                    size={56}
                    strokeWidth={5}
                  />
                </div>

                {/* Amount progress bar */}
                <div className="mb-3">
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ background: '#F1F5F9' }}
                  >
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: `linear-gradient(90deg, ${goal.color}, ${goal.color}bb)`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-[10px] font-bold" style={{ color: goal.color }}>
                      ${goal.savedAmount.toLocaleString()} ahorrados
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Meta: ${goal.targetAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Deadline + contribute */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center"
                      style={{ background: daysLeft < 60 ? 'rgba(231,76,60,0.1)' : '#F1F5F9' }}
                    >
                      <span style={{ fontSize: '10px' }}>📅</span>
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-400">Fecha límite</p>
                      <p
                        className="text-[10px] font-bold"
                        style={{ color: daysLeft < 60 ? '#E74C3C' : '#64748B' }}
                      >
                        {formatDeadline(goal.deadline)} · {daysLeft}d
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowContributeModal(goal)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl cursor-pointer transition-all"
                    style={{
                      background: `linear-gradient(135deg, ${goal.color}, ${goal.color}bb)`,
                      boxShadow: `0 4px 12px ${goal.color}40`,
                    }}
                  >
                    <Plus size={13} color="white" strokeWidth={2.5} />
                    <span className="text-[11px] font-bold text-white">Aportar</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom area: BottomNav with FAB overlaid */}
      <div className="relative flex-shrink-0">
        <BottomNav />
        <button
          onClick={() => setShowAddModal(true)}
          className="absolute cursor-pointer flex items-center justify-center rounded-full transition-all"
          style={{
            top: '-28px',
            right: '20px',
            width: '52px',
            height: '52px',
            background: 'linear-gradient(135deg, #27AE60, #2ecc71)',
            boxShadow: '0 8px 24px rgba(39,174,96,0.45)',
            zIndex: 40,
          }}
        >
          <Plus size={24} color="white" strokeWidth={2.5} />
        </button>
      </div>

      {/* Contribute modal */}
      {showContributeModal && (
        <div
          className="fixed inset-0 flex items-end justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowContributeModal(null)}
        >
          <div
            className="w-full rounded-t-3xl p-6"
            style={{ background: 'white', maxWidth: '430px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <div>
                <p className="text-lg font-extrabold" style={{ color: '#0D2B55' }}>
                  {showContributeModal.emoji} Aportar a meta
                </p>
                <p className="text-xs text-gray-400">{showContributeModal.name}</p>
              </div>
              <button
                onClick={() => setShowContributeModal(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: '#F1F5F9' }}
              >
                <X size={16} color="#64748B" />
              </button>
            </div>

            <div
              className="rounded-2xl p-4 mb-4 flex items-center justify-between"
              style={{ background: '#F8FAFF' }}
            >
              <div>
                <p className="text-[10px] text-gray-400">Ahorrado</p>
                <p className="text-sm font-bold" style={{ color: showContributeModal.color }}>
                  ${showContributeModal.savedAmount.toLocaleString()}
                </p>
              </div>
              <ChevronRight size={14} color="#CBD5E1" />
              <div>
                <p className="text-[10px] text-gray-400">Meta</p>
                <p className="text-sm font-bold" style={{ color: '#0D2B55' }}>
                  ${showContributeModal.targetAmount.toLocaleString()}
                </p>
              </div>
              <ChevronRight size={14} color="#CBD5E1" />
              <div>
                <p className="text-[10px] text-gray-400">Falta</p>
                <p className="text-sm font-bold" style={{ color: '#E74C3C' }}>
                  $
                  {(showContributeModal.targetAmount - showContributeModal.savedAmount).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="relative mb-4">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-extrabold"
                style={{ color: showContributeModal.color }}
              >
                $
              </span>
              <input
                type="number"
                value={contributeAmount}
                onChange={(e) => setContributeAmount(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 text-xl font-extrabold rounded-2xl outline-none"
                style={{
                  background: '#F8FAFF',
                  border: `2px solid ${showContributeModal.color}30`,
                  color: '#0D2B55',
                }}
                placeholder="0.00"
                autoFocus
              />
            </div>

            {/* Quick amounts */}
            <div className="flex gap-2 mb-5">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setContributeAmount(String(amt))}
                  className="flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer"
                  style={{
                    background: contributeAmount === String(amt)
                      ? `${showContributeModal.color}15`
                      : '#F8FAFF',
                    border: `1px solid ${contributeAmount === String(amt) ? showContributeModal.color + '40' : '#E2E8F0'}`,
                    color: contributeAmount === String(amt) ? showContributeModal.color : '#64748B',
                  }}
                >
                  +${amt.toLocaleString()}
                </button>
              ))}
            </div>

            <button
              onClick={handleContribute}
              className="w-full py-4 rounded-2xl font-bold text-white text-sm flex items-center justify-center gap-2 cursor-pointer"
              style={{
                background: `linear-gradient(135deg, ${showContributeModal.color}, ${showContributeModal.color}bb)`,
                boxShadow: `0 8px 24px ${showContributeModal.color}40`,
              }}
            >
              <Check size={16} />
              Confirmar aportación
            </button>
          </div>
        </div>
      )}

      {/* Add goal modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 flex items-end justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="w-full rounded-t-3xl p-6"
            style={{ background: 'white', maxWidth: '430px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <p className="text-lg font-extrabold" style={{ color: '#0D2B55' }}>
                Nueva Meta 🎯
              </p>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: '#F1F5F9' }}
              >
                <X size={16} color="#64748B" />
              </button>
            </div>
            <p className="text-sm text-gray-400 mb-5 text-center">
              Selecciona un tipo de meta para comenzar
            </p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { emoji: '🛡️', label: 'Emergencia', color: '#27AE60' },
                { emoji: '✈️', label: 'Viaje', color: '#3B82F6' },
                { emoji: '💻', label: 'Tecnología', color: '#8B5CF6' },
                { emoji: '🏠', label: 'Vivienda', color: '#F59E0B' },
                { emoji: '🚗', label: 'Vehículo', color: '#EF4444' },
                { emoji: '🎓', label: 'Educación', color: '#06B6D4' },
              ].map((template) => (
                <button
                  key={template.label}
                  onClick={() => {
                    toast.success(`Meta "${template.label}" en proceso de creación`);
                    setShowAddModal(false);
                  }}
                  className="flex flex-col items-center gap-2 py-4 px-2 rounded-2xl cursor-pointer transition-all"
                  style={{
                    background: `${template.color}08`,
                    border: `1.5px solid ${template.color}20`,
                  }}
                >
                  <span className="text-2xl">{template.emoji}</span>
                  <span className="text-[11px] font-bold text-gray-500">{template.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}