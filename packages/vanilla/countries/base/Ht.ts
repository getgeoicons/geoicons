// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m6.633 19.283 1.013-.764a2 2 0 0 1 1.54-.375l4.113.7c.32.053.645.056.965.006l4.295-.67a2 2 0 0 1 1.493.365l1.053.774a.6.6 0 0 0 .942-.358l.337-1.589a.6.6 0 0 0-.198-.581l-1.528-1.3a.6.6 0 0 1 .069-.965l.757-.477a1 1 0 0 0 .43-1.115l-.165-.59a1 1 0 0 1 .167-.874l.61-.803a1 1 0 0 0 .184-.805l-.615-3.018a.8.8 0 0 0-.69-.635l-3.023-.358a3 3 0 0 1-1.01-.307L15.284 4.48a3 3 0 0 0-1.457-.326l-2.208.07a2 2 0 0 0-.88.235l-1.353.723a1 1 0 0 0-.482 1.184l.06.192a1 1 0 0 0 1.064.692l1.258-.139a2 2 0 0 1 1.236.266l1.457.86a1 1 0 0 1 .45 1.148l-.443 1.477a1 1 0 0 0 .373 1.098l2.516 1.814a1 1 0 0 1 .306 1.265l-.039.076a1 1 0 0 1-.615.508l-1.606.461a3 3 0 0 1-1.226.09l-7.99-1.07a3 3 0 0 1-1.06-.35l-.467-.26a2 2 0 0 0-1.953.006l-.214.12a1 1 0 0 0-.495.699l-.166.946a1 1 0 0 0 .673 1.124l1.322.433c.362.119.697.305.99.55l1.054.881a1 1 0 0 0 1.244.031Zm3.188-6.16 2.672 1.21a.815.815 0 0 0 .678-1.482l-2.663-1.23a.826.826 0 1 0-.687 1.502Z\"/>";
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

/** Build a <Ht/> icon as a live SVGSVGElement (browser only). */
export function Ht(options: IconOptions = {}): SVGSVGElement {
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
