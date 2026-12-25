// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m4.594 9.727-1.52.632a1 1 0 0 1-.715.02l-.202-.07a1 1 0 0 1-.495-1.507l1.995-2.93a1.15 1.15 0 0 1 1.761-.17L6.907 7.18a1.5 1.5 0 0 1 .426.838l.262 1.708a.6.6 0 0 0 .955.387l.256-.194a.8.8 0 0 0 .305-.777l-.318-1.801a.71.71 0 0 1 1.359-.385l.274.693a.6.6 0 0 0 1.098.042l.34-.701a1 1 0 0 1 .883-.562l.419-.008a1 1 0 0 1 .772.345l.467.538a.8.8 0 0 0 1.123.085l.766-.652a.6.6 0 0 0 .206-.533l-.1-.775a.6.6 0 0 1 .537-.674l.422-.041a.6.6 0 0 1 .609.356l.38.868a.6.6 0 0 0 .864.27l1.162-.717a.3.3 0 0 1 .451.318l-.448 2.106a.8.8 0 0 0 .428.883l1.145.567a1 1 0 0 1 .556.934l-.038.993a2 2 0 0 1-.262.915l-1.037 1.818a3.7 3.7 0 0 1-1.304 1.336l-5.374 3.237a3 3 0 0 1-1.064.39l-1.077.177a3 3 0 0 1-1.919-.325l-2.173-1.183a2 2 0 0 0-1.311-.21l-1.71.308a.6.6 0 0 1-.703-.525l-.04-.376a.6.6 0 0 1 .505-.658l.873-.133a.833.833 0 0 0 .69-.992 1.7 1.7 0 0 0-.343-.72l-.214-.26a1 1 0 0 0-.809-.365l-2.393.085a.838.838 0 0 1-.128-1.67l2.42-.285a1 1 0 0 0 .748-.49l.104-.18a1 1 0 0 0-.565-1.456l-.104-.033a1 1 0 0 0-.684.03Z\"/>";

export const Is = /*#__PURE__*/ defineComponent({
  name: 'GeoIs',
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
