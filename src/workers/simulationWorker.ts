import { runFitzHughNagumo, runHodgkinHuxley, type FHNParams, type HHParams } from '@/simulations/electrophysiology';

type WorkerRequest =
  | { id: number; kind: 'hh'; params: HHParams }
  | { id: number; kind: 'fhn'; params: FHNParams };

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const msg = event.data;
  try {
    if (msg.kind === 'hh') {
      self.postMessage({ id: msg.id, ok: true, data: runHodgkinHuxley(msg.params) });
    } else if (msg.kind === 'fhn') {
      self.postMessage({ id: msg.id, ok: true, data: runFitzHughNagumo(msg.params) });
    }
  } catch (err) {
    self.postMessage({ id: msg.id, ok: false, error: err instanceof Error ? err.message : 'Error de simulación' });
  }
};
