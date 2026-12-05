<div align="center">

# GeoIcons

**802 tree-shakable geographic map icons - countries, territories, world regions, and the states & provinces of North America, Central America and the Caribbean - for React, Vue, Angular, and vanilla JS.**

[geoicons.io](https://geoicons.io) · [Browse 802 icons](https://geoicons.io/icons/countries) · [Docs](https://geoicons.io/docs) · [Pricing](https://geoicons.io/pricing)

[![npm version](https://img.shields.io/npm/v/@geoicons/react.svg)](https://www.npmjs.com/package/@geoicons/react)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](./LICENSE)
[![Commercial license available](https://img.shields.io/badge/License-Commercial-brightgreen.svg)](./COMMERCIAL-LICENSE.md)
[![Star on GitHub](https://img.shields.io/badge/Star_on-GitHub-181717?logo=github)](https://github.com/getgeoicons/geoicons)

<br />

<a href="https://geoicons.io/icons/countries">
  <img src="./.github/preview.png" alt="GeoIcons preview: outline map icons of countries, continents and world regions, including the United States, Africa, the Midwest US, the British Isles and Russia" width="100%" />
</a>

</div>

---

## Quick start

```bash
npm install @geoicons/react
```

```tsx
import { UnitedStates, Japan } from '@geoicons/react/countries';
import { Europe } from '@geoicons/react/areas';
import { UsTexas } from '@geoicons/react/subdivisions';

export function Example() {
  return (
    <>
      <UnitedStates size={48} />
      <Japan size={48} strokeWidth={0.75} className="text-blue-600" />
      <Europe size={48} />
      <UsTexas size={48} />
    </>
  );
}
```

No config, no CSS import - icons inherit `currentColor` by default and pair cleanly with outline icon sets like Lucide or Heroicons. Full per-framework guides live in each package README and at [geoicons.io/docs](https://geoicons.io/docs).

## Packages

Each framework is a separate, independently versioned package. Install only what you use.

| Package                                   | Framework                                                 | Peer requirement        |
| ----------------------------------------- | --------------------------------------------------------- | ----------------------- |
| [`@geoicons/react`](./packages/react)     | React                                                     | `react >= 18`           |
| [`@geoicons/vue`](./packages/vue)         | Vue                                                       | `vue >= 3.0`            |
| [`@geoicons/angular`](./packages/angular) | Angular                                                   | `@angular/core >= 15.1` |
| [`@geoicons/vanilla`](./packages/vanilla) | Framework-free (DOM)                                      | none                    |
| [`@geoicons/core`](./packages/core)       | Shared offline license verifier (dependency of the above) | none                    |

## Why GeoIcons

- **802 geographic icons** - **258** countries & territories, **167** continents, sub-regions, blocs, peninsulas, deserts & seas, plus **377** states, provinces & parishes across 23 North American countries.
- **Tree-shakable by default** - every icon is its own named export (`"sideEffects": false`). Importing `UnitedStates` or `UsTexas` bundles only that shape.
- **Consistent 24×24 outline grid** - customize `size`, `strokeWidth`, and `stroke`/`fill` via standard props or Tailwind/CSS `currentColor`.
- **Accessible by default** - decorative (`aria-hidden`) unless you pass an `aria-label`, which switches to `role="img"` + `<title>`.
- **Zero runtime deps** - offline ES256 license verification via native Web Crypto (no network calls).

## Licensing (GPLv3 or Commercial)

GeoIcons is dual-licensed so open-source projects can use every icon free while commercial teams can fund ongoing map additions:

|                       | **GPLv3 (free)**                                          | **Commercial (paid)**                                           |
| --------------------- | --------------------------------------------------------- | --------------------------------------------------------------- |
| Cost                  | Free                                                      | One-time or annual - see [pricing](https://geoicons.io/pricing) |
| Your project must be… | Open-source under a **GPL-compatible** license (copyleft) | **Anything** - closed-source, proprietary, SaaS, client work    |
| Terms                 | [`LICENSE`](./LICENSE)                                    | [`COMMERCIAL-LICENSE.md`](./COMMERCIAL-LICENSE.md)              |

**In plain terms:** using GeoIcons under the free tier means the GPLv3 applies to _your_ project too - it must be open-source. If your app is closed-source, proprietary, or commercial, you need a **[commercial license](https://geoicons.io/pricing)**. Using the icons in a proprietary app without one violates the GPLv3.

Enforcement is **legal, not technical** - icons always render identically with **no watermark, no lock, and no network call**. Without a declared license, a single client-side `console.warn` fires once per session. Silence it offline with the optional provider:

```tsx
// Commercial - wrap once with your purchased key
<IconProvider licenseKey={process.env.NEXT_PUBLIC_GEOICONS_KEY}>…</IconProvider>

// Open-source - declare GPL compliance
<IconProvider licenseKey="GPL-MY-PROJECT-IS-OPEN-SOURCE">…</IconProvider>
```

Vue exposes `GeoiconsLicense`, Angular `provideGeoiconsLicense()`, and vanilla `initGeoiconsLicense()`. See each package README for details.

## Contributing & requests

Missing a country, region, or subdivision? [Open an issue](https://github.com/getgeoicons/geoicons/issues) to request an icon or report a border bug. Code PRs are not accepted, since this repo is the published mirror of a dual-licensed package. See [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## Security

Found a vulnerability? Please **don't** open a public issue - see [`SECURITY.md`](./SECURITY.md).

---

If GeoIcons saves you time, a [star on GitHub](https://github.com/getgeoicons/geoicons) helps other developers find it.

<div align="center">

**GeoIcons** · [geoicons.io](https://geoicons.io) · Dual-licensed [GPLv3](./LICENSE) or [Commercial](./COMMERCIAL-LICENSE.md)

</div>
