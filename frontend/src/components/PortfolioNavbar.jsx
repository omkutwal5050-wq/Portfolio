import { useState } from 'react';

export default function PortfolioNavbar({ brand, navigation, email, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="portfolio-nav">
      <a className="brand-mark" href="#home" aria-label={`${brand}, home`}>
        <span className="brand-monogram">O<span>.</span></span>
        <span>{brand}</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {navigation.map((item) => (
          <a href={item.href} key={item.href}>{item.label}</a>
        ))}
      </nav>
      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          onClick={onToggleTheme}
        >
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        </button>
        <span className="availability-status" role="status" aria-label="Currently Available" title="Currently Available">
          <span className="availability-dot" aria-hidden="true" />
          <span className="availability-label">Currently Available</span>
        </span>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
          <a href={`mailto:${email}`} onClick={closeMenu}>Hire me ↗</a>
        </nav>
      )}
    </header>
  );
}
