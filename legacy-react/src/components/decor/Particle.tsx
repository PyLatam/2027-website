import type { DecorProps } from '@/types/decor';

type ParticleProps = DecorProps;

/**
 * One mote of sun-dust or a glint on the water: a dot filled with
 * `currentColor`, so the parent picks its tone along with its place.
 */
export function Particle({ className, style }: ParticleProps) {
  return (
    <svg
      viewBox="0 0 8 8"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="4" cy="4" r="3" fill="currentColor" />
    </svg>
  );
}
