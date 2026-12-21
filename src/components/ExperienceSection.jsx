import React from 'react';

export default function ExperienceSection({ onNavigateToExperience }) {
  return (
    <section className="terminal-section" aria-labelledby="experience-title">
      <p className="command-title" id="experience-title">
        <span>$</span> cat experience.log
      </p>

      <div className="experience-log">
        <article className="experience-log__item experience-log__item--green">
          <h2>penetration tester · ttg cyber (through the gate cyber)</h2>
          <p>
            Performing web application and API penetration testing for a Canada-based cybersecurity startup following OWASP methodology and OWASP Top 10, delivering validated findings and clear remediation guidance.
          </p>
        </article>

        <article className="experience-log__item experience-log__item--amber">
          <h2>freelance appsec researcher &amp; bug bounty hunter</h2>
          <p>
            Identified and responsibly disclosed high-impact vulnerabilities affecting NASA, Microsoft, J.P. Morgan, Ferrari, Nokia, and 20+ global organizations. Discovered XSS, IDOR/BOLA, SSRF, and sensitive data exposure using Burp Suite, Nuclei, and custom automation.
          </p>
        </article>

        <article className="experience-log__item experience-log__item--mint">
          <h2>open source &amp; ai security builder · flare (4 prs) &amp; cortexshield</h2>
          <p>
            Contributed 4 merged pull requests to Mandiant/FLARE open-source tooling, engineered CortexShield AI (BERT 99.9% detection), ZoroWAF, and GraphQL Exploiter.
          </p>
        </article>
      </div>

      <a
        className="more-terminal-link"
        href="/experience"
        onClick={(e) => {
          e.preventDefault();
          onNavigateToExperience();
        }}
      >
        read the detailed log →
      </a>
    </section>
  );
}
