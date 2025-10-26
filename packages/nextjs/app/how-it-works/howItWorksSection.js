'use client';

import { useEffect } from 'react';

export default function HowItWorksSection() {
  useEffect(() => {
    let sections = document.querySelectorAll('.section');
    let current = 0;
    let isScrolling = false;

    function showSection(index) {
      sections.forEach((sec, i) => sec.classList.toggle('active', i === index));
      current = index;
    }

    function scrollSection(delta) {
      if(isScrolling) return;
      isScrolling = true;
      if(delta > 0) {
        current = (current + 1) % sections.length;
      } else {
        current = (current - 1 + sections.length) % sections.length;
      }
      showSection(current);
      setTimeout(() => isScrolling = false, 600);
    }

    const handleWheel = (e) => scrollSection(e.deltaY);
    window.addEventListener('wheel', handleWheel);

    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  return null;
}