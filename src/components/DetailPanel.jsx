import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  BookOpen,
  PlaySquare,
} from 'lucide-react';
import { PREREQUISITE_NODES } from '../data/prerequisites';

export default function DetailPanel({ node, onClose, onSelectNode }) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  useEffect(() => {
    setActiveVideoIndex(0);
  }, [node?.id]);

  useEffect(() => {
    if (!node) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [node, onClose]);

  if (!node) return null;

  const currentIdx = PREREQUISITE_NODES.findIndex((n) => n.id === node.id);
  const prevNode =
    PREREQUISITE_NODES[
      (currentIdx - 1 + PREREQUISITE_NODES.length) % PREREQUISITE_NODES.length
    ];
  const nextNode =
    PREREQUISITE_NODES[(currentIdx + 1) % PREREQUISITE_NODES.length];

  const videos = node.videos || [];
  const activeVideo = videos[activeVideoIndex] || videos[0];

  const embedUrl = `https://www.youtube.com/embed/${activeVideo.id}?rel=0&modestbranding=1`;
  const watchUrl = `https://www.youtube.com/watch?v=${activeVideo.id}`;

  return (
    <div
      className="panel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-panel-title"
      onClick={onClose}
    >
      <aside
        className="detail-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="detail-panel-header">
          <div>
            <div className="detail-kicker">
              <BookOpen size={13} strokeWidth={2.2} />
              <span>
                Prerequisite Pillar {node.roman} &middot; {node.index} / 03
              </span>
            </div>
            <h2 id="detail-panel-title" className="detail-title">
              {node.title}
            </h2>
            <p className="detail-subtitle">{node.subtitle}</p>
          </div>
          <button
            type="button"
            className="panel-close-btn"
            onClick={onClose}
            aria-label="Close detail panel"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </header>

        <div className="detail-panel-body">
          <section>
            <h3 className="detail-section-label">Core Syllabus Topics</h3>
            <div className="topic-grid">
              {node.topics.map((topic) => (
                <span key={topic} className="topic-chip">
                  {topic}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="detail-section-label">Theoretical Foundation</h3>
            <p className="detail-explanation">{node.explanation}</p>
          </section>

          <blockquote className="detail-callout">
            &ldquo;{node.callout}&rdquo;
          </blockquote>

          <section>
            <h3
              className="detail-section-label"
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <PlaySquare size={13} strokeWidth={2.2} />
              <span>Guided Video Tutorial</span>
            </h3>
            <div className="video-frame-card">
              {videos.length > 1 && (
                <div
                  className="video-tabs"
                  role="tablist"
                  aria-label={`${node.title} video lessons`}
                >
                  {videos.map((video, idx) => {
                    const isActive = idx === activeVideoIndex;
                    return (
                      <button
                        key={video.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`video-tab-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => setActiveVideoIndex(idx)}
                      >
                        <span className="video-tab-title">{video.label}</span>
                        {video.duration && (
                          <span className="video-tab-duration">
                            {video.duration}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
              <div className="video-responsive-wrapper">
                <iframe
                  key={activeVideo.id}
                  src={embedUrl}
                  title={`${node.title} — ${activeVideo.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="video-meta-bar">
                <div className="video-meta-title">
                  <strong>{activeVideo.title}</strong>
                  <span className="video-meta-channel">
                    {activeVideo.channel}
                    {activeVideo.duration ? ` · ${activeVideo.duration}` : ''}
                  </span>
                </div>
                <a
                  href={watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-external-link"
                >
                  <span>YouTube</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </section>
        </div>

        <footer className="detail-panel-footer">
          <button
            type="button"
            className="panel-nav-btn"
            onClick={() => onSelectNode(prevNode.id)}
          >
            <ArrowLeft size={14} />
            <span>
              {prevNode.index}. {prevNode.shortTitle}
            </span>
          </button>
          <button
            type="button"
            className="panel-nav-btn is-primary"
            onClick={() => onSelectNode(nextNode.id)}
          >
            <span>
              {nextNode.index}. {nextNode.shortTitle}
            </span>
            <ArrowRight size={14} />
          </button>
        </footer>
      </aside>
    </div>
  );
}
