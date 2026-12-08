'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/track';

/** Captures UTM / gclid / fbclid on landing and keeps the mobile bar hidden until the hero CTA scrolls away. */
export default function ClientInit() {
  useEffect(() => {
    captureAttribution();
    const hero = document.getElementById('hero-cta');
    if (!hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      document.body.classList.toggle('show-sticky', !e.isIntersecting);
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return null;
}
