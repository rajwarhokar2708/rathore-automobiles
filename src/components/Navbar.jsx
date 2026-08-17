import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu, X, Wrench, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollY = window.pageYOffset;
      
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 130;
        const sectionId = current.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen(prev => !prev);
    document.body.style.overflow = !isDrawerOpen ? 'hidden' : '';
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    document.body.style.overflow = '';
  };

  const navLinks = [
    { href: '#services', label: 'Services', id: 'services' },
    { href: '#estimator', label: 'Estimator', id: 'estimator' },
    { href: '#showcase', label: 'Showcase', id: 'showcase' },
    { href: '#why', label: 'Why Us', id: 'why' },
    { href: '#process', label: 'Process', id: 'process' },
    { href: '#reviews', label: 'Reviews', id: 'reviews' },
    { href: '#faq', label: 'FAQ', id: 'faq' },
    { href: '#contact', label: 'Contact', id: 'contact' }
  ];

  return (
    <>
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(20, 20, 19, 0.95)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--line)',
        transition: 'var(--transition)'
      }}>
        <div className="wrap" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 24px'
        }}>
          <a href="#" className="brand" style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: '1.35rem',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Wrench size={24} color="var(--orange)" />
            RATHORE <span style={{ color: 'var(--orange)' }}>AUTOMOBILES</span>
          </a>

          <nav className="nav-links" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            fontSize: '0.88rem',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.06em'
          }}>
            {navLinks.map(link => (
              <a
                key={link.id}
                href={link.href}
                className={activeSection === link.id ? 'active' : ''}
                style={{
                  color: activeSection === link.id ? 'var(--orange)' : 'var(--off-white)',
                  opacity: activeSection === link.id ? 1 : 0.8,
                  transition: 'var(--transition)',
                  position: 'relative',
                  padding: '6px 0'
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Instagram Quick Link */}
            <a
              href={CONTACT_INFO.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Page"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line)',
                color: 'var(--off-white)',
                transition: 'var(--transition)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#e1306c';
                e.currentTarget.style.color = '#e1306c';
                e.currentTarget.style.background = 'rgba(225, 48, 108, 0.1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--line)';
                e.currentTarget.style.color = 'var(--off-white)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <Instagram size={18} />
            </a>

            <a
              href={`tel:${CONTACT_INFO.phoneTel}`}
              className="nav-phone"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--off-white)',
                padding: '8px 14px',
                border: '1px solid var(--line)',
                borderRadius: 'var(--radius)',
                transition: 'var(--transition)'
              }}
            >
              <Phone size={15} color="var(--orange)" />
              {CONTACT_INFO.phoneDisplay}
            </a>

            <a
              href="#booking"
              className="nav-cta"
              style={{
                background: 'var(--orange)',
                color: '#fff',
                padding: '9px 20px',
                fontWeight: 600,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                borderRadius: 'var(--radius)',
                transition: 'var(--transition)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Book Service
            </a>

            <button
              onClick={toggleDrawer}
              aria-label="Toggle Navigation Menu"
              className="menu-toggle-btn"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--off-white)',
                cursor: 'pointer',
                padding: '6px',
                display: 'none'
              }}
            >
              {isDrawerOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop blur overlay for mobile */}
      <div
        onClick={closeDrawer}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(4px)',
          zIndex: 102,
          opacity: isDrawerOpen ? 1 : 0,
          pointerEvents: isDrawerOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Slide-out Mobile Drawer */}
      <aside
        style={{
          position: 'fixed',
          top: 0,
          right: isDrawerOpen ? 0 : '-100%',
          width: '82%',
          maxWidth: '340px',
          height: '100vh',
          background: 'var(--charcoal-light)',
          borderLeft: '1px solid var(--line)',
          zIndex: 105,
          padding: '90px 28px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'right 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {navLinks.map(link => (
            <a
              key={link.id}
              href={link.href}
              onClick={closeDrawer}
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '1.3rem',
                textTransform: 'uppercase',
                color: 'var(--off-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '10px',
                borderBottom: '1px solid var(--line)',
                transition: 'color 0.2s ease'
              }}
            >
              <span>{link.label}</span>
              <ArrowRight size={18} color="var(--orange)" />
            </a>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <a
            href={CONTACT_INFO.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{
              justifyContent: 'center',
              borderColor: 'rgba(225, 48, 108, 0.3)',
              color: '#f472b6'
            }}
          >
            <Instagram size={16} />
            Instagram {CONTACT_INFO.instagramHandle}
          </a>

          <a
            href={`tel:${CONTACT_INFO.phoneTel}`}
            className="btn-secondary"
            style={{ justifyContent: 'center' }}
          >
            <Phone size={16} />
            Call ({CONTACT_INFO.phoneDisplay})
          </a>

          <a
            href="#booking"
            onClick={closeDrawer}
            className="btn-primary"
            style={{ justifyContent: 'center' }}
          >
            Book Appointment
          </a>
        </div>
      </aside>

      <style>{`
        @media (max-width: 960px) {
          .nav-links, .nav-phone { display: none !important; }
          .menu-toggle-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
