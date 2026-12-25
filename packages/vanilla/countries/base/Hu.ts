// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m9.046 18.16 2.08-1.061a4 4 0 0 1 2.12-.427l1.675.127a2 2 0 0 0 1.35-.395l.798-.598c.262-.197.471-.454.61-.75l2.206-4.7a2 2 0 0 1 1.524-1.129l.143-.02a1 1 0 0 0 .681-.424l.122-.177a.8.8 0 0 0-.196-1.105l-1.483-1.054a1 1 0 0 0-.844-.15l-.323.09a1 1 0 0 1-.88-.175l-.674-.525a1 1 0 0 0-.63-.21l-1.792.028a1 1 0 0 0-.82.45l-.582.885a1 1 0 0 1-1.12.408l-.81-.24a1 1 0 0 0-.66.032l-1.383.56a1 1 0 0 0-.595.68l-.021.085a1 1 0 0 1-.817.741l-1.028.159a2 2 0 0 1-1.733-.577l-.182-.186a.8.8 0 0 0-1.271.173l-.148.266a.8.8 0 0 1-.942.376l-.185-.06a.8.8 0 0 0-1.042.788l.036 1.165a2 2 0 0 1-.279 1.083l-.36.607a1 1 0 0 0 .144 1.208l2.619 2.688a4 4 0 0 0 1.687 1.03l1.507.465a2 2 0 0 0 1.498-.13Z\"/>";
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

/** Build a <Hu/> icon as a live SVGSVGElement (browser only). */
export function Hu(options: IconOptions = {}): SVGSVGElement {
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
