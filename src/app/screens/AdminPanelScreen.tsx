import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Users,
  Bell,
  Tag,
  Plus,
  Edit3,
  Trash2,
  LogOut,
  BarChart2,
  Settings,
  ShieldCheck,
  TrendingUp,
  FileText,
  ChevronRight,
  X,
  Check,
  AlertCircle,
  LayoutGrid,
} from 'lucide-react';
import { toast } from 'sonner';

interface Template {
  id: number;
  name: string;
  type: 'ahorro' | 'gasto' | 'ingreso';
  description: string;
  amount: number;
  frequency: string;
  active: boolean;
}

const initialTemplates: Template[] = [
  {
    id: 1,
    name: 'Fondo de Emergencia',
    type: 'ahorro',
    description: 'Ahorro mínimo del 20% del sueldo mensual para imprevistos.',
    amount: 3000,
    frequency: 'Mensual',
    active: true,
  },
  {
    id: 2,
    name: 'Presupuesto Transporte',
    type: 'gasto',
    description: 'Límite mensual para gastos en movilidad y transporte.',
    amount: 1500,
    frequency: 'Mensual',
    active: true,
  },
  {
    id: 3,
    name: 'Ahorro para Vacaciones',
    type: 'ahorro',
    description: 'Reserva semanal destinada al fondo de viajes y ocio.',
    amount: 800,
    frequency: 'Semanal',
    active: false,
  },
  {
    id: 4,
    name: 'Ingreso Freelance',
    type: 'ingreso',
    description: 'Registro de ingresos variables por proyectos independientes.',
    amount: 5000,
    frequency: 'Variable',
    active: true,
  },
  {
    id: 5,
    name: 'Educación y Cursos',
    type: 'gasto',
    description: 'Presupuesto para capacitación y desarrollo profesional.',
    amount: 1200,
    frequency: 'Mensual',
    active: true,
  },
];

const typeConfig = {
  ahorro: { label: 'Ahorro', color: '#27AE60', bg: 'rgba(39,174,96,0.1)' },
  gasto: { label: 'Gasto', color: '#E74C3C', bg: 'rgba(231,76,60,0.1)' },
  ingreso: { label: 'Ingreso', color: '#3B82F6', bg: 'rgba(59,130,246,0.1)' },
};

const navItems = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: FileText, label: 'Plantillas', active: false },
  { icon: Users, label: 'Usuarios', active: false },
  { icon: Bell, label: 'Alertas', active: false },
  { icon: Settings, label: 'Config.', active: false },
];

