import React, { useState } from 'react';
import { bugBountyProofs } from '../data/bugBountyProofs';
import ProofLightboxModal from './ProofLightboxModal';
import { terminalAudio } from '../utils/audio';

export default function BugBountySection({ onNavigateToBugBounty }) {
  const [selectedProof, setSelectedProof] = useState(null);

  const featuredProofs = bugBountyProofs.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="terminal-section" aria-labelledby="bug-bounty-title">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 12, flexWrap: 'wrap' }}>
        <p className="command-title" id="bug-bounty-title" style={{ margin: 0 }}>
          <span>$</span> cat bug-bounty.md
        </p>

        <button
          type="button"
          className="more-terminal-link"
          onClick={() => {
            terminalAudio.playClick();
            onNavigateToBugBounty();
          }}
          style={{ padding: 0, marginTop: 0, background: 'none', border: 'none', cursor: 'pointer' }}
        >
          view all {bugBountyProofs.length} verified proofs →
        </button>
      </div>

      <div className="proof-terminal-grid">
        {featuredProofs.map((proof) => (
          <button
            key={proof.id}
            type="button"
            className="proof-terminal-card"
            onClick={() => {
              terminalAudio.playClick();
              setSelectedProof(proof);
            }}
            aria-label={`Inspect proof: ${proof.organization} ${proof.title}`}
          >
            <span className="proof-terminal-card__media">
              <img src={proof.image} alt={`${proof.organization} proof`} loading="lazy" />
              <i aria-hidden="true" />
            </span>

            <span className="proof-terminal-card__copy">
              <strong>{proof.organization}</strong>
              <em>{proof.badge}</em>
              <small>{proof.title}</small>
              <b>{proof.impact} · {proof.date}</b>
              <span aria-hidden="true">inspect proof →</span>
            </span>
          </button>
        ))}
      </div>

      <ProofLightboxModal
        proof={selectedProof}
        proofs={bugBountyProofs}
        onSelectProof={setSelectedProof}
        onClose={() => setSelectedProof(null)}
      />
    </section>
  );
}
