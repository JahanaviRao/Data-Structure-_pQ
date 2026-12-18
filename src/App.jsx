import React, { useMemo, useState } from 'react';
import { Compass, RotateCcw, BookMarked } from 'lucide-react';
import PrerequisitesScene from './components/PrerequisitesScene';
import DetailPanel from './components/DetailPanel';
import { PREREQUISITE_NODES, SUMMARY_60_WORDS } from './data/prerequisites';
import ssmrvLogo from './assets/ssmrv-logo.png';

export default function App() {
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [summaryExpanded, setSummaryExpanded] = useState(true);
  const [resetCounter, setResetCounter] = useState(0);

  const selectedNode = useMemo(
    () => PREREQUISITE_NODES.find((n) => n.id === selectedNodeId) || null,
    [selectedNodeId]
  );

  const handleResetView = () => {
    setSelectedNodeId(null);
    setResetCounter((c) => c + 1);
  };

  return (
    <main style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* Interactive 3D Three.js / React Three Fiber Atlas */}
      <PrerequisitesScene
        selectedNodeId={selectedNodeId}
        onSelectNode={setSelectedNodeId}
        resetCounter={resetCounter}
      />

      {/* Editorial vignette overlay */}
      <div className="editorial-vignette" aria-hidden="true" />

      {/* Top Editorial Masthead & Pillar Navigation */}
      <header className="masthead">
        <div className="masthead-brand">
          <div className="masthead-logo-wrap">
            <img
              src={ssmrvLogo}
              alt="RV Institutions — SSMRV College"
              className="masthead-logo"
            />
          </div>
          <div className="masthead-copy">
            <div className="masthead-kicker">
              <span className="masthead-kicker-rule" />
              <span>Ms Jahanavi Rao AV</span>
            </div>
            <h1 className="masthead-title">
              Data Structures Theory Prerequisites
            </h1>
            <p className="masthead-subtitle">
              Select any architectural pillar in three-dimensional space to
              inspect its syllabus and guided tutorial.
            </p>
          </div>
        </div>

        <nav className="masthead-nav" aria-label="Prerequisite Pillars">
          {PREREQUISITE_NODES.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`nav-pill ${
                selectedNodeId === node.id ? 'is-active' : ''
              }`}
              onClick={() => setSelectedNodeId(node.id)}
            >
              <span className="nav-pill-index">{node.index}</span>
              <span>{node.shortTitle}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Bottom-Left 60-Word Editorial Summary Card */}
      <aside className="summary-dock" aria-label="60-Word Curriculum Summary">
        <div className="summary-card">
          <div className="summary-header">
            <span className="summary-label">
              <BookMarked size={14} strokeWidth={2.2} />
              <span>60-Word Summary</span>
            </span>
            <button
              type="button"
              className="summary-toggle"
              onClick={() => setSummaryExpanded((prev) => !prev)}
            >
              {summaryExpanded ? 'Minimize' : 'Read Preface'}
            </button>
          </div>
          {summaryExpanded && (
            <p className="summary-text">{SUMMARY_60_WORDS}</p>
          )}
        </div>
      </aside>

      {/* Bottom-Right Orbit Controls Hint & Reset */}
      <div className="orbit-hint">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Compass size={14} />
          <span>Drag to orbit &middot; Scroll to zoom &middot; Click a node</span>
        </span>
        <button
          type="button"
          className="orbit-reset-btn"
          onClick={handleResetView}
          title="Reset camera angle"
        >
          <RotateCcw size={11} />
          <span>Reset</span>
        </button>
      </div>

      {/* Parchment Cream Side Panel / Video Modal */}
      <DetailPanel
        node={selectedNode}
        onClose={() => setSelectedNodeId(null)}
        onSelectNode={setSelectedNodeId}
      />
    </main>
  );
}
