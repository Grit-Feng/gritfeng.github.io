import { useState } from 'react';

const navLinks = [
  { label: '首页', href: '#home', tab: null },
  { label: '关于我', href: '#tabs', tab: 'about' },
  { label: '作品集', href: '#tabs', tab: 'portfolio' },
  { label: '联系我', href: '#tabs', tab: 'contact', isButton: true },
];

const Navbar = ({ onTabSwitch }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (link.tab) {
      onTabSwitch(link.tab);
    }
    const target = document.querySelector(link.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-4 right-4 z-50 rounded-full border border-outline-variant bg-surface/70 backdrop-blur-md px-6 py-3 flex items-center gap-8 shadow-sm font-['PingFang_SC',sans-serif] font-normal">
      <nav className="hidden md:flex items-center gap-6 text-body-md">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link)}
            className={
              link.isButton
                ? 'bg-primary text-on-primary px-6 py-2 rounded-full text-label-md hover:scale-105 active:scale-95 transition-transform duration-300 shadow-sm hover:shadow-md'
                : 'text-on-surface-variant transition-all duration-300 hover:text-primary hover:bg-primary-container/10 px-3 py-1 rounded-full'
            }
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-on-surface-variant"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute top-full right-0 mt-3 bg-surface/95 backdrop-blur-md border border-outline-variant rounded-[2rem] shadow-lg p-6 flex flex-col gap-4 min-w-[200px] font-['PingFang_SC',sans-serif] font-normal">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={
                link.isButton
                  ? 'inline-flex items-center justify-center bg-primary text-on-primary px-6 py-2 rounded-full text-label-md hover:scale-105 active:scale-95 transition-transform duration-300'
                  : 'text-on-surface-variant hover:text-primary transition-colors'
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
