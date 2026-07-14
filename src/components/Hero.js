'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Button from './Button';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const ROLES = [
  'Full Stack Developer',
  'GenAI Enthusiast',
  'AI/ML Practitioner',
  'Open Source Contributor',
  'Data Science Enthusiast',
  'Curious Learner',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping]       = useState(true);

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800); // pause at full word
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      

      {/* Background glows */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full" />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-4">

        {/* Profile image */}
        <div className="relative inline-block animate-float">
          <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full scale-110" />
          <Image
            src="/author/profile.png"
            alt="Rajat Ray"
            width={140}
            height={140}
            priority
            className="relative w-48 h-48 rounded-full object-cover border-4 border-blue-500 shadow-lg shadow-blue-500/30"
          />
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-4xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
          Hi, I&apos;m <span className="text-blue-500">Rajat Ray</span>
        </h1>

        {/* Typewriter subtitle */}
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 h-7 flex items-center justify-center gap-1">
          <span>{displayed}</span>
          <span className="inline-block w-0.5 h-5 bg-blue-500 animate-pulse" />
        </p>

        {/* Description */}
        <p className="text-base max-w-xl mx-auto leading-relaxed text-gray-500 dark:text-gray-400">
          Building modern,AI-enabled Fullstack applications using React,
          Next.js and Django having GenAI expertise. Passionate about Code efficiency, AI/ML, and turning
          ideas into real products.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Button href="#projects">View Projects</Button>
          <Button href="#contact" variant="secondary">Get In Touch</Button>
          <Button href="/author/Rajat_Ray_2026.pdf" variant="secondary" target="_blank" rel="noopener noreferrer">
            Download Resume
          </Button>
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-6 text-2xl text-gray-700 dark:text-gray-300">
          <a href="https://github.com/rayrajat" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-blue-500 transition">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/rajat-ray-5952b1389/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-500 transition">
            <FaLinkedin />
          </a>
          <a href="mailto:rudrika.812@gmail.com" aria-label="Email" className="hover:text-blue-500 transition">
            <FaEnvelope />
          </a>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-blue-500 text-2xl">
        ↓
      </div>
    </section>
  );
}