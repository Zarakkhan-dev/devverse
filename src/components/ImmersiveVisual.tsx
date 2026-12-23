'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Props = { variant?: 'hero' | 'compact'; label?: string; className?: string };

export default function ImmersiveVisual({ variant = 'hero', label = 'DEVVERSE / DIGITAL SYSTEMS', className = '' }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const compact = variant === 'compact';
  return (
    <div
      className={\`dv-scene \${compact ? 'dv-scene--compact' : ''} \${className}\`}
      onMouseMove={(event) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setTilt({ x: ((event.clientY - rect.top) / rect.height - .5) * -9, y: ((event.clientX - rect.left) / rect.width - .5) * 12 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive three-dimensional Devverse architectural composition"
      role="img"
    >
      <div className="dv-scene__grid" />
      <motion.div className="dv-scene__assembly" animate={{ rotateX: tilt.x, rotateY: tilt.y }} transition={{ type: 'spring', stiffness: 90, damping: 18 }}>
        <motion.div className="dv-scene__orbit dv-scene__orbit--one" animate={{ rotateZ: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="dv-scene__orbit dv-scene__orbit--two" animate={{ rotateZ: -360 }} transition={{ duration: 46, repeat: Infinity, ease: 'linear' }} />
        <div className="dv-scene__frame dv-scene__frame--back" />
        <div className="dv-scene__frame dv-scene__frame--middle" />
        <div className="dv-scene__core">
          <span className="dv-scene__core-mark">D</span>
          <span className="dv-scene__core-line" />
          <span className="dv-scene__core-caption">ENGINEERED<br />TO MOVE</span>
        </div>
        <motion.div className="dv-scene__module dv-scene__module--top" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><span>01</span><i /></motion.div>
        <motion.div className="dv-scene__module dv-scene__module--right" animate={{ y: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><span>02</span><i /></motion.div>
        <motion.div className="dv-scene__module dv-scene__module--left" animate={{ y: [0, -5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}><span>03</span><i /></motion.div>
        <div className="dv-scene__beam" />
      </motion.div>
      <div className="dv-scene__label"><span className="dv-live-dot" />{label}</div>
      <div className="dv-scene__coordinates">31°32' N&nbsp; / &nbsp;74°21' E</div>
    </div>
  );
}
