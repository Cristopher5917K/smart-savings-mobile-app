import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Shield, Fingerprint, Eye, EyeOff, Lock, Smartphone, Check } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { toast } from 'sonner';

export function SecurityScreen() {
  const navigate = useNavigate();
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [autoLock, setAutoLock] = useState('1min');
  const [showPin, setShowPin] = useState(false);
  const [pin, setPin] = useState(['', '', '', '']);
  const [activePin, setActivePin] = useState<number | null>(null);

  const lockOptions = ['30seg', '1min', '5min', '15min'];

  const handlePinDigit = (digit: string) => {
    if (activePin === null) return;
    const next = [...pin];
    next[activePin] = digit;
    setPin(next);
    if (activePin < 3) setActivePin(activePin + 1);
    else {
      toast.success('PIN actualizado correctamente');
      setShowPin(false);
      setPin(['', '', '', '']);
      setActivePin(null);
    }
  };

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div className="relative overflow-hidden flex-shrink-0" style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}>
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#E74C3C' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Seguridad</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>PIN, biometría, contraseña</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(231,76,60,0.25)', border: '1px solid rgba(231,76,60,0.3)' }}>
            <Shield size={16} color="white" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        {/* Toggle options */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Acceso y autenticación</p>
        <div className="rounded-2xl overflow-hidden mb-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          {[
            { icon: Fingerprint, color: '#27AE60', label: 'Biometría / Face ID', desc: 'Accede con huella o rostro', value: biometric, set: setBiometric },
            { icon: Smartphone, color: '#3B82F6', label: 'Verificación en dos pasos', desc: 'SMS al +52 ••• ••• 8821', value: twoFactor, set: setTwoFactor },
          ].map((item, idx) => (
            <div key={item.label} className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: idx === 0 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}12` }}>
                <item.icon size={16} color={item.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>{item.label}</p>
                <p className="text-[10px] text-gray-400">{item.desc}</p>
              </div>
              <button
                onClick={() => item.set(!item.value)}
                className="relative flex-shrink-0 rounded-full transition-all cursor-pointer"
                style={{ width: '42px', height: '24px', background: item.value ? '#27AE60' : '#E2E8F0' }}
              >
                <div className="absolute top-1 rounded-full bg-white transition-all" style={{ width: '16px', height: '16px', left: item.value ? '22px' : '4px' }} />
              </button>
            </div>
          ))}
        </div>

        {/* Auto-lock */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Bloqueo automático</p>
        <div className="rounded-2xl p-4 mb-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <div className="flex gap-2">
            {lockOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setAutoLock(opt)}
                className="flex-1 py-2 rounded-xl text-[11px] font-bold cursor-pointer transition-all"
                style={
                  autoLock === opt
                    ? { background: '#0D2B55', color: 'white' }
                    : { background: '#F1F5F9', color: '#64748B' }
                }
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* PIN change */}
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Contraseña y PIN</p>
        <div className="rounded-2xl overflow-hidden mb-4" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          <button
            onClick={() => { setShowPin(true); setActivePin(0); setPin(['','','','']); }}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
            style={{ borderBottom: '1px solid rgba(0,0,0,0.04)' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(231,76,60,0.1)' }}>
              <Lock size={16} color="#E74C3C" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>Cambiar PIN de 4 dígitos</p>
              <p className="text-[10px] text-gray-400">Última actualización hace 3 meses</p>
            </div>
            <ChevronLeft size={14} color="#CBD5E1" className="rotate-180" />
          </button>
          <button
            onClick={() => toast.info('Redirigiendo para cambiar contraseña…')}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(13,43,85,0.08)' }}>
              <Eye size={16} color="#0D2B55" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>Cambiar contraseña</p>
              <p className="text-[10px] text-gray-400">Recomendamos actualizarla cada 90 días</p>
            </div>
            <ChevronLeft size={14} color="#CBD5E1" className="rotate-180" />
          </button>
        </div>

        {/* PIN entry overlay */}
        {showPin && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center" style={{ background: 'rgba(13,43,85,0.85)', backdropFilter: 'blur(6px)' }}>
            <div className="rounded-3xl p-6 w-72" style={{ background: 'white' }}>
              <p className="text-center font-extrabold text-sm mb-1" style={{ color: '#0D2B55' }}>Nuevo PIN</p>
              <p className="text-center text-[10px] text-gray-400 mb-5">Ingresa 4 dígitos</p>
              <div className="flex justify-center gap-3 mb-6">
                {pin.map((d, i) => (
                  <button
                    key={i}
                    onClick={() => setActivePin(i)}
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg font-extrabold border-2 cursor-pointer"
                    style={{
                      borderColor: activePin === i ? '#0D2B55' : d ? '#27AE60' : '#E2E8F0',
                      background: d ? 'rgba(39,174,96,0.06)' : 'white',
                      color: '#0D2B55',
                    }}
                  >
                    {d ? '•' : ''}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      if (k === '⌫') {
                        const idx = activePin ?? 3;
                        const back = idx > 0 && !pin[idx] ? idx - 1 : idx;
                        const next = [...pin]; next[back] = '';
                        setPin(next); setActivePin(back);
                      } else if (k !== '') {
                        handlePinDigit(k);
                      }
                    }}
                    className="h-12 rounded-2xl flex items-center justify-center text-sm font-bold cursor-pointer"
                    style={{ background: k ? '#F1F5F9' : 'transparent', color: '#0D2B55' }}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <button onClick={() => setShowPin(false)} className="w-full py-2 text-xs text-gray-400 font-semibold cursor-pointer">Cancelar</button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
