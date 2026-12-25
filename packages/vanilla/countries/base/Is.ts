// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m4.594 9.727-1.52.632a1 1 0 0 1-.715.02l-.202-.07a1 1 0 0 1-.495-1.507l1.995-2.93a1.15 1.15 0 0 1 1.761-.17L6.907 7.18a1.5 1.5 0 0 1 .426.838l.262 1.708a.6.6 0 0 0 .955.387l.256-.194a.8.8 0 0 0 .305-.777l-.318-1.801a.71.71 0 0 1 1.359-.385l.274.693a.6.6 0 0 0 1.098.042l.34-.701a1 1 0 0 1 .883-.562l.419-.008a1 1 0 0 1 .772.345l.467.538a.8.8 0 0 0 1.123.085l.766-.652a.6.6 0 0 0 .206-.533l-.1-.775a.6.6 0 0 1 .537-.674l.422-.041a.6.6 0 0 1 .609.356l.38.868a.6.6 0 0 0 .864.27l1.162-.717a.3.3 0 0 1 .451.318l-.448 2.106a.8.8 0 0 0 .428.883l1.145.567a1 1 0 0 1 .556.934l-.038.993a2 2 0 0 1-.262.915l-1.037 1.818a3.7 3.7 0 0 1-1.304 1.336l-5.374 3.237a3 3 0 0 1-1.064.39l-1.077.177a3 3 0 0 1-1.919-.325l-2.173-1.183a2 2 0 0 0-1.311-.21l-1.71.308a.6.6 0 0 1-.703-.525l-.04-.376a.6.6 0 0 1 .505-.658l.873-.133a.833.833 0 0 0 .69-.992 1.7 1.7 0 0 0-.343-.72l-.214-.26a1 1 0 0 0-.809-.365l-2.393.085a.838.838 0 0 1-.128-1.67l2.42-.285a1 1 0 0 0 .748-.49l.104-.18a1 1 0 0 0-.565-1.456l-.104-.033a1 1 0 0 0-.684.03Z\"/>";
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

/** Build a <Is/> icon as a live SVGSVGElement (browser only). */
export function Is(options: IconOptions = {}): SVGSVGElement {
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
