// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const Im = ({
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
      <path strokeLinejoin="round" d="m17.421 14.877-.065.084a2 2 0 0 1-.993.684l-.662.203a1 1 0 0 0-.707.956v.273a.8.8 0 0 1-.297.622l-2.134 1.725a1 1 0 0 1-.39.193l-.483.119a2 2 0 0 0-1.124.742l-.476.635a1 1 0 0 1-.519.36l-.761.223a1 1 0 0 1-.833-.126l-.278-.183a1.5 1.5 0 0 0-1.828.134l-.767.688a.834.834 0 0 1-1.241-1.099l1.753-2.512a2 2 0 0 0 .36-1.126l.015-1.551a3 3 0 0 1 .276-1.231l.842-1.82a2 2 0 0 1 .493-.662l2.046-1.802a3 3 0 0 0 .772-1.063l1.682-3.897a3 3 0 0 1 .85-1.13l1.734-1.425q.362-.296.795-.47l2.688-1.07a.58.58 0 0 1 .79.612l-.18 1.41a3 3 0 0 1-.19.733L18 5.578a1.607 1.607 0 0 0 1.177 2.173l.557.111a.774.774 0 0 1 .466 1.225l-2.43 3.226a1.5 1.5 0 0 0-.27 1.206l.111.542a1 1 0 0 1-.19.816Z"/>
    </svg>
  );
};
