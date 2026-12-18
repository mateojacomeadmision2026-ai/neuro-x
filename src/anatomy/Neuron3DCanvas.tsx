import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { graphicsDpr, isWebGLAvailable, resolveGraphicsProfile } from '@/utils/webgl';
import { useNeuroStore } from '@/stores/useNeuroStore';

export interface NeuronPartInfo {
  id: string;
  name: string;
  role: string;
  detail: string;
}

export const NEURON_PARTS: NeuronPartInfo[] = [
  { id: 'soma', name: 'Soma (cuerpo celular)', role: 'Integración metabólica y síntesis', detail: 'Alberga el núcleo, retículo endoplasmático rugoso (cuerpos de Nissl) y aparato de Golgi. Integra potenciales postsinápticos recibidos por dendritas y membrana somática.' },
  { id: 'nucleo', name: 'Núcleo', role: 'Información genética y transcripción', detail: 'Controla la expresión génica necesaria para sintetizar canales iónicos, enzimas de neurotransmisores, receptores y proteínas del citoesqueleto.' },
  { id: 'dendritas', name: 'Dendritas', role: 'Recepción de señales sinápticas', detail: 'Prolongaciones ramificadas que amplían la superficie receptiva para integrar entradas excitatorias e inhibitorias.' },
  { id: 'espinas', name: 'Espinas dendríticas', role: 'Microdominios de plasticidad', detail: 'Pequeñas protrusiones donde ocurren numerosas sinapsis excitatorias glutamatérgicas; su morfología cambia con la plasticidad sináptica (LTP/LTD).' },
  { id: 'cono', name: 'Cono axónico y segmento inicial', role: 'Zona gatillo del potencial de acción', detail: 'Presenta una densidad muy elevada de canales de Na⁺ dependientes de voltaje; aquí se decide si la sumación alcanza el umbral de disparo.' },
  { id: 'axon', name: 'Axón', role: 'Conducción de largo alcance', detail: 'Prolongación especializada que conduce potenciales de acción desde el segmento inicial hasta las terminales presinápticas.' },
  { id: 'mielina', name: 'Vaina de mielina', role: 'Aislamiento y aumento de velocidad', detail: 'Capas lipídicas formadas por oligodendrocitos (SNC) o células de Schwann (SNP) que reducen la capacitancia y aumentan la resistencia de membrana.' },
  { id: 'ranvier', name: 'Nódulos de Ranvier', role: 'Regeneración saltatoria', detail: 'Interrupciones periódicas de la mielina ricas en canales de Na⁺ dependientes de voltaje que permiten la conducción saltatoria.' },
  { id: 'mitocondrias', name: 'Mitocondrias', role: 'Producción de ATP', detail: 'Abundantes en soma y terminales sinápticas para sostener la bomba Na⁺/K⁺-ATPasa y el reciclaje vesicular.' },
  { id: 'citoesqueleto', name: 'Citoesqueleto (microtúbulos)', role: 'Soporte y transporte axonal', detail: 'Rieles para proteínas motoras: cinesina (transporte anterógrado hacia la terminal) y dineína (transporte retrógrado hacia el soma).' },
  { id: 'terminales', name: 'Terminales presinápticas', role: 'Transmisión sináptica', detail: 'Botones axónicos con canales de Ca²⁺ dependientes de voltaje donde la despolarización desencadena la exocitosis de neurotransmisores.' },
  { id: 'vesiculas', name: 'Vesículas sinápticas', role: 'Almacenamiento y liberación', detail: 'Compartimentos lipídicos que concentran moléculas de neurotransmisor y se fusionan con la membrana mediante complejos SNARE.' },
];

export type NeuronCameraView = 'red' | 'completa' | 'soma' | 'nodulo' | 'terminal';

const CAMERA_PRESETS: Record<NeuronCameraView, { pos: [number, number, number]; target: [number, number, number] }> = {
  red: { pos: [1.5, 4.5, 11.5], target: [0.8, 0, 0] },
  completa: { pos: [0.5, 1.8, 8.2], target: [0.5, 0, 0] },
  soma: { pos: [-3.2, 1.1, 3.2], target: [-3.2, 0, 0] },
  nodulo: { pos: [0.45, 0.9, 2.3], target: [0.45, 0, 0] },
  terminal: { pos: [4.7, 0.9, 2.4], target: [4.3, 0, 0] },
};

