// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m18.62 12.19-.216-.225a.8.8 0 0 1-.195-.762l.111-.412a.8.8 0 0 0-.59-.987l-.875-.206a.8.8 0 0 0-.556.07l-.09.048a.8.8 0 0 0-.374.995l.37.963a1 1 0 0 1-.354 1.173l-5.055 3.597a2.1 2.1 0 0 0-.883 1.71v2.193a1.2 1.2 0 0 1-.273.762l-.805.978a.8.8 0 0 1-1.209.031l-.248-.272a2 2 0 0 1-.382-.612l-1.627-4.107a3 3 0 0 1-.2-.857l-.232-2.807a.8.8 0 0 0-1.216-.615l-.261.16a.8.8 0 0 1-1.097-.258l-.67-1.071a.6.6 0 0 1 .386-.906l1.105-.23a.56.56 0 0 0 .398-.317.75.75 0 0 0-.2-.887l-.588-.496a.8.8 0 0 1-.198-.973l.148-.29a.6.6 0 0 1 .601-.326l.492.054a1 1 0 0 0 .906-.388l1.313-1.725a1 1 0 0 0 .09-1.069l-.724-1.385a.6.6 0 0 1 .64-.868l.613.112a1 1 0 0 0 .699-.13l.396-.24a.8.8 0 0 1 1.098.266l.556.909a1 1 0 0 1 .1.826l-.183.57a1 1 0 0 0 .471 1.181l3.017 1.657a4 4 0 0 0 1.384.457l3.056.417a2 2 0 0 0 1.385-.32l1.747-1.173a.8.8 0 0 1 .924.022l.754.562a.6.6 0 0 1-.027.981l-.802.53a1.5 1.5 0 0 0-.572.714l-1.065 2.775a.6.6 0 0 1-.993.2Z\"/>";
const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

/** Options accepted by every icon factory. */
export interface IconOptions {
  /** Convenience — sets both width and height. Default 24. */
  size?: number | string;
  /** Stroke width in SVG units. Default 1. */
  strokeWidth?: number | string;
  /** Any native SVG attribute (class, style, stroke, fill, aria-label, data-*, …). */
  [attr: string]: string | number | undefined;
}

/** Build a <In/> icon as a live SVGSVGElement (browser only). */
export function In(options: IconOptions = {}): SVGSVGElement {
  // Compliance nudge: warns once if icons render without initGeoiconsLicense().
  // Client-only + deferred inside noteIconRender.
  noteIconRender();

  const { size = 24, strokeWidth = 1, ...attrs } = options;

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', String(strokeWidth));
  svg.setAttribute('fill', 'none');

  // Forwarded native attrs override the defaults above (spread-equivalent).
  const label = attrs['aria-label'];
  for (const key in attrs) {
    const value = attrs[key];
    if (value != null) svg.setAttribute(key, String(value));
  }

  // Trusted, SVGO-optimized asset body.
  svg.innerHTML = BODY;

  if (label != null) {
    // Decorative by default; aria-label promotes to role="img" + <title>.
    const id = `geo-${uid++}-title`;
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-labelledby', id);
    const title = document.createElementNS(NS, 'title');
    title.id = id;
    title.textContent = String(label);
    svg.insertBefore(title, svg.firstChild);
  } else {
    svg.setAttribute('aria-hidden', 'true');
  }

  return svg;
}
