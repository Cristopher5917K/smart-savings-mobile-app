import { Outlet, useLocation } from 'react-router';
import { useEffect, useRef } from 'react';

export function Root() {
  const location = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Al cambiar de pantalla, vuelve al inicio como en una app real
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div
      className="min-h-screen flex items-center justify-center py-8 px-4"
      style={{
        background: 'linear-gradient(160deg, #061428 0%, #0D2B55 40%, #0a2040 100%)',
      }}
    >
      {/* Phone frame - iPhone 16 Pro Max */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{
          width: '430px',
          height: '932px',
          borderRadius: '60px',
          border: '12px solid #1a3a6e',
          boxShadow:
            '0 0 0 1px #0D2B55, 0 0 0 2px rgba(255,255,255,0.05), 0 50px 100px rgba(0,0,0,0.7)',
          background: '#F0F4FF',
        }}
      >
        {/* Dynamic Island */}
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1a3a6e] flex items-center justify-center"
          style={{ width: '126px', height: '37px', borderRadius: '24px' }}
        >
          <div className="w-16 h-1 bg-[#0D2B55]/40 rounded-full" />
        </div>

        {/* Screen content */}
        <div
          ref={scrollRef}
          className="w-full h-full overflow-y-scroll overflow-x-hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}
