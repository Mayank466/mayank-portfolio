import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  Github,
  Linkedin,
  Mail,
  Phone,
  Printer,
  Send,
  Terminal,
} from 'lucide-react';
import {
  OWNER,
  STACK_CATEGORIES,
  type WindowId,
} from '../data/portfolioData';

/* ---------------- WELCOME.TXT ---------------- */
export const WelcomeView: React.FC<{
  onOpenWindow: (id: WindowId) => void;
}> = ({ onOpenWindow }) => {
  return (
    <div className="p-5 flex flex-col justify-between h-full bg-surface">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-2 py-1 border border-line bg-surface-alt font-mono text-[12px] font-semibold uppercase">
          <span className="w-2 h-2 rounded-full bg-acid status-dot-pulse" />
          <span>{OWNER.education} ({OWNER.gradYear})</span>
        </div>

        <div>
          <h1 className="font-sans font-bold text-[32px] sm:text-[36px] leading-[1.08] tracking-tight text-ink">
            {OWNER.name}
          </h1>
          <p className="mt-1.5 font-mono text-[13px] text-cobalt font-semibold uppercase tracking-wide">
            {OWNER.roleTarget} · AI/LLM Automation · DSA (Java)
          </p>
        </div>

        <p className="text-[15px] leading-relaxed text-ink/90">
          {OWNER.tagline}
        </p>

        <div className="grid grid-cols-2 gap-2 pt-1 font-mono">
          <div className="p-2 border border-line-subtle bg-surface-alt">
            <div className="text-[10.5px] text-muted">GRAD</div>
            <div className="text-[13.5px] font-bold text-ink">{OWNER.gradYear}</div>
          </div>
          <div className="p-2 border border-line-subtle bg-surface-alt">
            <div className="text-[10.5px] text-muted">SCORE</div>
            <div className="text-[13.5px] font-bold text-ink">{OWNER.cgpa}</div>
          </div>
        </div>

        <p className="pt-1 text-[14.5px] leading-relaxed text-ink/85">
          I enjoy turning rough ideas into clean, working software—whether that’s a fast web interface, a solid backend, or a weekend automation. I like keeping things simple, learning by shipping, and building stuff that actually feels good to use.
        </p>
      </div>

      <div className="mt-5 space-y-3">
        <p className="font-mono text-[11.5px] text-muted">
          Currently open to new roles &amp; fun builds. Feel free to poke around.
        </p>

        <div className="pt-3.5 border-t border-line-subtle flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenWindow('projects')}
            className="os-bevel inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt font-mono text-[12px] font-bold"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>[ Open Projects ]</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenWindow('terminal')}
            className="os-bevel inline-flex items-center gap-1.5 px-3 py-1.5 border-[1.5px] border-line bg-surface text-ink hover:bg-surface-alt font-mono text-[12px] font-bold"
          >
            <Terminal className="w-3.5 h-3.5 text-vermilion" />
            <span>[ Launch Terminal ]</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- ABOUT.TXT ---------------- */
export const AboutView: React.FC<{ onOpenWindow: (id: WindowId) => void }> = ({
  onOpenWindow,
}) => {
  return (
    <div className="p-5 space-y-4 bg-surface">
      <div className="border-b border-line pb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-sans font-bold text-[22px] text-ink leading-tight">
            {OWNER.name}
          </h3>
          <p className="font-mono text-[12px] text-muted mt-0.5">
            {OWNER.education} — Class of {OWNER.gradYear} ({OWNER.cgpa})
          </p>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 border border-line bg-surface-alt font-bold text-ink">
          FILE: ABOUT.TXT
        </span>
      </div>

      <div className="space-y-3 text-[14.5px] leading-relaxed text-ink/90">
        {OWNER.bioParagraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="border border-line bg-surface-alt p-3 space-y-2">
        <div className="font-mono text-[10px] font-bold text-muted uppercase">
          CORE FOCUS TRACKS
        </div>
        <div className="flex flex-wrap gap-1.5">
          {OWNER.focusAreas.map((area) => (
            <span
              key={area}
              className="font-mono text-[12px] px-2 py-0.5 border border-line bg-surface text-ink font-semibold"
            >
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-1 font-mono text-[12px]">
        <button
          type="button"
          onClick={() => onOpenWindow('stack')}
          className="os-bevel px-2.5 py-1 border border-line bg-surface hover:bg-surface-alt text-ink font-semibold"
        >
          Inspect STACK.SYS →
        </button>
        <button
          type="button"
          onClick={() => onOpenWindow('contact')}
          className="os-bevel px-2.5 py-1 border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt font-semibold"
        >
          Open CONTACT.MAIL
        </button>
      </div>
    </div>
  );
};

/* ---------------- STACK.SYS ---------------- */
export const StackView: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-surface">
      <div className="px-4 py-2.5 border-b border-line bg-surface-alt font-mono text-[11.5px] flex items-center justify-between">
        <span className="font-bold text-ink">SYSTEM SPECIFICATION MANIFEST</span>
        <span className="text-muted">REV 2.6</span>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto flex-1 min-h-0 mobile-scroll">
        {STACK_CATEGORIES.map((category) => (
          <section key={category.id} className="border-[1.5px] border-line bg-surface">
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-line bg-surface-alt font-mono text-[11.5px]">
              <span className="font-bold text-ink">{category.label}</span>
              <span className="text-cobalt font-semibold">{category.code}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-collapse">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-2 px-3 py-2 border-b border-line-subtle last:border-b-0 sm:odd:border-r"
                >
                  <span className="font-mono text-[13px] font-bold text-ink">
                    {item.name}
                  </span>
                  <span className="font-mono text-[12px] text-muted text-right">
                    {item.role}
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="px-4 py-1.5 border-t border-line bg-surface-alt font-mono text-[10px] text-muted flex justify-between shrink-0">
        <span>DSA PRACTICE: JAVA</span>
        <span>STATUS: ALL MODULES NOMINAL</span>
      </div>
    </div>
  );
};

/* ---------------- CONTACT.MAIL ---------------- */
export const ContactView: React.FC<{
  onCopyEmail: () => void;
  copied: boolean;
}> = ({ onCopyEmail, copied }) => {
  const [subject, setSubject] = useState('SWE / Full-Stack Opportunity — Mayank Biswas');
  const [message, setMessage] = useState(
    'Hi Mayank,\n\nI explored MAYANK_OS and would love to connect regarding...'
  );

  const mailtoHref = `mailto:${OWNER.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(message)}`;

  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Mail client toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-line bg-surface-alt font-mono text-[10.5px]">
        <div className="flex items-center gap-1.5 font-bold text-ink">
          <Mail className="w-3.5 h-3.5 text-vermilion" />
          <span>OUTBOX // NEW MESSAGE</span>
        </div>

        <button
          type="button"
          onClick={onCopyEmail}
          className="os-bevel inline-flex items-center gap-1 px-2 py-0.5 border border-line bg-surface hover:bg-ink hover:text-surface text-ink font-semibold"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-acid" />
              <span>COPIED</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>COPY EMAIL</span>
            </>
          )}
        </button>
      </div>

      {/* Headers */}
      <div className="border-b border-line divide-y divide-line-subtle font-mono text-[12px]">
        <div className="flex items-center gap-2 px-3 py-1.5">
          <span className="text-muted w-14 shrink-0">TO:</span>
          <span className="font-bold text-cobalt select-all">{OWNER.email}</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5">
          <span className="text-muted w-14 shrink-0">SUBJ:</span>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="flex-1 bg-transparent text-ink focus:outline-none"
            aria-label="Email subject"
          />
        </div>
      </div>

      {/* Body */}
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
        className="flex-1 w-full p-3 bg-surface text-ink font-sans text-[14.5px] leading-relaxed resize-none focus:outline-none"
        aria-label="Email message body"
      />

      {/* Social Links & Send Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-t-[1.5px] border-line bg-surface-alt font-mono text-[11.5px] shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={OWNER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink hover:text-cobalt underline underline-offset-2"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={OWNER.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink hover:text-cobalt underline underline-offset-2"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <a
          href={mailtoHref}
          className="os-bevel inline-flex items-center gap-1.5 px-3 py-1 border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt font-bold"
        >
          <Send className="w-3 h-3" />
          <span>OPEN IN MAIL</span>
        </a>
      </div>
    </div>
  );
};

/* ---------------- RESUME.PDF ---------------- */
const RESUME_DATA = {
  name: 'Mayank Biswas',
  title: 'Full Stack Developer',
  email: 'mayank_0201230043@jagannathuniversity.org',
  phone: '9571636426',
  githubUrl: 'https://github.com/Mayank466',
  linkedinUrl: 'https://www.linkedin.com/in/mayank-biswas-7741b8293/',
  summary:
    'B.Tech Computer Science Engineering student (2023–2027) with full-stack project experience using React.js, TypeScript, Node.js, Express and MongoDB. Built a hackathon platform with a responsive React frontend and a Node.js Express API, and also works with Python, Java and SQL.',
  skills: [
    { label: 'Front End', value: 'HTML, CSS, JavaScript, TypeScript, React.js' },
    {
      label: 'Back End',
      value: 'Node.js, Express.js, Python, Java, API development and integration',
    },
    { label: 'Databases', value: 'MongoDB, SQL' },
    { label: 'Tools', value: 'GitHub, Figma' },
    { label: 'Additional', value: 'AI/ML, Generative AI' },
    {
      label: 'Soft Skills',
      value:
        'Problem-Solving, Communication, Teamwork, Time Management, Decision-Making, Active Listening',
    },
  ],
  projects: [
    {
      name: 'DevSummit Hackathon Platform',
      year: '2026',
      stack: 'React.js, TypeScript, Node.js, Express, MongoDB, HTML/CSS',
      repoUrl: 'https://github.com/Mayank466',
      demoUrl: 'https://github.com/Mayank466',
      bullets: [
        'Engineered a full-stack hackathon platform with participant registration, team formation and event scheduling modules.',
        'Built a responsive React frontend for user-facing features.',
        'Developed a Node.js Express API backed by MongoDB, supporting real-time updates and secure data handling.',
      ],
    },
    {
      name: 'Data Structure Visualizer',
      year: '2026',
      stack: 'HTML/CSS, TypeScript, Python',
      repoUrl: 'https://github.com/Mayank466',
      demoUrl: 'https://github.com/Mayank466',
      bullets: [
        'Developed an interactive web-based tool that animates core data structures in real time.',
        'Designed intuitive visual interfaces that help students, educators and developers understand how data is organized and manipulated.',
      ],
    },
    {
      name: 'GenAI Telegram Bot',
      year: '',
      stack: 'Python, Generative AI, APIs',
      repoUrl: 'https://github.com/Mayank466/GenAI-Telegram-Bot',
      demoUrl: 'https://github.com/Mayank466/GenAI-Telegram-Bot',
      bullets: [
        'Engineered a generative AI-powered Telegram bot that delivers context-aware, humorous content in real time.',
        'Integrated APIs with Python to handle asynchronous messaging workflows and user interaction.',
      ],
    },
  ],
  experience: {
    role: 'ML and AI Intern – DevTown',
    period: 'May 2025 – Jul 2025',
    stack:
      'Python, React.js, Node.js, Java, Machine Learning, Deep Learning, Supervised Learning',
    bullets: [
      'Applied knowledge of Python and machine learning to understand end-to-end system workflows, model training methods and execution processes.',
      'Analyzed performance metrics and implemented data-driven solutions to improve system efficiency and model accuracy.',
    ],
  },
  education: [
    {
      school: 'Jagannath University, Jaipur',
      detail: 'B.Tech | Computer Science Engineering (2023 - 2027)',
      score: '',
    },
    {
      school: 'Kendriya Vidyalaya AFS Uttarlai',
      detail: 'Class XII (2023)',
      score: 'Percentage: 88.2',
    },
    {
      school: 'Kendriya Vidyalaya AFS Uttarlai',
      detail: 'Class X (2021)',
      score: 'Percentage: 94.2',
    },
  ],
  certifications: [
    {
      title: 'Machine Learning Certification',
      issuer: 'DevTown (August 2024 - August 2024)',
      skills: 'AI/ML',
    },
    {
      title: 'Google Play Store Listing Certification',
      issuer: 'Google Play Academy (July 2024 - July 2024)',
      skills: 'Collaboration',
    },
    {
      title: 'Python Fundamentals Certification',
      issuer: 'Infosys (July 2024 - August 2024)',
      skills: 'Python, NumPy',
    },
    {
      title: 'Introduction to Cybersecurity Certification',
      issuer: 'CISCO (June 2024 - July 2024)',
      skills: 'Critical thinking',
    },
    {
      title: 'Google AI and Productivity Certification',
      issuer: 'Santander Open Academy (July 2024 - July 2024)',
      skills: 'React.js, Teamwork, Problem-Solving, Data Cleaning',
    },
  ],
};

export const ResumeView: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-surface-alt">
      {/* PDF Viewer toolbar */}
      <div className="no-print flex items-center justify-between px-3 py-1.5 border-b border-line bg-surface font-mono text-[11.5px] shrink-0">
        <span className="font-semibold text-ink">
          RESUME_MAYANK_BISWAS.PDF — 1 / 1
        </span>
        <button
          type="button"
          onClick={() => window.print()}
          className="os-bevel inline-flex items-center gap-1 px-2 py-0.5 border border-line bg-ink text-surface hover:bg-cobalt hover:border-cobalt font-semibold"
        >
          <Printer className="w-3 h-3" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {/* Faithful A4 resume sheet */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-5">
        <article className="max-w-[740px] mx-auto bg-white text-[#1A1A1A] border-[1.5px] border-[#1A1A1A] px-4 py-5 sm:px-8 sm:py-7 shadow-os-sm font-sans text-[12.5px] leading-[1.48] overflow-hidden">
          {/* Header */}
          <header className="flex items-start justify-between gap-4 pb-2.5 mb-2.5">
            <div className="min-w-0">
              <h2 className="text-[22px] font-bold leading-tight tracking-tight text-[#111]">
                {RESUME_DATA.name}
              </h2>
              <p className="text-[12.5px] text-[#333] mt-0.5">
                {RESUME_DATA.title}
              </p>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-[#222]">
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6] break-all min-w-0"
                >
                  <Mail className="w-3 h-3 shrink-0" />
                  <span>{RESUME_DATA.email}</span>
                </a>
                <span className="text-[#888]">|</span>
                <a
                  href={`tel:${RESUME_DATA.phone}`}
                  className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6]"
                >
                  <Phone className="w-3 h-3 shrink-0" />
                  <span>{RESUME_DATA.phone}</span>
                </a>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-[#222]">
                <a
                  href={RESUME_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6] break-all min-w-0"
                >
                  <Github className="w-3 h-3 shrink-0" />
                  <span>{RESUME_DATA.githubUrl}</span>
                </a>
                <span className="text-[#888]">|</span>
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6] break-all min-w-0"
                >
                  <Linkedin className="w-3 h-3 shrink-0" />
                  <span>{RESUME_DATA.linkedinUrl}</span>
                </a>
              </div>
            </div>

            {/* Clean Jagannath University badge */}
            <div className="hidden sm:flex items-center gap-1.5 shrink-0 pt-0.5 select-none">
              <div className="w-7 h-7 border-[2.5px] border-[#E04F26] flex items-center justify-center font-bold text-[#E04F26] text-[13px] leading-none">
                J
              </div>
              <div className="leading-[1.08]">
                <div className="text-[12px] font-bold text-[#1A1A1A]">
                  Jagannath
                </div>
                <div className="text-[12px] font-bold text-[#1A1A1A]">
                  University
                </div>
                <div className="text-[7.5px] text-[#666] tracking-wide mt-0.5">
                  Jaipur | Rajasthan
                </div>
              </div>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-3">
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Summary
            </h3>
            <p className="text-[12.5px] text-[#222] leading-[1.5]">
              {RESUME_DATA.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-3">
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Technical Skills
            </h3>
            <div className="space-y-0.5 text-[12px]">
              {RESUME_DATA.skills.map((skill) => (
                <div key={skill.label}>
                  <strong className="text-[#111]">{skill.label}:</strong>{' '}
                  <span className="text-[#222]">{skill.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-3">
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Projects
            </h3>
            <div className="space-y-2.5">
              {RESUME_DATA.projects.map((proj) => (
                <div key={proj.name}>
                  <div className="flex items-baseline justify-between gap-2">
                    <strong className="text-[12.5px] text-[#111]">
                      {proj.name}
                    </strong>
                    {proj.year && (
                      <span className="text-[11.5px] italic text-[#333] shrink-0">
                        {proj.year}
                      </span>
                    )}
                  </div>
                  <div className="text-[11.5px] italic text-[#333]">
                    {proj.stack}
                  </div>
                  <div className="flex items-center gap-3 text-[11px] mt-0.5 text-[#222]">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6]"
                    >
                      <Github className="w-2.5 h-2.5" />
                      <span>GitHub Repository</span>
                    </a>
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#1A4BD6]"
                    >
                      <ExternalLink className="w-2.5 h-2.5" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[12px] text-[#222]">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section className="mb-3">
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Work Experience
            </h3>
            <div className="flex items-baseline justify-between gap-2">
              <strong className="text-[12.5px] text-[#111]">
                {RESUME_DATA.experience.role}
              </strong>
              <span className="text-[11.5px] italic text-[#333] shrink-0">
                {RESUME_DATA.experience.period}
              </span>
            </div>
            <div className="text-[11.5px] italic text-[#333]">
              {RESUME_DATA.experience.stack}
            </div>
            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[12px] text-[#222]">
              {RESUME_DATA.experience.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </section>

          {/* Education */}
          <section className="mb-3">
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Education
            </h3>
            <div className="space-y-1 text-[12px]">
              {RESUME_DATA.education.map((edu, idx) => (
                <div key={idx}>
                  <strong className="text-[#111]">{edu.school}</strong>
                  <div className="flex items-baseline justify-between gap-2 text-[#222]">
                    <span>{edu.detail}</span>
                    {edu.score && (
                      <strong className="text-[#1A4BD6] text-[11.5px] shrink-0">
                        {edu.score}
                      </strong>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h3 className="text-[13.5px] font-bold text-[#111] border-b-[1.5px] border-[#1A1A1A] pb-0.5 mb-1.5">
              Certifications
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-[12px] text-[#222]">
              {RESUME_DATA.certifications.map((cert) => (
                <li key={cert.title}>
                  <div>
                    <span className="underline underline-offset-2 font-medium text-[#111]">
                      {cert.title}
                    </span>{' '}
                    - {cert.issuer}
                  </div>
                  <div className="text-[11px] text-[#333]">
                    <strong className="text-[#111]">Skills learned:</strong>{' '}
                    {cert.skills}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
};
