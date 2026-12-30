'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import Image from 'next/image';

type NavLink = { href: string; label: string };

// Add a new product group here and it appears in both menus.
const productGroups = [
  {
    href: '/kojicid',
    label: 'Kojicid',
    note: 'Kojic acid skincare',
    image: '/images/kojicid/kojicid-facewash-tube.webp',
    width: 702,
    height: 1859,
    tint: 'kojicid',
  },
  {
    href: '/hairoshine',
    label: 'HairOShine',
    note: 'Shampoo, hair oils and tablets',
    image: '/images/hairoshine/hairoshine-shampoo.webp',
    width: 879,
    height: 1628,
    tint: 'hairoshine',
  },
  {
    href: '/face-wash',
    label: 'Face Wash',
    note: 'Vitamin C, charcoal and kojic acid',
    image: '/images/face-wash/fresh-o-lite-vitamin-c-face-wash.webp',
    width: 713,
    height: 1935,
    tint: 'facewash',
  },
];

const linksBefore: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/product-catalogue', label: 'Medicines' },
  { href: '/products', label: 'Skincare' },
];

const linksAfter: NavLink[] = [
  { href: '/about', label: 'About' },
  { href: '/quality', label: 'Quality' },
  { href: '/strengths', label: 'Capabilities' },
  { href: '/blog', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const groupsRef = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const inGroup = productGroups.some(g => pathname === g.href);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setGroupsOpen(false);
  }, [pathname]);

  // Close the Product Groups panel on Escape or a click elsewhere.
  useEffect(() => {
    if (!groupsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGroupsOpen(false);
        groupsRef.current?.querySelector('button')?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!groupsRef.current?.contains(e.target as Node)) setGroupsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [groupsOpen]);

  const desktopLink = (link: NavLink) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
      >
        {link.label}
      </Link>
    </li>
  );

  const mobileLink = (link: NavLink) => (
    <li key={link.href}>
      <Link
        href={link.href}
        className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileActive : ''}`}
      >
        {link.label}
      </Link>
    </li>
  );

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="Lucid Pharmatech LLP - Home">
          <Image src="/favicon.ico" alt="Lucid Pharmatech Logo" width={32} height={32} className={styles.logoMark} />
          <span className={styles.logoText}>
            <span className={styles.logoMain}>Lucid</span>
            <span className={styles.logoSub}>Pharmatech LLP</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {linksBefore.map(desktopLink)}
            <li
              ref={groupsRef}
              className={styles.groups}
              onPointerEnter={e => e.pointerType === 'mouse' && setGroupsOpen(true)}
              onPointerLeave={e => e.pointerType === 'mouse' && setGroupsOpen(false)}
            >
              <button
                type="button"
                className={`${styles.navLink} ${styles.groupsButton} ${inGroup ? styles.active : ''}`}
                aria-expanded={groupsOpen}
                aria-controls="product-groups"
                onClick={e => {
                  // A mouse has already opened the panel by hovering.
                  if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') setGroupsOpen(true);
                  else setGroupsOpen(v => !v);
                }}
              >
                Product Groups
              </button>
              <div
                id="product-groups"
                className={`${styles.panel} ${groupsOpen ? styles.panelOpen : ''}`}
              >
                {productGroups.map(g => (
                  <Link
                    key={g.href}
                    href={g.href}
                    className={styles.groupCard}
                    data-tint={g.tint}
                    onClick={() => setGroupsOpen(false)}
                  >
                    <Image src={g.image} alt="" width={g.width} height={g.height} sizes="90px" />
                    <span>
                      <strong>{g.label}</strong>
                      {g.note}
                    </span>
                  </Link>
                ))}
              </div>
            </li>
            {linksAfter.map(desktopLink)}
          </ul>
        </nav>

        {/* CTA */}
        <div className={styles.actions}>
          <Link href="/product-catalogue" className={styles.cta}>
            Explore Medicines
          </Link>

          {/* Mobile toggle */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(v => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className={styles.mobileList}>
            {linksBefore.map(mobileLink)}
            <li>
              <span className={styles.mobileGroupTitle}>Product Groups</span>
              <ul className={styles.mobileGroup}>{productGroups.map(mobileLink)}</ul>
            </li>
            {linksAfter.map(mobileLink)}
          </ul>
        </nav>
      </div>
    </header>
  );
}
