import React, { useEffect, useState } from 'react';
import { SUPPLIED_LOGO_URL } from '../data/stoneCatalog';

export const Preloader: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      return;
    }

    const fadeTimer = setTimeout(() => setPhase('fading'), 850);
    const doneTimer = setTimeout(() => setPhase('done'), 1300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0B0B] transition-opacity duration-500 ease-out pointer-events-none ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center px-6">
        <div className="bg-[#FFFFFF] rounded-xl px-5 py-3 shadow-2xl border border-[#C9A24B]/40 mb-6">
          <img
            src={SUPPLIED_LOGO_URL}
            alt="DL Countertops LLC"
            className="h-20 sm:h-24 w-auto object-contain"
          />
        </div>
        <div className="w-48 h-[1px] bg-[#222222] overflow-hidden">
          <div className="w-full h-full bg-gold-gradient animate-gold-line" />
        </div>
        <p className="mt-4 text-[11px] tracking-[0.26em] uppercase text-[#C9A24B] font-light">
          Design · Fabricate · Install
        </p>
      </div>
    </div>
  );
};
