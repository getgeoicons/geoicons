// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m8.596 17.6 5.17 4.373a1 1 0 0 0 .55.232l2.743.265a1 1 0 0 0 .94-.458l.74-1.162a1 1 0 0 1 1.107-.427l1.839.503a.687.687 0 0 0 .681-1.133l-1.66-1.765a1 1 0 0 1-.267-.774l.104-1.167a1 1 0 0 0-.322-.828l-3.092-2.82a2 2 0 0 1-.403-.511l-.576-1.045a2 2 0 0 1 .113-2.115l.56-.798c.174-.25.29-.535.337-.835l.11-.688a1 1 0 0 0-.771-1.132l-.961-.214a1 1 0 0 1-.726-.643l-.652-1.846a1 1 0 0 0-.818-.658l-3.341-.423a.8.8 0 0 0-.752.329l-.892 1.248a1 1 0 0 1-.516.374l-.74.23a.8.8 0 0 0-.561.731l-.125 3.08a2 2 0 0 1-.969 1.635l-3.58 2.148a1 1 0 0 0-.443 1.145l.538 1.791a1 1 0 0 0 .773.696l1.765.332c.369.07.722.209 1.04.409z\"/>";

export const Iq = /*#__PURE__*/ defineComponent({
  name: 'GeoIq',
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
