import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { BrainFallback2D } from '@/anatomy/BrainFallback2D';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { assetUrl, graphicsDpr, isWebGLAvailable, resolveGraphicsProfile } from '@/utils/webgl';
import type { BrainCategoryKey } from '@/types/domain';

export interface BrainCanvasProps {
  visibleCategories: Record<BrainCategoryKey, boolean>;
  selectedId?: number | null;
  isolatedId?: number | null;
  hiddenIds?: Set<number>;
  onSelect?: (id: number | null) => void;
  onSelectQuery?: (query: string) => void;
  cortexOpacity?: number;
  globalOpacity?: number;
  explodeFactor?: number;
  clipAxial?: number; // -1..1 (1 = sin corte)
  clipCoronal?: number;
  clipSagittal?: number;
  showLabels?: boolean;
  examMode?: boolean;
  bilateralCompare?: boolean;
  autoRotate?: boolean;
  resetSignal?: number;
  showSchematicSpinal?: boolean;
  force2D?: boolean;
  heightClass?: string;
  labelLookup?: (id: number, fallback: string) => string;
  onCaptureRef?: (fn: (() => string | null) | null) => void;
  onMeshCount?: (count: number) => void;
}

const CATEGORY_COLORS: Record<string, string> = {
  cortex: '#c9a6a1',
  cerebellum: '#d49aa8',
  brainstem: '#c8b8d6',
  diencephalon: '#e5b869',
  deep_grey: '#67b7f7',
  white_matter: '#dfe7f2',
  tracts: '#30d5ff',
  ventricles: '#398bff',
  arteries: '#e85555',
  veins_sinuses: '#4f78d6',
  cranial_nerves: '#f2d974',
  meninges_dura: '#9aa5b8',
};

interface MeshEntry {
  mesh: THREE.Mesh;
  id: number;
  category: string;
  side: string;
  label: string;
  basePos: THREE.Vector3;
  centroid: THREE.Vector3;
  explodeDir: THREE.Vector3;
  baseColor: THREE.Color;
  material: THREE.MeshStandardMaterial;
}

