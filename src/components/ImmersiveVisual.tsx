'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

type Props = { variant?: 'hero' | 'compact'; label?: string; className?: string };

export default function ImmersiveVisual({ variant = 'hero', label = 'DEVVERSE / DIGITAL SYSTEMS', className = '' }: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  });
  const scrollRotate = useSpring(useTransform(scrollYProgress, [0, 1], [-13, 13]), { stiffness: 65, damping: 22 });
  const scrollY = useSpring(useTransform(scrollYProgress, [0, 1], [54, -54]), { stiffness: 65, damping: 22 });
  const scrollScale = useTransform(scrollYProgress, [0, .5, 1], [.88, 1.04, .9]);
  const gridY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const depthOneY = useTransform(scrollYProgress, [0, 1], [35, -45]);
  const depthTwoY = useTransform(scrollYProgress, [0, 1], [-25, 35]);
  const compact = variant === 'compact';
  const motionStyle = reduceMotion ? {} : {
    rotateX: scrollRotate,
    y: scrollY,
    scale: scrollScale,
  };

  return (
    <div
      ref={sceneRef}
      className={`dv-scene ${compact ? 'dv-scene--compact' : ''} ${className}`}
      onMouseMove={(event) => {
        if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setTilt({ x: ((event.clientY - rect.top) / rect.height - .5) * -12, y: ((event.clientX - rect.left) / rect.width - .5) * 16 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive three-dimensional Devverse architectural composition"
      role="img"
    >
      <motion.div className="dv-scene__grid" style={reduceMotion ? {} : { y: gridY }} />
      <motion.div className="dv-scene__assembly" style={motionStyle} animate={reduceMotion ? undefined : { rotateY: tilt.y, rotateZ: tilt.x }} transition={{ type: 'spring', stiffness: 75, damping: 19 }}>
        <motion.div className="dv-scene__orbit dv-scene__orbit--one" animate={reduceMotion ? undefined : { rotateZ: 360 }} transition={{ duration: 32, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="dv-scene__orbit dv-scene__orbit--two" animate={reduceMotion ? undefined : { rotateZ: -360 }} transition={{ duration: 46, repeat: Infinity, ease: 'linear' }} />
        <div className="dv-scene__platform dv-scene__platform--rear" />
        <div className="dv-scene__platform dv-scene__platform--front" />
        <div className="dv-scene__frame dv-scene__frame--back" />
        <div className="dv-scene__frame dv-scene__frame--middle" />
        <div className="dv-scene__core">
          <span className="dv-scene__core-mark"><img src="/D.png" alt="Devverse" /></span>
          <span className="dv-scene__core-line" />
          <span className="dv-scene__core-caption">ENGINEERED<br />TO MOVE</span>
        </div>
        <motion.div className="dv-scene__module dv-scene__module--top" animate={reduceMotion ? undefined : { y: [0, -13, 0], rotateZ: [10, 13, 10] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><span>01</span><i /></motion.div>
        <motion.div className="dv-scene__module dv-scene__module--right" animate={reduceMotion ? undefined : { y: [0, 12, 0], rotateZ: [-16, -12, -16] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><span>02</span><i /></motion.div>
        <motion.div className="dv-scene__module dv-scene__module--left" animate={reduceMotion ? undefined : { y: [0, -9, 0], rotateZ: [8, 4, 8] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}><span>03</span><i /></motion.div>
        <motion.div className="dv-scene__data-panel dv-scene__data-panel--left" animate={reduceMotion ? undefined : { y: [0, -16, 0], rotateY: [8, 13, 8] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}><span>DEVVERSE / SYSTEMS</span><strong>01</strong><i><b /></i><small>STRATEGY → ENGINEERING</small></motion.div>
        <motion.div className="dv-scene__data-panel dv-scene__data-panel--right" animate={reduceMotion ? undefined : { y: [0, 13, 0], rotateY: [-9, -14, -9] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><span>LIVE / PRODUCT FLOW</span><strong>05<span>+</span></strong><small>CONNECTED PRODUCTS</small><div><i /><i /><i /><i /></div></motion.div>
        <motion.div className="dv-scene__data-chip" animate={reduceMotion ? undefined : { y: [0, -8, 0], x: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>DIGITAL / BUILT TO SCALE</motion.div>
        <div className="dv-scene__beam" />
        <div className="dv-scene__floor-reflection" />
      </motion.div>
      <motion.div className="dv-scene__depth-mark dv-scene__depth-mark--one" style={reduceMotion ? {} : { y: depthOneY }}>PRODUCT / SYSTEMS / EXPERIENCE</motion.div>
      <motion.div className="dv-scene__depth-mark dv-scene__depth-mark--two" style={reduceMotion ? {} : { y: depthTwoY }}>Z GROUP DIGITAL</motion.div>
      <div className="dv-scene__label"><span className="dv-live-dot" />{label}</div>
      <div className="dv-scene__coordinates">31°32' N&nbsp; / &nbsp;74°21' E</div>
    </div>
  );
}
