import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { Brain, Eye, EyeOff, Mail, Lock, ArrowRight, Shield } from 'lucide-react';

export function LoginScreen() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('cristian@smartsavings.mx');
  const [password, setPassword] = useState('demo1234');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      toast.error('Ingresa un correo electrónico válido');
      return;
    }
    if (password.length < 4) {
      toast.error('La contraseña debe tener al menos 4 caracteres');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <div className="min-h-[932px] flex flex-col" style={{ background: '#F0F4FF' }}>
      {/* Top navy section */}
      <div
        className="relative flex flex-col items-center pt-16 pb-14 px-6 overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0D2B55 0%, #1a4a8a 100%)',
          borderRadius: '0 0 40px 40px',
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-16 -right-16 rounded-full opacity-10"
          style={{ width: 180, height: 180, background: '#27AE60' }}
        />
        <div
          className="absolute -bottom-10 -left-10 rounded-full opacity-10"
          style={{ width: 140, height: 140, background: '#2980b9' }}
        />

        {/* Logo */}
        <div className="relative mb-5">
          <div
            className="w-24 h-24 rounded-[28px] flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, rgba(39,174,96,0.15), rgba(39,174,96,0.3))',
              border: '1.5px solid rgba(39,174,96,0.5)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div className="relative">
              <Brain size={44} color="#27AE60" strokeWidth={1.5} />
              <div
                className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #27AE60, #2ecc71)' }}
              >
                <span className="text-white text-xs font-black">$</span>
              </div>
            </div>
          </div>
          {/* Outer rings */}
          <div
            className="absolute -inset-3 rounded-[36px]"
            style={{ border: '1px solid rgba(39,174,96,0.2)' }}
          />
          <div
            className="absolute -inset-6 rounded-[44px]"
            style={{ border: '1px solid rgba(39,174,96,0.1)' }}
          />
        </div>

        <h1 className="text-white text-2xl font-extrabold tracking-tight mb-1">Smart Savings</h1>
        <p className="text-blue-200/80 text-xs text-center leading-relaxed">
          Gestiona tu dinero con inteligencia
        </p>

        {/* Trust badge */}
        <div
          className="flex items-center gap-2 mt-5 px-4 py-2 rounded-full"
          style={{ background: 'rgba(39,174,96,0.15)', border: '1px solid rgba(39,174,96,0.3)' }}
        >
          <Shield size={12} color="#27AE60" />
          <span className="text-[#27AE60] text-xs font-semibold">
            Cifrado bancario de extremo a extremo
          </span>
        </div>
      </div>

      {/* Form section */}
      <div className="flex-1 bg-white mx-4 rounded-3xl px-6 pt-6 pb-6 -mt-6 shadow-lg shadow-[#0D2B55]/10">
        <h2 className="text-[#0D2B55] text-lg font-extrabold mb-1">Iniciar sesión</h2>
        <p className="text-gray-400 text-xs mb-5">Accede a tu cuenta Smart Savings</p>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-[#0D2B55] text-xs font-bold mb-2 uppercase tracking-wider">
            Correo electrónico
          </label>
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: '#94A3B8' }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: '#F8FAFF',
                border: '1.5px solid #E2E8F0',
                color: '#1e293b',
              }}
              placeholder="correo@ejemplo.com"
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block text-[#0D2B55] text-xs font-bold mb-2 uppercase tracking-wider">
            Contraseña
          </label>
          <div className="relative">
            <Lock
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: '#94A3B8' }}
            />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="w-full pl-10 pr-12 py-3.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: '#F8FAFF',
                border: '1.5px solid #E2E8F0',
                color: '#1e293b',
              }}
              placeholder="••••••••"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
              style={{ color: '#94A3B8' }}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="text-right mb-6">
          <button
            onClick={() => toast.success(`Enviamos un enlace de recuperación a ${email || 'tu correo'}`)}
            className="text-xs font-semibold cursor-pointer"
            style={{ color: '#27AE60' }}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </div>

        {/* Login button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full py-4 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
          style={{
            background: loading
              ? '#6ab87d'
              : 'linear-gradient(135deg, #27AE60, #2ecc71)',
            boxShadow: '0 8px 24px rgba(39,174,96,0.35)',
          }}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Verificando...
            </>
          ) : (
            <>
              Iniciar sesión
              <ArrowRight size={16} />
            </>
          )}
        </button>

        {/* Register link */}
        <p className="text-center text-gray-400 text-sm mt-4">
          ¿No tienes cuenta?{' '}
          <button
            onClick={() => toast.info('El registro estará disponible próximamente')}
            className="font-bold cursor-pointer"
            style={{ color: '#0D2B55' }}
          >
            Regístrate
          </button>
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-gray-300 text-xs">o también</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Admin access */}
        <button
          onClick={() => navigate('/admin')}
          className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          style={{
            border: '1.5px solid #E2E8F0',
            color: '#0D2B55',
            background: 'white',
          }}
        >
          <Shield size={15} />
          Acceso al Panel de Administrador
        </button>
      </div>

      {/* Bottom safe area */}
      <div className="h-8" />
    </div>
  );
}
