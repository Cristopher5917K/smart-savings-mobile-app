import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, CreditCard, Plus, Trash2, Star, Wifi } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { toast } from 'sonner';

const initialCards = [
  { id: 1, type: 'Visa', last4: '4821', holder: 'Cristian Méndez', expiry: '08/27', color: '#1a4a8a', primary: true },
  { id: 2, type: 'Mastercard', last4: '7304', holder: 'Cristian Méndez', expiry: '03/26', color: '#E74C3C', primary: false },
];

export function PaymentMethodsScreen() {
  const navigate = useNavigate();
  const [cards, setCards] = useState(initialCards);

  const setPrimary = (id: number) => {
    setCards((prev) => prev.map((c) => ({ ...c, primary: c.id === id })));
    toast.success('Tarjeta principal actualizada');
  };

  const removeCard = (id: number) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
    toast.info('Tarjeta eliminada');
  };

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      {/* Header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}
      >
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#3B82F6' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button
            onClick={() => navigate('/perfil')}
            className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Métodos de pago</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>{cards.length} tarjetas vinculadas</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.25)', border: '1px solid rgba(59,130,246,0.3)' }}>
            <CreditCard size={16} color="white" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-4" style={{ scrollbarWidth: 'none' }}>
        {cards.map((card) => (
          <div key={card.id} className="mb-4 rounded-3xl overflow-hidden" style={{ background: card.color, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
            <div className="p-5">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-white/60 text-[10px] font-semibold uppercase tracking-wider">Smart Savings</p>
                  <p className="text-white font-extrabold text-sm">{card.type}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Wifi size={18} color="rgba(255,255,255,0.6)" />
                  {card.primary && (
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                      Principal
                    </span>
                  )}
                </div>
              </div>
              <p className="text-white text-lg font-bold tracking-widest mb-4">
                •••• •••• •••• {card.last4}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wider">Titular</p>
                  <p className="text-white text-xs font-bold">{card.holder}</p>
                </div>
                <div>
                  <p className="text-white/50 text-[9px] uppercase tracking-wider">Vence</p>
                  <p className="text-white text-xs font-bold">{card.expiry}</p>
                </div>
              </div>
            </div>
            <div className="flex border-t border-white/10">
              {!card.primary && (
                <button
                  onClick={() => setPrimary(card.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 cursor-pointer"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <Star size={13} color="rgba(255,255,255,0.7)" />
                  <span className="text-[11px] font-semibold text-white/70">Establecer principal</span>
                </button>
              )}
              <button
                onClick={() => removeCard(card.id)}
                className="flex items-center justify-center gap-1.5 py-3 px-5 cursor-pointer"
                style={{ background: 'rgba(255,255,255,0.05)', borderLeft: card.primary ? 'none' : '1px solid rgba(255,255,255,0.1)' }}
              >
                <Trash2 size={13} color="rgba(255,100,100,0.8)" />
              </button>
            </div>
          </div>
        ))}

        <button
          onClick={() => toast.info('Agrega una nueva tarjeta')}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-3xl border-2 border-dashed cursor-pointer"
          style={{ borderColor: 'rgba(13,43,85,0.2)', color: '#0D2B55' }}
        >
          <Plus size={18} />
          <span className="text-sm font-bold">Agregar nueva tarjeta</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
