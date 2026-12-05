import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, HelpCircle, ChevronDown, ChevronUp, MessageCircle, Mail, Phone } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { toast } from 'sonner';

const faqs = [
  { id: 1, q: '¿Cómo registro un gasto o ingreso?', a: 'Desde el Dashboard toca las tarjetas "Gastos del mes" o "Ingresos del mes", o usa la barra de navegación inferior para acceder directamente.' },
  { id: 2, q: '¿Cómo configuro una meta de ahorro?', a: 'Ve a la sección "Metas" desde la barra inferior. Ahí puedes crear, editar y dar seguimiento a tus metas financieras con montos y fechas límite.' },
  { id: 3, q: '¿Cómo funciona el presupuesto mensual?', a: 'En "Mis presupuestos" defines el límite de gasto por categoría. La app te alerta cuando te acercas o superas tu límite.' },
  { id: 4, q: '¿Puedo vincular múltiples tarjetas?', a: 'Sí. En "Métodos de pago" puedes agregar tarjetas de débito y crédito. Solo una puede ser designada como tarjeta principal.' },
  { id: 5, q: '¿Mis datos están seguros?', a: 'Sí. Usamos encriptación de extremo a extremo, no almacenamos datos de tarjetas en nuestros servidores, y puedes activar verificación en dos pasos desde Seguridad.' },
  { id: 6, q: '¿Cómo cancelo mi membresía Premium?', a: 'Ve a "Membresía Premium" en tu perfil y toca "Administrar membresía". Desde ahí puedes cancelar antes de la próxima renovación.' },
];

export function HelpScreen() {
  const navigate = useNavigate();
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <div className="flex flex-col" style={{ height: '932px', background: '#F0F4FF' }}>
      <div className="relative overflow-hidden flex-shrink-0" style={{ background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)', paddingBottom: '28px' }}>
        <div className="absolute -top-10 -right-10 rounded-full opacity-10" style={{ width: 140, height: 140, background: '#64748B' }} />
        <div className="flex justify-between items-center px-5 pt-8 pb-0">
          <span className="font-semibold text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>9:41</span>
        </div>
        <div className="flex items-center gap-3 px-4 pt-4">
          <button onClick={() => navigate('/perfil')} className="w-9 h-9 rounded-2xl flex items-center justify-center cursor-pointer flex-shrink-0" style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <ChevronLeft size={20} color="white" />
          </button>
          <div className="flex-1">
            <h1 className="text-white text-lg font-extrabold">Centro de ayuda</h1>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.5)' }}>Preguntas frecuentes y soporte</p>
          </div>
          <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(100,116,139,0.3)', border: '1px solid rgba(100,116,139,0.3)' }}>
            <HelpCircle size={16} color="white" />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4" style={{ scrollbarWidth: 'none' }}>
        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Preguntas frecuentes</p>
        <div className="flex flex-col gap-2 mb-5">
          {faqs.map((faq) => (
            <div key={faq.id} className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <button
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              >
                <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(13,43,85,0.07)' }}>
                  <HelpCircle size={12} color="#0D2B55" />
                </div>
                <p className="flex-1 text-xs font-semibold" style={{ color: '#0D2B55' }}>{faq.q}</p>
                {openId === faq.id
                  ? <ChevronUp size={14} color="#94A3B8" />
                  : <ChevronDown size={14} color="#94A3B8" />}
              </button>
              {openId === faq.id && (
                <div className="px-4 pb-4 pt-0">
                  <div className="h-px mb-3" style={{ background: 'rgba(0,0,0,0.05)' }} />
                  <p className="text-[11px] text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="text-[10px] font-extrabold uppercase tracking-wider mb-2 px-1" style={{ color: '#94A3B8' }}>Contactar soporte</p>
        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
          {[
            { icon: MessageCircle, color: '#27AE60', label: 'Chat en vivo', desc: 'Tiempo de respuesta ~2 min', action: () => toast.info('Iniciando chat de soporte…') },
            { icon: Mail, color: '#3B82F6', label: 'Enviar correo', desc: 'soporte@smartsavings.mx', action: () => toast.info('Abriendo cliente de correo…') },
            { icon: Phone, color: '#8B5CF6', label: 'Llamar a soporte', desc: 'Lun–Vie 9:00–18:00 (CDMX)', action: () => toast.info('Marcando al centro de soporte…') },
          ].map((item, idx) => (
            <button
              key={item.label}
              onClick={item.action}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer"
              style={{ borderBottom: idx < 2 ? '1px solid rgba(0,0,0,0.04)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}12` }}>
                <item.icon size={16} color={item.color} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold" style={{ color: '#0D2B55' }}>{item.label}</p>
                <p className="text-[10px] text-gray-400">{item.desc}</p>
              </div>
              <ChevronLeft size={14} color="#CBD5E1" className="rotate-180" />
            </button>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