function BrainScene({
  visibleCategories,
  selectedId,
  isolatedId,
  hiddenIds,
  onSelect,
  cortexOpacity = 1,
  globalOpacity = 1,
  explodeFactor = 0,
  clipAxial = 1,
  clipCoronal = 1,
  clipSagittal = 1,
  showLabels = false,
  examMode = false,
  bilateralCompare = false,
  autoRotate = false,
  resetSignal = 0,
  showSchematicSpinal = false,
  labelLookup,
  onCaptureRef,
  onMeshCount,
  onLoadError,
  onLoaded,
}: Omit<BrainCanvasProps, 'force2D' | 'heightClass' | 'onSelectQuery'> & {
  onLoadError: (msg: string) => void;
  onLoaded: () => void;
}) {
  const { gl, scene, camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const groupRef = useRef<THREE.Group>(null);
  const entriesRef = useRef<MeshEntry[]>([]);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  const planes = useMemo(
    () => ({
      axial: new THREE.Plane(new THREE.Vector3(0, -1, 0), 2),
      coronal: new THREE.Plane(new THREE.Vector3(0, 0, -1), 2),
      sagittal: new THREE.Plane(new THREE.Vector3(-1, 0, 0), 2),
    }),
    [],
  );

  useEffect(() => {
    gl.localClippingEnabled = true;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    if (onCaptureRef) {
      onCaptureRef(() => {
        try {
          gl.render(scene, camera);
          return gl.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      });
    }
    return () => {
      onCaptureRef?.(null);
    };
  }, [gl, scene, camera, onCaptureRef]);

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath(assetUrl('draco/'));
    loader.setDRACOLoader(draco);

    const container = groupRef.current;

    loader.load(
      assetUrl('models/brain.glb'),
      (gltf) => {
        if (cancelled) {
          draco.dispose();
          return;
        }
        const root = gltf.scene;
        root.updateMatrixWorld(true);
        // Normalizar tamaño y centrar usando solo el encéfalo (evita que extensiones cervicales/durales encojan el modelo)
        const ENCEPHALON_CATS = new Set(['cortex', 'cerebellum', 'brainstem', 'diencephalon']);
        const box = new THREE.Box3();
        root.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const cat = (
            typeof obj.userData?.bx_cat === 'string'
              ? obj.userData.bx_cat
              : obj.parent?.userData?.bx_cat
          ) as string | undefined;
          if (cat && ENCEPHALON_CATS.has(cat)) {
            box.expandByObject(obj);
          }
        });
        if (box.isEmpty()) box.setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.35 / maxDim;
        root.scale.setScalar(scale);
        root.position.copy(center).multiplyScalar(-scale);
        root.updateMatrixWorld(true);

        const entries: MeshEntry[] = [];
        const origMaterials = new Set<THREE.Material>();
        const worldBox = new THREE.Box3();
        const cVec = new THREE.Vector3();

        root.traverse((obj) => {
          if (!(obj instanceof THREE.Mesh)) return;
          const ud = (
            typeof obj.userData?.bx_id === 'number'
              ? obj.userData
              : (obj.parent?.userData ?? obj.userData ?? {})
          ) as Record<string, unknown>;
          const id = typeof ud.bx_id === 'number' ? ud.bx_id : entries.length;
          const category = typeof ud.bx_cat === 'string' ? ud.bx_cat : 'cortex';
          const side = typeof ud.bx_side === 'string' ? ud.bx_side : 'median';
          const label = typeof ud.bx_label === 'string' ? ud.bx_label : obj.name || `Estructura ${id}`;

          const hex = CATEGORY_COLORS[category] ?? '#b8c4d8';
          const origMat = Array.isArray(obj.material)
            ? (obj.material[0] as THREE.MeshStandardMaterial | undefined)
            : (obj.material as THREE.MeshStandardMaterial | undefined);
          if (Array.isArray(obj.material)) obj.material.forEach((m) => origMaterials.add(m));
          else if (obj.material) origMaterials.add(obj.material);
          const baseColor = origMat?.color ? origMat.color.clone().lerp(new THREE.Color(hex), 0.55) : new THREE.Color(hex);

          const mat = new THREE.MeshStandardMaterial({
            color: baseColor.clone(),
            roughness: category === 'ventricles' ? 0.25 : category === 'arteries' ? 0.35 : 0.62,
            metalness: 0.04,
            transparent: false,
            opacity: 1,
            side: THREE.DoubleSide,
            clippingPlanes: [planes.axial, planes.coronal, planes.sagittal],
            clipShadows: false,
          });
          obj.material = mat;
          obj.userData.bx_resolved_id = id;

          worldBox.setFromObject(obj);
          worldBox.getCenter(cVec);
          const explodeDir = cVec.clone();
          if (explodeDir.lengthSq() < 0.0001) explodeDir.set(0, 1, 0);
          else explodeDir.normalize();

          entries.push({
            mesh: obj,
            id,
            category,
            side,
            label,
            basePos: obj.position.clone(),
            centroid: cVec.clone(),
            explodeDir,
            baseColor,
            material: mat,
          });
        });

        origMaterials.forEach((m) => m.dispose());
        entriesRef.current = entries;
        if (container) {
          container.clear();
          container.add(root);
        }
        onMeshCount?.(new Set(entries.map((e) => e.id)).size);
        setReady(true);
        onLoaded();
        draco.dispose();
      },
      undefined,
      (err) => {
        if (!cancelled) {
          onLoadError(err instanceof Error ? err.message : 'No se pudo cargar brain.glb');
        }
        draco.dispose();
      },
    );

    return () => {
      cancelled = true;
      for (const e of entriesRef.current) {
        e.mesh.geometry.dispose();
        e.material.dispose();
      }
      entriesRef.current = [];
      container?.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Actualizar planos de corte
  useEffect(() => {
    planes.axial.constant = clipAxial >= 0.99 ? 10 : clipAxial * 1.45;
    planes.coronal.constant = clipCoronal >= 0.99 ? 10 : clipCoronal * 1.55;
    planes.sagittal.constant = clipSagittal >= 0.99 ? 10 : clipSagittal * 1.35;
  }, [clipAxial, clipCoronal, clipSagittal, planes]);

  // Actualizar visibilidad, materiales, explosión y selección
  useEffect(() => {
    if (!ready) return;
    const selectedEntry = selectedId != null ? entriesRef.current.find((x) => x.id === selectedId) : undefined;
    const selectingDeep = selectedEntry != null && selectedEntry.category !== 'cortex';
    for (const e of entriesRef.current) {
      const catVisible = visibleCategories[e.category as BrainCategoryKey] ?? true;
      const isHidden = hiddenIds?.has(e.id) ?? false;
      const isIsolatedOut = isolatedId != null && e.id !== isolatedId;
      e.mesh.visible = catVisible && !isHidden && !isIsolatedOut;

      const isSelected = selectedId === e.id;
      const isHovered = hoveredId === e.id;
      let op = globalOpacity;
      if (e.category === 'cortex') op *= cortexOpacity;
      if (bilateralCompare && e.side === 'right' && !isSelected) op *= 0.28;
      if (selectedId != null && !isSelected && isolatedId == null) {
        if (e.category === 'cortex') {
          op *= selectingDeep ? Math.min(0.28, cortexOpacity) : Math.min(0.76, cortexOpacity);
        } else {
          op *= 0.78;
        }
      }
      if (isSelected) op = 1;

      e.material.opacity = Math.max(0.05, Math.min(1, op));
      e.material.transparent = e.material.opacity < 0.98;
      e.material.depthWrite = e.material.opacity >= 0.85;

      if (isSelected) {
        e.material.color.set('#30d5ff');
        e.material.emissive.set('#1e6bd6');
        e.material.emissiveIntensity = 0.55;
      } else if (isHovered) {
        e.material.color.copy(e.baseColor).lerp(new THREE.Color('#398bff'), 0.45);
        e.material.emissive.set('#1b4f9c');
        e.material.emissiveIntensity = 0.28;
      } else {
        e.material.color.copy(e.baseColor);
        e.material.emissive.set('#000000');
        e.material.emissiveIntensity = 0;
      }

      // Vista explotada en espacio local
      const parentScale = e.mesh.parent?.getWorldScale(new THREE.Vector3()).x || 1;
      const dist = (explodeFactor * 0.85) / parentScale;
      e.mesh.position.copy(e.basePos).addScaledVector(e.explodeDir, dist);
    }
  }, [
    ready,
    visibleCategories,
    hiddenIds,
    isolatedId,
    selectedId,
    hoveredId,
    cortexOpacity,
    globalOpacity,
    explodeFactor,
    bilateralCompare,
  ]);

  // Centrar al seleccionar
  useEffect(() => {
    if (!ready || selectedId == null || !controlsRef.current) return;
    const targetEntry = entriesRef.current.find((e) => e.id === selectedId);
    if (targetEntry) {
      const p = new THREE.Vector3();
      targetEntry.mesh.getWorldPosition(p);
      controlsRef.current.target.lerp(targetEntry.centroid, 0.35);
      controlsRef.current.update();
    }
  }, [ready, selectedId]);

  // Restaurar cámara
  useEffect(() => {
    if (!resetSignal || !controlsRef.current) return;
    camera.position.set(2.75, 1.0, 2.75);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  }, [resetSignal, camera]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current && !document.hidden) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.22;
    }
  });

  const handleClick = (ev: ThreeEvent<MouseEvent>) => {
    ev.stopPropagation();
    const id = ev.object.userData?.bx_resolved_id;
    if (typeof id === 'number' && onSelect) onSelect(id);
  };

  const handlePointerOver = (ev: ThreeEvent<PointerEvent>) => {
    ev.stopPropagation();
    const id = ev.object.userData?.bx_resolved_id;
    if (typeof id === 'number') {
      setHoveredId(id);
      document.body.style.cursor = 'pointer';
    }
  };

  const handlePointerOut = () => {
    setHoveredId(null);
    document.body.style.cursor = 'auto';
  };

  const activeEntry = ready && selectedId != null ? entriesRef.current.find((e) => e.id === selectedId) : undefined;
  const hoverEntry =
    ready && hoveredId != null && hoveredId !== selectedId
      ? entriesRef.current.find((e) => e.id === hoveredId)
      : undefined;

  return (
    <>
      <ambientLight intensity={0.62} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#f6f9ff" />
      <directionalLight position={[-5, -2, -4]} intensity={0.55} color="#6ea8ff" />
      <pointLight position={[0, -3.5, 2.5]} intensity={0.45} color="#30d5ff" />

      <group
        ref={groupRef}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      />

      {showSchematicSpinal && (
        <mesh position={[0, -1.5, -0.25]} name="Médula cervical esquemática">
          <cylinderGeometry args={[0.11, 0.095, 1.15, 20]} />
          <meshStandardMaterial color="#8fa8d4" roughness={0.65} transparent opacity={0.78} />
        </mesh>
      )}

      {showLabels && !examMode && activeEntry && (
        <Html
          position={[
            activeEntry.centroid.x + activeEntry.explodeDir.x * explodeFactor * 0.85,
            activeEntry.centroid.y + activeEntry.explodeDir.y * explodeFactor * 0.85 + 0.22,
            activeEntry.centroid.z + activeEntry.explodeDir.z * explodeFactor * 0.85,
          ]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(5, 7, 13, 0.92)',
              color: '#30D5FF',
              border: '1px solid rgba(48, 213, 255, 0.52)',
              padding: '4px 10px',
              borderRadius: 8,
              fontSize: 12,
              lineHeight: 1.25,
              fontWeight: 600,
              width: 'max-content',
              maxWidth: 230,
              textAlign: 'center',
              whiteSpace: 'normal',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
            }}
          >
            {labelLookup ? labelLookup(activeEntry.id, activeEntry.label) : activeEntry.label}
          </div>
        </Html>
      )}

      {!examMode && hoverEntry && (
        <Html
          position={[hoverEntry.centroid.x, hoverEntry.centroid.y + 0.16, hoverEntry.centroid.z]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(9, 15, 30, 0.88)',
              color: '#F5F7FA',
              border: '1px solid rgba(245, 247, 250, 0.16)',
              padding: '3px 8px',
              borderRadius: 6,
              fontSize: 11,
              width: 'max-content',
              maxWidth: 210,
              textAlign: 'center',
              whiteSpace: 'normal',
            }}
          >
            {labelLookup ? labelLookup(hoverEntry.id, hoverEntry.label) : hoverEntry.label}
          </div>
        </Html>
      )}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={1.15}
        maxDistance={7.5}
        enablePan
      />
    </>
  );
}

