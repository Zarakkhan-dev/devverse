'use client';

import { motion, useReducedMotion } from 'framer-motion';

type Props = { variant?: 'hero' | 'compact'; label?: string; className?: string };

const HERO_IMAGE = 'https://lh3.googleusercontent.com/aida/ALJJyrAWV4R1u1prYsdQzmTQB6Q22w8rt17KJyA13QobQutulNZnjOL6cu5oyEfa2i5cjF0PobOo2PawrGy0e4E5wGUvc1Q1Dmva01OLHjGd2cYuLX6aY-BAUGPBVuoRBKk09GnuE43eHcHRya5N5_Xn5sWLyaWOv9NCHrbk0mlzmeYiqfta_4Rkq0UKc8QBOz2O4QzL_MZy8JD3Zbf7i_sz5gzBUIhhahrJ68_rVd8bvR4CxfY';

export default function ImmersiveVisual({ variant = 'hero', label = 'DEVVERSE / DIGITAL SYSTEMS', className = '' }: Props) {
  const reduceMotion = useReducedMotion();
  const float = (duration: number, distance: number, delay = 0) => reduceMotion ? {} : {
    y: [0, -distance, 0],
    transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' as const },
  };

  if (variant === 'compact') {
    return (
      <div className={'dv-scene dv-scene--compact dv-hero-installation dv-hero-installation--compact ' + className} role="img" aria-label="Devverse dimensional brand mark">
        <div className="dv-installation__orbit dv-installation__orbit--a" />
        <div className="dv-installation__orbit dv-installation__orbit--b" />
        <div className="dv-installation__plinth" />
        <div className="dv-installation__tower"><img src="/D.png" alt="Devverse" /></div>
      </div>
    );
  }

  return (
    <div className={'dv-reference-hero-visual ' + className} aria-label="Devverse glass architecture with lime orbital rings">
      <motion.img
        className="dv-reference-hero-visual__image"
        src={HERO_IMAGE}
        alt="Transparent glass architectural cube with a black D emblem, lime orbital rings and floating green spheres"
        initial={reduceMotion ? false : { opacity: 0, y: 14, scale: .985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .8, ease: 'easeOut' }}
      />
      <motion.div className="dv-reference-hero-visual__callout dv-reference-hero-visual__callout--left" animate={float(5.8, 7, .2)}>
        <div><span>Innovate</span><strong>Build<br />Scale</strong></div>
        <i aria-hidden="true"><b /><b /><b /><b /></i>
      </motion.div>
      <motion.div className="dv-reference-hero-visual__callout dv-reference-hero-visual__callout--right" animate={float(6.4, 8, .5)}>
        <span className="dv-reference-hero-visual__bolt" aria-hidden="true">ϟ</span>
        <div><span>Smart</span><strong>Digital<br />Solutions</strong></div>
      </motion.div>
      <div className="dv-reference-hero-visual__index"><strong>01</strong><span>02</span><span>03</span><span>04</span></div>
    </div>
  );
}
