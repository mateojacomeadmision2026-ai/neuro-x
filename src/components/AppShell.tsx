import { useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Brain,
  Contrast,
  GraduationCap,
  Home,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Stethoscope,
  Sun,
  WifiOff,
  X,
} from 'lucide-react';
import { MODULE_REGISTRY, PILLAR_LABELS } from '@/data/moduleRegistry';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { IconGlyph } from '@/components/IconGlyph';
import { assetUrl } from '@/utils/webgl';
import type { NavPillar, ThemeMode } from '@/types/domain';

const PILLAR_ORDER: NavPillar[] = [
  'principal',
  'anatomia',
  'laboratorios',
  'sistemas',
  'mente',
  'clinica',
  'academia',
  'plataforma',
];

const THEME_CYCLE: ThemeMode[] = ['dark', 'light', 'high-contrast'];
const THEME_LABEL: Record<ThemeMode, string> = {
  dark: 'Tema oscuro',
  light: 'Tema claro',
  'high-contrast': 'Alto contraste',
};

export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const {
    settings,
    sidebarCollapsed,
    mobileNavOpen,
    online,
    setSidebarCollapsed,
    setMobileNavOpen,
    setSearchOpen,
    setTheme,
    setOnline,
    recordActivity,
    addStudySeconds,
    persistenceError,
  } = useNeuroStore();

  const currentMod =
    MODULE_REGISTRY.find((m) => m.route === location.pathname) ??
    MODULE_REGISTRY.find((m) => m.route !== '/' && location.pathname.startsWith(m.route)) ??
    MODULE_REGISTRY[0];

  // Registrar historial real y actualizar título de página
  useEffect(() => {
    document.title = currentMod.id === 'dashboard'
      ? 'NEURO X — Explora la mente. Comprende el cerebro.'
      : `${currentMod.title} — NEURO X`;
    if (currentMod.id !== 'dashboard') {
      recordActivity(currentMod.id, currentMod.title, currentMod.route);
    }
    setMobileNavOpen(false);
    window.scrollTo({ top: 0 });
  }, [currentMod.id, currentMod.route, currentMod.title, recordActivity, setMobileNavOpen]);

  // Atajo Ctrl/Cmd + K para buscador universal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  // Estado de conexión
  useEffect(() => {
    const onOn = () => setOnline(true);
    const onOff = () => setOnline(false);
    window.addEventListener('online', onOn);
    window.addEventListener('offline', onOff);
    return () => {
      window.removeEventListener('online', onOn);
      window.removeEventListener('offline', onOff);
    };
  }, [setOnline]);

  // Tiempo efectivo de estudio (solo con pestaña visible y actividad reciente < 2 min)
  const lastActiveRef = useRef(0);
  useEffect(() => {
    lastActiveRef.current = Date.now();
    const touch = () => {
      lastActiveRef.current = Date.now();
    };
    window.addEventListener('pointerdown', touch, { passive: true });
    window.addEventListener('keydown', touch, { passive: true });
    window.addEventListener('scroll', touch, { passive: true });
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (Date.now() - lastActiveRef.current < 120_000) {
        addStudySeconds(30);
      }
    }, 30_000);
    return () => {
      window.removeEventListener('pointerdown', touch);
      window.removeEventListener('keydown', touch);
      window.removeEventListener('scroll', touch);
      window.clearInterval(timer);
    };
  }, [addStudySeconds]);

  const cycleTheme = () => {
    const idx = THEME_CYCLE.indexOf(settings.theme);
    setTheme(THEME_CYCLE[(idx + 1) % THEME_CYCLE.length]);
  };

  return (
    <div className="nx-shell">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      {mobileNavOpen && (
        <div
          className="nx-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`nx-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileNavOpen ? 'open' : ''}`}
        aria-label="Navegación principal de módulos"
      >
        <div className="nx-brand">
          <img src={assetUrl('icons/icon.svg')} alt="NEURO X" className="nx-brand-mark" />
          {!sidebarCollapsed && (
            <div className="nx-brand-text">
              <span className="nx-brand-name">NEURO X</span>
              <span className="nx-brand-sub">Explora la mente</span>
            </div>
          )}
          <button
            type="button"
            className="nx-icon-btn nx-mobile-only"
            style={{ marginLeft: 'auto' }}
            onClick={() => setMobileNavOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="nx-nav-scroll">
          {PILLAR_ORDER.map((pillar) => {
            const items = MODULE_REGISTRY.filter((m) => m.pillar === pillar);
            return (
              <div key={pillar} className="nx-pillar">
                {!sidebarCollapsed && (
                  <div className="nx-pillar-title">{PILLAR_LABELS[pillar]}</div>
                )}
                {items.map((mod) => {
                  const active = currentMod.id === mod.id;
                  return (
                    <Link
                      key={mod.id}
                      to={mod.route}
                      className={`nx-nav-item ${active ? 'active' : ''}`}
                      title={sidebarCollapsed ? mod.title : undefined}
                      aria-current={active ? 'page' : undefined}
                    >
                      <IconGlyph name={mod.icon} size={16} />
                      {!sidebarCollapsed && (
                        <>
                          <span className="nx-nav-label">{mod.shortTitle}</span>
                          {mod.roman && <span className="nx-nav-roman">{mod.roman}</span>}
                        </>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="nx-sidebar-footer nx-desktop-only">
          {!sidebarCollapsed && (
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              v1.0-parcial · Offline-first
            </span>
          )}
          <button
            type="button"
            className="nx-icon-btn"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>
      </aside>

      <div className={`nx-main-wrap ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <header className="nx-topbar">
          <div className="nx-topbar-left">
            <button
              type="button"
              className="nx-icon-btn nx-mobile-only"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Abrir menú de módulos"
            >
              <Menu size={19} />
            </button>
            <span className="nx-topbar-title">
              {currentMod.roman ? `${currentMod.roman} · ` : ''}
              {currentMod.title}
            </span>
          </div>

          <div className="nx-topbar-right">
            {!online && (
              <span className="nx-badge nx-badge-warning" role="status">
                <WifiOff size={13} /> Sin conexión
              </span>
            )}
            <button
              type="button"
              className="nx-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Abrir buscador universal"
            >
              <Search size={15} />
              <span>Buscar conceptos…</span>
              <kbd className="nx-kbd">⌘K</kbd>
            </button>
            <button
              type="button"
              className="nx-icon-btn"
              onClick={cycleTheme}
              title={THEME_LABEL[settings.theme]}
              aria-label={`Cambiar tema (actual: ${THEME_LABEL[settings.theme]})`}
            >
              {settings.theme === 'dark' ? (
                <Moon size={17} />
              ) : settings.theme === 'light' ? (
                <Sun size={17} />
              ) : (
                <Contrast size={17} />
              )}
            </button>
          </div>
        </header>

        <main id="main-content" className="nx-content">
          {persistenceError && (
            <div className="nx-notice nx-notice-warning" role="alert">
              {persistenceError}
            </div>
          )}
          {children}
        </main>
      </div>

      {/* Barra inferior táctil para iPad vertical e iPhone */}
      <nav className="nx-bottombar" aria-label="Accesos rápidos móviles">
        <Link to="/" className={`nx-bottom-link ${currentMod.id === 'dashboard' ? 'active' : ''}`}>
          <Home size={19} />
          <span>Inicio</span>
        </Link>
        <Link to="/atlas" className={`nx-bottom-link ${currentMod.id === 'atlas' ? 'active' : ''}`}>
          <Brain size={19} />
          <span>Atlas 3D</span>
        </Link>
        <Link to="/electrophysiology" className={`nx-bottom-link ${currentMod.pillar === 'laboratorios' ? 'active' : ''}`}>
          <IconGlyph name="Activity" size={19} />
          <span>Labs</span>
        </Link>
        <Link to="/neuro-clinic" className={`nx-bottom-link ${currentMod.pillar === 'clinica' ? 'active' : ''}`}>
          <Stethoscope size={19} />
          <span>Clínica</span>
        </Link>
        <button
          type="button"
          className="nx-bottom-link"
          onClick={() => setMobileNavOpen(true)}
        >
          <GraduationCap size={19} />
          <span>Módulos</span>
        </button>
      </nav>
    </div>
  );
}
