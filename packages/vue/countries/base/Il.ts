// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m9.587 11.127-.083-.304a1.5 1.5 0 0 1 .06-.965l1.07-2.593a5 5 0 0 0 .26-.833l.602-2.741a.8.8 0 0 1 .867-.624l1.026.111a.6.6 0 0 0 .634-.407l.267-.802a.6.6 0 0 1 .695-.397l.682.146a.6.6 0 0 1 .465.698l-.78 4.144a.6.6 0 0 1-.838.435l-.893-.404a.75.75 0 0 0-1.011.421l-.425 1.138a1 1 0 0 0-.01.67l.449 1.319a.55.55 0 0 1-.048.458l-.692 1.163a.6.6 0 0 0 .61.9l1.404-.224a.5.5 0 0 1 .559.634l-2.662 9.15a.3.3 0 0 1-.567.026l-3.272-8.262a.8.8 0 0 1 .184-.866l1.235-1.21a.8.8 0 0 0 .212-.781Z\"/>";

export const Il = /*#__PURE__*/ defineComponent({
  name: 'GeoIl',
  inheritAttrs: false,
  props: {
    size: { type: [Number, String], default: 24 },
    strokeWidth: { type: [Number, String], default: 1 },
  },
  setup(props, { attrs }) {
    // Compliance nudge: warns once if icons render without the GeoiconsLicense plugin.
    // Client-only + deferred inside noteIconRender; no-op during SSR.
    noteIconRender();
    // uid is stable per instance — compute once. Prefer Vue 3.5+ useId()
    // (SSR-safe, cross-app-unique); fall back to the per-instance uid on 3.0–3.4.
    const uid =
      typeof Vue.useId === 'function'
        ? Vue.useId()
        : `geo-${Vue.getCurrentInstance()?.uid ?? 0}`;
    // Read attrs['aria-label'] inside the render fn (not setup) so a reactive
    // aria-label stays in sync — setup runs once, only the render fn re-runs.
    return () => {
      const label = attrs['aria-label'] as string | undefined;
      return h(
        'svg',
        {
          viewBox: '0 0 24 24',
          width: props.size,
          height: props.size,
          stroke: 'currentColor',
          'stroke-width': props.strokeWidth,
          fill: 'none',
          role: label ? 'img' : undefined,
          ...attrs,
          'aria-labelledby': label ? `${uid}-title` : undefined,
          'aria-hidden': label ? undefined : true,
        },
        [
          label ? h('title', { id: `${uid}-title` }, label) : null,
          h('g', { innerHTML: BODY }),
        ],
      );
    };
  },
});
