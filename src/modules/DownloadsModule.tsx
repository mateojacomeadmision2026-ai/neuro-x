import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Download, HardDrive, Trash2, Wifi, WifiOff } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { assetUrl } from '@/utils/webgl';

interface PackDef {
  id: string;
  name: string;
  desc: string;
  approx: string;
  cacheName: string;
  urls: string[];
}

const IMAGING_URLS = ['t1-axial', 't2-axial', 'flair-axial', 'dwi-axial', 't1-sag', 't2-cor', 'ct-axial'].flatMap((s) =>
  [1, 2, 3, 4, 5].map((i) => `imaging/${s}-${i}.webp`),
);

const PACKS: PackDef[] = [
  {
    id: 'core',
    name: 'Núcleo, Academia, Evaluaciones y Biblioteca',
    desc: 'Precacheado automáticamente por el Service Worker al cargar la aplicación.',
    approx: '~4,5 MB',
    cacheName: 'neurox-core-manual-v1',
    urls: ['./', 'index.html', 'icons/icon-192.png', 'icons/icon-512.png'],
  },
  {
    id: 'atlas3d',
    name: 'Atlas Cerebral 3D (437 estructuras + Draco)',
    desc: 'Modelo anatómico segmentado Z-Anatomy/BodyParts3D y decodificador WebAssembly local.',
    approx: '5,2 MB',
    cacheName: 'neurox-models-v1',
    urls: ['models/brain.glb', 'draco/draco_decoder.wasm', 'draco/draco_wasm_wrapper.js', 'draco/draco_decoder.js'],
  },
  {
    id: 'imaging',
    name: 'Neurorradiología (35 cortes reales RM y TC)',
    desc: 'Series axiales, sagitales y coronales WebP + archivo de créditos.',
    approx: '0,45 MB',
    cacheName: 'neurox-imaging-v1',
    urls: [...IMAGING_URLS, 'imaging/credits.json'],
  },
  {
    id: 'histology',
    name: 'Neurohistología (láminas documentadas)',
    desc: 'Láminas de Ramón y Cajal, astrocitos y neurona multipolar.',
    approx: '0,43 MB',
    cacheName: 'neurox-histology-v1',
    urls: [
      'images/histology/purkinje-cajal.webp',
      'images/histology/hippocampus-cajal.webp',
      'images/histology/cortex-cajal.webp',
      'images/histology/neuron-multipolar.webp',
      'images/histology/astrocyte-fluor.webp',
      'images/histology/credits.json',
    ],
  },
];

