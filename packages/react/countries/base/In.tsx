// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { useId } from 'react';
import type { SVGProps } from 'react';
import { noteIconRender } from '@geoicons/core';

interface Props extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
}

export const In = ({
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
      <path strokeLinejoin="round" d="m18.62 12.19-.216-.225a.8.8 0 0 1-.195-.762l.111-.412a.8.8 0 0 0-.59-.987l-.875-.206a.8.8 0 0 0-.556.07l-.09.048a.8.8 0 0 0-.374.995l.37.963a1 1 0 0 1-.354 1.173l-5.055 3.597a2.1 2.1 0 0 0-.883 1.71v2.193a1.2 1.2 0 0 1-.273.762l-.805.978a.8.8 0 0 1-1.209.031l-.248-.272a2 2 0 0 1-.382-.612l-1.627-4.107a3 3 0 0 1-.2-.857l-.232-2.807a.8.8 0 0 0-1.216-.615l-.261.16a.8.8 0 0 1-1.097-.258l-.67-1.071a.6.6 0 0 1 .386-.906l1.105-.23a.56.56 0 0 0 .398-.317.75.75 0 0 0-.2-.887l-.588-.496a.8.8 0 0 1-.198-.973l.148-.29a.6.6 0 0 1 .601-.326l.492.054a1 1 0 0 0 .906-.388l1.313-1.725a1 1 0 0 0 .09-1.069l-.724-1.385a.6.6 0 0 1 .64-.868l.613.112a1 1 0 0 0 .699-.13l.396-.24a.8.8 0 0 1 1.098.266l.556.909a1 1 0 0 1 .1.826l-.183.57a1 1 0 0 0 .471 1.181l3.017 1.657a4 4 0 0 0 1.384.457l3.056.417a2 2 0 0 0 1.385-.32l1.747-1.173a.8.8 0 0 1 .924.022l.754.562a.6.6 0 0 1-.027.981l-.802.53a1.5 1.5 0 0 0-.572.714l-1.065 2.775a.6.6 0 0 1-.993.2Z"/>
    </svg>
  );
};
