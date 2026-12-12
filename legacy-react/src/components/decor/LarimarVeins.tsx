import { useMemo } from 'react';

import { createRandom, ribbonPath, type SpinePoint } from '@/lib/svg';
import type { DecorProps } from '@/types/decor';

interface LarimarVeinsProps extends DecorProps {
  /** Seed for the vein layout; two bands with different seeds never repeat. */
  readonly seed?: number | undefined;
  /** How many main veins cross the band. */
  readonly count?: number | undefined;
}

const WIDTH = 1200;
const HEIGHT = 800;
const STEPS = 9;

/**
 * Builds one vein: a long, gently waving ribbon that tapers to nothing at both
 * ends, with an optional short branch splitting off it — the white marks on the
 * mark's ocean coil, which the brand manual names as the larimar/wave texture.
 */
function buildVein(random: () => number, index: number, count: number): SpinePoint[][] {
  const baseY = ((index + 0.5) / count) * HEIGHT + (random() - 0.5) * 60;
  const amplitude = 18 + random() * 46;
  const phase = random() * Math.PI * 2;
  const frequency = 1.1 + random() * 1.2;
  const slope = (random() - 0.5) * 0.24;
  const maxRadius = 1.4 + random() * 2.6;

  const spine: SpinePoint[] = [];
  for (let step = 0; step <= STEPS; step++) {
    const t = step / STEPS;
    const x = -60 + t * (WIDTH + 120);
    const y =
      baseY +
      Math.sin(phase + t * Math.PI * frequency) * amplitude +
      (x - WIDTH / 2) * slope +
      (random() - 0.5) * 10;
    const radius = maxRadius * Math.sin(Math.PI * t) * (0.75 + random() * 0.5);
    spine.push([x, y, radius]);
  }

  const veins = [spine];

  if (random() < 0.55) {
    const start = 2 + Math.floor(random() * 4);
    const origin = spine[start]!;
    const direction = random() < 0.5 ? -1 : 1;
    const branch: SpinePoint[] = [[origin[0], origin[1], 0]];
    for (let step = 1; step <= 3; step++) {
      branch.push([
        origin[0] + step * (90 + random() * 30),
        origin[1] + direction * step * (16 + random() * 14),
        step === 3 ? 0 : maxRadius * 0.6,
      ]);
    }
    veins.push(branch);
  }

  return veins;
}

/**
 * Background texture of thin, tapering veins, drawn in `currentColor`.
 *
 * It fills its box (`slice`), so the parent decides the size and the tint and
 * the veins simply run off the edges. Seeded: it renders identically on every
 * reload and every machine.
 */
export function LarimarVeins({
  className,
  style,
  seed = 2027,
  count = 9,
}: LarimarVeinsProps) {
  const paths = useMemo(() => {
    const random = createRandom(seed);
    const result: string[] = [];
    for (let index = 0; index < count; index++) {
      for (const spine of buildVein(random, index, count)) {
        result.push(ribbonPath(spine));
      }
    }
    return result;
  }, [seed, count]);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor">
        {paths.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </g>
    </svg>
  );
}
