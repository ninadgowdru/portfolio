import React from 'react';
import { Target } from 'lucide-react';
import Goals2027Section from '../components/Goals2027Section';
import { goals2027 } from '../data/goals2027';

export default function Goals2027Page() {
  return (
    <main id="main-content" className="terminal-shell route-page goals-route">
      <h1>2027 cybersecurity goals &amp; roadmap</h1>

      <p className="command-title" style={{ marginBottom: 14 }}>
        <span>$</span> cat goals-2027.todo
      </p>

      {/* Top Roadmap Strip */}
      <div className="proof-stats-bar" aria-label="2027 goals summary" style={{ marginBottom: 24 }}>
        <div>
          <strong>{goals2027.length} goals</strong>
          <span>4 cybersecurity tracks</span>
        </div>
        <div>
          <strong>GSoC · LFX · 5 CTFs</strong>
          <span>2027 flagship targets</span>
        </div>
        <div>
          <strong>OSCP · BSCP · CKS</strong>
          <span>50+ HoFs &amp; CVE research</span>
        </div>
      </div>

      <div className="route-toolbar" style={{ marginBottom: 10 }}>
        <span className="route-toolbar__meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--term-muted)', fontSize: 11 }}>
          <Target size={12} style={{ color: 'var(--term-green)' }} />
          interactive progress tracker · saved locally in browser
        </span>
      </div>

      <Goals2027Section standalone />
    </main>
  );
}
