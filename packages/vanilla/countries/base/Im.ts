// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m17.421 14.877-.065.084a2 2 0 0 1-.993.684l-.662.203a1 1 0 0 0-.707.956v.273a.8.8 0 0 1-.297.622l-2.134 1.725a1 1 0 0 1-.39.193l-.483.119a2 2 0 0 0-1.124.742l-.476.635a1 1 0 0 1-.519.36l-.761.223a1 1 0 0 1-.833-.126l-.278-.183a1.5 1.5 0 0 0-1.828.134l-.767.688a.834.834 0 0 1-1.241-1.099l1.753-2.512a2 2 0 0 0 .36-1.126l.015-1.551a3 3 0 0 1 .276-1.231l.842-1.82a2 2 0 0 1 .493-.662l2.046-1.802a3 3 0 0 0 .772-1.063l1.682-3.897a3 3 0 0 1 .85-1.13l1.734-1.425q.362-.296.795-.47l2.688-1.07a.58.58 0 0 1 .79.612l-.18 1.41a3 3 0 0 1-.19.733L18 5.578a1.607 1.607 0 0 0 1.177 2.173l.557.111a.774.774 0 0 1 .466 1.225l-2.43 3.226a1.5 1.5 0 0 0-.27 1.206l.111.542a1 1 0 0 1-.19.816Z\"/>";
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

/** Build a <Im/> icon as a live SVGSVGElement (browser only). */
export function Im(options: IconOptions = {}): SVGSVGElement {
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