export default function DownloadsModule() {
  const online = useNeuroStore((s) => s.online);
  const [status, setStatus] = useState<Record<string, { cached: number; total: number; busy: boolean; error?: string }>>({});
  const [quota, setQuota] = useState<{ usedMb: string; quotaMb: string } | null>(null);
  const [swActive, setSwActive] = useState<boolean>(false);

  const inspect = useCallback(async () => {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      setSwActive(Boolean(reg?.active));
    }
    if ('storage' in navigator && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      setQuota({
        usedMb: ((est.usage ?? 0) / (1024 * 1024)).toFixed(2),
        quotaMb: ((est.quota ?? 0) / (1024 * 1024)).toFixed(0),
      });
    }
    if (!('caches' in window)) return;
    const next: typeof status = {};
    for (const p of PACKS) {
      const cache = await caches.open(p.cacheName);
      let hit = 0;
      for (const u of p.urls) {
        const m = await cache.match(assetUrl(u));
        if (m) hit++;
      }
      next[p.id] = { cached: hit, total: p.urls.length, busy: false };
    }
    setStatus(next);
  }, []);

  useEffect(() => {
    void inspect();
  }, [inspect]);

  const downloadPack = async (pack: PackDef) => {
    if (!('caches' in window)) return;
    setStatus((s) => ({ ...s, [pack.id]: { cached: 0, total: pack.urls.length, busy: true } }));
    try {
      const cache = await caches.open(pack.cacheName);
      let done = 0;
      for (const u of pack.urls) {
        const url = assetUrl(u);
        const existing = await cache.match(url);
        if (!existing) {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`HTTP ${res.status} en ${u}`);
          await cache.put(url, res);
        }
        done++;
        setStatus((s) => ({ ...s, [pack.id]: { cached: done, total: pack.urls.length, busy: true } }));
      }
      setStatus((s) => ({ ...s, [pack.id]: { cached: done, total: pack.urls.length, busy: false } }));
      await inspect();
    } catch (err) {
      setStatus((s) => ({
        ...s,
        [pack.id]: {
          cached: s[pack.id]?.cached ?? 0,
          total: pack.urls.length,
          busy: false,
          error: err instanceof Error ? err.message : 'Descarga interrumpida',
        },
      }));
    }
  };

  const removePack = async (pack: PackDef) => {
    if (!('caches' in window)) return;
    await caches.delete(pack.cacheName);
    await inspect();
  };

  return (
    <div>
      <PageHeader
        kicker="Plataforma · PWA Offline-First"
        title="Centro de descargas y caché"
        subtitle="Descarga paquetes de modelos 3D e imágenes para estudiar sin conexión en iPad, iPhone o escritorio."
        moduleId="downloads"
        route="/downloads"
      />

      <div className="nx-grid nx-grid-3" style={{ marginBottom: 18 }}>
        <div className="nx-panel nx-panel-tight">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            {online ? <Wifi size={17} color="#2dd4bf" /> : <WifiOff size={17} color="#fbbf24" />}
            {online ? 'Conectado' : 'Sin conexión'}
          </div>
          <div className="nx-stat-label">Estado de red del navegador</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            <CheckCircle2 size={17} color={swActive ? '#2dd4bf' : '#9CA9BC'} />
            {swActive ? 'Service Worker activo' : 'SW pendiente / modo dev'}
          </div>
          <div className="nx-stat-label">En producción (GitHub Pages / preview) se registra automáticamente.</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }} className="nx-mono">
            <HardDrive size={17} color="#30D5FF" />
            {quota ? `${quota.usedMb} MB usados` : 'No reportado'}
          </div>
          <div className="nx-stat-label">{quota ? `Cuota estimada: ~${quota.quotaMb} MB` : 'Storage API no disponible'}</div>
        </div>
      </div>

      <div className="nx-grid nx-grid-2">
        {PACKS.map((p) => {
          const st = status[p.id] ?? { cached: 0, total: p.urls.length, busy: false };
          const complete = st.cached >= st.total && st.total > 0;
          return (
            <div key={p.id} className="nx-panel">
              <div className="nx-panel-header">
                <div>
                  <h2 className="nx-panel-title">{p.name}</h2>
                  <div className="nx-muted" style={{ fontSize: '0.8rem' }}>{p.desc}</div>
                </div>
                <span className="nx-badge nx-mono">{p.approx}</span>
              </div>
              <div className="nx-progress-bar" style={{ marginBottom: 8 }}>
                <div className="nx-progress-fill" style={{ width: `${(st.cached / Math.max(1, st.total)) * 100}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="nx-muted nx-mono" style={{ fontSize: '0.76rem' }}>
                  {st.cached}/{st.total} archivos en caché {complete ? '· Listo offline' : ''}
                </span>
                <div className="nx-actions">
                  <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" disabled={st.busy} onClick={() => void downloadPack(p)}>
                    <Download size={14} /> {st.busy ? 'Descargando…' : complete ? 'Verificar' : 'Descargar'}
                  </button>
                  {st.cached > 0 && (
                    <button type="button" className="nx-btn nx-btn-sm" onClick={() => void removePack(p)} aria-label={`Eliminar caché ${p.name}`}>
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
              {st.error && <div style={{ color: 'var(--status-danger)', fontSize: '0.78rem', marginTop: 6 }}>{st.error}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
