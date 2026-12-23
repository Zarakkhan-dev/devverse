'use client';

import { motion, useReducedMotion } from 'framer-motion';

type Props = { variant?: 'hero' | 'compact'; label?: string; className?: string };

export default function ImmersiveVisual({ variant = 'hero', label = 'DEVVERSE / DIGITAL SYSTEMS', className = '' }: Props) {
  const reduceMotion = useReducedMotion();
  const floating = (duration: number, distance: number, delay = 0) => reduceMotion ? {} : {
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
    <div className={'dv-scene dv-hero-installation ' + className} role="img" aria-label="Three-dimensional Devverse glass architecture with orbital lime accents">
      <div className="dv-installation__ambient" />
      <div className="dv-installation__floor-ring dv-installation__floor-ring--outer" />
      <div className="dv-installation__floor-ring dv-installation__floor-ring--inner" />
      <motion.div className="dv-installation__orbit dv-installation__orbit--a" animate={reduceMotion ? undefined : { rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="dv-installation__orbit dv-installation__orbit--b" animate={reduceMotion ? undefined : { rotate: -360 }} transition={{ duration: 54, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="dv-installation__orb dv-installation__orb--green" animate={floating(5.4, 12)} />
      <motion.div className="dv-installation__orb dv-installation__orb--dark" animate={floating(6.2, 9, .4)} />
      <motion.div className="dv-installation__orb dv-installation__orb--small" animate={floating(4.8, 7, .8)} />
      <div className="dv-installation__architecture">
        <div className="dv-installation__glass installation-glass--back" />
        <div className="dv-installation__pillar installation-pillar--left" />
        <div className="dv-installation__pillar installation-pillar--right" />
        <div className="dv-installation__glass installation-glass--side" />
        <div className="dv-installation__glass installation-glass--front" />
        <div className="dv-installation__brand-cube">
          <div className="dv-installation__cube-face"><img src="/D.png" alt="Devverse D logo" /></div>
          <span className="dv-installation__cube-caption">ENGINEERED<br />TO MOVE</span>
        </div>
        <div className="dv-installation__glass installation-glass--top" />
        <div className="dv-installation__base" />
      </div>
      <motion.div className="dv-installation__info dv-installation__info--left" animate={floating(5.8, 8, .2)}>
        <span>INNOVATE</span><strong>Build<br />Scale</strong><i className="dv-installation__bars"><b /><b /><b /><b /></i>
      </motion.div>
      <motion.div className="dv-installation__info dv-installation__info--right" animate={floating(6.4, 10, .5)}>
        <i className="dv-installation__bolt">ϟ</i><span>Smart</span><strong>Digital<br />Solutions</strong>
      </motion.div>
      <div className="dv-installation__index"><strong>01</strong><span>02</span><span>03</span></div>
      <div className="dv-installation__caption">{label}</div>
      <div className="dv-installation__micro">PRODUCT / SYSTEMS / EXPERIENCE</div>
    </div>
  );
}
