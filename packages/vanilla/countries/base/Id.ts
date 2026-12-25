// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m3.163 10.703 1.347 1.905c.087.122.2.225.33.299l.085.047a1.02 1.02 0 0 0 1.391-.388l.117-.207a1.02 1.02 0 0 0-.03-1.05l-.64-1.001a2 2 0 0 0-.508-.544l-3.053-2.25a.629.629 0 0 0-.865.897zm9.027-1.888a.79.79 0 0 1 .246.866l-.18.523a4 4 0 0 1-.422.876l-.493.772a1.02 1.02 0 0 1-1.056.452L9.247 12.1a1.02 1.02 0 0 1-.79-.74l-.305-1.15a.612.612 0 0 1 .562-.768l1.396-.066a1 1 0 0 0 .54-.185l.585-.412a.79.79 0 0 1 .955.035Zm-2.633 7.491 1.504.203a.918.918 0 1 0 .122-1.828h-.777q-.357 0-.701-.098l-1.273-.364a.825.825 0 0 0-.508 1.57l1 .362q.308.111.633.155Zm10.902-2.136-.06.714a.61.61 0 0 0 .51.655l1.178.197a.612.612 0 0 0 .713-.604v-2.634a.61.61 0 0 0-.324-.54l-3.007-1.607a.837.837 0 0 0-.986 1.33l1.68 1.682c.213.213.321.508.296.807Zm-4.555-1.537-.436-.645c-.25-.37-.23-.86.048-1.209l.469-.585a.306.306 0 0 0-.286-.494l-1.09.168a1.02 1.02 0 0 0-.845.805l-.35 1.732a.61.61 0 0 0 .61.733l1.632-.028a.306.306 0 0 0 .248-.477Zm-1.316 2.349 2.244-.255a.816.816 0 1 1 .184 1.622l-2.244.255a.816.816 0 1 1-.184-1.622Z\"/>";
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

/** Build a <Id/> icon as a live SVGSVGElement (browser only). */
export function Id(options: IconOptions = {}): SVGSVGElement {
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
