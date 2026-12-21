import React, { useState } from 'react';
import {
  SiPython,
  SiFastapi,
  SiLinux,
  SiGit,
  SiGithub,
  SiDocker
} from 'react-icons/si';
import { FaLinkedinIn, FaShieldAlt, FaTerminal, FaSearch, FaCheckCircle, FaLock } from 'react-icons/fa';
import { Mail, MessageSquareText, FileText } from 'lucide-react';

import ParticlePortrait from '../components/ParticlePortrait';
import RecruiterSummaryModal from '../components/RecruiterSummaryModal';
import CodingStatusModal from '../components/CodingStatusModal';
import ResumeModal from '../components/ResumeModal';
import GithubActivityGrid from '../components/GithubActivityGrid';
import ExperienceSection from '../components/ExperienceSection';
import HomeProjectsSection from '../components/HomeProjectsSection';
import BugBountySection from '../components/BugBountySection';
import ContributionsSection from '../components/ContributionsSection';
import WhyHireMeSection from '../components/WhyHireMeSection';
import HireTerminalForm from '../components/HireTerminalForm';
import { profile } from '../data/profile';
import { goals2027 } from '../data/goals2027';

export default function HomePage({ onNavigate, onShowToast, onOpenCli }) {
  const [activeModal, setActiveModal] = useState(null); // 'summary' | 'coding' | null

  const getTechIcon = (iconName) => {
    switch (iconName) {
      case 'python':
        return <SiPython size={12} aria-hidden={true} />;
      case 'fastapi':
        return <SiFastapi size={12} aria-hidden={true} />;
      case 'linux':
        return <SiLinux size={12} aria-hidden={true} />;
      case 'git':
        return <SiGit size={12} aria-hidden={true} />;
      case 'shield':
        return <FaShieldAlt size={12} aria-hidden={true} />;
      case 'terminal':
        return <FaTerminal size={12} aria-hidden={true} />;
      case 'search':
        return <FaSearch size={12} aria-hidden={true} />;
      case 'lock':
        return <FaLock size={12} aria-hidden={true} />;
      case 'docker':
        return <SiDocker size={12} aria-hidden={true} />;
      default:
        return <FaCheckCircle size={12} aria-hidden={true} />;
    }
  };

  const nameChars = profile.name.split('');

  const handleStartConversation = (e) => {
    e.preventDefault();
    const hireElem = document.getElementById('hire');
    if (hireElem) {
      hireElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="main-content" className="terminal-shell terminal-home">
      {/* Hero Console */}
      <section className="profile-console" aria-labelledby="profile-name">
        <ParticlePortrait
          onOpenSummary={() => setActiveModal('summary')}
          onOpenCoding={() => setActiveModal('coding')}
          onOpenCli={onOpenCli}
        />

        <div className="profile-console__copy">
          <span
            className="availability-stamp"
            title={profile.availabilityTitle}
          >
            {profile.availability}
          </span>

          <p className="command-label">~ whoami</p>

          <h1 id="profile-name" aria-label={profile.displayName}>
            {nameChars.map((ch, idx) => (
              <span
                key={idx}
                style={{ '--letter': idx }}
                aria-hidden="true"
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            ))}
          </h1>

          <p className="profile-console__lead">
            {profile.lead}
          </p>

          <p className="currently-building">
            <span>{profile.currentlyBuilding.label}</span>{' '}
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
            >
              {profile.currentlyBuilding.name}
            </a>{' '}
            - {profile.currentlyBuilding.description}
          </p>

          <ul className="tech-tags" aria-label="Primary security technologies">
            {profile.techTags.map((tech, idx) => (
              <li key={tech.label} className={`tone-${(idx % 4) + 1}`}>
                {getTechIcon(tech.icon)}
                {tech.label}
              </li>
            ))}
          </ul>

          <div className="social-row" aria-label="Social and security links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
            >
              <SiGithub />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Ninad"
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(profile.email);
                }
                if (onShowToast) {
                  onShowToast(`Copied ${profile.email} to clipboard!`);
                }
              }}
            >
              <Mail size={16} />
            </a>
          </div>

          <div className="profile-actions">
            <a
              href={profile.resumePdf}
              onClick={(e) => {
                e.preventDefault();
                setActiveModal('resume');
              }}
            >
              <FileText size={14} /> resume
            </a>
            <a
              href="#hire"
              onClick={handleStartConversation}
            >
              <MessageSquareText size={14} /> start a conversation
            </a>
          </div>
        </div>
      </section>

      {/* Modals: tl;dr and coding */}
      <RecruiterSummaryModal
        isOpen={activeModal === 'summary'}
        onClose={() => setActiveModal(null)}
      />
      <CodingStatusModal
        isOpen={activeModal === 'coding'}
        onClose={() => setActiveModal(null)}
      />
      <ResumeModal
        isOpen={activeModal === 'resume'}
        onClose={() => setActiveModal(null)}
      />

      {/* GitHub Calendar Section */}
      <GithubActivityGrid username="ninadgowdru" />

      {/* $ cat experience.log */}
      <ExperienceSection onNavigateToExperience={() => onNavigate('experience')} />

      {/* $ cat projects.md */}
      <HomeProjectsSection onNavigateToProjects={() => onNavigate('projects')} />

      {/* $ cat bug-bounty.md */}
      <BugBountySection onNavigateToBugBounty={() => onNavigate('bugbounty')} />

      {/* $ cat open-source.md */}
      <ContributionsSection
        onNavigateToProjects={() => onNavigate('projects')}
      />

      {/* Compact link to dedicated /goals route */}
      <section className="terminal-section" aria-labelledby="goals-teaser-title">
        <div className="goals-teaser">
          <div>
            <p className="command-title" id="goals-teaser-title" style={{ margin: '0 0 6px' }}>
              <span>$</span> cat goals-2027.todo
            </p>
            <p className="goals-teaser__sub">
              {goals2027.length} targets across 4 tracks - GSoC 2027 · LFX 2027 · 5 CTF Wins · OSCP / BSCP / CKS · 50+ HoFs
            </p>
          </div>
          <button
            type="button"
            className="goals-teaser__btn"
            onClick={() => onNavigate('goals')}
          >
            open 2027 roadmap tracker →
          </button>
        </div>
      </section>

      {/* $ cat why-hire-me.md */}
      <WhyHireMeSection />

      {/* $ cat hire.me */}
      <HireTerminalForm onShowToast={onShowToast} />
    </main>
  );
}