function NeuronScene({
  selectedId,
  onSelect,
  exploded,
  myelinated,
  playing,
  transportMode,
  cameraView,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  exploded: number;
  myelinated: boolean;
  playing: boolean;
  transportMode: 'anterogrado' | 'retrogrado';
  cameraView: NeuronCameraView;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const cargoRef = useRef<THREE.Mesh>(null);
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESETS[cameraView].pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS[cameraView].target));

  useEffect(() => {
    desiredPos.current.set(...CAMERA_PRESETS[cameraView].pos);
    desiredTarget.current.set(...CAMERA_PRESETS[cameraView].target);
  }, [cameraView]);

  const phaseRef = useRef(0);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    camera.position.lerp(desiredPos.current, 0.08);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, 0.08);
      controlsRef.current.update();
    }
    if (!playing || document.hidden) return;
    phaseRef.current = (phaseRef.current + dt * (myelinated ? 0.95 : 0.35)) % 1;
    const t = phaseRef.current;
    if (pulseRef.current) {
      // Conducción saltatoria conceptual (saltos entre nódulos) vs continua
      let x = -2.1 + t * 6.3;
      if (myelinated) {
        const nodes = [-2.0, -0.7, 0.65, 2.0, 3.35, 4.15];
        const idx = Math.min(nodes.length - 2, Math.floor(t * (nodes.length - 1)));
        const frac = (t * (nodes.length - 1)) % 1;
        const snapped = frac < 0.35 ? 0 : (frac - 0.35) / 0.65;
        x = THREE.MathUtils.lerp(nodes[idx], nodes[idx + 1], snapped);
      }
      pulseRef.current.position.x = x;
      const s = 0.24 + 0.09 * Math.sin(t * Math.PI * 10);
      pulseRef.current.scale.setScalar(s);
    }
    if (cargoRef.current) {
      const ct = transportMode === 'anterogrado' ? t : 1 - t;
      cargoRef.current.position.x = -2.0 + ct * 6.0;
    }
  });

  const dendriteDirs = useMemo<[number, number, number][]>(
    () => [
      [-1.0, 0.95, 0.25],
      [-1.2, -0.75, 0.35],
      [-0.75, 1.15, -0.55],
      [-1.25, 0.15, -0.8],
      [-0.6, -1.1, -0.4],
      [-0.3, 1.1, 0.7],
    ],
    [],
  );

  const colorFor = (id: string, base: string) => (selectedId === id ? '#30D5FF' : base);
  const myelinCenters = [-1.35, 0.0, 1.35, 2.7];
  const nodeCenters = [-0.67, 0.67, 2.02, 3.35];

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={1.3} />
      <pointLight position={[-4, -2, 3]} intensity={0.5} color="#398BFF" />

      {/* Soma translúcido para ver núcleo y mitocondrias */}
      <group position={[-3.2 - exploded * 0.45, 0, 0]}>
        <mesh onClick={(e) => { e.stopPropagation(); onSelect('soma'); }}>
          <sphereGeometry args={[0.92, 32, 32]} />
          <meshStandardMaterial
            color={colorFor('soma', '#3b6fd4')}
            transparent
            opacity={0.42}
            roughness={0.28}
            depthWrite={false}
          />
        </mesh>
        <mesh
          position={[0, exploded * 0.65, 0]}
          onClick={(e) => { e.stopPropagation(); onSelect('nucleo'); }}
        >
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial color={colorFor('nucleo', '#905CFF')} roughness={0.35} />
        </mesh>
        <mesh
          position={[0.38, -0.35 - exploded * 0.5, 0.28]}
          rotation={[0.4, 0.2, 0.9]}
          onClick={(e) => { e.stopPropagation(); onSelect('mitocondrias'); }}
        >
          <capsuleGeometry args={[0.09, 0.2, 8, 12]} />
          <meshStandardMaterial color={colorFor('mitocondrias', '#fbbf24')} roughness={0.4} />
        </mesh>

        {/* Dendritas y espinas */}
        {dendriteDirs.map((dir, i) => {
          const v = new THREE.Vector3(...dir).normalize();
          const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
          const pos = v.clone().multiplyScalar(1.38 + exploded * 0.25);
          const spinePos = v.clone().multiplyScalar(1.75 + exploded * 0.25).add(new THREE.Vector3(0.12, 0.14, 0));
          return (
            <group key={i}>
              <mesh
                position={pos}
                quaternion={quat}
                onClick={(e) => { e.stopPropagation(); onSelect('dendritas'); }}
              >
                <cylinderGeometry args={[0.04, 0.14, 1.35, 12]} />
                <meshStandardMaterial color={colorFor('dendritas', '#5c8ef0')} roughness={0.45} />
              </mesh>
              <mesh
                position={spinePos}
                onClick={(e) => { e.stopPropagation(); onSelect('espinas'); }}
              >
                <sphereGeometry args={[0.075, 12, 12]} />
                <meshStandardMaterial color={colorFor('espinas', '#2dd4bf')} roughness={0.3} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Cono axónico */}
      <mesh
        position={[-2.15, 0, 0]}
        rotation={[0, 0, -Math.PI / 2]}
        onClick={(e) => { e.stopPropagation(); onSelect('cono'); }}
      >
        <cylinderGeometry args={[0.16, 0.42, 0.7, 20]} />
        <meshStandardMaterial color={colorFor('cono', '#4e83e8')} roughness={0.4} />
      </mesh>

      {/* Axón y microtúbulo */}
      <mesh
        position={[1.0, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => { e.stopPropagation(); onSelect('axon'); }}
      >
        <cylinderGeometry args={[0.14, 0.14, 6.2, 20]} />
        <meshStandardMaterial color={colorFor('axon', '#7ca7f5')} transparent opacity={0.55} roughness={0.35} />
      </mesh>
      <mesh
        position={[1.0, -exploded * 0.55, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => { e.stopPropagation(); onSelect('citoesqueleto'); }}
      >
        <cylinderGeometry args={[0.035, 0.035, 6.0, 10]} />
        <meshStandardMaterial color={colorFor('citoesqueleto', '#e2e8f0')} />
      </mesh>

      {/* Vainas de mielina */}
      {myelinated &&
        myelinCenters.map((cx, i) => (
          <mesh
            key={cx}
            position={[cx, (i % 2 === 0 ? 1 : -1) * exploded * 0.55, 0]}
            rotation={[0, 0, Math.PI / 2]}
            onClick={(e) => { e.stopPropagation(); onSelect('mielina'); }}
          >
            <capsuleGeometry args={[0.29, 0.68, 12, 20]} />
            <meshStandardMaterial color={colorFor('mielina', '#e5ecf6')} roughness={0.3} metalness={0.05} />
          </mesh>
        ))}

      {/* Nódulos de Ranvier */}
      {nodeCenters.map((nx) => (
        <mesh
          key={nx}
          position={[nx, 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
          onClick={(e) => { e.stopPropagation(); onSelect('ranvier'); }}
        >
          <torusGeometry args={[0.17, 0.035, 10, 20]} />
          <meshStandardMaterial color={colorFor('ranvier', '#fbbf24')} />
        </mesh>
      ))}

      {/* Terminales y vesículas */}
      <group position={[4.25 + exploded * 0.45, 0, 0]}>
        {[
          [0.35, 0.55, 0.15],
          [0.45, 0, -0.25],
          [0.35, -0.55, 0.2],
        ].map(([x, y, z], i) => (
          <group key={i}>
            <mesh
              position={[x, y, z]}
              onClick={(e) => { e.stopPropagation(); onSelect('terminales'); }}
            >
              <sphereGeometry args={[0.24, 18, 18]} />
              <meshStandardMaterial color={colorFor('terminales', '#398BFF')} transparent opacity={0.62} />
            </mesh>
            <mesh
              position={[x + 0.04, y, z + 0.05 + exploded * 0.25]}
              onClick={(e) => { e.stopPropagation(); onSelect('vesiculas'); }}
            >
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshStandardMaterial color={colorFor('vesiculas', '#2dd4bf')} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Pulso eléctrico animado */}
      <mesh ref={pulseRef} position={[-2.0, 0, 0]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#30D5FF" transparent opacity={playing ? 0.55 : 0} />
      </mesh>

      {/* Vesícula de transporte axonal */}
      <mesh ref={cargoRef} position={[-1.5, 0.06, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color={transportMode === 'anterogrado' ? '#2dd4bf' : '#f472b6'}
          emissive={transportMode === 'anterogrado' ? '#0d9488' : '#be185d'}
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Contexto de red sutil cuando la vista es 'red' */}
      {cameraView === 'red' &&
        [
          [-6.2, 2.1, -2.5],
          [6.8, -1.8, -2.8],
          [0.2, 3.2, -4.0],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.45, 16, 16]} />
            <meshStandardMaterial color="#398BFF" transparent opacity={0.22} />
          </mesh>
        ))}

      <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.08} minDistance={1.4} maxDistance={15} />
    </>
  );
}

export function Neuron3DCanvas(props: {
  selectedId: string;
  onSelect: (id: string) => void;
  exploded: number;
  myelinated: boolean;
  playing: boolean;
  transportMode: 'anterogrado' | 'retrogrado';
  cameraView: NeuronCameraView;
  force2D?: boolean;
}) {
  const profile = resolveGraphicsProfile(useNeuroStore((s) => s.settings.graphicsProfile));
  const [ok, setOk] = useState(() => !props.force2D && isWebGLAvailable());
  const use2D = props.force2D || !ok;

  if (use2D) {
    return (
      <div className="nx-viewport nx-viewport-compact" style={{ display: 'grid', placeItems: 'center', padding: 16 }}>
        <svg viewBox="0 0 600 200" style={{ width: '100%', maxWidth: 560 }} role="img" aria-label="Neurona esquemática 2D">
          <line x1="150" y1="100" x2="490" y2="100" stroke="#7ca7f5" strokeWidth="10" />
          {props.myelinated &&
            [185, 265, 345, 425].map((x) => (
              <rect key={x} x={x} y="82" width="58" height="36" rx="14" fill="#e2e8f0" opacity="0.9" onClick={() => props.onSelect('mielina')} style={{ cursor: 'pointer' }} />
            ))}
          <circle cx="115" cy="100" r="42" fill="#398BFF" fillOpacity="0.45" stroke="#30D5FF" onClick={() => props.onSelect('soma')} style={{ cursor: 'pointer' }} />
          <circle cx="115" cy="100" r="18" fill="#905CFF" onClick={() => props.onSelect('nucleo')} style={{ cursor: 'pointer' }} />
          <circle cx="515" cy="70" r="14" fill="#2dd4bf" onClick={() => props.onSelect('terminales')} style={{ cursor: 'pointer' }} />
          <circle cx="520" cy="100" r="14" fill="#2dd4bf" onClick={() => props.onSelect('terminales')} style={{ cursor: 'pointer' }} />
          <circle cx="515" cy="130" r="14" fill="#2dd4bf" onClick={() => props.onSelect('terminales')} style={{ cursor: 'pointer' }} />
          <text x="115" y="165" fill="#9CA9BC" fontSize="11" textAnchor="middle">Soma / Núcleo</text>
          <text x="320" y="165" fill="#9CA9BC" fontSize="11" textAnchor="middle">Axón y mielina</text>
          <text x="515" y="165" fill="#9CA9BC" fontSize="11" textAnchor="middle">Terminales</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="nx-viewport nx-viewport-compact">
      <ErrorBoundary>
        <Canvas
          dpr={graphicsDpr(profile)}
          camera={{ position: CAMERA_PRESETS.completa.pos, fov: 40 }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setOk(false);
            });
          }}
        >
          <NeuronScene {...props} />
        </Canvas>
      </ErrorBoundary>
      <div style={{ position: 'absolute', left: 12, bottom: 10, fontSize: '0.7rem', color: '#9CA9BC', background: 'rgba(5,7,13,0.7)', padding: '2px 8px', borderRadius: 6 }}>
        Modelo educativo 3D (Cat. B) · Arrastra para rotar · Haz clic en cada estructura
      </div>
    </div>
  );
}
