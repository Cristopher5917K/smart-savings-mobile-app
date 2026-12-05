import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ChevronLeft,
  ChevronDown,
  Check,
  Briefcase,
  Laptop,
  MoreHorizontal,
  TrendingUp,
  Calendar,
} from 'lucide-react';
import { toast } from 'sonner';
import { BottomNav } from '../components/BottomNav';

const frequencies = [
  { value: 'mensual', label: 'Mensual', description: 'Cada mes' },
  { value: 'quincenal', label: 'Quincenal', description: 'Cada 15 días' },
  { value: 'semanal', label: 'Semanal', description: 'Cada semana' },
];

const incomeCategories = [
  { value: 'sueldo', label: 'Sueldo', icon: <Briefcase size={18} />, color: '#27AE60', description: 'Empleo formal' },
  { value: 'freelance', label: 'Freelance', icon: <Laptop size={18} />, color: '#3B82F6', description: 'Trabajo independiente' },
  { value: 'otros', label: 'Otros', icon: <MoreHorizontal size={18} />, color: '#8B5CF6', description: 'Inversiones, regalías…' },
];

export function RegisterIncomeScreen() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [selectedFrequency, setSelectedFrequency] = useState('mensual');
  const [selectedCategory, setSelectedCategory] = useState('sueldo');
  const [date, setDate] = useState('2025-05-03');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!amount) { toast.error('Ingresa un monto válido'); return; }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      const cat = incomeCategories.find((c) => c.value === selectedCategory);
      const freq = frequencies.find((f) => f.value === selectedFrequency);
      toast.success('¡Ingreso registrado! 🎉', {
        description: `$${parseFloat(amount).toLocaleString()} · ${cat?.label} · ${freq?.label}`,
        duration: 4000,
      });
      navigate('/dashboard');
    }, 1000);
  };

  const selectedCat = incomeCategories.find((c) => c.value === selectedCategory);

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
          style={{ width: 140, height: 140, background: '#27AE60' }}
        />
        <div
          className="absolute -bottom-6 -left-6 rounded-full opacity-5"
          style={{ width: 100, height: 100, background: '#2ecc71' }}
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
            <h1 className="text-white text-lg font-extrabold">Nuevo Ingreso</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Registra un ingreso recibido</p>
          </div>
          <div
            className="w-9 h-9 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(39,174,96,0.25)', border: '1px solid rgba(39,174,96,0.3)' }}
          >
            <span style={{ fontSize: '16px' }}>💰</span>
          </div>
        </div>

        {/* Motivational banner — inside header */}
        <div
          className="mx-4 mt-4 px-4 py-2.5 rounded-2xl flex items-center gap-3"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <TrendingUp size={16} color="rgba(255,255,255,0.8)" className="flex-shrink-0" />
          <div>
            <p className="text-xs font-bold text-white">¡Buen trabajo!</p>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Llevas $32,500 en ingresos este mes · 8.3% más que abril
            </p>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-4" style={{ scrollbarWidth: 'none' }}>
        <div className="px-4 mt-4 flex flex-col gap-4">
          {/* Amount */}
          <div className="rounded-3xl p-5" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Monto del ingreso
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(39,174,96,0.08)', border: '1.5px solid rgba(39,174,96,0.2)' }}
              >
                <span className="font-extrabold text-lg" style={{ color: '#27AE60' }}>$</span>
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

          {/* Category selector */}
          <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Categoría de ingreso
            </label>
            <div className="flex gap-2">
              {incomeCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className="flex-1 flex flex-col items-center gap-1.5 py-3 px-1 rounded-2xl cursor-pointer transition-all"
                  style={{
                    background: selectedCategory === cat.value ? `${cat.color}10` : '#F8FAFF',
                    border: selectedCategory === cat.value ? `2px solid ${cat.color}50` : '2px solid transparent',
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center"
                    style={{ background: `${cat.color}15` }}
                  >
                    <span style={{ color: cat.color }}>{cat.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold" style={{ color: selectedCategory === cat.value ? cat.color : '#64748B' }}>
                    {cat.label}
                  </span>
                  <span className="text-[9px] text-gray-300 text-center">{cat.description}</span>
                  {selectedCategory === cat.value && (
                    <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: cat.color }}>
                      <Check size={10} color="white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Frequency */}
          <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Frecuencia de pago
            </label>
            <div className="flex flex-col gap-2">
              {frequencies.map((freq) => (
                <button
                  key={freq.value}
                  onClick={() => setSelectedFrequency(freq.value)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: selectedFrequency === freq.value ? 'rgba(39,174,96,0.06)' : '#F8FAFF',
                    border: selectedFrequency === freq.value ? '1.5px solid rgba(39,174,96,0.3)' : '1.5px solid transparent',
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ border: selectedFrequency === freq.value ? '2px solid #27AE60' : '2px solid #CBD5E1' }}
                  >
                    {selectedFrequency === freq.value && (
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#27AE60' }} />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold" style={{ color: selectedFrequency === freq.value ? '#0D2B55' : '#64748B' }}>
                      {freq.label}
                    </p>
                    <p className="text-[10px] text-gray-400">{freq.description}</p>
                  </div>
                  {selectedFrequency === freq.value && <Check size={14} color="#27AE60" />}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="rounded-2xl px-4 py-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-3" style={{ color: '#94A3B8' }}>
              Fecha de recepción
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(39,174,96,0.08)' }}
              >
                <Calendar size={16} color="#27AE60" />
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

          {/* Monthly projection */}
          {amount && (
            <div
              className="rounded-2xl px-4 py-4 flex items-center gap-3"
              style={{
                background: 'linear-gradient(135deg, rgba(39,174,96,0.06), rgba(46,204,113,0.03))',
                border: '1.5px solid rgba(39,174,96,0.15)',
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(39,174,96,0.1)' }}
              >
                <TrendingUp size={16} color="#27AE60" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500">Proyección mensual</p>
                <p className="text-sm font-extrabold" style={{ color: '#27AE60' }}>
                  $
                  {selectedFrequency === 'semanal'
                    ? (parseFloat(amount || '0') * 4.3).toLocaleString(undefined, { maximumFractionDigits: 0 })
                    : selectedFrequency === 'quincenal'
                    ? (parseFloat(amount || '0') * 2).toLocaleString()
                    : parseFloat(amount || '0').toLocaleString()}
                  /mes
                </p>
              </div>
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all cursor-pointer mb-4"
            style={{
              background: saving ? '#6ab87d' : 'linear-gradient(135deg, #27AE60, #2ecc71)',
              boxShadow: saving ? 'none' : '0 8px 24px rgba(39,174,96,0.35)',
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
                Guardar ingreso
              </>
            )}
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
