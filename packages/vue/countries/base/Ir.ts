// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m22.4 18.106.17.674a1 1 0 0 1-.652 1.195l-.118.04a1 1 0 0 0-.64.652l-.124.402a.8.8 0 0 1-.898.552l-3.189-.542a1 1 0 0 1-.822-.843l-.072-.5a.8.8 0 0 0-.617-.666l-.177-.04a1 1 0 0 0-.83.185l-.306.236a1.5 1.5 0 0 1-1.613.143l-2.27-1.187a2 2 0 0 1-.87-.896l-.767-1.573a.8.8 0 0 0-.802-.445l-.757.079a.8.8 0 0 1-.744-.347l-.37-.545a2 2 0 0 1-.3-.7l-.159-.732a2 2 0 0 0-.503-.953l-1.368-1.443a.8.8 0 0 1-.143-.893l.5-1.054a.8.8 0 0 0-.211-.957l-.46-.383a1.5 1.5 0 0 1-.421-.568L1.483 3.724a.8.8 0 0 1 .355-1.015l.305-.165a.6.6 0 0 1 .744.14l.543.641a.8.8 0 0 0 1.123.097l.756-.63a.6.6 0 0 1 .941.236l.677 1.687a2 2 0 0 0 .848.983l1.353.79a2 2 0 0 0 1.354.241l.425-.074a2 2 0 0 0 .67-.248l1.961-1.157c.257-.151.535-.263.825-.333l.82-.197a2.2 2.2 0 0 1 1.542.194l3.2 1.69a1 1 0 0 1 .521.735l.108.71a1.5 1.5 0 0 1-.188.98l-.47.805a1.5 1.5 0 0 0-.203.814l.082 2.12a.8.8 0 0 0 .391.657l.577.342a.6.6 0 0 1 .136.922l-.55.6a.6.6 0 0 0 .054.862l1.695 1.44a1 1 0 0 1 .321.515Z\"/>";

export const Ir = /*#__PURE__*/ defineComponent({
  name: 'GeoIr',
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
