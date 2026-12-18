import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { PageHeader, SliderField } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import type { GraphicsProfile, ThemeMode } from '@/types/domain';

export default function PrivacyModule() {
  const { settings, setTheme, setFontScale, setGraphicsProfile, updateSettings, resetAllData } = useNeuroStore();
  const [confirm, setConfirm] = useState(false);
  const [cleared, setCleared] = useState(false);

  return (
    <div>
      <PageHeader
        kicker="Plataforma · Seguridad y WCAG 2.2 AA"
        title="Privacidad y accesibilidad"
        subtitle="NEURO X funciona completamente en tu dispositivo: sin cuentas obligatorias, sin rastreadores, sin publicidad y sin envío de datos a servidores externos."
        moduleId="privacy"
        route="/privacy"
      />

      <div className="nx-grid nx-grid-2">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Preferencias de accesibilidad y rendimiento</h2>
          <div className="nx-field">
            <label className="nx-label" htmlFor="pref-theme">Tema visual</label>
            <select id="pref-theme" className="nx-select" value={settings.theme} onChange={(e) => setTheme(e.target.value as ThemeMode)}>
              <option value="dark">Oscuro (NEURO X espacial)</option>
              <option value="light">Claro</option>
              <option value="high-contrast">Alto contraste (accesibilidad)</option>
            </select>
          </div>
          <SliderField
            label="Tamaño de fuente"
            value={Math.round(settings.fontScale * 100)}
            min={85}
            max={130}
            step={5}
            unit="%"
            onChange={(v) => setFontScale(v / 100)}
          />
          <div className="nx-field">
            <label className="nx-label" htmlFor="pref-gfx">Perfil gráfico 3D</label>
            <select id="pref-gfx" className="nx-select" value={settings.graphicsProfile} onChange={(e) => setGraphicsProfile(e.target.value as GraphicsProfile)}>
              <option value="auto">Automático (según dispositivo)</option>
              <option value="eco">ECO (menor resolución y consumo)</option>
              <option value="balanced">EQUILIBRADO (recomendado iPad A16)</option>
              <option value="ultra">ULTRA (máxima nitidez disponible)</option>
            </select>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem' }}>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
            />
            Reducir animaciones y transiciones
          </label>
        </div>

        <div className="nx-panel nx-prose">
          <h2 className="nx-panel-title">Política de privacidad local-first</h2>
          <ul>
            <li><strong>Cero telemetría:</strong> No se incluyen scripts analíticos, cookies publicitarias ni rastreadores.</li>
            <li><strong>Cero APIs externas de pago:</strong> Todos los simuladores, la búsqueda y el tutor se ejecutan en tu navegador.</li>
            <li><strong>Almacenamiento local:</strong> Notas, progreso, exámenes, circuitos y tarjetas se guardan en IndexedDB dentro de tu dispositivo.</li>
            <li><strong>Importación segura:</strong> Los archivos JSON importados se validan con Zod y se sanitizan antes de guardarse.</li>
            <li><strong>Enlaces externos:</strong> Solo las referencias bibliográficas abren sitios académicos (NCBI, OpenStax, PubMed, NINDS, ILAE) bajo tu acción explícita.</li>
          </ul>
          <hr style={{ border: 0, borderTop: '1px solid var(--border-subtle)', margin: '14px 0' }} />
          <h3>Eliminar todos los datos locales</h3>
          {cleared && <div className="nx-badge nx-badge-success">Datos locales eliminados correctamente.</div>}
          {!confirm ? (
            <button type="button" className="nx-btn nx-btn-danger nx-btn-sm" onClick={() => setConfirm(true)}>
              <Trash2 size={14} /> Borrar progreso y notas
            </button>
          ) : (
            <div className="nx-actions">
              <button
                type="button"
                className="nx-btn nx-btn-danger nx-btn-sm"
                onClick={async () => {
                  await resetAllData();
                  setConfirm(false);
                  setCleared(true);
                }}
              >
                Confirmar borrado irreversible
              </button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => setConfirm(false)}>Cancelar</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
