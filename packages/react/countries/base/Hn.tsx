// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const Hn = ({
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
      <path strokeLinejoin="round" d="m2.257 9.721 3.08-2.094a3 3 0 0 1 1.984-.504l3.339.331a2 2 0 0 0 1.07-.19l.916-.445a1 1 0 0 1 .806-.03l.726.289a1 1 0 0 0 .672.024l.843-.267a1 1 0 0 1 .538-.019l1.666.404q.395.097.752.294l2.618 1.457a2 2 0 0 1 .427.32l.362.354a.6.6 0 0 1-.26 1.007l-3.32.92a1 1 0 0 1-.685-.056l-.633-.291a1 1 0 0 0-1.175.255l-2.197 2.547a.6.6 0 0 1-.853.057l-.463-.413a.6.6 0 0 0-.707-.067l-1.285.767a.8.8 0 0 0-.385.776l.068.612a1 1 0 0 1-.293.824l-.335.33a1.5 1.5 0 0 1-.995.43l-.081.003a1.5 1.5 0 0 1-1.188-.513l-.284-.325a1 1 0 0 1-.24-.765l.086-.798a1 1 0 0 0-.578-1.018l-.25-.114a1 1 0 0 0-.681-.055l-.973.267a1 1 0 0 1-.874-.171l-1.928-1.482a.6.6 0 0 1-.2-.678l.531-1.483a1 1 0 0 1 .38-.49Z"/>
    </svg>
  );
};
