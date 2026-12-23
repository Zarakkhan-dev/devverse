'use client';

import { useEffect } from 'react';

const PARALLAX_RANGE = 240;
const REVEAL_SELECTOR = '[data-dvx-reveal]';
const PARALLAX_SELECTOR = '[data-dvx-parallax]';
const TILT_SELECTOR = '[data-dvx-tilt]';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function ScrollFX() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>(PARALLAX_SELECTOR));
    const tiltEls = Array.from(document.querySelectorAll<HTMLElement>(TILT_SELECTOR));

    let revealObserver: IntersectionObserver | null = null;

    if (reduceMotion.matches) {
      reveals.forEach((el) => el.classList.add('is-inview'));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-inview');
            revealObserver?.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      );
      reveals.forEach((el) => revealObserver?.observe(el));
    }

    let parallaxFrame = 0;
    const updateParallax = () => {
      parallaxFrame = 0;
      if (reduceMotion.matches) return;
      const viewportHeight = window.innerHeight || 1;
      parallaxEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -viewportHeight || rect.top > viewportHeight * 2) return;
        const speed = Number.parseFloat(el.dataset.dvxParallax || '0.2');
        const max = Number.parseFloat(el.dataset.dvxParallaxMax || '60');
        const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
        const shift = clamp(-progress * speed * PARALLAX_RANGE, -max, max);
        el.style.setProperty('--dvx-shift', `${shift.toFixed(2)}px`);
      });
    };
    const requestParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', requestParallax, { passive: true });
    window.addEventListener('resize', requestParallax);
    requestParallax();

    const tiltCleanups: Array<() => void> = [];
    if (!reduceMotion.matches) {
      tiltEls.forEach((el) => {
        const maxDeg = Number.parseFloat(el.dataset.dvxTilt || '8');
        const reset = () => {
          el.classList.remove('is-tilting');
          el.style.setProperty('--dvx-tilt-x', '0deg');
          el.style.setProperty('--dvx-tilt-y', '0deg');
          el.style.removeProperty('--dvx-mx');
          el.style.removeProperty('--dvx-my');
        };
        const onMove = (event: PointerEvent) => {
          if (event.pointerType === 'touch') return;
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
          const ny = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
          el.style.setProperty('--dvx-tilt-x', `${(-ny * 2 * maxDeg).toFixed(2)}deg`);
          el.style.setProperty('--dvx-tilt-y', `${(nx * 2 * maxDeg).toFixed(2)}deg`);
          el.style.setProperty('--dvx-mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
          el.style.setProperty('--dvx-my', `${((ny + 0.5) * 100).toFixed(1)}%`);
          el.classList.add('is-tilting');
        };
        const onLeave = () => reset();

        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        el.addEventListener('pointercancel', onLeave);
        tiltCleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
          el.removeEventListener('pointercancel', onLeave);
          reset();
        });
      });
    }

    return () => {
      revealObserver?.disconnect();
      cancelAnimationFrame(parallaxFrame);
      window.removeEventListener('scroll', requestParallax);
      window.removeEventListener('resize', requestParallax);
      tiltCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
