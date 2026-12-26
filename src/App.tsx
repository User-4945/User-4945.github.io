import { useEffect, useState, type SVGProps } from 'react';

type IconName = 'spark' | 'github' | 'arrow' | 'moon' | 'sun' | 'menu' | 'close' | 'game' | 'riddle' | 'flask' | 'desktop' | 'code' | 'web' | 'windows' | 'ai' | 'heart' | 'check' | 'copy';

function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  const paths: Record<IconName, React.ReactNode> = {
    spark: <><path d="m12 3-1.4 4.1a5.4 5.4 0 0 1-3.5 3.5L3 12l4.1 1.4a5.4 5.4 0 0 1 3.5 3.5L12 21l1.4-4.1a5.4 5.4 0 0 1 3.5-3.5L21 12l-4.1-1.4a5.4 5.4 0 0 1-3.5-3.5Z" /></>,
    github: <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-2c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.3-.3-4.7-1.2-4.7-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.8-4.7 5 .4.3.7 1 .7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />,
    arrow: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
    moon: <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    game: <><path d="M8.5 8h7a5.5 5.5 0 0 1 5.1 7.6l-.8 1.9a2.4 2.4 0 0 1-4.1.6L14 16h-4l-1.7 2.1a2.4 2.4 0 0 1-4.1-.6l-.8-1.9A5.5 5.5 0 0 1 8.5 8Z"/><path d="M8 11v4M6 13h4M16.5 12.5h.01M18.5 14.5h.01" /></>,
    riddle: <><path d="M8.7 9a3.4 3.4 0 1 1 5.6 2.6c-1.5 1.1-2.3 1.6-2.3 3.4" /><path d="M12 19h.01" /><circle cx="12" cy="12" r="10" /></>,
    flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" /><path d="M8 14h8" /></>,
    desktop: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" /></>,
    web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    windows: <><path d="M3 5.5 10.5 4v7H3zM12 3.7 21 2v9h-9zM3 12.5h7.5v7L3 18zM12 12.5h9v9.5l-9-1.7z" /></>,
    ai: <><rect x="4" y="6" width="16" height="13" rx="3" /><path d="M9 11h.01M15 11h.01M9 15h6M12 2v4M2 11h2M20 11h2" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    check: <path d="m5 12 4 4L19 6" />,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>{paths[name]}</svg>;
}

const projects = [
  { name: 'The Spare Room', category: 'Roblox Horror Game', description: 'An atmospheric Roblox horror experience featuring mysteries, interactive gameplay, and seasonal content.', icon: 'game' as IconName, code: 'TSR', accent: 'violet', technologies: ['JavaScript', 'Roblox'], github: 'https://github.com/User-4945/the-spare-room' },
  { name: 'Riddle Fiddle Classic', category: 'Interactive Riddle Website', description: 'The classic Riddle Fiddle experience, featuring interactive riddles and brain-teasing challenges.', icon: 'riddle' as IconName, code: 'RFC', accent: 'cyan', technologies: ['HTML', 'JavaScript', 'CSS'], github: 'https://github.com/User-4945/riddle-fiddle-classic', live: 'https://riddle-diddle-classic.vercel.app' },
  { name: 'Riddle Fiddle', category: 'Experimental Riddle Platform', description: 'A preview environment for developing and testing new Riddle Fiddle features.', icon: 'flask' as IconName, code: 'RF', accent: 'blue', technologies: ['HTML', 'JavaScript', 'CSS'], github: 'https://github.com/User-4945/riddle-fiddle', live: 'https://riddle-diddle-preview.vercel.app' },
  { name: 'Rclone Mission Control', category: 'Open-Source Windows Application', description: 'A Windows desktop companion for Rclone, designed to simplify remote management, monitoring, mount diagnostics, and configuration workflows.', icon: 'desktop' as IconName, code: 'RMC', accent: 'indigo', technologies: ['PowerShell', 'C#', 'HTML'], github: 'https://github.com/User-4945/rclone-mission-control', live: 'https://user-4945.github.io/rclone-mission-control/' },
];

const aiTools = [
  { name: 'ChatGPT / Codex', role: 'Coordination and The Spare Room development.', status: 'Coordination', symbol: '◈', tone: 'blue' },
  { name: 'Claude', role: 'Riddle Fiddle Classic and Riddle Fiddle.', status: 'Development', symbol: 'C', tone: 'amber' },
  { name: 'Antigravity', role: 'Technical audits and development.', status: 'Audit', symbol: 'A', tone: 'purple' },
  { name: 'OpenCode + Qwen 3.5', role: 'Primary local coding agent.', status: 'Local', symbol: 'Q', tone: 'green' },
  { name: 'OpenCode + DeepSeek Free', role: 'Cloud coding backup.', status: 'Backup', symbol: 'D', tone: 'cyan' },
  { name: 'Perplexity', role: 'Independent verification.', status: 'Research', symbol: 'P', tone: 'navy' },
  { name: 'Foundry Local', role: 'Backup code generation.', status: 'Local backup', symbol: 'F', tone: 'orange' },
];

