'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { href: '#home',     label: 'Home'     },
  { href: '#about',    label: 'About'    },
  { href: '#experience', label: 'Experience' },
  { href: '#skills',   label: 'Skills'   },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certifications' },
  { href: '#contact',  label: 'Contact'  },
];

export default function Navbar() {
  const [isOpen, setIsOpen]       = useState(false);
  const [active, setActive]       = useState('#home');

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = NAV_LINKS.map(({ href }) => {
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(href); },
        {  threshold: 0.1 }
      );
      observer.observe(el);
      return observer;
    }).filter(Boolean);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const close = () => setIsOpen(false);

  const linkClasses = (href) =>
    `transition-colors duration-200 ${
      active === href
        ? 'text-blue-500 dark:text-blue-400 font-medium'
        : 'text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400'
    }`;

  return (
    <nav className="fixed top-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="w-full px-6 py-1 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/author/profile.png"
            alt="RK profile picture"
            width={44}
            height={44}
            className="rounded-full object-cover"
          />
          <span className="text-2xl font-bold text-slate-900 dark:text-white">
            RK
          </span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className={linkClasses(href)}>
              {label}
            </a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen((o) => !o)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="text-gray-700 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
          >
            <span className="text-2xl leading-none">{isOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu — animated slide down */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col py-4 px-6 gap-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={close}
              className={linkClasses(href)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
