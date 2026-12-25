// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"m22.4 18.106.17.674a1 1 0 0 1-.652 1.195l-.118.04a1 1 0 0 0-.64.652l-.124.402a.8.8 0 0 1-.898.552l-3.189-.542a1 1 0 0 1-.822-.843l-.072-.5a.8.8 0 0 0-.617-.666l-.177-.04a1 1 0 0 0-.83.185l-.306.236a1.5 1.5 0 0 1-1.613.143l-2.27-1.187a2 2 0 0 1-.87-.896l-.767-1.573a.8.8 0 0 0-.802-.445l-.757.079a.8.8 0 0 1-.744-.347l-.37-.545a2 2 0 0 1-.3-.7l-.159-.732a2 2 0 0 0-.503-.953l-1.368-1.443a.8.8 0 0 1-.143-.893l.5-1.054a.8.8 0 0 0-.211-.957l-.46-.383a1.5 1.5 0 0 1-.421-.568L1.483 3.724a.8.8 0 0 1 .355-1.015l.305-.165a.6.6 0 0 1 .744.14l.543.641a.8.8 0 0 0 1.123.097l.756-.63a.6.6 0 0 1 .941.236l.677 1.687a2 2 0 0 0 .848.983l1.353.79a2 2 0 0 0 1.354.241l.425-.074a2 2 0 0 0 .67-.248l1.961-1.157c.257-.151.535-.263.825-.333l.82-.197a2.2 2.2 0 0 1 1.542.194l3.2 1.69a1 1 0 0 1 .521.735l.108.71a1.5 1.5 0 0 1-.188.98l-.47.805a1.5 1.5 0 0 0-.203.814l.082 2.12a.8.8 0 0 0 .391.657l.577.342a.6.6 0 0 1 .136.922l-.55.6a.6.6 0 0 0 .054.862l1.695 1.44a1 1 0 0 1 .321.515Z\"/>";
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

/** Build a <Ir/> icon as a live SVGSVGElement (browser only). */
export function Ir(options: IconOptions = {}): SVGSVGElement {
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
