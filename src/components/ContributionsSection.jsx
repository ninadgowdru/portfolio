import React, { useEffect, useState } from 'react';
import { fetchGitHubReposMap } from '../utils/githubApi';

const openSourceItems = [
  {
    id: 'flare-prs',
    repoKey: null,
    target: 'mandiant/flare (oss)',
    title: 'Contributed 4 merged pull requests (PRs) to the FLARE reverse engineering & security ecosystem',
    badge: '4 merged PRs',
    url: 'https://github.com/ninadgowdru'
  },
  {
    id: 'graphql-exploiter',
    repoKey: 'graphql',
    target: 'ninadgowdru/graphql',
    title: 'GraphQL Exploiter - 4-phase automated GraphQL scanner + D3.js force-directed schema visualizer',
    badge: 'security tool',
    url: 'https://github.com/ninadgowdru/graphql'
  },
  {
    id: 'cortexshield',
    repoKey: 'cortexshield-ai',
    target: 'ninadgowdru/cortexshield-ai',
    title: 'Enterprise AI immune system against prompt & RAG injection (BERT 50K+ samples)',
    badge: 'ai security',
    url: 'https://github.com/ninadgowdru/cortexshield-ai'
  },
  {
    id: 'zorowaf',
    repoKey: 'zorowaf',
    target: 'ninadgowdru/ZoroWAF',
    title: 'Machine learning-based Web Application Firewall mitigating XSS, SQLi, and SSRF',
    badge: 'ml waf',
    url: 'https://github.com/ninadgowdru/ZoroWAF'
  },
  {
    id: 'darkguard',
    repoKey: 'darkguard_soc_simulator',
    target: 'ninadgowdru/DarkGuard_SOC_Simulator',
    title: 'SOC threat simulator with PyQt5 dashboard, iptables IP blocking & PDF reports',
    badge: 'soc telemetry',
    url: 'https://github.com/ninadgowdru/DarkGuard_SOC_Simulator'
  },
  {
    id: 'claude-bug-bounty',
    repoKey: 'claude-bug-bounty',
    target: 'ninadgowdru/claude-bug-bounty',
    title: 'AI-powered terminal bug bounty hunting covering 20 vulnerability classes',
    badge: 'recon cli',
    url: 'https://github.com/ninadgowdru/claude-bug-bounty'
  }
];

export default function ContributionsSection({ onNavigateToProjects }) {
  const [repoMap, setRepoMap] = useState({});

  useEffect(() => {
    let cancelled = false;
    fetchGitHubReposMap('ninadgowdru').then((map) => {
      if (!cancelled && map) setRepoMap(map);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="terminal-section" aria-label="Open source contributions and repositories">
      <div className="contribution-list">
        <div className="contribution-list__heading">
          <p className="command-title">
            <span>$</span> cat open-source.md
          </p>

          <span style={{ color: 'var(--term-dim)', fontSize: 10 }}>
            FLARE PRs &amp; public security tooling
          </span>
        </div>

        <div className="contribution-list__rows" aria-live="polite">
          {openSourceItems.map((item) => {
            const liveRepo = item.repoKey ? repoMap[item.repoKey] : null;
            const badgeText =
              liveRepo && liveRepo.stars > 0
                ? `★ ${liveRepo.stars} · ${liveRepo.language || item.badge}`
                : item.badge;

            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
              >
                <span>›</span>
                <b>⑂</b>
                <strong>{item.target}</strong>
                <small>{item.title}</small>
                <em>{badgeText}</em>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          className="more-terminal-link"
          onClick={onNavigateToProjects}
        >
          ⌄ inspect all security projects &amp; architectures
        </button>
      </div>
    </section>
  );
}
