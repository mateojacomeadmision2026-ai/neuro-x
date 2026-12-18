import { useEffect, useState } from 'react';
import { assetUrl } from '@/utils/webgl';

function wasSplashSeen(): boolean {
  try {
    return window.sessionStorage.getItem('nx_splash_seen') === '1';
  } catch {
    return false;
  }
}

export function SplashScreen({ skip }: { skip: boolean }) {
  const [phase, setPhase] = useState<'show' | 'fade' | 'done'>(() =>
    skip || (typeof window !== 'undefined' && wasSplashSeen()) ? 'done' : 'show',
  );

  useEffect(() => {
    if (skip || phase === 'done') return;
    try {
      window.sessionStorage.setItem('nx_splash_seen', '1');
    } catch {
      // Ignorar en entornos sin sessionStorage disponible
    }
    const t1 = window.setTimeout(() => setPhase('fade'), 380);
    const t2 = window.setTimeout(() => setPhase('done'), 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [skip, phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`nx-splash ${phase === 'fade' ? 'fading' : ''}`}
      role="presentation"
      onClick={() => setPhase('done')}
    >
      <img src={assetUrl('icons/icon.svg')} alt="" width={64} height={64} />
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '1.35rem', fontWeight: 700, letterSpacing: '0.16em' }}>NEURO X</div>
        <div style={{ fontSize: '0.84rem', color: '#9CA9BC', marginTop: 4 }}>
          Explora la mente. Comprende el cerebro.
        </div>
      </div>
    </div>
  );
}
