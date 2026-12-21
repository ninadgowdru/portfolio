import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('has-terminal-modal');
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('has-terminal-modal');
    };
  }, [isOpen, onClose]);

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
        className="terminal-mini-modal"
        style={{ maxWidth: 820, width: '95%', padding: 20 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <button
          className="terminal-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close resume viewer"
        >
          ×
        </button>

        <p className="command-label">$ open Ninad_Resume.pdf</p>
        <h2 id="resume-modal-title" style={{ margin: '4px 0 14px', fontSize: 17 }}>
          curriculum vitae · ninad s p
        </h2>

        <div className="resume-terminal">
          <div className="resume-terminal__toolbar">
            <div className="resume-terminal__file">
              <FileText size={16} />
              <span>
                <strong>Ninad_Resume.pdf</strong>
                <small>Application Security Engineer · TTG Cyber · Bug Bounty</small>
              </span>
            </div>

            <div className="resume-terminal__actions">
              <a
                href={profile.resumePdf}
                download="Ninad_Resume.pdf"
              >
                <Download size={11} /> download pdf
              </a>
              <a
                href={profile.resumePdf}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={11} /> open tab
              </a>
            </div>
          </div>

          <div className="resume-terminal__preview" style={{ aspectRatio: '8.5 / 9.5', maxHeight: '64vh' }}>
            <object
              data={`${profile.resumePdf}#view=FitH`}
              type="application/pdf"
              aria-label="Ninad S P Resume PDF preview"
            >
              <p style={{ padding: 24, textAlign: 'center', fontSize: 12, color: '#222' }}>
                Inline PDF preview is unavailable on this browser. Use the &quot;download pdf&quot; or &quot;open tab&quot; buttons above to view Ninad_Resume.pdf.
              </p>
            </object>
          </div>
        </div>
      </section>
    </div>
  );
}
