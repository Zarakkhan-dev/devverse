import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="dvx-hero" id="top" aria-labelledby="dvx-hero-title">
      <div className="dvx-hero__decor" aria-hidden="true">
        <span className="dvx-ring dvx-ring--lime dvx-hero__ring-tl" data-dvx-parallax="0.45" data-dvx-parallax-max="32" />
        <span className="dvx-ring dvx-ring--chrome dvx-hero__ring-bl" data-dvx-parallax="0.3" data-dvx-parallax-max="40" />
        <span className="dvx-ring dvx-ring--chrome dvx-hero__ring-br" data-dvx-parallax="0.24" data-dvx-parallax-max="44" />
      </div>

      <div className="dvx-wrap dvx-hero__inner">
        <div className="dvx-hero__copy">
          <p className="dvx-eyebrow dvx-rise" style={{ animationDelay: '80ms' }}>
            Digital Engineering &amp; Product Studio
          </p>

          <h1 id="dvx-hero-title" className="dvx-hero__title">
            <span className="dvx-rise" style={{ animationDelay: '150ms' }}>
              Technology
            </span>
            <span className="dvx-rise" style={{ animationDelay: '230ms' }}>
              built
            </span>
            <em className="dvx-rise" style={{ animationDelay: '310ms' }}>
              around your
            </em>
            <em className="dvx-rise" style={{ animationDelay: '390ms' }}>
              business.
            </em>
          </h1>

          <p className="dvx-hero__lead dvx-rise" style={{ animationDelay: '470ms' }}>
            We turn complex business challenges into thoughtful digital products, dependable platforms and technology
            that works in the real world.
          </p>

          <div className="dvx-hero__actions dvx-rise" style={{ animationDelay: '540ms' }}>
            <Link href="/contact" className="dvx-btn dvx-btn--dark">
              Start a conversation <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="/portfolio" className="dvx-textlink">
              Explore our work <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>

          <p className="dvx-hero__scroll dvx-rise" style={{ animationDelay: '620ms' }}>
            <span className="dvx-mouse" aria-hidden="true">
              <i />
            </span>
            Scroll to explore
          </p>
        </div>

        <div className="dvx-hero__stage" data-dvx-tilt="9">
          <img
            className="dvx-hero__art"
            src="/home/hero-cube.webp"
            width={1248}
            height={832}
            alt="A transparent glass cube holding a black D emblem, wrapped in a lime orbital ring with floating glass panels and green spheres"
            fetchPriority="high"
            decoding="async"
            data-dvx-parallax="0.16"
            data-dvx-parallax-max="22"
          />

          <div className="dvx-callout dvx-callout--left" aria-hidden="true">
            <span className="dvx-callout__text">
              <i>Innovate</i>
              <strong>
                Build
                <br />
                Scale
              </strong>
            </span>
            <span className="dvx-callout__bars">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="dvx-callout dvx-callout--right" aria-hidden="true">
            <Zap className="dvx-callout__bolt" size={26} strokeWidth={1.6} />
            <span className="dvx-callout__text">
              <i>Smart</i>
              <strong>
                Digital
                <br />
                Solutions
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div className="dvx-hero__index" aria-hidden="true">
        <b>01</b>
        <span>02</span>
        <span>03</span>
        <span>04</span>
      </div>
    </section>
  );
}
