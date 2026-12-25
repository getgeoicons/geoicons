// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import * as Vue from 'vue';
import { noteIconRender } from '@geoicons/core';

const { defineComponent, h } = Vue;

const BODY = "<path stroke-linejoin=\"round\" d=\"m9.046 18.16 2.08-1.061a4 4 0 0 1 2.12-.427l1.675.127a2 2 0 0 0 1.35-.395l.798-.598c.262-.197.471-.454.61-.75l2.206-4.7a2 2 0 0 1 1.524-1.129l.143-.02a1 1 0 0 0 .681-.424l.122-.177a.8.8 0 0 0-.196-1.105l-1.483-1.054a1 1 0 0 0-.844-.15l-.323.09a1 1 0 0 1-.88-.175l-.674-.525a1 1 0 0 0-.63-.21l-1.792.028a1 1 0 0 0-.82.45l-.582.885a1 1 0 0 1-1.12.408l-.81-.24a1 1 0 0 0-.66.032l-1.383.56a1 1 0 0 0-.595.68l-.021.085a1 1 0 0 1-.817.741l-1.028.159a2 2 0 0 1-1.733-.577l-.182-.186a.8.8 0 0 0-1.271.173l-.148.266a.8.8 0 0 1-.942.376l-.185-.06a.8.8 0 0 0-1.042.788l.036 1.165a2 2 0 0 1-.279 1.083l-.36.607a1 1 0 0 0 .144 1.208l2.619 2.688a4 4 0 0 0 1.687 1.03l1.507.465a2 2 0 0 0 1.498-.13Z\"/>";

export const Hu = /*#__PURE__*/ defineComponent({
  name: 'GeoHu',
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
