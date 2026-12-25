// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m2.257 9.721 3.08-2.094a3 3 0 0 1 1.984-.504l3.339.331a2 2 0 0 0 1.07-.19l.916-.445a1 1 0 0 1 .806-.03l.726.289a1 1 0 0 0 .672.024l.843-.267a1 1 0 0 1 .538-.019l1.666.404q.395.097.752.294l2.618 1.457a2 2 0 0 1 .427.32l.362.354a.6.6 0 0 1-.26 1.007l-3.32.92a1 1 0 0 1-.685-.056l-.633-.291a1 1 0 0 0-1.175.255l-2.197 2.547a.6.6 0 0 1-.853.057l-.463-.413a.6.6 0 0 0-.707-.067l-1.285.767a.8.8 0 0 0-.385.776l.068.612a1 1 0 0 1-.293.824l-.335.33a1.5 1.5 0 0 1-.995.43l-.081.003a1.5 1.5 0 0 1-1.188-.513l-.284-.325a1 1 0 0 1-.24-.765l.086-.798a1 1 0 0 0-.578-1.018l-.25-.114a1 1 0 0 0-.681-.055l-.973.267a1 1 0 0 1-.874-.171l-1.928-1.482a.6.6 0 0 1-.2-.678l.531-1.483a1 1 0 0 1 .38-.49Z\"/>";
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

/** Build a <Hn/> icon as a live SVGSVGElement (browser only). */
export function Hn(options: IconOptions = {}): SVGSVGElement {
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
