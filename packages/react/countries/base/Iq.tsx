// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const Iq = ({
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
      <path strokeLinejoin="round" d="m8.596 17.6 5.17 4.373a1 1 0 0 0 .55.232l2.743.265a1 1 0 0 0 .94-.458l.74-1.162a1 1 0 0 1 1.107-.427l1.839.503a.687.687 0 0 0 .681-1.133l-1.66-1.765a1 1 0 0 1-.267-.774l.104-1.167a1 1 0 0 0-.322-.828l-3.092-2.82a2 2 0 0 1-.403-.511l-.576-1.045a2 2 0 0 1 .113-2.115l.56-.798c.174-.25.29-.535.337-.835l.11-.688a1 1 0 0 0-.771-1.132l-.961-.214a1 1 0 0 1-.726-.643l-.652-1.846a1 1 0 0 0-.818-.658l-3.341-.423a.8.8 0 0 0-.752.329l-.892 1.248a1 1 0 0 1-.516.374l-.74.23a.8.8 0 0 0-.561.731l-.125 3.08a2 2 0 0 1-.969 1.635l-3.58 2.148a1 1 0 0 0-.443 1.145l.538 1.791a1 1 0 0 0 .773.696l1.765.332c.369.07.722.209 1.04.409z"/>
    </svg>
  );
};
