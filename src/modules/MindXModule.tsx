import { useState } from 'react';
import { MIND_TOPICS } from '@/data/mindTopics';
import { DisclaimerBanner, EvidenceBadge, PageHeader, ReferenceList } from '@/components/ui';

export default function MindXModule() {
  const [cluster, setCluster] = useState('Todos');
  const [selectedId, setSelectedId] = useState(MIND_TOPICS[0]?.id ?? '');

  const filtered = MIND_TOPICS.filter((t) => cluster === 'Todos' || t.cluster === cluster);
  const topic = MIND_TOPICS.find((t) => t.id === selectedId) ?? MIND_TOPICS[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo XX · Neurociencia afectiva"
        title="Mind X — Neurociencia de las emociones"
        subtitle="Treinta y una unidades independientes sobre vínculos, duelo, amenaza, motivación, hábitos y creencias, con evidencia, limitaciones y mitos frecuentes."
        moduleId="mind-x"
        route="/mind-x"
      />

      <DisclaimerBanner tone="warning">
        Las experiencias humanas complejas emergen de la interacción entre cerebro, cuerpo, historia
        personal y cultura. Este módulo <strong>no</strong> ofrece diagnósticos psicológicos ni predicciones
        individuales sobre relaciones, personalidad o recuperación emocional.
      </DisclaimerBanner>

      <div className="nx-split-side">
        <div className="nx-panel">
          <select className="nx-select" style={{ marginBottom: 10 }} value={cluster} onChange={(e) => setCluster(e.target.value)} aria-label="Filtrar bloque temático">
            <option value="Todos">Todos ({MIND_TOPICS.length})</option>
            <option value="Vínculo y afecto">Vínculo y afecto</option>
            <option value="Emociones y amenaza">Emociones y amenaza</option>
            <option value="Motivación y control">Motivación y control</option>
            <option value="Cognición y sentido">Cognición y sentido</option>
          </select>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 580 }}>
            {filtered.map((t) => (
              <button key={t.id} type="button" className={`nx-list-btn ${t.id === selectedId ? 'active' : ''}`} onClick={() => setSelectedId(t.id)}>
                <span style={{ fontSize: '0.84rem' }}>{t.title}</span>
              </button>
            ))}
          </div>
        </div>

        {topic && (
          <article className="nx-panel nx-prose">
            <div className="nx-chip-row" style={{ marginBottom: 8 }}>
              <span className="nx-badge nx-badge-violet">{topic.cluster}</span>
              <EvidenceBadge level={topic.evidence} />
            </div>
            <h2 className="nx-panel-title" style={{ fontSize: '1.45rem' }}>{topic.title}</h2>
            <h3>1. Definición</h3><p>{topic.definition}</p>
            <h3>2. Redes cerebrales implicadas</h3><p>{topic.networks.join(' · ')}</p>
            <h3>3. Mecanismos fisiológicos conocidos</h3><p>{topic.mechanisms}</p>
            <h3>4. Neurotransmisores y neuromoduladores relacionados</h3><p>{topic.neurotransmitters}</p>
            <h3>5. Influencia del contexto</h3><p>{topic.contextInfluence}</p>
            <h3>6. Influencia de la experiencia</h3><p>{topic.experienceInfluence}</p>
            <h3>7. Evidencia experimental</h3><p>{topic.evidenceSummary}</p>
            <h3>8. Limitaciones de la investigación</h3><p>{topic.limitations}</p>
            <h3>9. Mitos frecuentes vs. evidencia</h3>
            {topic.myths.map((m) => (
              <div key={m.myth} className="nx-panel nx-panel-tight" style={{ marginBottom: 8 }}>
                <div style={{ fontSize: '0.84rem' }}><strong style={{ color: 'var(--status-danger)' }}>Mito:</strong> {m.myth}</div>
                <div style={{ fontSize: '0.84rem', marginTop: 3 }}><strong style={{ color: 'var(--status-success)' }}>Evidencia:</strong> {m.reality}</div>
              </div>
            ))}
            <h3>10. Aplicaciones educativas</h3><p>{topic.applications}</p>
            <ReferenceList refIds={topic.refIds} />
          </article>
        )}
      </div>
    </div>
  );
}
