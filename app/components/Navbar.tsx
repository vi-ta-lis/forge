'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';

const links = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Projects', '/projects'], ['Equipment', '/equipment'],
  ['Why Us', '/#why-us'], ['Contact', '/contact'],
];

export function Navbar() {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const handleScroll = () => setCompact(window.scrollY > 40);
    const readyFrame = window.requestAnimationFrame(() => {
      setMounted(true);
      handleScroll();
    });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(readyFrame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    const closeOnDesktop = () => window.innerWidth > 1050 && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const mobileLayer = (
    <div className={`mobile-menu-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button className="menu-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMenu} tabIndex={open ? 0 : -1} />
      <nav id={menuId} className="mobile-nav" aria-label="Mobile navigation">
        <div className="mobile-menu-label"><span>Navigation</span><span>FORGE / 2026</span></div>
        {links.map(([label, href], index) => (
          <Link key={label} href={href} onClick={closeMenu} tabIndex={open ? 0 : -1}>
            <span>0{index + 1}</span>{label}
          </Link>
        ))}
        <Link href="/contact" className="mobile-project-cta" onClick={closeMenu} tabIndex={open ? 0 : -1}>
          Start a project <span>↗</span>
        </Link>
      </nav>
    </div>
  );

  return (
    <>
      <header className={`site-nav ${compact ? 'nav-compact' : ''}`}>
        <div className="nav-shell">
          <Link href="/" className="brand" aria-label="Forge Infrastructure home" onClick={closeMenu}>
            <span className="brand-mark"><i /></span><span>FORGE<span>°</span></span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
          </nav>
          <Link href="/contact" className="button button-primary nav-cta">Start a project <span>↗</span></Link>
        </div>
      </header>
      <button
        type="button"
        className="menu-button fixed-menu-button"
        onClick={() => setOpen(value => !value)}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls={menuId}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {mounted && createPortal(mobileLayer, document.body)}
    </>
  );
}
