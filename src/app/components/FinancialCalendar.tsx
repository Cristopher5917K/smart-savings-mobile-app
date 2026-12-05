import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, PiggyBank, ShoppingBag, Zap, CreditCard, TrendingUp } from 'lucide-react';

type EventType = 'save' | 'spend' | 'income' | 'bill';

type CalendarEvent = {
  id: number;
  day: number;
  month: number;
  year: number;
  label: string;
  amount: number;
  type: EventType;
  recurring?: boolean;
};

const typeConfig: Record<EventType, { color: string; bg: string; Icon: React.ElementType; label: string }> = {
  save: { color: '#27AE60', bg: 'rgba(39,174,96,0.1)', Icon: PiggyBank, label: 'Ahorro' },
  spend: { color: '#E74C3C', bg: 'rgba(231,76,60,0.1)', Icon: ShoppingBag, label: 'Gasto' },
  income: { color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', Icon: TrendingUp, label: 'Ingreso' },
  bill: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', Icon: Zap, label: 'Pago fijo' },
};

const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];
const DAY_NAMES = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

const initialEvents: CalendarEvent[] = [
  { id: 1, day: 1, month: 5, year: 2025, label: 'Depósito nómina', amount: 22500, type: 'income', recurring: true },
  { id: 2, day: 5, month: 5, year: 2025, label: 'Netflix', amount: 289, type: 'bill', recurring: true },
  { id: 3, day: 10, month: 5, year: 2025, label: 'Ahorro fondo emergencia', amount: 2000, type: 'save', recurring: true },
  { id: 4, day: 15, month: 5, year: 2025, label: 'Pago tarjeta crédito', amount: 3500, type: 'spend', recurring: true },
  { id: 5, day: 18, month: 5, year: 2025, label: 'Spotify + Apple Music', amount: 250, type: 'bill', recurring: true },
  { id: 6, day: 20, month: 5, year: 2025, label: 'Meta vacaciones', amount: 1500, type: 'save' },
  { id: 7, day: 28, month: 5, year: 2025, label: 'Renta mensual', amount: 8000, type: 'spend', recurring: true },
  { id: 8, day: 3, month: 6, year: 2025, label: 'Servicio de internet', amount: 499, type: 'bill', recurring: true },
  { id: 9, day: 12, month: 6, year: 2025, label: 'Ahorro inversión', amount: 3000, type: 'save' },
  { id: 10, day: 25, month: 6, year: 2025, label: 'Compras despensa', amount: 1200, type: 'spend' },
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

type ModalState = { day: number; events: CalendarEvent[] } | null;

export function FinancialCalendar({ onClose }: { onClose: () => void }) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [modal, setModal] = useState<ModalState>(null);
  const [events] = useState<CalendarEvent[]>(initialEvents);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfWeek(viewYear, viewMonth);

  const eventsThisMonth = events.filter((e) => e.month - 1 === viewMonth && e.year === viewYear);

  const dotsByDay: Record<number, EventType[]> = {};
  eventsThisMonth.forEach((e) => {
    if (!dotsByDay[e.day]) dotsByDay[e.day] = [];
    if (!dotsByDay[e.day].includes(e.type)) dotsByDay[e.day].push(e.type);
  });

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  }

  function openDay(day: number) {
    const dayEvents = eventsThisMonth.filter((e) => e.day === day);
    if (dayEvents.length > 0) setModal({ day, events: dayEvents });
  }

  const isToday = (day: number) =>
    day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();

  // Summary bar
  const totalSave = eventsThisMonth.filter((e) => e.type === 'save').reduce((a, b) => a + b.amount, 0);
  const totalSpend = eventsThisMonth.filter((e) => e.type === 'spend' || e.type === 'bill').reduce((a, b) => a + b.amount, 0);
  const totalIncome = eventsThisMonth.filter((e) => e.type === 'income').reduce((a, b) => a + b.amount, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: 'rgba(13,43,85,0.6)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl flex flex-col"
        style={{ background: '#F0F4FF', maxHeight: '88%' }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full" style={{ background: '#CBD5E1' }} />
        </div>

        {/* Title bar */}
        <div className="flex items-center justify-between px-5 py-3">
          <div>
            <h2 className="font-extrabold text-base" style={{ color: '#0D2B55' }}>
              Calendario Financiero
            </h2>
            <p className="text-[10px] text-gray-400">Tus ahorros y gastos programados</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(13,43,85,0.08)' }}
          >
            <X size={15} color="#0D2B55" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-6" style={{ scrollbarWidth: 'none' }}>
          {/* Month nav */}
          <div
            className="rounded-2xl p-4 mb-3"
            style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <button onClick={prevMonth} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#F1F5F9' }}>
                <ChevronLeft size={16} color="#0D2B55" />
              </button>
              <span className="font-extrabold text-sm" style={{ color: '#0D2B55' }}>
                {MONTH_NAMES[viewMonth]} {viewYear}
              </span>
              <button onClick={nextMonth} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#F1F5F9' }}>
                <ChevronRight size={16} color="#0D2B55" />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAY_NAMES.map((d) => (
                <div key={d} className="text-center text-[10px] font-bold" style={{ color: '#94A3B8' }}>
                  {d}
                </div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-y-1">
              {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dots = dotsByDay[day] ?? [];
                const hasEvents = dots.length > 0;
                return (
                  <button
                    key={day}
                    onClick={() => openDay(day)}
                    className="flex flex-col items-center justify-center py-1 rounded-xl"
                    style={{
                      background: isToday(day) ? '#0D2B55' : hasEvents ? 'rgba(39,174,96,0.06)' : 'transparent',
                      minHeight: '38px',
                    }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ color: isToday(day) ? 'white' : hasEvents ? '#0D2B55' : '#64748B' }}
                    >
                      {day}
                    </span>
                    {dots.length > 0 && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dots.slice(0, 3).map((type) => (
                          <div
                            key={type}
                            className="w-1 h-1 rounded-full"
                            style={{ background: isToday(day) ? 'white' : typeConfig[type].color }}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-2 mb-3">
            {(Object.keys(typeConfig) as EventType[]).map((type) => {
              const cfg = typeConfig[type];
              return (
                <div key={type} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: cfg.bg }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: cfg.color }} />
                  <span className="text-[10px] font-semibold" style={{ color: cfg.color }}>{cfg.label}</span>
                </div>
              );
            })}
          </div>

          {/* Monthly summary */}
          <div
            className="rounded-2xl p-4 mb-3"
            style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
          >
            <p className="text-xs font-extrabold mb-3" style={{ color: '#0D2B55' }}>
              Resumen del mes
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col items-center p-2 rounded-xl" style={{ background: 'rgba(59,130,246,0.06)' }}>
                <TrendingUp size={14} color="#3B82F6" />
                <span className="text-[10px] font-bold mt-1" style={{ color: '#3B82F6' }}>
                  +${totalIncome.toLocaleString()}
                </span>
                <span className="text-[10px] text-gray-400">Ingresos</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl" style={{ background: 'rgba(39,174,96,0.06)' }}>
                <PiggyBank size={14} color="#27AE60" />
                <span className="text-[10px] font-bold mt-1" style={{ color: '#27AE60' }}>
                  ${totalSave.toLocaleString()}
                </span>
                <span className="text-[10px] text-gray-400">Ahorro</span>
              </div>
              <div className="flex flex-col items-center p-2 rounded-xl" style={{ background: 'rgba(231,76,60,0.06)' }}>
                <CreditCard size={14} color="#E74C3C" />
                <span className="text-[10px] font-bold mt-1" style={{ color: '#E74C3C' }}>
                  -${totalSpend.toLocaleString()}
                </span>
                <span className="text-[10px] text-gray-400">Gastos</span>
              </div>
            </div>
          </div>

          {/* Upcoming events list */}
          <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>
            Eventos este mes
          </p>
          {eventsThisMonth.length === 0 ? (
            <p className="text-center text-xs text-gray-300 py-4">Sin eventos programados</p>
          ) : (
            <div className="flex flex-col gap-2">
              {eventsThisMonth
                .sort((a, b) => a.day - b.day)
                .map((ev) => {
                  const cfg = typeConfig[ev.type];
                  return (
                    <div
                      key={ev.id}
                      className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                      style={{ background: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.04)' }}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: cfg.bg }}
                      >
                        <cfg.Icon size={16} color={cfg.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate" style={{ color: '#1e293b' }}>
                          {ev.label}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] text-gray-400">
                            {MONTH_NAMES[viewMonth].slice(0, 3)} {ev.day}
                          </span>
                          {ev.recurring && (
                            <span
                              className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                              style={{ background: 'rgba(100,116,139,0.08)', color: '#64748B' }}
                            >
                              Recurrente
                            </span>
                          )}
                        </div>
                      </div>
                      <span
                        className="text-xs font-extrabold flex-shrink-0"
                        style={{ color: cfg.color }}
                      >
                        {ev.type === 'income' ? '+' : ev.type === 'save' ? '' : '-'}${ev.amount.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      {/* Day detail modal */}
      {modal && (
        <div
          className="absolute inset-0 flex items-end justify-center"
          style={{ background: 'rgba(0,0,0,0.3)' }}
          onClick={() => setModal(null)}
        >
          <div
            className="w-full rounded-t-3xl p-5"
            style={{ background: 'white' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-sm" style={{ color: '#0D2B55' }}>
                {MONTH_NAMES[viewMonth]} {modal.day}
              </h3>
              <button onClick={() => setModal(null)}>
                <X size={16} color="#94A3B8" />
              </button>
            </div>
            {modal.events.map((ev) => {
              const cfg = typeConfig[ev.type];
              return (
                <div key={ev.id} className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: cfg.bg }}
                  >
                    <cfg.Icon size={16} color={cfg.color} />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold" style={{ color: '#1e293b' }}>{ev.label}</p>
                    <p className="text-[10px]" style={{ color: cfg.color }}>{cfg.label}</p>
                  </div>
                  <span className="text-sm font-extrabold" style={{ color: cfg.color }}>
                    {ev.type === 'income' ? '+' : '-'}${ev.amount.toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
