import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { SplashScreen } from '@/components/SplashScreen';
import { ModuleLoading } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

const GlobalSearch = lazy(() =>
  import('@/components/GlobalSearch').then((m) => ({ default: m.GlobalSearch })),
);

const DashboardModule = lazy(() => import('@/modules/DashboardModule'));
const AtlasModule = lazy(() => import('@/modules/AtlasModule'));
const DeepAnatomyModule = lazy(() => import('@/modules/DeepAnatomyModule'));
const SpinalCordModule = lazy(() => import('@/modules/SpinalCordModule'));
const CranialNervesModule = lazy(() => import('@/modules/CranialNervesModule'));
const PNSModule = lazy(() => import('@/modules/PNSModule'));
const ANSModule = lazy(() => import('@/modules/ANSModule'));
const HistologyModule = lazy(() => import('@/modules/HistologyModule'));
const NeuronLabModule = lazy(() => import('@/modules/NeuronLabModule'));
const ElectrophysiologyModule = lazy(() => import('@/modules/ElectrophysiologyModule'));
const SynapseModule = lazy(() => import('@/modules/SynapseModule'));
const NeurochemistryModule = lazy(() => import('@/modules/NeurochemistryModule'));
const NeuralNetworksModule = lazy(() => import('@/modules/NeuralNetworksModule'));
const PathwaysModule = lazy(() => import('@/modules/PathwaysModule'));
const SensoryModule = lazy(() => import('@/modules/SensoryModule'));
const MotorModule = lazy(() => import('@/modules/MotorModule'));
const VascularModule = lazy(() => import('@/modules/VascularModule'));
const CSFModule = lazy(() => import('@/modules/CSFModule'));
const NeuroendocrinologyModule = lazy(() => import('@/modules/NeuroendocrinologyModule'));
const MemoryModule = lazy(() => import('@/modules/MemoryModule'));
const MindXModule = lazy(() => import('@/modules/MindXModule'));
const SleepLabModule = lazy(() => import('@/modules/SleepLabModule'));
const EEGMasterModule = lazy(() => import('@/modules/EEGMasterModule'));
const NeuroradiologyModule = lazy(() => import('@/modules/NeuroradiologyModule'));
const LesionLabModule = lazy(() => import('@/modules/LesionLabModule'));
const NeuropathologyModule = lazy(() => import('@/modules/NeuropathologyModule'));
const NeuropharmacologyModule = lazy(() => import('@/modules/NeuropharmacologyModule'));
const NeuroClinicModule = lazy(() => import('@/modules/NeuroClinicModule'));
const NeuroExamModule = lazy(() => import('@/modules/NeuroExamModule'));
const NeurodevelopmentModule = lazy(() => import('@/modules/NeurodevelopmentModule'));
const CognitionModule = lazy(() => import('@/modules/CognitionModule'));
const AcademyModule = lazy(() => import('@/modules/AcademyModule'));
const AssessmentsModule = lazy(() => import('@/modules/AssessmentsModule'));
const FlashcardsModule = lazy(() => import('@/modules/FlashcardsModule'));
const TutorModule = lazy(() => import('@/modules/TutorModule'));
const GlossaryModule = lazy(() => import('@/modules/GlossaryModule'));
const ProgressModule = lazy(() => import('@/modules/ProgressModule'));
const DownloadsModule = lazy(() => import('@/modules/DownloadsModule'));
const SourcesModule = lazy(() => import('@/modules/SourcesModule'));
const PrivacyModule = lazy(() => import('@/modules/PrivacyModule'));

export function App() {
  const hydrate = useNeuroStore((s) => s.hydrate);
  const reducedMotion = useNeuroStore((s) => s.settings.reducedMotion);
  const searchOpen = useNeuroStore((s) => s.searchOpen);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const prefersReduced =
    reducedMotion ||
    (typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  return (
    <HashRouter>
      <SplashScreen skip={Boolean(prefersReduced)} />
      <AppShell>
        <ErrorBoundary>
          <Suspense fallback={<ModuleLoading />}>
            <Routes>
              <Route path="/" element={<DashboardModule />} />
              <Route path="/atlas" element={<AtlasModule />} />
              <Route path="/deep-anatomy" element={<DeepAnatomyModule />} />
              <Route path="/spinal-cord" element={<SpinalCordModule />} />
              <Route path="/cranial-nerves" element={<CranialNervesModule />} />
              <Route path="/pns" element={<PNSModule />} />
              <Route path="/ans" element={<ANSModule />} />
              <Route path="/histology" element={<HistologyModule />} />
              <Route path="/neuron-lab" element={<NeuronLabModule />} />
              <Route path="/electrophysiology" element={<ElectrophysiologyModule />} />
              <Route path="/synapse" element={<SynapseModule />} />
              <Route path="/neurochemistry" element={<NeurochemistryModule />} />
              <Route path="/neural-networks" element={<NeuralNetworksModule />} />
              <Route path="/pathways" element={<PathwaysModule />} />
              <Route path="/sensory" element={<SensoryModule />} />
              <Route path="/motor" element={<MotorModule />} />
              <Route path="/vascular" element={<VascularModule />} />
              <Route path="/csf" element={<CSFModule />} />
              <Route path="/neuroendocrinology" element={<NeuroendocrinologyModule />} />
              <Route path="/memory" element={<MemoryModule />} />
              <Route path="/mind-x" element={<MindXModule />} />
              <Route path="/sleep-lab" element={<SleepLabModule />} />
              <Route path="/eeg-master" element={<EEGMasterModule />} />
              <Route path="/neuroradiology" element={<NeuroradiologyModule />} />
              <Route path="/lesion-lab" element={<LesionLabModule />} />
              <Route path="/neuropathology" element={<NeuropathologyModule />} />
              <Route path="/neuropharmacology" element={<NeuropharmacologyModule />} />
              <Route path="/neuro-clinic" element={<NeuroClinicModule />} />
              <Route path="/neuro-exam" element={<NeuroExamModule />} />
              <Route path="/neurodevelopment" element={<NeurodevelopmentModule />} />
              <Route path="/cognition" element={<CognitionModule />} />
              <Route path="/academy" element={<AcademyModule />} />
              <Route path="/assessments" element={<AssessmentsModule />} />
              <Route path="/flashcards" element={<FlashcardsModule />} />
              <Route path="/tutor" element={<TutorModule />} />
              <Route path="/glossary" element={<GlossaryModule />} />
              <Route path="/progress" element={<ProgressModule />} />
              <Route path="/downloads" element={<DownloadsModule />} />
              <Route path="/sources" element={<SourcesModule />} />
              <Route path="/privacy" element={<PrivacyModule />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </AppShell>
      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearch />
        </Suspense>
      )}
    </HashRouter>
  );
}

export default App;
