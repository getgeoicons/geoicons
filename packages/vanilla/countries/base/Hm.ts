// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m2.05 8.225.543.292a1.5 1.5 0 0 0 .73.179l1.313-.018a1 1 0 0 1 .904.546l.324.637a1 1 0 0 1-.013.934l-.334.61a.6.6 0 0 0 .127.736l.665.594a1 1 0 0 1 .32.58l.213 1.258a4 4 0 0 0 .581 1.499l.523.812a4 4 0 0 0 .782.89l1.003.847a1 1 0 0 0 1.105.124l.47-.244a1 1 0 0 1 .662-.092l.476.098a3 3 0 0 0 2.633-.73l.672-.618q.305-.28.663-.494l1.54-.915a4 4 0 0 1 1.327-.497l2.887-.526A.613.613 0 0 0 22 13.514l-1.53.136a3 3 0 0 1-1.808-.415l-.83-.498a3 3 0 0 1-1.237-1.447l-.467-1.15a2 2 0 0 0-.798-.949l-1.489-.925a3 3 0 0 0-1.166-.423l-1.288-.18a2 2 0 0 0-1.317.271l-1.378.839A.683.683 0 0 1 7.68 8l.182-.636A.655.655 0 0 0 6.69 6.82l-.205.306a.568.568 0 0 1-.954-.015L4.775 5.9a1.5 1.5 0 0 0-.772-.619l-.411-.145a1.5 1.5 0 0 0-1.06.022l-.342.138a1.5 1.5 0 0 0-.938 1.464l.01.217a1.5 1.5 0 0 0 .788 1.248Z\"/>";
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

/** Build a <Hm/> icon as a live SVGSVGElement (browser only). */
export function Hm(options: IconOptions = {}): SVGSVGElement {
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
