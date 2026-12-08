import React, { useState, useEffect, useRef, useCallback } from 'react';
import HangingBadge from './components/HangingBadge';
import TopRail from './components/TopRail';
import PhysicsControls from './components/PhysicsControls';
import BadgeEditorModal from './components/BadgeEditorModal';
import ProjectShowcaseVideo from './components/ProjectShowcaseVideo';
import ProjectGalleryMenu from './components/ProjectGalleryMenu';
import MobileMenu from './components/MobileMenu';
import gmailIcon from './assets/social/gmail.png';
import linkedinIcon from './assets/social/linkedin.png';
import githubIcon from './assets/social/github.png';
import { Agentation } from 'agentation';
import './App.css';

const RETURN_MANAGER_IMAGES = [
  '/projects/return-manager/Screenshot%202026-12-04%20201425.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201501.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201524.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201546.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201612.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201641.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201705.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201742.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201801.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201816.jpg',
  '/projects/return-manager/Screenshot%202026-12-04%20201834.jpg',
];

const AI_SCHOLARSHIP_IMAGES = [
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195645.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195720.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195741.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195829.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195903.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195921.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195937.jpg',
  '/projects/ai-scholarship-agent/Screenshot%202026-12-04%20195950.jpg',
];

const VALKEY_IMAGES = [
  '/projects/velkey-admin/Screenshot%202026-12-04%20202229.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202245.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202306.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202315.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202327.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202339.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202352.jpg',
  '/projects/velkey-admin/Screenshot%202026-12-04%20202401.jpg',
];

const DEFAULT_PRESETS = {
  speaker: {
    id: 'speaker',
    // Copy from the supplied Creator ID badge reference.  The card material,
    // animation, and physics remain unchanged; only its printed copy changes.
    layout: 'creator',
    title: 'CREATOR',
    subtitle: 'TECH ACCESS',
    org: '</>',
    passId: "Double Clicks for ID's Links",
    name: 'SAI PRASAD',
    company: 'Computer Science & Engineering',
    institution: 'MREM',
    role: 'Developer & AI Enthusiast',
    skills: 'FULL STACK DEVELOPMENT · ARTIFICIAL INTELLIGENCE',
    lanyardText: 'MREM  ✦',
    theme: 'obsidian',
    strapColor: '#141518',
    strapEdge: '#262931',
  },
  vip: {
    id: 'vip',
    layout: 'hackathon',
    title: 'Return Manager',
    subtitle: 'AI-Powered Returns Intelligence',
    pill: 'Hackathon Project',
    org: 'CUBE\nHACKATHON',
    duration: '24h',
    tagline: 'Build. Innovate. Ship.',
    name: 'Sai Prasad',
    institution: 'Malla Reddy Engineering\nCollege and Management Sciences',
    footerTitle: 'Cube Hackathon',
    footerYear: '2026',
    theme: 'hackathon',
    lanyardText: 'CUBE HACKATHON  ✦',
    strapColor: '#111216',
    strapEdge: '#272a32',
  },
  cyber: {
    id: 'cyber',
    layout: 'hackathon',
    icon: 'database',
    pillIcon: '🛠️',
    title: 'Modern Dashboard Project',
    subtitle: 'Giving Database Management a Modern Makeover ⚡',
    pill: 'UI & Backend Enhancement',
    org: 'VALKEY\nHACKATHON',
    duration: '24h',
    tagline: 'Build • Innovate • Grow',
    name: 'Sai Prasad',
    institution: 'UI/UX & Full Stack Lead\nValkey OSS Contributor',
    footerTitle: 'valkey.io/modern-dashboard',
    footerYear: '#VH-MD-001',
    theme: 'cyber',
    lanyardText: 'VALKEY HACKATHON  ✦',
    strapColor: '#0c141c',
    strapEdge: '#00e1d9',
  },
  titanium: {
    id: 'titanium',
    layout: 'hackathon',
    icon: 'cap',
    title: 'AI Scholarship Agent',
    subtitle: 'Education. AI. Opportunity.',
    pill: 'Scholarship Project',
    org: 'AI SCHOLARSHIP\nAGENT',
    duration: '24h',
    tagline: 'Build • Innovate • Grow',
    name: 'Sai Prasad',
    institution: 'Developer & Creator\nAI Scholarship Agent',
    footerTitle: 'ai-scholarship-agent.vercel.app',
    footerYear: 'ID #001',
    theme: 'titanium',
    lanyardText: 'AI Scholarship Agent  ✦',
    strapColor: '#1e2129',
    strapEdge: '#7a8292',
  },
};