const interests = [
  ['Software development', 'Building thoughtful tools from idea to implementation.', 'code'],
  ['Web development', 'Crafting responsive, accessible experiences for the web.', 'web'],
  ['Windows applications', 'Designing capable desktop software for Windows.', 'windows'],
  ['Game development', 'Creating interactive worlds, atmosphere, and play.', 'game'],
  ['Open-source projects', 'Learning and building in the open.', 'github'],
  ['Artificial intelligence', 'Exploring AI-assisted creative and engineering workflows.', 'ai'],
] as const;

const navItems = [
  ['Home', 'home'], ['Projects', 'projects'], ['AI Army', 'ai-army'], ['Achievements', 'achievements'], ['About', 'about'], ['Updates', 'updates'],
];

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07101f' : '#f3f7ff');
  }, [theme]);

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -65% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="User-4945 home">
            <span className="brand-mark">U</span>
            <span>User-4945</span>
          </a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a href="https://github.com/User-4945" target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>GitHub</a>
          </div>
          <div className="nav-actions">
            <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button className="icon-button menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero section-shell">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="pulse" /> Available in the open</div>
            <h1>Hello, I’m <span className="gradient-text">User-4945.</span></h1>
            <p className="hero-role">Developer <span>•</span> Creator <span>•</span> Open-Source Enthusiast</p>
            <p className="hero-description">I build creative software, interactive experiences, and tools that make technology more enjoyable.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View projects <Icon name="arrow" /></a>
              <a className="button secondary" href="https://github.com/User-4945" target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub profile</a>
            </div>
            <div className="hero-note"><Icon name="spark" /> Building across web, games, and Windows</div>
          </div>

          <div className="hero-visual reveal delay-one" aria-label="A stylized developer workspace">
            <div className="window-glow" />
            <div className="code-window glass-card">
              <div className="window-bar">
                <div className="window-title"><span className="mini-logo">U</span> user-4945 / portfolio</div>
                <div className="window-controls"><span>—</span><span>□</span><span>×</span></div>
              </div>
              <div className="workspace">
                <div className="side-rail" aria-hidden="true">
                  <Icon name="copy" /><Icon name="code" /><Icon name="github" />
                  <span className="rail-spacer" /><Icon name="spark" />
                </div>
                <div className="editor">
                  <div className="editor-tab"><span className="ts-dot">TS</span> currently-building.tsx <span>×</span></div>
                  <div className="code-lines" aria-hidden="true">
                    <div><b>01</b><span className="pink">const</span> <span className="blue">developer</span> = {'{'}</div>
                    <div><b>02</b><i />identity: <span className="green">'User-4945'</span>,</div>
                    <div><b>03</b><i />focus: [</div>
                    <div><b>04</b><i /><i /><span className="green">'creative software'</span>,</div>
                    <div><b>05</b><i /><i /><span className="green">'interactive worlds'</span>,</div>
                    <div><b>06</b><i /><i /><span className="green">'open-source tools'</span></div>
                    <div><b>07</b><i />],</div>
                    <div><b>08</b><i />status: <span className="purple">'building'</span></div>
                    <div><b>09</b>{'}'};</div>
                  </div>
                </div>
              </div>
              <div className="status-bar"><span>main*</span><span>Ln 9, Col 3&nbsp;&nbsp; UTF-8&nbsp;&nbsp; TypeScript React</span></div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-icon"><Icon name="windows" /></span><span><small>Exploring</small>Windows apps</span></div>
            <div className="floating-chip chip-bottom"><span className="chip-icon purple-chip"><Icon name="game" /></span><span><small>Creating</small>Interactive worlds</span></div>
          </div>
        </section>

        <section id="projects" className="content-section section-shell">
          <div className="section-heading reveal">
            <div><p className="kicker">Selected work</p><h2>Projects with a point of view.</h2></div>
            <p>From atmospheric game worlds to practical Windows tools, each project explores a different way software can feel.</p>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card glass-card project-${project.accent} reveal`} key={project.name}>
                <div className="project-art">
                  <div className="project-orbit" />
                  <span className="project-code">{project.code}</span>
                  <Icon name={project.icon} className="project-icon" />
                </div>
                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="tech-stack" aria-label={`${project.name} technologies`}>
                      {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                    <span className="verification"><Icon name="check" /> Details provided</span>
                    <div className="project-actions">
                      <button className="text-button" type="button" onClick={() => setSelectedProject(index)}>Project details</button>
                      <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} GitHub repository`}><Icon name="github" /> Code</a>
                      {'live' in project && project.live && <a className="project-link" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}><Icon name="web" /> Live</a>}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="interests-strip" aria-label="Development interests">
          <div className="section-shell strip-inner">
            <span>Development interests</span><i />
            <strong>Interactive experiences</strong><i />
            <strong>Useful tools</strong><i />
            <strong>Open source</strong><i />
            <strong>Creative engineering</strong>
          </div>
        </section>

        <section id="ai-army" className="content-section section-shell ai-section">
          <div className="ai-heading reveal">
            <div className="army-emblem"><span /><Icon name="spark" /></div>
            <p className="kicker">Toolchain, coordinated</p>
            <h2>AI Army<span className="trademark">™</span></h2>
            <p>AI-assisted development, coordinated by User-4945.</p>
            <span className="ethical-note">A practical toolkit — not autonomous employees</span>
          </div>
          <div className="ai-grid">
            {aiTools.map((tool, index) => (
              <article className={`ai-card glass-card reveal ${index === 0 ? 'featured' : ''}`} key={tool.name}>
                <div className={`tool-symbol ${tool.tone}`}>{tool.symbol}</div>
                <div className="tool-copy"><h3>{tool.name}</h3><p>{tool.role}</p></div>
                <span className="status-badge"><i /> {tool.status}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="achievements" className="content-section achievement-section">
          <div className="section-shell">
            <div className="section-heading reveal">
              <div><p className="kicker">GitHub achievements</p><h2>Built in public.</h2></div>
              <p>Recognitions earned through participation in the GitHub community.</p>
            </div>
            <div className="achievement-layout">
              <article className="achievement-card pull-shark reveal">
                <div className="achievement-medal"><span className="shark-fin">▲</span><span className="wave">≈</span></div>
                <div><span className="achievement-label">Achievement</span><h3>Pull Shark <sup>×2</sup></h3><p>Recognized for merged pull requests.</p></div>
              </article>
              <article className="achievement-card quickdraw reveal delay-one">
                <div className="achievement-medal"><span className="bolt">ϟ</span><span className="target-ring" /></div>
                <div><span className="achievement-label">Achievement</span><h3>Quickdraw</h3><p>Recognized for a swiftly closed issue or pull request.</p></div>
              </article>
              <div className="github-callout glass-card reveal delay-two">
                <Icon name="github" />
                <div><span>See the full profile</span><strong>github.com/User-4945</strong></div>
                <a className="icon-button" href="https://github.com/User-4945" target="_blank" rel="noopener noreferrer" aria-label="Open User-4945 on GitHub"><Icon name="arrow" /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="content-section section-shell about-section">
          <div className="about-copy reveal">
            <p className="kicker">Behind the builds</p>
            <h2>About User-4945</h2>
            <div className="about-lead">
              <p>I’m a developer who enjoys experimenting with software, building interactive experiences, and exploring new technologies.</p>
              <p>My projects range from web applications and Roblox experiences to Windows utilities.</p>
              <p>I enjoy combining creative ideas with practical engineering to build useful and enjoyable software.</p>
            </div>
            <a className="button secondary" href="#projects">Explore the work <Icon name="arrow" /></a>
          </div>
          <div className="interest-grid">
            {interests.map(([title, description, icon]) => (
              <article className="interest-card reveal" key={title}>
                <span className="interest-icon"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="updates" className="content-section section-shell updates-section">
          <div className="section-heading reveal">
            <div><p className="kicker">Development log</p><h2>Latest updates.</h2></div>
            <p>Release notes and project announcements will be collected here as they become available.</p>
          </div>
          <article className="update-card glass-card reveal">
            <div className="update-rail" aria-hidden="true"><span /><i /></div>
            <div className="update-content">
              <div className="update-meta">
                <span className="project-label"><Icon name="desktop" /> Rclone Mission Control</span>
                <span className="status-badge"><i /> In development</span>
              </div>
              <p className="update-version">Version 0.2.0</p>
              <h3>Rclone Mission Control v0.2.0 is in development.</h3>
              <p>Work is underway on the next version of Rclone Mission Control. More details will be shared when they are verified.</p>
            </div>
          </article>
        </section>
      </main>

      <footer>
        <div className="section-shell footer-inner">
          <div className="footer-brand"><span className="brand-mark">U</span><div><strong>User-4945</strong><span>Developer • Creator • Open-Source Enthusiast</span></div></div>
          <p>Designed for curious people and built with care.</p>
          <div className="footer-links"><a href="#home">Back to top</a><a href="https://github.com/User-4945" target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a></div>
        </div>
      </footer>

      {selectedProject !== null && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelectedProject(null)}>
          <div className="project-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="icon-button modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details"><Icon name="close" /></button>
            <div className={`modal-art project-${projects[selectedProject].accent}`}><Icon name={projects[selectedProject].icon} /><span>{projects[selectedProject].code}</span></div>
            <p className="project-category">{projects[selectedProject].category}</p>
            <h2 id="project-modal-title">{projects[selectedProject].name}</h2>
            <p>{projects[selectedProject].description}</p>
            <div className="modal-tech tech-stack">
              {projects[selectedProject].technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <div className="modal-meta"><span><Icon name="check" /> Project details and public links verified</span><span>Technology labels come from the public repository language data.</span></div>
            <div className="modal-actions">
              <a className="button secondary" href={projects[selectedProject].github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> View repository</a>
              {'live' in projects[selectedProject] && projects[selectedProject].live && <a className="button primary" href={projects[selectedProject].live} target="_blank" rel="noopener noreferrer"><Icon name="web" /> Open project</a>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