export function BrainCanvas(props: BrainCanvasProps) {
  const graphicsProfile = useNeuroStore((s) => s.settings.graphicsProfile);
  const resolved = resolveGraphicsProfile(graphicsProfile);
  const [webglOk, setWebglOk] = useState(() => !props.force2D && isWebGLAvailable());
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const use2D = props.force2D || !webglOk || Boolean(loadError);

  return (
    <div className={`nx-viewport ${props.heightClass ?? ''}`} aria-label="Visor anatómico cerebral interactivo">
      {use2D ? (
        <BrainFallback2D
          examMode={props.examMode}
          onSelectQuery={props.onSelectQuery}
          reason={
            loadError
              ? `No se pudo cargar el modelo 3D (${loadError}). Mostrando vista 2D interactiva.`
              : !webglOk && !props.force2D
                ? 'WebGL no disponible en este navegador. Mostrando vista 2D interactiva (Cat. C).'
                : undefined
          }
        />
      ) : (
        <ErrorBoundary
          fallback={
            <BrainFallback2D
              examMode={props.examMode}
              onSelectQuery={props.onSelectQuery}
              reason="Error en el contexto WebGL. Mostrando respaldo 2D interactivo."
            />
          }
        >
          {loading && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
                zIndex: 5,
                pointerEvents: 'none',
                color: '#9CA9BC',
                fontSize: '0.84rem',
              }}
            >
              Cargando modelo anatómico 3D (437 estructuras)…
            </div>
          )}
          <Canvas
            dpr={graphicsDpr(resolved)}
            camera={{ position: [2.75, 1.0, 2.75], fov: 38, near: 0.05, far: 40 }}
            gl={{
              antialias: resolved !== 'eco',
              alpha: true,
              preserveDrawingBuffer: true,
              powerPreference: resolved === 'eco' ? 'low-power' : 'high-performance',
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setWebglOk(false);
              });
            }}
          >
            <BrainScene
              {...props}
              onLoaded={() => setLoading(false)}
              onLoadError={(msg) => {
                setLoading(false);
                setLoadError(msg);
              }}
            />
          </Canvas>
        </ErrorBoundary>
      )}

      {/* Indicador de orientación y atribución discreta */}
      <div
        style={{
          position: 'absolute',
          left: 12,
          bottom: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: '0.7rem',
          color: 'rgba(245, 247, 250, 0.72)',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            background: 'rgba(5, 7, 13, 0.66)',
            padding: '2px 7px',
            borderRadius: 6,
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          {use2D ? '2D · Cat. C' : `3D · ${resolved.toUpperCase()} · Z-Anatomy / BodyParts3D (CC BY-SA 4.0)`}
        </span>
      </div>
      {!use2D && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 12,
            bottom: 10,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: 'rgba(156, 169, 188, 0.85)',
            background: 'rgba(5, 7, 13, 0.66)',
            padding: '3px 7px',
            borderRadius: 6,
            border: '1px solid rgba(255,255,255,0.1)',
            pointerEvents: 'none',
          }}
        >
          S↑ I↓ · A/P · I/D
        </div>
      )}
    </div>
  );
}
