import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type * as THREE from 'three';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { graphicsDpr, isWebGLAvailable, resolveGraphicsProfile } from '@/utils/webgl';
import { useNeuroStore } from '@/stores/useNeuroStore';

export const SYNAPSE_STEPS = [
  { title: '1. Reposo presináptico', detail: 'Las vesículas cargadas de neurotransmisor permanecen agrupadas cerca de la zona activa; los canales de Ca²⁺ están cerrados.' },
  { title: '2. Llegada del potencial de acción', detail: 'La despolarización alcanza el botón terminal y abre canales de Ca²⁺ dependientes de voltaje.' },
  { title: '3. Entrada de Ca²⁺', detail: 'El ion calcio ingresa a favor de su gradiente electroquímico y activa sensores como la sinaptotagmina.' },
  { title: '4. Fusión vesicular (exocitosis)', detail: 'Las proteínas SNARE median la fusión de las vesículas con la membrana presináptica, liberando neurotransmisor a la hendidura.' },
  { title: '5. Unión a receptores postsinápticos', detail: 'El neurotransmisor difunde y se une a receptores ionotrópicos (abren canales rápidos) y metabotrópicos (activan proteínas G y segundos mensajeros).' },
  { title: '6. Potencial postsináptico', detail: 'El flujo de iones genera un PEPS (excitatorio) o PIPS (inhibitorio) según la selectividad del canal abierto.' },
  { title: '7. Terminación de la señal', detail: 'El transmisor se retira por recaptación mediante transportadores, degradación enzimática (p. ej. AChE) o difusión/captación glial.' },
];

function SynapseScene({ step, mode }: { step: number; mode: 'quimica' | 'electrica' }) {
  const pulseRef = useRef<THREE.Group>(null);
  const tRef = useRef(0);

  useFrame((_, delta) => {
    if (document.hidden) return;
    tRef.current += Math.min(delta, 0.05);
    if (pulseRef.current) {
      pulseRef.current.rotation.y = Math.sin(tRef.current * 0.4) * 0.12;
    }
  });

  const vesicleY = step >= 3 ? 0.58 : step >= 2 ? 0.92 : 1.25;
  const showCa = step >= 2 && step <= 4;
  const showNT = step >= 3 && step <= 6;
  const ntY = step === 3 ? 0.3 : step === 4 ? -0.35 : step === 5 ? -0.58 : 0.2;
  const showSecondMessenger = step >= 5;

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.3} />
      <group ref={pulseRef}>
        {/* Terminal presináptica */}
        <mesh position={[0, mode === 'electrica' ? 0.95 : 1.45, 0]}>
          <sphereGeometry args={[1.45, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.68]} />
          <meshStandardMaterial color={step === 1 ? '#30D5FF' : '#398BFF'} transparent opacity={0.42} roughness={0.25} />
        </mesh>

        {/* Membrana postsináptica */}
        <mesh position={[0, mode === 'electrica' ? -0.95 : -1.15, 0]}>
          <boxGeometry args={[3.4, 0.42, 2.2]} />
          <meshStandardMaterial color={step === 5 ? '#2dd4bf' : '#1e3a6e'} roughness={0.4} />
        </mesh>

        {mode === 'electrica' ? (
          // Conexones (uniones gap)
          [-0.75, 0, 0.75].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 1.45, 18]} />
              <meshStandardMaterial color="#fbbf24" roughness={0.3} />
            </mesh>
          ))
        ) : (
          <>
            {/* Vesículas presinápticas */}
            {[-0.48, 0, 0.48].map((x) => (
              <mesh key={x} position={[x, vesicleY, 0]}>
                <sphereGeometry args={[0.19, 16, 16]} />
                <meshStandardMaterial color="#2dd4bf" roughness={0.3} />
              </mesh>
            ))}

            {/* Canales de Ca2+ */}
            {[-1.18, 1.18].map((x) => (
              <mesh key={x} position={[x, 0.95, 0.25]} rotation={[0, 0, x < 0 ? 0.6 : -0.6]}>
                <cylinderGeometry args={[0.09, 0.09, 0.34, 12]} />
                <meshStandardMaterial color={showCa ? '#fbbf24' : '#64748b'} />
              </mesh>
            ))}

            {showCa &&
              [-0.88, 0.88].map((x) => (
                <mesh key={x} position={[x, 0.9, 0.2]}>
                  <sphereGeometry args={[0.065, 10, 10]} />
                  <meshStandardMaterial color="#fde047" emissive="#eab308" emissiveIntensity={0.8} />
                </mesh>
              ))}

            {/* Transportador de recaptación */}
            <mesh position={[-0.95, 0.62, -0.35]}>
              <boxGeometry args={[0.2, 0.24, 0.2]} />
              <meshStandardMaterial color={step === 6 ? '#f472b6' : '#94a3b8'} />
            </mesh>

            {/* Receptores ionotrópicos */}
            {[-0.65, 0].map((x) => (
              <mesh key={x} position={[x, -0.82, 0]}>
                <cylinderGeometry args={[0.14, 0.14, 0.34, 14]} />
                <meshStandardMaterial color={step >= 4 && step <= 5 ? '#30D5FF' : '#60a5fa'} />
              </mesh>
            ))}

            {/* Receptor metabotrópico */}
            <mesh position={[0.75, -0.82, 0]}>
              <capsuleGeometry args={[0.12, 0.18, 8, 14]} />
              <meshStandardMaterial color="#905CFF" />
            </mesh>

            {/* Segundos mensajeros */}
            {showSecondMessenger &&
              [0.62, 0.88, 0.75].map((x, i) => (
                <mesh key={i} position={[x, -1.55 - i * 0.16, 0.15 * (i - 1)]}>
                  <sphereGeometry args={[0.06, 10, 10]} />
                  <meshStandardMaterial color="#c084fc" emissive="#905CFF" emissiveIntensity={0.8} />
                </mesh>
              ))}

            {/* Moléculas de neurotransmisor */}
            {showNT &&
              [-0.6, -0.25, 0.02, 0.35, 0.7, -0.85].map((x, i) => (
                <mesh key={i} position={[step === 6 && i % 2 === 0 ? -0.95 : x, ntY + (i % 3) * 0.09, (i % 2 - 0.5) * 0.2]}>
                  <sphereGeometry args={[0.06, 10, 10]} />
                  <meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={0.7} />
                </mesh>
              ))}
          </>
        )}
      </group>
      <OrbitControls enableDamping minDistance={2.5} maxDistance={8} />
    </>
  );
}

