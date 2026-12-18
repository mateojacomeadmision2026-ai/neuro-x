import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { graphicsDpr, isWebGLAvailable, resolveGraphicsProfile } from '@/utils/webgl';
import { useNeuroStore } from '@/stores/useNeuroStore';

export type SpinalRegionKey = 'cervical' | 'toracica' | 'lumbar' | 'sacra' | 'coccigea';

const SEGMENTS: { key: SpinalRegionKey; label: string; y: number; h: number; rTop: number; rBot: number; color: string }[] = [
  { key: 'cervical', label: 'Cervical (C1–C8)', y: 2.0, h: 1.35, rTop: 0.34, rBot: 0.4, color: '#398BFF' },
  { key: 'toracica', label: 'Torácica (T1–T12)', y: 0.35, h: 1.9, rTop: 0.3, rBot: 0.28, color: '#30D5FF' },
  { key: 'lumbar', label: 'Lumbar (L1–L5)', y: -1.0, h: 0.85, rTop: 0.36, rBot: 0.32, color: '#905CFF' },
  { key: 'sacra', label: 'Sacra (S1–S5) / Cono', y: -1.72, h: 0.62, rTop: 0.26, rBot: 0.1, color: '#2dd4bf' },
  { key: 'coccigea', label: 'Coccígeo (Co1) / Cola de caballo', y: -2.55, h: 1.05, rTop: 0.08, rBot: 0.03, color: '#fbbf24' },
];

function CordScene({ active, onSelect, showMeninges }: { active: SpinalRegionKey; onSelect: (k: SpinalRegionKey) => void; showMeninges: boolean }) {
  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 5]} intensity={1.3} />
      <group>
        {SEGMENTS.map((seg) => {
          const isAct = seg.key === active;
          return (
            <group key={seg.key}>
              <mesh
                position={[0, seg.y, 0]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(seg.key);
                }}
              >
                <cylinderGeometry args={[seg.rTop, seg.rBot, seg.h, 24]} />
                <meshStandardMaterial
                  color={isAct ? '#30D5FF' : seg.color}
                  emissive={isAct ? '#1d4ed8' : '#000000'}
                  emissiveIntensity={isAct ? 0.5 : 0}
                  roughness={0.42}
                />
              </mesh>
              {/* Raíces pares representativas */}
              {seg.key !== 'coccigea' &&
                [-0.3, 0.25].map((dy, i) => (
                  <group key={i} position={[0, seg.y + dy * seg.h, 0]}>
                    <mesh position={[seg.rTop + 0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                      <cylinderGeometry args={[0.025, 0.025, 0.45, 8]} />
                      <meshStandardMaterial color="#f2d974" />
                    </mesh>
                    <mesh position={[-(seg.rTop + 0.22), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                      <cylinderGeometry args={[0.025, 0.025, 0.45, 8]} />
                      <meshStandardMaterial color="#f2d974" />
                    </mesh>
                    {/* Ganglio sensitivo de raíz dorsal */}
                    <mesh position={[seg.rTop + 0.34, 0, -0.05]}>
                      <sphereGeometry args={[0.055, 10, 10]} />
                      <meshStandardMaterial color="#fbbf24" />
                    </mesh>
                  </group>
                ))}
            </group>
          );
        })}

        {/* Raíces descendentes de la cola de caballo */}
        {[-0.14, -0.07, 0.07, 0.14].map((x, i) => (
          <mesh key={i} position={[x, -2.55, (i % 2 - 0.5) * 0.08]}>
            <cylinderGeometry args={[0.014, 0.012, 1.35, 8]} />
            <meshStandardMaterial color="#f2d974" />
          </mesh>
        ))}

        {showMeninges && (
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.56, 0.48, 5.8, 24, 1, true]} />
            <meshStandardMaterial color="#9ca9bc" transparent opacity={0.18} roughness={0.2} side={2} />
          </mesh>
        )}
      </group>
      <OrbitControls enableDamping minDistance={2.5} maxDistance={10} />
    </>
  );
}

export function SpinalCord3DCanvas({
  active,
  onSelect,
  showMeninges,
  force2D,
}: {
  active: SpinalRegionKey;
  onSelect: (k: SpinalRegionKey) => void;
  showMeninges: boolean;
  force2D?: boolean;
}) {
  const profile = resolveGraphicsProfile(useNeuroStore((s) => s.settings.graphicsProfile));
  const [ok, setOk] = useState(() => !force2D && isWebGLAvailable());
  if (force2D || !ok) {
    return (
      <div className="nx-viewport nx-viewport-compact" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6, padding: 18 }}>
        {SEGMENTS.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`nx-list-btn ${active === s.key ? 'active' : ''}`}
            onClick={() => onSelect(s.key)}
          >
            <span>{s.label}</span>
            <span style={{ width: 12, height: 12, borderRadius: 99, background: s.color }} />
          </button>
        ))}
      </div>
    );
  }
  return (
    <div className="nx-viewport nx-viewport-compact">
      <ErrorBoundary>
        <Canvas
          dpr={graphicsDpr(profile)}
          camera={{ position: [0, 0.2, 6.2], fov: 42 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setOk(false);
            });
          }}
        >
          <CordScene active={active} onSelect={onSelect} showMeninges={showMeninges} />
        </Canvas>
      </ErrorBoundary>
      <div style={{ position: 'absolute', left: 12, bottom: 10, fontSize: '0.7rem', color: '#9CA9BC', background: 'rgba(5,7,13,0.7)', padding: '2px 8px', borderRadius: 6 }}>
        Médula espinal 3D (Cat. B · simplificada) · Clic en un segmento
      </div>
    </div>
  );
}
