type Props = { variant?: 'hero' | 'compact'; label?: string; className?: string };

export default function ImmersiveVisual({ label = 'DEVVERSE / DIGITAL SYSTEMS', className = '' }: Props) {
  return (
    <div
      className={`dvx-page-visual ${className}`.trim()}
      role="img"
      aria-label="Devverse glass cube installation with a black D emblem and lime orbital ring"
    >
      <span className="dvx-ring dvx-ring--lime dvx-page-visual__ring" aria-hidden="true" />
      <img src="/home/hero-cube.webp" alt="" width={1248} height={832} loading="lazy" decoding="async" />
      <span className="dvx-page-visual__label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
