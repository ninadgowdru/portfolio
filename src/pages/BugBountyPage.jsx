import React, { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { bugBountyProofs, DRIVE_PROOFS_FOLDER_URL } from '../data/bugBountyProofs';
import ProofLightboxModal from '../components/ProofLightboxModal';
import { terminalAudio } from '../utils/audio';

export default function BugBountyPage() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProof, setSelectedProof] = useState(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredProofs = bugBountyProofs.filter((item) => {
    const matchesCategory = filter === 'all' || item.category === filter;
    if (!matchesCategory) return false;
    if (!q) return true;

    return (
      item.organization.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q) ||
      item.impact.toLowerCase().includes(q)
    );
  });

  const countAll = bugBountyProofs.length;
  const countHof = bugBountyProofs.filter((p) => p.category === 'hall-of-fame').length;
  const countRecognitions = bugBountyProofs.filter((p) => p.category === 'recognitions').length;
  const countCerts = bugBountyProofs.filter((p) => p.category === 'certificates').length;
  const countAdvisories = bugBountyProofs.filter((p) => p.category === 'advisories').length;

  return (
    <main id="main-content" className="terminal-shell route-page bugbounty-route">
      <h1>bug bounty &amp; verified proofs</h1>

      <p className="command-title" style={{ marginBottom: 14 }}>
        <span>$</span> ls -la ~/disclosures/proofs/
      </p>

      {/* Terminal Impact Strip */}
      <div className="proof-stats-bar" aria-label="Bug bounty highlights">
        <div>
          <strong>{countAll}</strong>
          <span>verified proofs</span>
        </div>
        <div>
          <strong>Critical · High</strong>
          <span>triaged findings</span>
        </div>
        <div>
          <strong>NASA · MSRC</strong>
          <span>letters &amp; hall of fame</span>
        </div>
        <div>
          <strong>20+ orgs</strong>
          <span>responsible disclosures</span>
        </div>
      </div>

      {/* Toolbar: Filters & Drive Archive Link */}
      <div className="route-toolbar" style={{ marginTop: 22 }}>
        <div className="terminal-tabs" role="group" aria-label="Filter bug bounty proofs">
          <span>
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => {
                terminalAudio.playClick();
                setFilter('all');
              }}
            >
              all {countAll}
            </button>
            <i>/</i>
          </span>
          <span>
            <button
              type="button"
              aria-pressed={filter === 'hall-of-fame'}
              onClick={() => {
                terminalAudio.playClick();
                setFilter('hall-of-fame');
              }}
            >
              hall of fame {countHof}
            </button>
            <i>/</i>
          </span>
          <span>
            <button
              type="button"
              aria-pressed={filter === 'recognitions'}
              onClick={() => {
                terminalAudio.playClick();
                setFilter('recognitions');
              }}
            >
              recognitions &amp; swag {countRecognitions}
            </button>
            <i>/</i>
          </span>
          <span>
            <button
              type="button"
              aria-pressed={filter === 'certificates'}
              onClick={() => {
                terminalAudio.playClick();
                setFilter('certificates');
              }}
            >
              certificates &amp; letters {countCerts}
            </button>
            <i>/</i>
          </span>
          <span>
            <button
              type="button"
              aria-pressed={filter === 'advisories'}
              onClick={() => {
                terminalAudio.playClick();
                setFilter('advisories');
              }}
            >
              advisories {countAdvisories}
            </button>
          </span>
        </div>

        <a
          href={DRIVE_PROOFS_FOLDER_URL}
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <ExternalLink size={12} /> drive archive
        </a>
      </div>

      {/* Terminal grep search bar */}
      <div
        className="terminal-grep-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--term-surface)',
          border: '1px solid var(--term-line)',
          padding: '6px 12px',
          marginBottom: 22
        }}
      >
        <span style={{ color: 'var(--term-green)', fontSize: 11, fontFamily: 'var(--term-mono)' }}>$ grep -i</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="filter by company, severity, or bug class (e.g. NASA, ReadMe, Microsoft, SSRF, Paytm)..."
          style={{
            background: 'none',
            border: 'none',
            outline: 'none',
            color: 'var(--term-text-strong)',
            width: '100%',
            fontSize: 11.5,
            fontFamily: 'var(--term-mono)'
          }}
          aria-label="Filter bug bounty proofs by search query"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--term-muted)',
              cursor: 'pointer',
              fontSize: 11,
              fontFamily: 'var(--term-mono)'
            }}
          >
            clear
          </button>
        )}
      </div>

      {filteredProofs.length === 0 ? (
        <div className="empty-terminal-state" style={{ padding: '36px 14px', textAlign: 'center' }}>
          <p style={{ color: 'var(--term-amber)', margin: '0 0 6px', fontSize: 13 }}>
            $ grep: no proofs found matching &quot;{searchQuery}&quot;
          </p>
          <p style={{ color: 'var(--term-muted)', fontSize: 11, margin: 0 }}>
            Try searching for &quot;NASA&quot;, &quot;Microsoft&quot;, &quot;ReadMe&quot;, &quot;Ferrari&quot;, or switch back to &quot;all&quot;.
          </p>
        </div>
      ) : (
        <section className="project-group" aria-labelledby="proofs-heading">
          <header>
            <h2 id="proofs-heading">
              <ShieldCheck size={12} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              verified disclosures &amp; recognitions ({filteredProofs.length})
            </h2>
            <span aria-hidden="true" />
          </header>

          <div className="proof-terminal-grid">
            {filteredProofs.map((proof) => (
              <button
                key={proof.id}
                type="button"
                className="proof-terminal-card"
                onClick={() => {
                  terminalAudio.playClick();
                  setSelectedProof(proof);
                }}
                aria-label={`Open proof screenshot for ${proof.organization}: ${proof.title}`}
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
        </section>
      )}

      <ProofLightboxModal
        proof={selectedProof}
        proofs={filteredProofs}
        onSelectProof={setSelectedProof}
        onClose={() => setSelectedProof(null)}
      />
    </main>
  );
}
