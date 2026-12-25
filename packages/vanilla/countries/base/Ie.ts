// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m8.876 14.48.398-.022a.788.788 0 1 0-.19-1.562l-1.29.241a1 1 0 0 1-.725-.142l-.56-.36a.8.8 0 0 1-.12-1.25l.422-.406a.6.6 0 0 0-.048-.908l-.61-.47a.8.8 0 0 1-.277-.865l.167-.55a1 1 0 0 1 1.161-.689l2.53.528a.8.8 0 0 0 .806-.306l.628-.845a.6.6 0 0 0-.322-.937l-.26-.071a.6.6 0 0 1-.327-.928l1.41-1.966a1 1 0 0 1 .38-.318l2.637-1.266a.8.8 0 0 1 .762.037l.321.195a.8.8 0 0 1 .22 1.171L13.06 6.604a.8.8 0 0 0 .16 1.131l.827.61a.8.8 0 0 0 1.17-.25l.151-.265a1 1 0 0 1 1.358-.38l1.143.64a1 1 0 0 1 .488 1.09l-.12.533a1 1 0 0 0 .085.673l.657 1.287c.115.227.187.474.21.727l.107 1.183c.043.468-.025.94-.199 1.377l-.784 1.978a1 1 0 0 0-.032.641l.097.343a1 1 0 0 1-.986 1.273l-1.62-.04a3 3 0 0 0-1.827.564l-3.365 2.42a2 2 0 0 1-.944.364l-2.078.235a1.5 1.5 0 0 1-1.008-.248l-.574-.388a1.5 1.5 0 0 1-.566-.719L4.857 19.9a1 1 0 0 1 .21-1.037l.185-.195a.6.6 0 0 1 .545-.177l.742.138a.6.6 0 0 0 .703-.677l-.121-.829a1.5 1.5 0 0 1 .271-1.1l.884-1.213a.8.8 0 0 1 .6-.328Z\"/>";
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

/** Build a <Ie/> icon as a live SVGSVGElement (browser only). */
export function Ie(options: IconOptions = {}): SVGSVGElement {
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