export default function App() {
  const [activePreset, setActivePreset] = useState('speaker');
  const [badgesData, setBadgesData] = useState(DEFAULT_PRESETS);
  const [studioTheme, setStudioTheme] = useState('light'); // 'light' (reference match) | 'dark'
  const [isFlipped, setIsFlipped] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);
  const switchTimersRef = useRef([]);

  const clearSwitchTimers = useCallback(() => {
    switchTimersRef.current.forEach((id) => clearTimeout(id));
    switchTimersRef.current = [];
  }, []);

  useEffect(() => {
    let rafId;
    const revealTimer = setTimeout(() => {
      rafId = requestAnimationFrame(() => setIsRevealed(true));
    }, 600);
    const completeTimer = setTimeout(() => {
      setIsLoadingComplete(true);
    }, 1150);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(completeTimer);
      clearSwitchTimers();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [clearSwitchTimers]);

  // Physics parameters state
  const [physicsParams, setPhysicsParams] = useState({
    gravity: 0.5,
    damping: 0.990,
    stiffness: 14,
    wind: 0,
  });

  // Track viewport dimensions for responsive anchor positioning
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Compute anchor position (always single centered card)
  const anchors = [{ id: activePreset, x: dimensions.width * 0.5 }];

  // Child badge ref trigger impulses
  const impulseTriggerRef = useRef(0);
  const handleApplyImpulse = (fx = 50, fy = 0) => {
    impulseTriggerRef.current += 1;
    // Dispatch a custom event for badges to pick up
    window.dispatchEvent(new CustomEvent('badge-impulse', { detail: { fx, fy } }));
  };

  const handleSelectPreset = (presetId) => {
    if (presetId === activePreset) return;
    clearSwitchTimers();
    setIsLoadingComplete(false);
    setIsRevealed(false);

    const switchTimer = setTimeout(() => {
      setActivePreset(presetId);
      const openTimer = setTimeout(() => {
        setIsRevealed(true);
      }, 60);
      const textTimer = setTimeout(() => {
        setIsLoadingComplete(true);
      }, 610);
      switchTimersRef.current.push(openTimer, textTimer);
    }, 700);

    switchTimersRef.current.push(switchTimer);
  };

  const handleSaveBadge = (updatedBadge) => {
    setBadgesData((prev) => ({
      ...prev,
      [activePreset]: updatedBadge,
    }));
  };

  return (
    <>
      <div className={`intro-shell theme-${studioTheme}`}>
        <div className={`app-canvas theme-${studioTheme} ${isRevealed ? 'is-revealed' : ''}`}>
      {/* Mobile Menu (shown only on tablets/mobile) */}
      <MobileMenu
        activePreset={activePreset}
        onSelectPreset={handleSelectPreset}
        isMobileView={dimensions.width <= 1024}
      />

      {/* Top Extruded Aluminum Ceiling Rail & Mounts */}
      <TopRail anchors={anchors.map((a) => a.x)} />

      {/* Atmospheric Studio Lighting Background */}
      <div className="studio-background">
        <div className="studio-spotlight spotlight-main" />
        <div className="studio-spotlight spotlight-fill" />
        <div className="studio-ground-gradient" />
        <div className="studio-vignette" />
      </div>

      {/* Main Physics Simulation Stage */}
      <main className="physics-stage" id="stage">
        {activePreset === 'speaker' && (
          <>
            <section
              className={`about-me-editorial ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="About Me"
            >
              <h2 className="about-me-heading">
                Curiosity is my favourite programming language.
              </h2>
              <p className="about-me-description">
                I&apos;m <strong className="about-me-highlight">Sai Prasad</strong>, a Computer Science student at Malla Reddy Engineering College.
              </p>
              <p className="about-me-description">
                I like turning random ideas into real things. Sometimes they become applications, sometimes AI experiments, and sometimes a 2 AM debugging session.
              </p>
              <div className="about-social-row">
                <a
                  className="about-social-btn"
                  href="mailto:saiprasad.2302@gmail.com"
                  aria-label="Gmail: saiprasad.2302@gmail.com"
                  title="saiprasad.2302@gmail.com"
                >
                  <img src={gmailIcon} alt="Gmail" draggable={false} />
                </a>
              </div>
            </section>

            <section
              className={`about-me-editorial-right ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="About Me Details"
            >
              <h2 className="about-me-heading about-me-heading-right">
                A little code. A lot of curiosity.
              </h2>
              <p className="about-me-description">
                Interested in AI, full-stack development and building experiences that actually solve problems.
              </p>
              <p className="about-me-description">
                I experiment with new tools, explore unconventional ideas and believe the best way to learn something is to build it.
              </p>
              <p className="about-me-description">
                Currently learning. Constantly building. Rarely done.
              </p>
              <div className="about-social-col">
                <a
                  className="about-social-btn"
                  href="https://www.linkedin.com/in/k-saiprasad11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <img src={linkedinIcon} alt="LinkedIn" draggable={false} />
                </a>
                <a
                  className="about-social-btn"
                  href="https://github.com/ksaiprasad11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <img src={githubIcon} alt="GitHub" draggable={false} />
                </a>
              </div>
            </section>
          </>
        )}

        {activePreset === 'vip' && (
          <>
            <ProjectShowcaseVideo
              src="/projects/return-manager/return%20manager.mp4"
              label="Return Manager"
            />
            <ProjectGalleryMenu images={RETURN_MANAGER_IMAGES} />

            <section
              className={`return-story-left ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="Return Manager Team Story"
            >
              <h3 className="return-story-heading">
                Five Strangers, Five Agents, One Big Git Repository.
              </h3>
              <p className="return-story-body">
                Cube Hackathon brought together people who had never met, randomly formed teams of five, and challenged us to build production-ready products. Round 1 started with five tracks — Receiving, Prep, Pack, Return, and Recovery Manager. I picked <strong className="about-me-highlight">Return Manager</strong>, survived the first round, and made it to Round 2. The twist? Four new strangers joined me, and suddenly we weren&apos;t just building a project; we were building a team, figuring out Git workflows, resolving conflicts, raising PRs, and learning that <code>git merge</code> can sometimes test friendships faster than anything else. We didn&apos;t take home the trophy, but we definitely took home some serious experience.
              </p>
            </section>

            <section
              className={`return-story-right ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="Return Manager System Architecture"
            >
              <h3 className="return-story-heading">
                From Five Independent Agents to One Intelligent System.
              </h3>
              <p className="return-story-body">
                The goal was to bring all five independently developed agents — Receiving, Prep, Pack, Return, and Recovery Manager — together into one unified product. Each agent handled a different stage of the product lifecycle, sharing information and passing work to the next stage.
              </p>
              <p className="return-story-body">
                My focus was <strong className="about-me-highlight">Return Manager</strong>, which uses AI-powered image analysis to compare returned products against their original product and pre-shipping records. It checks product identity, missing accessories, physical condition, and damage, then generates an inspection report and recommends whether the item should be RESTOCKED, REFURBISHED, LIQUIDATED, DISPOSED of, or sent for PENDING REVIEW. The real challenge was not just making five agents work individually, but making them communicate and function as one complete system.
              </p>
              <a
                className="return-story-link"
                href="https://return-manager-saiprasad2302-7891s-projects.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Return Manager ↗
              </a>
            </section>
          </>
        )}

        {activePreset === 'titanium' && (
          <>
            <ProjectShowcaseVideo
              src="/projects/ai-scholarship-agent/Screen%20Recording%202026-12-04%20192535.mp4"
              label="AI Scholarship Agent"
            />
            <ProjectGalleryMenu images={AI_SCHOLARSHIP_IMAGES} />

            <section
              className={`return-story-left ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="AI Scholarship Agent Overview"
            >
              <h3 className="return-story-heading">
                AI Scholarship Agent – Your Personal Scholarship Assistant
              </h3>
              <p className="return-story-body">
                Finding scholarships shouldn&apos;t mean spending hours browsing endless websites and struggling with complicated eligibility requirements. <strong className="about-me-highlight">AI Scholarship Agent</strong> makes the process easier by discovering scholarship opportunities, analyzing eligibility criteria, and matching them with students&apos; academic profiles. It brings relevant scholarships, deadlines, requirements, and application details together, helping students find the right opportunities without the usual hassle.
              </p>
            </section>

            <section
              className={`return-story-right ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="How WebCMD Powers Intelligent Automation"
            >
              <h3 className="return-story-heading">
                How WebCMD Powers Intelligent Automation
              </h3>
              <p className="return-story-body">
                Powered by <strong className="about-me-highlight">WebCMD</strong>, the agent goes beyond traditional browser automation by combining intelligent website exploration with self-learning workflows. It navigates scholarship portals, understands their structure, identifies interactive elements, and learns how different application processes work. Instead of repeating the same exploration every time, WebCMD stores and reuses previously learned navigation patterns, making future interactions faster and more efficient.
              </p>

              <h3 className="return-story-heading return-story-subheading">
                From Discovery to Application
              </h3>
              <p className="return-story-body">
                Using this capability, the agent can automate repetitive tasks such as filling application forms, entering student information, navigating multiple application steps, and uploading required documents. It can also adapt when website layouts or workflows change, reducing automation failures. With a human-in-the-loop approval process, students can review their information and verify every application before final submission, keeping them in control throughout the journey.
              </p>
              <p className="return-story-body">
                <strong className="about-me-highlight">
                  Less searching. Smarter applications. More opportunities to achieve your dreams.
                </strong>
              </p>
            </section>
          </>
        )}

        {activePreset === 'cyber' && (
          <>
            <ProjectShowcaseVideo
              src="/projects/velkey-admin/WhatsApp%20Video%202026-12-04%20at%207.55.53%20PM%20(1).mp4"
              label="Valkey Modern Dashboard"
            />
            <ProjectGalleryMenu images={VALKEY_IMAGES} />

            <section
              className={`return-story-left ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="Valkey Modern Dashboard Overview"
            >
              <h3 className="return-story-heading">
                Valkey – Giving Database Management a Modern Makeover
              </h3>
              <p className="return-story-body">
                As part of a hackathon hosted by <strong className="about-me-highlight">Valkey</strong>, we were challenged to contribute to open-source projects by solving real-world problems. We chose <strong className="about-me-highlight">Modern Dashboard for Database Management</strong>, an opportunity to improve how developers interact with Valkey through a web-based interface. Instead of building something from scratch, we jumped into an existing open-source project, explored its architecture, understood its functionality, and identified areas where we could make a meaningful difference. Our mission was simple: make database management feel less like a complicated control room and more like a smooth, modern experience.
              </p>
            </section>

            <section
              className={`return-story-right ${isLoadingComplete ? 'is-visible' : ''}`}
              aria-label="Valkey UI and Backend Improvements"
            >
              <h3 className="return-story-heading">
                A Fresh Look, A Better Experience
              </h3>
              <p className="return-story-body">
                We focused on transforming the existing dashboard UI into a cleaner, more modern, and intuitive interface. We reworked the visual design, improved layouts, refined components, and made navigation more user-friendly. The idea was to give developers a dashboard that feels easy to explore without compromising its purpose. After all, managing databases is already complicated enough – the interface doesn&apos;t have to be!
              </p>

              <h3 className="return-story-heading return-story-subheading">
                Beyond Design – Improving the Backend
              </h3>
              <p className="return-story-body">
                We didn&apos;t stop at making things look good. Along with the UI improvements, we worked on enhancing existing backend functionality and refining certain operations to make the application more effective. Working with an established open-source codebase also gave us valuable experience in understanding existing architectures, collaborating on real-world code, and making improvements without disrupting existing functionality. It was more than just a hackathon project – it was an opportunity to learn how meaningful open-source contributions happen.
              </p>
              <p className="return-story-body">
                <strong className="about-me-highlight">
                  Open source spirit. Modern design. Better database management. ⚡
                </strong>
              </p>
            </section>
          </>
        )}

        {anchors.map((anchor) => {
          const badgeConfig = badgesData[anchor.id] || badgesData.speaker;
          return (
            <div key={anchor.id} className="hanging-badge-wrapper">
              <HangingBadge
                badge={badgeConfig}
                anchorX={anchor.x}
                anchorY={24}
                cardWidth={dimensions.width <= 430 ? 210 : 234}
                cardHeight={dimensions.width <= 430 ? 335 : 368}
                physicsParams={physicsParams}
                isFlipped={isFlipped}
                onToggleFlip={() => setIsFlipped((prev) => !prev)}
              />
            </div>
          );
        })}
      </main>

      {/* Floating Interactive Physics Controls */}
      <PhysicsControls
        activePreset={activePreset}
        onSelectPreset={handleSelectPreset}
        studioTheme={studioTheme}
        onToggleTheme={() => setStudioTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        physicsParams={physicsParams}
        onChangePhysics={setPhysicsParams}
        onApplyImpulse={handleApplyImpulse}
        onToggleFlip={() => setIsFlipped((prev) => !prev)}
        isFlipped={isFlipped}
        onOpenEditor={() => setIsEditorOpen(true)}
        isMobileView={dimensions.width <= 1024}
      />

      {/* Customization Modal */}
      <BadgeEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        currentBadge={badgesData[activePreset] || badgesData.speaker}
        onSave={handleSaveBadge}
      />
        </div>
      </div>
      {import.meta.env.DEV && <Agentation />}
    </>
  );
}
