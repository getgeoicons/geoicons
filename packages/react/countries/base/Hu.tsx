// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const Hu = ({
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
      <path strokeLinejoin="round" d="m9.046 18.16 2.08-1.061a4 4 0 0 1 2.12-.427l1.675.127a2 2 0 0 0 1.35-.395l.798-.598c.262-.197.471-.454.61-.75l2.206-4.7a2 2 0 0 1 1.524-1.129l.143-.02a1 1 0 0 0 .681-.424l.122-.177a.8.8 0 0 0-.196-1.105l-1.483-1.054a1 1 0 0 0-.844-.15l-.323.09a1 1 0 0 1-.88-.175l-.674-.525a1 1 0 0 0-.63-.21l-1.792.028a1 1 0 0 0-.82.45l-.582.885a1 1 0 0 1-1.12.408l-.81-.24a1 1 0 0 0-.66.032l-1.383.56a1 1 0 0 0-.595.68l-.021.085a1 1 0 0 1-.817.741l-1.028.159a2 2 0 0 1-1.733-.577l-.182-.186a.8.8 0 0 0-1.271.173l-.148.266a.8.8 0 0 1-.942.376l-.185-.06a.8.8 0 0 0-1.042.788l.036 1.165a2 2 0 0 1-.279 1.083l-.36.607a1 1 0 0 0 .144 1.208l2.619 2.688a4 4 0 0 0 1.687 1.03l1.507.465a2 2 0 0 0 1.498-.13Z"/>
    </svg>
  );
};
