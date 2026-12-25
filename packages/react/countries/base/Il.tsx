// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const Il = ({
  size = 24,
  strokeWidth = 1,
  'aria-label': ariaLabel,
  role,
  ...props
}: Props) => {
  const uid = useId();
  // Compliance nudge: warns once if icons render without a licensed <IconProvider>.
  // noteIconRender is a plain guarded fn (no client-only React API), so it does NOT
  // taint this as a Client Component — it no-ops on the server (window guard) and
  // only schedules a deferred client-side check. Do NOT wrap in useEffect (that would
  // force "use client" and break RSC/SSG consumers like the site).
  noteIconRender();
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      fill="none"
      role={ariaLabel ? (role ?? 'img') : role}
      aria-labelledby={ariaLabel ? `${uid}-title` : undefined}
      aria-hidden={ariaLabel ? undefined : true}
      {...props}
    >
      {ariaLabel && <title id={`${uid}-title`}>{ariaLabel}</title>}
      <path strokeLinejoin="round" d="m9.587 11.127-.083-.304a1.5 1.5 0 0 1 .06-.965l1.07-2.593a5 5 0 0 0 .26-.833l.602-2.741a.8.8 0 0 1 .867-.624l1.026.111a.6.6 0 0 0 .634-.407l.267-.802a.6.6 0 0 1 .695-.397l.682.146a.6.6 0 0 1 .465.698l-.78 4.144a.6.6 0 0 1-.838.435l-.893-.404a.75.75 0 0 0-1.011.421l-.425 1.138a1 1 0 0 0-.01.67l.449 1.319a.55.55 0 0 1-.048.458l-.692 1.163a.6.6 0 0 0 .61.9l1.404-.224a.5.5 0 0 1 .559.634l-2.662 9.15a.3.3 0 0 1-.567.026l-3.272-8.262a.8.8 0 0 1 .184-.866l1.235-1.21a.8.8 0 0 0 .212-.781Z"/>
    </svg>
  );
};
