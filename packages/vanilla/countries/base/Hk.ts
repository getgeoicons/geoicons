// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m4.638 8.886 5.578-3.771a5 5 0 0 1 1.286-.623l1.705-.542a3 3 0 0 1 1.305-.115l1.966.262a1 1 0 0 1 .587.297l.478.495a1 1 0 0 0 .777.304l1.497-.086a.78.78 0 0 1 .798.974l-.162.62a1 1 0 0 0 .693 1.214l.792.226a1 1 0 0 1 .706.766l.094.469a1 1 0 0 1-.068.603l-1.174 2.637a1 1 0 0 1-.514.51l-1.069.465a1 1 0 0 0-.45.39l-1.512 2.43a1 1 0 0 0-.117.783l.379 1.44a1 1 0 0 1-.496 1.137l-.117.062a1 1 0 0 1-1.294-.312l-1.392-2.009a.75.75 0 0 0-1.307.135l-.342.81a.999.999 0 0 1-1.918-.355l-.065-1.932a1 1 0 0 1 .237-.68l.919-1.084a.75.75 0 0 0-.299-1.183l-1.01-.396a1 1 0 0 0-1.004.164l-.562.468a3 3 0 0 0-.913 1.318l-.2.575a1 1 0 0 0 .103.87l.12.186a1 1 0 0 1-.406 1.44l-.189.092a1 1 0 0 1-1.052-.112l-.553-.432a1 1 0 0 0-1.022-.126l-2.423 1.077a1 1 0 0 1-1.308-.482l-.279-.583a1 1 0 0 1 .063-.974l1.822-2.816a1 1 0 0 1 .973-.448l2.154.292a1 1 0 0 0 .673-.149l1.264-.808a.67.67 0 0 0 .239-.266.504.504 0 0 0-.458-.729l-2.484.037a1 1 0 0 1-.845-.443l-.474-.706a1 1 0 0 1 .27-1.386Z\"/>";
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

/** Build a <Hk/> icon as a live SVGSVGElement (browser only). */
export function Hk(options: IconOptions = {}): SVGSVGElement {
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
