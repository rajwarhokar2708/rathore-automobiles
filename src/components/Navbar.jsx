import React, { useState, useEffect, useCallback } from 'react';
import { Phone, ArrowRight, Menu, X, Wrench, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

const NAV_LINKS = [
  { href: '#services', label: 'Services', id: 'services' },
  { href: '#estimator', label: 'Estimator', id: 'estimator' },
  { href: '#showcase', label: 'Showcase', id: 'showcase' },
  { href: '#why', label: 'Why Us', id: 'why' },
  { href: '#process', label: 'Process', id: 'process' },
  { href: '#reviews', label: 'Reviews', id: 'reviews' },
  { href: '#faq', label: 'FAQ', id: 'faq' },
  { href: '#contact', label: 'Contact', id: 'contact' }
];

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen(prev => !prev);
  };

  // Sync body scroll lock cleanly with drawer state
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  // Close drawer on Escape key or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        closeDrawer();
      }
    };
      const handleResize = () => {
      if (window.innerWidth > 1160 && isDrawerOpen) {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDrawerOpen, closeDrawer]);

  // Track scroll progress, sticky elevation, and active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0);

      const sections = Array.from(document.querySelectorAll('section[id]'));
      let currentActive = '';
      let bestDist = Infinity;
      sections.forEach(current => {
        const rect = current.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 140) {
          const dist = Math.abs(rect.top - 80);
          if (dist < bestDist) {
            bestDist = dist;
            currentActive = current.getAttribute('id');
          }
        }
      });
      if (currentActive === 'booking') currentActive = 'contact';
      if (currentActive) setActiveSection(currentActive);
      else if (scrollY < 200) setActiveSection('');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#" className="brand-logo" aria-label="Rathore Automobiles Home">
            <span className="brand-icon-wrap">
              <Wrench size={19} />
            </span>
            <span>
              RATHORE <span style={{ color: 'var(--coral)' }}>AUTOMOBILES</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_LINKS.map(link => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href={CONTACT_INFO.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Page"
              className="nav-icon-btn nav-ig-desktop"
            >
              <Instagram size={17} />
            </a>

            <a
              href={`tel:${CONTACT_INFO.phoneTel}`}
              className="nav-phone"
              aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
            >
              <Phone size={15} color="var(--coral)" />
              <span className="nav-phone-text">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a href="#booking" className="btn-primary nav-cta">
              Book Service
            </a>

            <button
              type="button"
              onClick={toggleDrawer}
              aria-label={isDrawerOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={isDrawerOpen}
              aria-controls="mobile-nav-drawer"
              className="menu-toggle-btn"
            >
              {isDrawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Animated Coral Reading Progress Indicator */}
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      {/* Backdrop blur overlay for mobile */}
      <div
        className={`drawer-backdrop ${isDrawerOpen ? 'open' : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Slide-out Mobile Drawer */}
      <aside
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        aria-hidden={!isDrawerOpen}
        className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`}
      >
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '18px',
            borderBottom: '1px solid var(--line-on-dark)',
            marginBottom: '12px'
          }}>
            <span style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: '1.15rem',
              fontWeight: 700,
              letterSpacing: '0.04em'
            }}>
              RATHORE <span style={{ color: 'var(--coral)' }}>AUTOMOBILES</span>
            </span>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close Navigation Menu"
              className="nav-icon-btn"
            >
              <X size={20} />
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column' }}>
            {NAV_LINKS.map(link => (
              <a
                key={link.id}
                href={link.href}
                onClick={closeDrawer}
                className={`drawer-link ${activeSection === link.id ? 'active' : ''}`}
              >
                <span>{link.label}</span>
                <ArrowRight size={17} color="var(--coral)" />
              </a>
            ))}
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingTop: '12px' }}>
          <a
            href={CONTACT_INFO.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-on-dark"
            style={{ width: '100%' }}
          >
            <Instagram size={16} />
            {CONTACT_INFO.instagramHandle}
          </a>

          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="btn-secondary-on-dark"
            style={{ width: '100%' }}
          >
            <Phone size={16} color="var(--coral)" />
            Call {CONTACT_INFO.phoneDisplay}
          </a>

          <a
            href="#booking"
            onClick={closeDrawer}
            className="btn-primary"
            style={{ width: '100%' }}
          >
            Book Appointment
          </a>
        </div>
      </aside>
    </>
  );
}
