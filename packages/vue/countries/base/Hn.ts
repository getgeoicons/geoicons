// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m2.257 9.721 3.08-2.094a3 3 0 0 1 1.984-.504l3.339.331a2 2 0 0 0 1.07-.19l.916-.445a1 1 0 0 1 .806-.03l.726.289a1 1 0 0 0 .672.024l.843-.267a1 1 0 0 1 .538-.019l1.666.404q.395.097.752.294l2.618 1.457a2 2 0 0 1 .427.32l.362.354a.6.6 0 0 1-.26 1.007l-3.32.92a1 1 0 0 1-.685-.056l-.633-.291a1 1 0 0 0-1.175.255l-2.197 2.547a.6.6 0 0 1-.853.057l-.463-.413a.6.6 0 0 0-.707-.067l-1.285.767a.8.8 0 0 0-.385.776l.068.612a1 1 0 0 1-.293.824l-.335.33a1.5 1.5 0 0 1-.995.43l-.081.003a1.5 1.5 0 0 1-1.188-.513l-.284-.325a1 1 0 0 1-.24-.765l.086-.798a1 1 0 0 0-.578-1.018l-.25-.114a1 1 0 0 0-.681-.055l-.973.267a1 1 0 0 1-.874-.171l-1.928-1.482a.6.6 0 0 1-.2-.678l.531-1.483a1 1 0 0 1 .38-.49Z\"/>";

export const Hn = /*#__PURE__*/ defineComponent({
  name: 'GeoHn',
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