export function AdminPanelScreen() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState<Template[]>(initialTemplates);
  const [activeTab, setActiveTab] = useState(0);
  const [showNewTemplateModal, setShowNewTemplateModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateDesc, setNewTemplateDesc] = useState('');
  const [newTemplateAmount, setNewTemplateAmount] = useState('');
  const [newTemplateType, setNewTemplateType] = useState<'ahorro' | 'gasto' | 'ingreso'>('ahorro');

  const handleDelete = (id: number) => {
    setTemplates((prev) => prev.filter((t) => t.id !== id));
    toast.success('Plantilla eliminada');
  };

  const handleToggle = (id: number) => {
    setTemplates((prev) =>
      prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t))
    );
  };

  const handleSaveTemplate = () => {
    if (!newTemplateName) {
      toast.error('Ingresa un nombre para la plantilla');
      return;
    }
    const newTemplate: Template = {
      id: Date.now(),
      name: newTemplateName,
      type: newTemplateType,
      description: newTemplateDesc || 'Sin descripción',
      amount: parseFloat(newTemplateAmount) || 0,
      frequency: 'Mensual',
      active: true,
    };
    setTemplates((prev) => [newTemplate, ...prev]);
    toast.success('Plantilla creada exitosamente');
    setShowNewTemplateModal(false);
    setNewTemplateName('');
    setNewTemplateDesc('');
    setNewTemplateAmount('');
  };

  const metrics = [
    {
      label: 'Usuarios activos',
      value: '1,248',
      delta: '+8.3%',
      positive: true,
      icon: <Users size={18} color="#3B82F6" />,
      color: '#3B82F6',
      bg: 'rgba(59,130,246,0.08)',
    },
    {
      label: 'Alertas enviadas',
      value: '386',
      delta: '+12%',
      positive: true,
      icon: <Bell size={18} color="#F59E0B" />,
      color: '#F59E0B',
      bg: 'rgba(245,158,11,0.08)',
    },
    {
      label: 'Categorías config.',
      value: '24',
      delta: '+2',
      positive: true,
      icon: <Tag size={18} color="#8B5CF6" />,
      color: '#8B5CF6',
      bg: 'rgba(139,92,246,0.08)',
    },
    {
      label: 'Tasa retención',
      value: '94.2%',
      delta: '+1.1%',
      positive: true,
      icon: <TrendingUp size={18} color="#27AE60" />,
      color: '#27AE60',
      bg: 'rgba(39,174,96,0.08)',
    },
  ];

  return (
    <div className="min-h-[932px] flex flex-col" style={{ background: '#F0F4FF' }}>
      {/* Admin header */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #061428 0%, #0D2B55 100%)' }}
      >
        <div
          className="absolute -top-8 -right-8 rounded-full opacity-10"
          style={{ width: 100, height: 100, background: '#3B82F6' }}
        />

        {/* Status bar */}
        <div className="flex justify-between items-center px-5 pt-8 pb-0 text-white/50 text-xs">
          <span className="font-semibold text-white/70">9:41</span>
        </div>

        {/* Header top row */}
        <div className="flex items-center justify-between px-5 pt-3 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #60A5FA)' }}
            >
              <ShieldCheck size={20} color="white" />
            </div>
            <div>
              <p className="text-white/50 text-[9px] font-semibold uppercase tracking-wider">
                Panel de Control
              </p>
              <h1 className="text-white text-base font-extrabold leading-tight">Administrador</h1>
            </div>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          >
            <LogOut size={16} color="rgba(255,255,255,0.6)" />
          </button>
        </div>

        {/* Navigation tabs */}
        <div className="flex px-4 gap-1 pb-0 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-t-xl flex-shrink-0 cursor-pointer transition-all"
              style={{
                background: activeTab === idx ? '#F0F4FF' : 'transparent',
                color: activeTab === idx ? '#0D2B55' : 'rgba(255,255,255,0.5)',
              }}
            >
              <item.icon size={13} />
              <span className="text-[11px] font-bold">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6" style={{ scrollbarWidth: 'none' }}>
        {activeTab === 0 && (
          <>
            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-3.5"
                  style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center mb-2"
                    style={{ background: metric.bg }}
                  >
                    {metric.icon}
                  </div>
                  <p className="text-[10px] text-gray-400 leading-tight mb-1">{metric.label}</p>
                  <p className="text-xl font-extrabold" style={{ color: '#0D2B55' }}>
                    {metric.value}
                  </p>
                  <span
                    className="text-[10px] font-bold"
                    style={{ color: metric.positive ? '#27AE60' : '#E74C3C' }}
                  >
                    {metric.delta} este mes
                  </span>
                </div>
              ))}
            </div>

            {/* Quick stats bar */}
            <div
              className="rounded-2xl p-4 mb-4"
              style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-extrabold" style={{ color: '#0D2B55' }}>
                  Actividad reciente
                </h3>
                <button className="text-[10px] font-semibold" style={{ color: '#27AE60' }}>
                  Ver reporte
                </button>
              </div>

              {[
                { label: 'Nuevos registros hoy', value: 42, max: 80, color: '#27AE60' },
                { label: 'Metas completadas', value: 18, max: 30, color: '#3B82F6' },
                { label: 'Alertas de sobre-gasto', value: 7, max: 20, color: '#E74C3C' },
              ].map((stat) => (
                <div key={stat.label} className="mb-2.5">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-gray-500">{stat.label}</span>
                    <span className="text-[10px] font-bold" style={{ color: stat.color }}>
                      {stat.value}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: '#F1F5F9' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(stat.value / stat.max) * 100}%`,
                        background: stat.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Templates section */}
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-extrabold" style={{ color: '#0D2B55' }}>
                Plantillas financieras
              </h3>
              <button
                onClick={() => setShowNewTemplateModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl cursor-pointer text-white text-xs font-bold"
                style={{ background: 'linear-gradient(135deg, #27AE60, #2ecc71)' }}
              >
                <Plus size={12} />
                Nueva
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {templates.map((template) => {
                const conf = typeConfig[template.type];
                return (
                  <div
                    key={template.id}
                    className="rounded-2xl p-4"
                    style={{
                      background: 'white',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                      opacity: template.active ? 1 : 0.6,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: conf.bg }}
                      >
                        <FileText size={16} color={conf.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-xs font-bold truncate" style={{ color: '#0D2B55' }}>
                            {template.name}
                          </p>
                          <span
                            className="text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
                            style={{ background: conf.bg, color: conf.color }}
                          >
                            {conf.label}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 leading-tight line-clamp-1">
                          {template.description}
                        </p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[10px] font-bold" style={{ color: conf.color }}>
                            ${template.amount.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-gray-300">·</span>
                          <span className="text-[10px] text-gray-400">{template.frequency}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid #F1F5F9' }}>
                      {/* Active toggle */}
                      <button
                        onClick={() => handleToggle(template.id)}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <div
                          className="w-8 h-4 rounded-full relative transition-all"
                          style={{
                            background: template.active ? '#27AE60' : '#CBD5E1',
                          }}
                        >
                          <div
                            className="absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all"
                            style={{ left: template.active ? '17px' : '2px' }}
                          />
                        </div>
                        <span className="text-[10px] font-semibold text-gray-400">
                          {template.active ? 'Activa' : 'Inactiva'}
                        </span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingTemplate(template);
                            toast.info(`Editando: ${template.name}`);
                          }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                          style={{ background: 'rgba(59,130,246,0.08)' }}
                        >
                          <Edit3 size={12} color="#3B82F6" />
                        </button>
                        <button
                          onClick={() => handleDelete(template.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer"
                          style={{ background: 'rgba(231,76,60,0.08)' }}
                        >
                          <Trash2 size={12} color="#E74C3C" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {activeTab === 1 && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div
              className="w-16 h-16 rounded-3xl flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.1)' }}
            >
              <FileText size={28} color="#8B5CF6" />
            </div>
            <p className="text-sm font-bold" style={{ color: '#0D2B55' }}>Gestión de Plantillas</p>
            <p className="text-xs text-gray-400 text-center">
              Vista detallada de todas las plantillas financieras configuradas en el sistema.
            </p>
            <button
              onClick={() => setShowNewTemplateModal(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl cursor-pointer text-white text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #8B5CF6, #a78bfa)' }}
            >
              <Plus size={16} />
              Nueva plantilla
            </button>
          </div>
        )}

        {activeTab === 2 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-extrabold" style={{ color: '#0D2B55' }}>
                Usuarios registrados
              </h3>
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6' }}
              >
                1,248 total
              </span>
            </div>
            {[
              { name: 'Cristian Méndez', email: 'cristian@smart.mx', status: 'Activo', savings: '$24,850', avatar: 'CM' },
              { name: 'Ana García', email: 'ana.garcia@smart.mx', status: 'Activo', savings: '$18,200', avatar: 'AG' },
              { name: 'Roberto Torres', email: 'roberto@smart.mx', status: 'Inactivo', savings: '$9,400', avatar: 'RT' },
              { name: 'Sofía Ramírez', email: 'sofia@smart.mx', status: 'Activo', savings: '$31,600', avatar: 'SR' },
            ].map((user) => (
              <div
                key={user.email}
                className="flex items-center gap-3 p-3.5 rounded-2xl mb-2"
                style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm flex-shrink-0 text-white"
                  style={{ background: 'linear-gradient(135deg, #0D2B55, #1a4a8a)' }}
                >
                  {user.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold" style={{ color: '#0D2B55' }}>{user.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold" style={{ color: '#27AE60' }}>{user.savings}</p>
                  <span
                    className="text-[9px] font-bold"
                    style={{ color: user.status === 'Activo' ? '#27AE60' : '#94A3B8' }}
                  >
                    {user.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 3 && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-extrabold" style={{ color: '#0D2B55' }}>
                Alertas del sistema
              </h3>
              <span
                className="text-xs font-bold px-3 py-1 rounded-full"
                style={{ background: 'rgba(231,76,60,0.1)', color: '#E74C3C' }}
              >
                7 activas
              </span>
            </div>
            {[
              { type: 'error', msg: 'Usuario sobre presupuesto en Transporte', time: 'Hace 5 min', user: 'Ana García' },
              { type: 'warning', msg: '3 metas sin aporte en +30 días', time: 'Hace 1 hora', user: 'Roberto Torres' },
              { type: 'info', msg: 'Nueva meta creada: Fondo Educación', time: 'Hace 2 horas', user: 'Sofía Ramírez' },
              { type: 'error', msg: 'Gasto en Entretenimiento +80% mensual', time: 'Hace 3 horas', user: 'Carlos López' },
            ].map((alert, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl mb-2"
                style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      alert.type === 'error' ? 'rgba(231,76,60,0.1)' :
                      alert.type === 'warning' ? 'rgba(243,156,18,0.1)' :
                      'rgba(59,130,246,0.1)',
                  }}
                >
                  <AlertCircle
                    size={14}
                    color={
                      alert.type === 'error' ? '#E74C3C' :
                      alert.type === 'warning' ? '#F39C12' :
                      '#3B82F6'
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-semibold leading-tight" style={{ color: '#0D2B55' }}>
                    {alert.msg}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{alert.user} · {alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 4 && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div
              className="w-16 h-16 rounded-3xl flex items-center justify-center"
              style={{ background: 'rgba(13,43,85,0.08)' }}
            >
              <Settings size={28} color="#0D2B55" />
            </div>
            <p className="text-sm font-bold" style={{ color: '#0D2B55' }}>Configuración del sistema</p>
            <p className="text-xs text-gray-400 text-center">
              Parámetros globales, notificaciones y personalización de la plataforma.
            </p>
            {['Notificaciones push', 'Umbrales de alerta', 'Periodos fiscales', 'Integraciones API'].map((item) => (
              <div
                key={item}
                className="w-full flex items-center justify-between px-4 py-3 rounded-2xl"
                style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
              >
                <span className="text-sm text-gray-600">{item}</span>
                <ChevronRight size={16} color="#CBD5E1" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* New Template Modal */}
      {showNewTemplateModal && (
        <div
          className="fixed inset-0 flex items-end justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={() => setShowNewTemplateModal(false)}
        >
          <div
            className="w-full rounded-t-3xl p-6"
            style={{ background: 'white', maxWidth: '430px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-5">
              <p className="text-lg font-extrabold" style={{ color: '#0D2B55' }}>
                Nueva Plantilla
              </p>
              <button
                onClick={() => setShowNewTemplateModal(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: '#F1F5F9' }}
              >
                <X size={16} color="#64748B" />
              </button>
            </div>

            {/* Type selector */}
            <div className="flex gap-2 mb-4">
              {(['ahorro', 'gasto', 'ingreso'] as const).map((type) => {
                const conf = typeConfig[type];
                return (
                  <button
                    key={type}
                    onClick={() => setNewTemplateType(type)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold cursor-pointer capitalize"
                    style={{
                      background: newTemplateType === type ? conf.bg : '#F8FAFF',
                      color: newTemplateType === type ? conf.color : '#94A3B8',
                      border: `1.5px solid ${newTemplateType === type ? conf.color + '40' : 'transparent'}`,
                    }}
                  >
                    {conf.label}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={newTemplateName}
              onChange={(e) => setNewTemplateName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-3"
              style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#0D2B55' }}
              placeholder="Nombre de la plantilla"
            />
            <input
              type="text"
              value={newTemplateDesc}
              onChange={(e) => setNewTemplateDesc(e.target.value)}
              className="w-full px-4 py-3 rounded-xl text-sm outline-none mb-3"
              style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#0D2B55' }}
              placeholder="Descripción"
            />
            <div className="relative mb-5">
              <span
                className="absolute left-4 top-1/2 -translate-y-1/2 font-bold"
                style={{ color: '#94A3B8' }}
              >
                $
              </span>
              <input
                type="number"
                value={newTemplateAmount}
                onChange={(e) => setNewTemplateAmount(e.target.value)}
                className="w-full pl-8 pr-4 py-3 rounded-xl text-sm font-bold outline-none"
                style={{ background: '#F8FAFF', border: '1.5px solid #E2E8F0', color: '#0D2B55' }}
                placeholder="Monto sugerido"
              />
            </div>

            <button
              onClick={handleSaveTemplate}
              className="w-full py-4 rounded-2xl font-bold text-white text-sm flex items-center justify-center gap-2 cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #27AE60, #2ecc71)', boxShadow: '0 8px 24px rgba(39,174,96,0.35)' }}
            >
              <Check size={16} />
              Crear plantilla
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
