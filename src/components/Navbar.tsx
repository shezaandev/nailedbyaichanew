import { useState, useEffect } from "react";
import { Menu, X, Instagram } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onBookClick: () => void;
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return isMobile;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'meet-aicha', 
      'services',
      'style-finder',
      'gallery',
      'policies',
      'care-guide',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const navbarHeight = 70;
        const elementTop = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementTop - navbarHeight,
          behavior: 'smooth',
        });
      }
    }, 300); // 300ms delay lets the drawer close animation finish before scrolling
  };

  const desktopLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Meet Aicha", id: "meet-aicha" },
    { name: "Gallery", id: "gallery" },
    { name: "Style Finder", id: "style-finder" },
    { name: "Policies", id: "policies" },
    { name: "Care Guide", id: "care-guide" },
  ];

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backdropFilter: 'blur(12px)',
        background: 'rgba(249, 238, 240, 0.92)',
        borderBottom: '1px solid #EDD9DC',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        justifyContent: 'space-between',
      }}>
        {/* Left Logo - clickable, scrolls to top/home */}
        <div
          onClick={() => scrollToSection('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <img
            src="/images/logo.jpg"
            alt="Nailed by Aicha logo"
            style={{
              width: '36px',
              height: '36px',
              objectFit: 'cover',
              borderRadius: '8px',
              border: '1px solid #EDD9DC',
            }}
          />
          <span style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '18px',
            color: '#2C2020',
            fontWeight: '600',
          }}>
            Nailed by Aicha
          </span>
        </div>

        {/* Desktop Nav and CTA */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
            {/* Desktop nav links */}
            <nav style={{ display: 'flex', gap: '24px' }}>
              {desktopLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    style={{
                      color: isActive ? '#9B4F5A' : '#2C2020',
                      fontWeight: isActive ? '600' : '400',
                      borderBottom: isActive ? '2px solid #C9848D' : '2px solid transparent',
                      paddingBottom: '2px',
                      transition: 'all 0.2s ease',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontFamily: 'DM Sans, sans-serif',
                    }}
                  >
                    {link.name}
                  </button>
                );
              })}
            </nav>

            {/* Right CTAs */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <a
                href="https://www.instagram.com/nailedbyaicha_"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#9B4F5A',
                  transition: 'color 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px',
                }}
                aria-label="Visit Aicha on Instagram"
              >
                {/* Instagram Icon */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>

              <button
                onClick={onBookClick}
                style={{
                  background: '#9B4F5A',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50px',
                  padding: '10px 20px',
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease',
                }}
              >
                Let's create something beautiful &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Mobile Hamburger menu */}
        {isMobile && (
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              zIndex: 1001,
            }}
            aria-label="Toggle menu"
          >
            {/* Animated hamburger to X */}
            <span style={{
              display: 'block',
              width: '22px',
              height: '2px',
              background: '#9B4F5A',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: mobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
            }} />
            <span style={{
              display: 'block',
              width: '22px',
              height: '2px',
              background: '#9B4F5A',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              opacity: mobileMenuOpen ? 0 : 1,
            }} />
            <span style={{
              display: 'block',
              width: '22px',
              height: '2px',
              background: '#9B4F5A',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: mobileMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
            }} />
          </button>
        )}
      </header>

      {/* MOBILE MENU OVERLAY — blocks clicks on page behind */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(44, 32, 32, 0.3)',
            zIndex: 998,
          }}
        />
      )}

      {/* MOBILE DRAWER PANEL */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          background: '#FDF7F4',
          zIndex: 999,
          padding: '80px 32px 40px 32px',
          boxShadow: '0 8px 40px rgba(155,79,90,0.15)',
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0px',
        }}
      >
        {/* NAV LINKS */}
        {[
          { label: 'Home', id: 'home' },
          { label: 'Services', id: 'services' },
          { label: 'Meet Aicha', id: 'meet-aicha' },
          { label: 'Gallery', id: 'gallery' },
          { label: 'Style Finder', id: 'style-finder' },
          { label: 'Policies', id: 'policies' },
          { label: 'Care Guide', id: 'care-guide' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              scrollToSection(item.id);
            }}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: '1px solid #EDD9DC',
              padding: '18px 0',
              textAlign: 'left',
              fontFamily: 'Playfair Display, serif',
              fontSize: '22px',
              color: activeSection === item.id ? '#9B4F5A' : '#2C2020',
              fontWeight: activeSection === item.id ? '600' : '400',
              cursor: 'pointer',
              width: '100%',
              transition: 'color 0.2s ease',
            }}
          >
            {item.label}
          </button>
        ))}

        {/* INSTAGRAM LINK */}
        <a
          href="https://www.instagram.com/nailedbyaicha_"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '24px',
            color: '#9B4F5A',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
            textDecoration: 'none',
          }}
        >
          {/* Instagram SVG icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9B4F5A" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="#9B4F5A" stroke="none"/>
          </svg>
          @nailedbyaicha_
        </a>

        {/* BOOK NOW BUTTON */}
        <button
          onClick={() => {
            onBookClick();
            setMobileMenuOpen(false);
          }}
          style={{
            marginTop: '20px',
            background: '#9B4F5A',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            padding: '16px 24px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            width: '100%',
            transition: 'background 0.2s ease',
          }}
        >
          LET'S CREATE SOMETHING BEAUTIFUL &rarr;
        </button>
      </div>
    </>
  );
}
