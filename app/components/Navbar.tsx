'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Projects', '/projects'],
  ['Equipment', '/equipment'],
  ['Why Us', '/#why-us'],
  ['Contact', '/contact'],
];

export function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const handleScroll = () => setCompact(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 1050) setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-nav fixed inset-x-0 top-0 z-50 transition-all duration-500 ${compact || open ? 'nav-compact' : ''}`}>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="Forge Infrastructure home" onClick={closeMenu}>
          <span className="brand-mark"><i /></span>
          <span>FORGE<span>°</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="button button-primary nav-cta">Start a project <span>↗</span></Link>
        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen(current => !current)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls={menuId}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <button className={`menu-backdrop ${open ? 'is-open' : ''}`} type="button" aria-label="Close navigation menu" onClick={closeMenu} tabIndex={open ? 0 : -1} />
      <nav id={menuId} className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!open}>
        {links.map(([label, href], index) => (
          <Link key={label} href={href} onClick={closeMenu} tabIndex={open ? 0 : -1}>
            <span>0{index + 1}</span>{label}
          </Link>
        ))}
        <Link href="/contact" className="mobile-project-cta" onClick={closeMenu} tabIndex={open ? 0 : -1}>Start a project <span>↗</span></Link>
      </nav>
    </header>
  );
}
