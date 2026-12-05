import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ChevronLeft,
  ChevronDown,
  AlertTriangle,
  Calendar,
  FileText,
  Check,
  Car,
  ShoppingCart,
  Film,
  Zap,
  Home,
  MoreHorizontal,
} from 'lucide-react';
import { toast } from 'sonner';
import { BottomNav } from '../components/BottomNav';

const categories = [
  { value: 'transporte', label: 'Transporte', icon: <Car size={16} />, color: '#3B82F6' },
  { value: 'alimentacion', label: 'Alimentación', icon: <ShoppingCart size={16} />, color: '#F59E0B' },
  { value: 'entretenimiento', label: 'Entretenimiento', icon: <Film size={16} />, color: '#8B5CF6' },
  { value: 'servicios', label: 'Servicios', icon: <Zap size={16} />, color: '#EF4444' },
  { value: 'hogar', label: 'Hogar', icon: <Home size={16} />, color: '#10B981' },
  { value: 'otros', label: 'Otros', icon: <MoreHorizontal size={16} />, color: '#6B7280' },
];

export function RegisterExpenseScreen() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [date, setDate] = useState('2025-05-03');
  const [description, setDescription] = useState('');
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [saving, setSaving] = useState(false);

  const budget = 3500;
  const spent = 2148;
  const remaining = budget - spent;

  const handleSave = () => {
    if (!amount) { toast.error('Ingresa un monto válido'); return; }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('Gasto registrado exitosamente', {
        description: `$${parseFloat(amount).toLocaleString()} en ${categories.find((c) => c.value === selectedCategory)?.label || 'Sin categoría'}`,
      });
      navigate('/dashboard');
    }, 1000);
  };

  const selectedCat = categories.find((c) => c.value === selectedCategory);

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      {/* Gradient header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)',
          paddingBottom: '28px',
        }}
      >
        <div
          className="absolute -top-10 -right-10 rounded-full opacity-10"
          style={{ width: 140, height: 140, background: '#E74C3C' }}
        />
        <div
          className="absolute -bottom-6 -left-6 rounded-full opacity-5"
          style={{ width: 100, height: 100, background: '#2980b9' }}
        />

        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 4, 5, 4].map((h, i) => (
                <div key={i} className="w-1 rounded-sm" style={{ height: `${h * 2}px`, background: 'rgba(255,255,255,0.6)' }} />
              ))}
            </div>
            <div
              className="flex items-center rounded-sm px-1 py-0.5"
              style={{ border: '1px solid rgba(255,255,255,0.4)', gap: '2px' }}
            >
              <div className="rounded-sm" style={{ width: '12px', height: '6px', background: 'rgba(255,255,255,0.7)' }} />
              <div className="rounded-r-sm" style={{ width: '2px', height: '4px', background: 'rgba(255,255,255,0.4)' }} />
            </div>
          </div>
        </div>

        {/* Title row */}
        <div className="flex items-center gap-3 px-4 pt-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Nuevo Gasto</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Registra un gasto reciente</p>
          </div>
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(231,76,60,0.25)', border: '1px solid rgba(231,76,60,0.3)' }}
          >
            <span style={{ fontSize: '16px' }}>💸</span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Budget alert — overlaps header */}
        <div className="px-4 -mt-4">
          <div
            className="px-4 py-3 rounded-2xl flex items-start gap-3"
            style={{
              background: remaining < 1000 ? 'rgba(231,76,60,0.08)' : 'rgba(243,156,18,0.08)',
              border: `1.5px solid ${remaining < 1000 ? 'rgba(231,76,60,0.25)' : 'rgba(243,156,18,0.25)'}`,
              boxShadow: '0 4px 16px rgba(13,43,85,0.1)',
              background: 'white',
            }}
          >
            <AlertTriangle size={16} color={remaining < 1000 ? '#E74C3C' : '#F39C12'} className="flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs font-bold" style={{ color: remaining < 1000 ? '#E74C3C' : '#F39C12' }}>
                Presupuesto del mes
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Te quedan{' '}
                <span className="font-bold" style={{ color: remaining < 1000 ? '#E74C3C' : '#F39C12' }}>
                  ${remaining.toLocaleString()}.00
                </span>{' '}
                de tu presupuesto de ${budget.toLocaleString()}.00
              </p>
              <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(spent / budget) * 100}%`,
                    background: remaining < 1000
                      ? 'linear-gradient(90deg, #E74C3C, #ff6b6b)'
                      : 'linear-gradient(90deg, #F39C12, #f1c40f)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="px-4 mt-4 flex flex-col gap-4">
          {/* Amount */}
          <div className="rounded-3xl p-5" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Monto del gasto
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(231,76,60,0.08)', border: '1.5px solid rgba(231,76,60,0.2)' }}
              >
                <span className="font-extrabold text-lg" style={{ color: '#E74C3C' }}>$</span>
              </div>
              <div className="flex-1">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full text-2xl font-extrabold outline-none bg-transparent"
                  style={{ color: '#0D2B55' }}
                  placeholder="0.00"
                />
                <p className="text-[9px] text-gray-300 mt-0.5">Peso mexicano (MXN)</p>
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div className="px-4 pt-4 pb-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
                Categoría
              </label>
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="w-full flex items-center gap-3 py-2 cursor-pointer"
              >
                {selectedCat ? (
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ background: `${selectedCat.color}15` }}
                  >
                    <span style={{ color: selectedCat.color }}>{selectedCat.icon}</span>
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#F1F5F9' }}>
                    <ChevronDown size={16} color="#94A3B8" />
                  </div>
                )}
                <span
                  className="flex-1 text-left text-sm font-semibold"
                  style={{ color: selectedCat ? '#0D2B55' : '#94A3B8' }}
                >
                  {selectedCat ? selectedCat.label : 'Selecciona una categoría'}
                </span>
                <ChevronDown
                  size={16}
                  color="#94A3B8"
                  style={{ transform: showCategoryDropdown ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                />
              </button>
            </div>
            {showCategoryDropdown && (
              <div className="px-3 pb-3">
                <div className="grid grid-cols-3 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => { setSelectedCategory(cat.value); setShowCategoryDropdown(false); }}
                      className="flex flex-col items-center gap-1.5 py-3 px-2 rounded-2xl cursor-pointer transition-all"
                      style={{
                        background: selectedCategory === cat.value ? `${cat.color}15` : '#F8FAFF',
                        border: selectedCategory === cat.value ? `1.5px solid ${cat.color}40` : '1.5px solid transparent',
                      }}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center"
                        style={{ background: `${cat.color}15` }}
                      >
                        <span style={{ color: cat.color }}>{cat.icon}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-gray-500">{cat.label}</span>
                      {selectedCategory === cat.value && <Check size={10} color={cat.color} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Date */}
          <div className="rounded-2xl px-4 py-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Fecha
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(13,43,85,0.08)' }}
              >
                <Calendar size={16} color="#0D2B55" />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="flex-1 text-sm font-semibold outline-none bg-transparent cursor-pointer"
                style={{ color: '#0D2B55' }}
              />
            </div>
          </div>

          {/* Description */}
          <div className="rounded-2xl px-4 py-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Descripción (opcional)
            </label>
            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: 'rgba(13,43,85,0.08)' }}
              >
                <FileText size={16} color="#0D2B55" />
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="flex-1 text-sm outline-none bg-transparent resize-none"
                style={{ color: '#0D2B55' }}
                placeholder="Ej: Gasolina semanal, almuerzo con clientes…"
              />
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all cursor-pointer mb-4"
            style={{
              background: saving ? '#aaa' : 'linear-gradient(135deg, #E74C3C, #ff6b6b)',
              boxShadow: saving ? 'none' : '0 8px 24px rgba(231,76,60,0.35)',
            }}
          >
            {saving ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Check size={18} />
                Guardar gasto
              </>
            )}
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
