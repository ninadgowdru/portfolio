import React, { useState, useEffect, useRef } from 'react';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { profile } from '../data/profile';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';
import { bugBountyProofs } from '../data/bugBountyProofs';
import { goals2027 } from '../data/goals2027';
import { terminalAudio } from '../utils/audio';

const QUICK_CMDS = ['help', 'neofetch', 'whoami', 'ls proofs', 'cat experience', 'cat goals', 'open bugbounty'];
const AVAILABLE_CMDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'ls proofs',
  'ls projects',
  'cat nasa',
  'cat readme',
  'cat experience',
  'cat goals',
  'cat skills',
  'open home',
  'open projects',
  'open bugbounty',
  'open experience',
  'open blog',
  'open gears',
  'open goals',
  'open resume',
  'open github',
  'open linkedin',
  'clear',
  'exit'
];

export default function TerminalShellModal({ isOpen, onClose, onNavigate, onShowToast }) {
  const [lines, setLines] = useState([
    { type: 'system', text: 'NinadOS AppSec Shell v2.7 - type "help" or click a command below.' }
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('has-terminal-modal');
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.classList.remove('has-terminal-modal');
    }
    return () => document.body.classList.remove('has-terminal-modal');
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const appendOutput = (cmd, outputs) => {
    setLines((prev) => [
      ...prev,
      { type: 'cmd', text: cmd },
      ...outputs.map((o) => (typeof o === 'string' ? { type: 'out', text: o } : o))
    ]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    const parts = lower.split(/\s+/);
    const cmd = parts[0];
    const arg = parts.slice(1).join(' ');

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistIdx(-1);

    if (cmd === 'clear') {
      terminalAudio.playClick();
      setLines([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      terminalAudio.playClick();
      onClose();
      return;
    }

    terminalAudio.playChirp();

    if (cmd === 'help') {
      appendOutput(trimmed, [
        { type: 'accent', text: 'Available Commands:' },
        '  whoami            - bio, role (TTG Cyber & Bugcrowd), contact',
        '  neofetch          - AppSec system profile & metrics summary',
        '  ls proofs         - list verified Hall of Fame & bounty proofs',
        '  ls projects       - list offensive/defensive security tools',
        '  cat experience    - current & past security engagements',
        '  cat goals         - 2027 cybersecurity & GSoC/LFX targets',
        '  cat skills        - offensive, AI defense & cloud stack',
        '  cat nasa | readme - inspect highlighted disclosure details',
        '  open <target>     - jump to home|projects|bugbounty|goals|blog|gears|resume|github',
        '  clear / exit      - clear screen or close shell'
      ]);
      return;
    }

    if (cmd === 'whoami') {
      appendOutput(trimmed, [
        { type: 'accent', text: `${profile.displayName} - ${profile.title}` },
        `Role: Penetration Tester @ TTG Cyber · Bug Bounty Researcher`,
        `Base: ${profile.location}`,
        `Mail: ${profile.email}  |  GitHub: @ninadgowdru`,
        `OSS : FLARE Open Source Contributor (4 Merged PRs)`
      ]);
      return;
    }

    if (cmd === 'neofetch') {
      appendOutput(trimmed, [
        { type: 'accent', text: 'ninad@appsec-box' },
        '------------------',
        'Role      : Penetration Tester (TTG Cyber) · Bug Bounty',
        'Disclosed : 20+ Global Orgs (NASA, Microsoft, JPM, Ferrari, IBM)',
        'Proofs    : 20 verified screenshots (/bugbounty)',
        'AI Stack  : CortexShield AI (BERT 99.9%) · ZoroWAF · GraphQL Exploiter',
        'Certs     : Google Cybersecurity · IBM Cybersecurity Analyst',
        '2027 Goal : GSoC 2027 · LFX 2027 · 5 CTF Wins · OSCP/BSCP/CKS'
      ]);
      return;
    }

    if (cmd === 'ls') {
      if (!arg) {
        appendOutput(trimmed, [
          'proofs/   projects/   experience.log   goals-2027.todo   skills.yml   Ninad_Resume.pdf'
        ]);
        return;
      }
      if (arg === 'proofs' || arg === 'proof') {
        appendOutput(trimmed, [
          { type: 'accent', text: `Verified Disclosures (${bugBountyProofs.length} proofs):` },
          ...bugBountyProofs.map((p) => `  [${p.badge}] ${p.organization} - ${p.title}`)
        ]);
        return;
      }
      if (arg === 'projects' || arg === 'repos') {
        appendOutput(trimmed, [
          { type: 'accent', text: `Security Projects (${projects.length}):` },
          ...projects.map((p) => `  * ${p.name} - ${p.tagline} (${p.tech.slice(0, 3).join(', ')})`)
        ]);
        return;
      }
    }

    if (cmd === 'cat') {
      if (arg === 'nasa') {
        appendOutput(trimmed, [
          { type: 'accent', text: 'NASA - Official VDP Letter of Recognition (Dec 17, 2025)' },
          'Signed by Acting SAISO Tamiko Fletcher (Mary W. Jackson NASA Headquarters).',
          'Recognized for discovering & responsibly disclosing a valid vulnerability under NASA VDP.'
        ]);
        return;
      }
      if (arg === 'readme') {
        appendOutput(trimmed, [
          { type: 'accent', text: 'ReadMe - Critical 2FA Bypass ($3,000 Bounty)' },
          'Assessed as Critical severity with full video PoC (2FA_BYPASS).'
        ]);
        return;
      }
      if (arg === 'experience' || arg === 'experience.log') {
        appendOutput(trimmed, [
          { type: 'accent', text: 'Experience Log:' },
          ...experiences.map((e) => `  • ${e.role} @ ${e.organization} (${e.period})`)
        ]);
        return;
      }
      if (arg === 'goals' || arg === 'goals-2027.todo') {
        appendOutput(trimmed, [
          { type: 'accent', text: `2027 Roadmap (${goals2027.length} goals):` },
          ...goals2027.map((g) => `  [${g.defaultStatus === 'active' ? '~' : ' '}] ${g.title}`)
        ]);
        return;
      }
      if (arg === 'skills' || arg === 'skills.yml') {
        appendOutput(trimmed, [
          { type: 'accent', text: 'Core Security Stack:' },
          '  Offensive : XSS, IDOR/BOLA, SSRF, SQLi, RCE, Auth Bypass, GraphQL',
          '  Tools     : Burp Suite, Nuclei, Semgrep, Snyk, Subfinder, httpx, Nmap, ffuf',
          '  AI / Dev  : Python, Bash, JavaScript, FastAPI, PyTorch, BERT, Electron, D3.js'
        ]);
        return;
      }
    }

    if (cmd === 'open' || cmd === 'cd' || cmd === 'goto') {
      const targetMap = {
        home: () => onNavigate('home'),
        projects: () => onNavigate('projects'),
        bugbounty: () => onNavigate('bugbounty'),
        proofs: () => onNavigate('bugbounty'),
        experience: () => onNavigate('experience'),
        blog: () => onNavigate('blog'),
        gears: () => onNavigate('gears'),
        goals: () => onNavigate('goals'),
        '2027': () => onNavigate('goals'),
        resume: () => {
          window.open('./Ninad_Resume.pdf', '_blank');
          if (onShowToast) onShowToast('Opening Ninad_Resume.pdf...');
        },
        github: () => window.open(profile.github, '_blank'),
        linkedin: () => window.open(profile.linkedin, '_blank')
      };
      if (targetMap[arg]) {
        targetMap[arg]();
        onClose();
        return;
      }
    }

    appendOutput(trimmed, [
      { type: 'err', text: `bash: ${trimmed}: command not found. Type "help" for available commands.` }
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(history.length - 1, histIdx + 1);
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistIdx(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = AVAILABLE_CMDS.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="terminal-modal-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <section
        className="terminal-mini-modal cli-shell-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive AppSec Terminal Shell"
      >
        <div className="cli-shell__topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: 'var(--term-green)' }}>
            <TerminalIcon size={13} />
            <span>ninad@appsec: ~ (interactive shell)</span>
          </div>
          <button
            className="terminal-modal-close"
            style={{ position: 'static', width: 24, height: 24 }}
            type="button"
            onClick={onClose}
            aria-label="Close terminal shell"
          >
            <X size={13} />
          </button>
        </div>

        {/* Quick Command Chips */}
        <div className="cli-shell__chips">
          {QUICK_CMDS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                runCommand(q);
                inputRef.current?.focus();
              }}
            >
              $ {q}
            </button>
          ))}
        </div>

        {/* Terminal Output */}
        <div className="cli-shell__body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
          {lines.map((line, i) => (
            <div key={i} className={`cli-line cli-line--${line.type}`}>
              {line.type === 'cmd' ? (
                <span>
                  <b style={{ color: 'var(--term-green)' }}>ninad@appsec:~$</b> {line.text}
                </span>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>

        {/* Prompt Input */}
        <div className="cli-shell__prompt">
          <span>ninad@appsec:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (Tab to autocomplete, ↑/↓ history, Esc to close)..."
            aria-label="Terminal command input"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </section>
    </div>
  );
}
