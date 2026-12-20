import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between gap-6 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'glass-nav-light'
            : 'bg-transparent border border-transparent'
        }`}
      >
        <a
          href="#home"
          onClick={handleNavClick}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] rounded-lg"
          aria-label="PAK AWAN DRY CLEANS Home"
        >
          <BrandLogo inverted={!(scrolled || mobileOpen)} />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] rounded-sm py-1 ${
                scrolled
                  ? 'text-[#1D2939]/80 hover:text-[#087FF5]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(8,127,245,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#087FF5]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#087FF5] ${
              scrolled || mobileOpen
                ? 'text-[#1D2939] hover:bg-[#F5F7FA]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl glass-nav-light overflow-hidden transition-all duration-200 origin-top ${
          mobileOpen
            ? 'opacity-100 scale-y-100 max-h-[420px] py-3 px-4'
            : 'opacity-0 scale-y-95 max-h-0 pointer-events-none py-0 px-4'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
          <a
            href="#home"
            onClick={handleNavClick}
            className="px-3 py-3 text-[15px] font-medium text-[#1D2939] hover:text-[#087FF5] hover:bg-[#F5F7FA] rounded-xl transition-colors"
          >
            Home
          </a>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="px-3 py-3 text-[15px] font-medium text-[#1D2939] hover:text-[#087FF5] hover:bg-[#F5F7FA] rounded-xl transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 text-[15px] font-semibold text-white bg-[#087FF5] hover:bg-[#066AD0] rounded-xl transition-colors"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
}
