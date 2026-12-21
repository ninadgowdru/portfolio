export const goalSections2027 = [
  { id: 'all', label: 'all' },
  { id: 'open-source', label: 'open source' },
  { id: 'offensive-ctf', label: 'offensive & ctf' },
  { id: 'certifications', label: 'certs' },
  { id: 'career-leadership', label: 'career & stage' }
];

export const goals2027 = [
  // 1. Open Source Mentorships & Engineering
  {
    id: 'gsoc-2027',
    section: 'open-source',
    sectionLabel: '01 // open source & mentorships',
    title: 'Crack Google Summer of Code (GSoC 2027)',
    detail: 'Contribute production security or infrastructure engineering to a premier open-source org (OWASP, CNCF, Mozilla, or Python Security).',
    defaultStatus: 'active',
    metric: null
  },
  {
    id: 'lfx-2027',
    section: 'open-source',
    sectionLabel: '01 // open source & mentorships',
    title: 'Crack Linux Foundation Mentorship (LFX 2027)',
    detail: 'Ship high-impact security tooling or runtime defense improvements in the CNCF / OpenSSF / Kubernetes ecosystem.',
    defaultStatus: 'active',
    metric: null
  },
  {
    id: 'oss-1k-stars',
    section: 'open-source',
    sectionLabel: '01 // open source & mentorships',
    title: 'Scale CortexShield AI & Open-Source AppSec Tools to 1,000+ Stars',
    detail: 'Grow CortexShield AI, ZoroWAF, and recon utilities into benchmarked, Docker-ready open-source tools adopted by security teams.',
    defaultStatus: 'planned',
    metric: { current: 0, total: 1000, step: 100, unit: 'stars' }
  },

  // 2. Offensive Security, Bug Bounty & CTFs
  {
    id: 'win-5-ctfs',
    section: 'offensive-ctf',
    sectionLabel: '02 // offensive, bug bounty & ctfs',
    title: 'Win 5 CTF Events in 2027',
    detail: 'Place 1st across national and international Capture The Flag competitions in web exploitation, API chaining, and AI security.',
    defaultStatus: 'planned',
    metric: { current: 0, total: 5, step: 1, unit: 'CTFs' }
  },
  {
    id: 'cve-50-hofs',
    section: 'offensive-ctf',
    sectionLabel: '02 // offensive, bug bounty & ctfs',
    title: 'Publish High/Critical CVE(s) (CVSS 8.0+) & Reach 50+ Global HoFs',
    detail: 'Uncover zero-day CVEs in widely deployed software and expand verified Hall of Fame acknowledgments from 20+ to 50+ organizations.',
    defaultStatus: 'active',
    metric: { current: 20, total: 50, step: 1, unit: 'orgs' }
  },
  {
    id: 'lhe-top-leaderboard',
    section: 'offensive-ctf',
    sectionLabel: '02 // offensive, bug bounty & ctfs',
    title: 'Qualify for Live Hacking Events (LHE) & Top Bugcrowd / HackerOne Tier',
    detail: 'Break into top seasonal leaderboards and earn invites to private tier-1 Bugcrowd / HackerOne live hacking programs.',
    defaultStatus: 'planned',
    metric: null
  },
  {
    id: 'htb-portswigger-top',
    section: 'offensive-ctf',
    sectionLabel: '02 // offensive, bug bounty & ctfs',
    title: 'Top 1% on Hack The Box & PortSwigger Web Security Academy Hall of Fame',
    detail: 'Complete PortSwigger Mystery Labs and maintain Top 1% global offensive labs ranking on Hack The Box.',
    defaultStatus: 'planned',
    metric: null
  },

  // 3. Certifications & Mastery
  {
    id: 'elite-cert-triad',
    section: 'certifications',
    sectionLabel: '03 // certifications & mastery',
    title: 'Earn the Elite Offensive & Cloud Triad: OSCP + BSCP + CKS',
    detail: 'Complete OffSec OSCP, Burp Suite Certified Practitioner (BSCP), and Certified Kubernetes Security Specialist (CKS).',
    defaultStatus: 'planned',
    metric: { current: 0, total: 3, step: 1, unit: 'certs' }
  },

  // 4. Career & Security Leadership
  {
    id: 'tier1-appsec-role',
    section: 'career-leadership',
    sectionLabel: '04 // career & security leadership',
    title: 'Land an Application / Product Security Engineer Role at a Tier-1 Company',
    detail: 'Join a top engineering or security-first organization focusing on offensive AppSec, automated defenses, and AI/LLM guardrails.',
    defaultStatus: 'planned',
    metric: null
  },
  {
    id: 'conference-speaker-ctf',
    section: 'career-leadership',
    sectionLabel: '04 // career & security leadership',
    title: 'Speak at Major Security Conferences & Host CTF Workshops',
    detail: 'Present original AppSec / AI security tooling at Black Hat Arsenal, Nullcon, or BSides, and mentor students via CTF workshops.',
    defaultStatus: 'planned',
    metric: null
  }
];