export function Synapse3DCanvas({ step, mode, force2D }: { step: number; mode: 'quimica' | 'electrica'; force2D?: boolean }) {
  const profile = resolveGraphicsProfile(useNeuroStore((s) => s.settings.graphicsProfile));
  const [ok, setOk] = useState(() => !force2D && isWebGLAvailable());
  if (force2D || !ok) {
    return (
      <div className="nx-viewport nx-viewport-compact" style={{ display: 'grid', placeItems: 'center', padding: 16 }}>
        <div style={{ textAlign: 'center', color: '#F5F7FA', maxWidth: 420 }}>
          <div style={{ fontWeight: 700, color: '#30D5FF', marginBottom: 6 }}>
            Sinapsis {mode === 'electrica' ? 'eléctrica (uniones gap)' : 'química'} — 2D (Cat. C)
          </div>
          <div style={{ fontSize: '0.88rem' }}>{SYNAPSE_STEPS[step]?.title}</div>
          <p style={{ fontSize: '0.82rem', color: '#9CA9BC' }}>{SYNAPSE_STEPS[step]?.detail}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="nx-viewport nx-viewport-compact">
      <ErrorBoundary>
        <Canvas
          dpr={graphicsDpr(profile)}
          camera={{ position: [0, 0.5, 4.9], fov: 40 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setOk(false);
            });
          }}
        >
          <SynapseScene step={step} mode={mode} />
        </Canvas>
      </ErrorBoundary>
      <div style={{ position: 'absolute', left: 12, bottom: 10, fontSize: '0.7rem', color: '#9CA9BC', background: 'rgba(5,7,13,0.7)', padding: '2px 8px', borderRadius: 6 }}>
        Representación conceptual 3D (Cat. C) · Paso {step + 1}/7
      </div>
    </div>
  );
}
