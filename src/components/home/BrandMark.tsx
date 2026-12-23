import Link from 'next/link';

type Props = { className?: string; onClick?: () => void };

export default function BrandMark({ className = '', onClick }: Props) {
  return (
    <Link href="/" className={`dvx-logo ${className}`.trim()} aria-label="Devverse IT Solution — home" onClick={onClick}>
      <span className="dvx-logo__mark" aria-hidden="true">
        D<i>.</i>
      </span>
      <span className="dvx-logo__name">
        DEVVERSE
        <small>IT SOLUTION</small>
      </span>
    </Link>
  );
}
