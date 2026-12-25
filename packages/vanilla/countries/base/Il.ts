// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m9.587 11.127-.083-.304a1.5 1.5 0 0 1 .06-.965l1.07-2.593a5 5 0 0 0 .26-.833l.602-2.741a.8.8 0 0 1 .867-.624l1.026.111a.6.6 0 0 0 .634-.407l.267-.802a.6.6 0 0 1 .695-.397l.682.146a.6.6 0 0 1 .465.698l-.78 4.144a.6.6 0 0 1-.838.435l-.893-.404a.75.75 0 0 0-1.011.421l-.425 1.138a1 1 0 0 0-.01.67l.449 1.319a.55.55 0 0 1-.048.458l-.692 1.163a.6.6 0 0 0 .61.9l1.404-.224a.5.5 0 0 1 .559.634l-2.662 9.15a.3.3 0 0 1-.567.026l-3.272-8.262a.8.8 0 0 1 .184-.866l1.235-1.21a.8.8 0 0 0 .212-.781Z\"/>";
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

/** Build a <Il/> icon as a live SVGSVGElement (browser only). */
export function Il(options: IconOptions = {}): SVGSVGElement {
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
