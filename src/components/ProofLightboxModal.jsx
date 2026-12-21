import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { DRIVE_PROOFS_FOLDER_URL } from '../data/bugBountyProofs';

export default function ProofLightboxModal({
  proof,
  proofs = [],
  onSelectProof,
  onClose
}) {
  const currentIndex = proof ? proofs.findIndex((p) => p.id === proof.id) : -1;

  const handlePrev = () => {
    if (proofs.length === 0 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + proofs.length) % proofs.length;
    onSelectProof(proofs[prevIdx]);
  };

  const handleNext = () => {
    if (proofs.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % proofs.length;
    onSelectProof(proofs[nextIdx]);
  };

  useEffect(() => {
    if (!proof) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('has-terminal-modal');
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('has-terminal-modal');
    };
  }, [proof, currentIndex, proofs]);

  if (!proof) return null;

  return (
    <div
      className="terminal-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <section
        className="terminal-mini-modal proof-lightbox"
        role="dialog"
        aria-modal="true"
        aria-labelledby="proof-dialog-title"
      >
        <button
          className="terminal-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close proof dialog"
        >
          ×
        </button>

        <div className="proof-lightbox__header">
          <div>
            <p className="command-label">
              $ open proofs/{proof.id}.jpg
              {currentIndex >= 0 && (
                <span className="proof-lightbox__counter">
                  [{currentIndex + 1}/{proofs.length}]
                </span>
              )}
            </p>
            <h2 id="proof-dialog-title" className="proof-lightbox__title">
              {proof.organization} - {proof.title}
            </h2>
          </div>
        </div>

        <div className="proof-lightbox__meta">
          <span className="proof-badge">{proof.badge}</span>
          <span className="proof-meta-item">
            <ShieldCheck size={13} /> {proof.impact}
          </span>
          <span className="proof-meta-date">{proof.date}</span>
        </div>

        <div className="proof-lightbox__frame">
          <img
            src={proof.image}
            alt={`${proof.organization} - ${proof.title}`}
          />
        </div>

        <p className="proof-lightbox__summary">{proof.summary}</p>

        <div className="proof-lightbox__footer">
          <div className="proof-lightbox__nav">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous proof"
              disabled={proofs.length <= 1}
            >
              <ChevronLeft size={14} /> prev [←]
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next proof"
              disabled={proofs.length <= 1}
            >
              next [→] <ChevronRight size={14} />
            </button>
          </div>

          <a
            href={DRIVE_PROOFS_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="proof-lightbox__drive-link"
          >
            <ExternalLink size={12} /> open drive archive
          </a>
        </div>
      </section>
    </div>
  );
}
