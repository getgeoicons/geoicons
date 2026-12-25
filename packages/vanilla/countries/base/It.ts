// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { noteIconRender } from '@geoicons/core';

const BODY = "<path stroke-linejoin=\"round\" d=\"M11.62 7.52c.153.213.35.392.578.523l.783.45a1 1 0 0 1 .444.536l.388 1.103a2 2 0 0 0 .586.856l.726.622a1 1 0 0 0 .698.24l.541-.026a1 1 0 0 1 .996.683l.076.228a1 1 0 0 0 .552.601l1.254.543a3 3 0 0 1 .97.673l.538.559a.679.679 0 0 1-.859 1.04l-.895-.581a.651.651 0 0 0-.944.824l.478 1.012a1 1 0 0 1-.164 1.099l-.972 1.07a.648.648 0 0 1-1.068-.704l.33-.725a1 1 0 0 0 .06-.664l-.234-.908a2 2 0 0 0-.624-1.01l-1.788-1.557a2 2 0 0 0-.67-.384l-1.103-.376a2 2 0 0 1-.685-.398l-2.021-1.797a2 2 0 0 1-.528-.75l-.637-1.59a2 2 0 0 0-1.06-1.09l-.725-.314a1 1 0 0 0-.935.074l-.97.617a.6.6 0 0 1-.87-.263L3.03 5.853a1 1 0 0 1-.008-.792l.339-.81a1 1 0 0 1 .403-.468l1.217-.738a.6.6 0 0 1 .761.117l.23.26a.6.6 0 0 0 .903-.001l1.231-1.409a1 1 0 0 1 .561-.323l2.095-.41a1 1 0 0 1 .75.152l1.47.987a1 1 0 0 1 .427.656l.088.496a1 1 0 0 1-.69 1.13l-.749.231a1 1 0 0 0-.694.81l-.066.444c-.069.47.047.948.323 1.334Zm-5.482 6.038-.322.097a1 1 0 0 0-.703 1.087l.278 2.128a.982.982 0 0 0 1.949-.006l.234-1.883a1 1 0 0 0-.081-.534l-.155-.343a1 1 0 0 0-1.2-.546Zm5.896 6.38-.582-.213a.712.712 0 0 0-.558 1.307l2.863 1.406a.823.823 0 0 0 1.186-.751l-.018-1.303a.6.6 0 0 0-.716-.58l-1.103.217a2 2 0 0 1-1.072-.083Z\"/>";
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

/** Build a <It/> icon as a live SVGSVGElement (browser only). */
export function It(options: IconOptions = {}): SVGSVGElement {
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
