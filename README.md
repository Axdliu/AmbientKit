# AmbientKit

[![CI](https://github.com/Axdliu/AmbientKit/actions/workflows/ci.yml/badge.svg)](https://github.com/Axdliu/AmbientKit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Live Demo](https://img.shields.io/badge/demo-live-7b2ff7)](https://ambient-kit-demo.vercel.app)

**Immersive React Native experiences — not just widgets.**

[GitHub](https://github.com/Axdliu/AmbientKit) · [Live Demo](https://ambient-kit-demo.vercel.app) · [Contributing](./CONTRIBUTING.md) · [Changelog](./CHANGELOG.md)

<p align="center">
  <a href="https://ambient-kit-demo.vercel.app">
    <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/demo1.gif" alt="AmbientKit demo — backgrounds and aurora" width="220" />
    <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/demo2.gif" alt="AmbientKit demo — particles and effects" width="220" />
    <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/demo3.gif" alt="AmbientKit demo — UI and loaders" width="220" />
  </a>
</p>

<p align="center"><sub><a href="https://ambient-kit-demo.vercel.app"><b>Try the live demo</b></a> — browse all 22 components in your browser</sub></p>

AmbientKit is an open-source library built on React Native Skia, Reanimated, and Gesture Handler — polished, atmospheric UI for meditation apps, AI companions, games, finance dashboards, weather, astronomy, wellness, and storytelling.

## Copy-paste in 30 seconds

**1. Install** (from GitHub until npm publish):

```bash
npm install github:Axdliu/AmbientKit#main \
  @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
npx expo install @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
```

Add Reanimated to `babel.config.js`: `plugins: ['react-native-reanimated/plugin']`

**2. Paste into `App.tsx`:**

```tsx
import { View, StyleSheet } from 'react-native';
import {
  AuroraBackground,
  Fireflies,
  GlowButton,
  configureAmbientKit,
  palettes,
} from 'ambient-kit';

configureAmbientKit({ defaultIntensity: 0.8 });

export default function App() {
  return (
    <View style={styles.root}>
      <AuroraBackground colors={palettes.wellness} style={StyleSheet.absoluteFill}>
        <Fireflies count={24} intensity={0.9} />
        <View style={styles.center}>
          <GlowButton label="Begin session" onPress={() => {}} />
        </View>
      </AuroraBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
```

Run `npx expo start` — you should see aurora, fireflies, and a glowing button.

## Why AmbientKit?

Most UI libraries give you buttons and cards. AmbientKit gives you **moods**:

| Use case            | Components                                                    |
| ------------------- | ------------------------------------------------------------- |
| Meditation & sleep  | `AuroraBackground`, `Fireflies`, `BreathingOrb`, `WaterRipple` |
| AI & storytelling   | `MagicBackground`, `MagicCircle`, `SparkleTrail`              |
| Games & celebration | `Confetti`, `Meteor`, `ParticleField`                         |
| Finance & data      | `GlassCard`, `EnergyProgress`, `AnimatedBorder`               |
| Weather & nature    | `WeatherTransition`, `RainField`, `LightRay`, `FloatingDust`  |
| Astronomy           | `ConstellationView`, `Meteor`, `MagicBackground`              |

## Component gallery

22 Skia-powered components. **[Browse them live](https://ambient-kit-demo.vercel.app)** or add preview GIFs to [`docs/assets/components/`](./docs/assets/components/) ([guide](./docs/assets/README.md)).

| Preview | Component | Description |
| :-----: | --------- | ----------- |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/aurora.gif" width="100" alt="" /> | `AuroraBackground` | Flowing aurora borealis gradients |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/magic.gif" width="100" alt="" /> | `MagicBackground` | Layered mystical atmosphere with stars |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/weather.gif" width="100" alt="" /> | `WeatherTransition` | Smooth weather mood transitions |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/particles.gif" width="100" alt="" /> | `ParticleField` | Drifting atmospheric particles |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/fireflies.gif" width="100" alt="" /> | `Fireflies` | Gentle glowing fireflies |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/floating-dust.gif" width="100" alt="" /> | `FloatingDust` | Subtle dust motes in light |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/rain-field.gif" width="100" alt="" /> | `RainField` | Layered falling rain with wind |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/ripple.gif" width="100" alt="" /> | `WaterRipple` | Interactive touch ripples |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/confetti.gif" width="100" alt="" /> | `Confetti` | Celebratory burst animation |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/sparkle-trail.gif" width="100" alt="" /> | `SparkleTrail` | Orbiting sparkle trail |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/light-ray.gif" width="100" alt="" /> | `LightRay` | Volumetric god rays |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/meteor.gif" width="100" alt="" /> | `Meteor` | Shooting stars |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/glow-button.gif" width="100" alt="" /> | `GlowButton` | Pressable with animated glow |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/glass-card.gif" width="100" alt="" /> | `GlassCard` | Frosted glass surface |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/animated-border.gif" width="100" alt="" /> | `AnimatedBorder` | Gradient border shimmer |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/floating-orb.gif" width="100" alt="" /> | `FloatingOrb` | Luminous drifting orb |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/magic-circle.gif" width="100" alt="" /> | `MagicCircle` | Mystical rotating circle |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/breathing-orb.gif" width="100" alt="" /> | `BreathingOrb` | Pulsing focus cue for breathing |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/energy-progress.gif" width="100" alt="" /> | `EnergyProgress` | Glowing progress bar |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/constellation.gif" width="100" alt="" /> | `ConstellationView` | Connected star constellation |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/loader.gif" width="100" alt="" /> | `PremiumLoader` | Elegant orbiting loader |
| <img src="https://raw.githubusercontent.com/Axdliu/AmbientKit/main/docs/assets/components/orbit-loader.gif" width="100" alt="" /> | `OrbitLoader` | Multi-dot orbital loader |

## Built with

AmbientKit is built on the same stack most high-end RN animation work uses:

| | |
| - | - |
| Rendering | [@shopify/react-native-skia](https://shopify.github.io/react-native-skia/) |
| Motion | [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) |
| Gestures | [react-native-gesture-handler](https://docs.swmansion.com/react-native-gesture-handler/) |
| Tooling | TypeScript · Expo compatible · pnpm monorepo |

## Used in

Projects and demos using AmbientKit:

| Project | Description |
| ------- | ----------- |
| **[Live web demo](https://ambient-kit-demo.vercel.app)** | Interactive gallery of all 22 components (RN Web + Skia) |
| **[Expo playground](./apps/playground/)** | Native + web dev gallery in this repo |

*Built something with AmbientKit? [Open a PR](https://github.com/Axdliu/AmbientKit/pulls) to add your app or site here.*

## Install

> **Note:** `ambient-kit` is not on npm yet. Install from GitHub for now (npm publish is on the [roadmap](#roadmap)).

```bash
npm install github:Axdliu/AmbientKit#main \
  @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
```

Or with pnpm in a monorepo:

```bash
pnpm add ambient-kit@github:Axdliu/AmbientKit#main \
  @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
```

Once published to npm:

```bash
npm install ambient-kit @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
```

Expo projects:

```bash
npx expo install @shopify/react-native-skia react-native-reanimated react-native-gesture-handler
# then add ambient-kit from GitHub as above
```

Add the Reanimated Babel plugin to `babel.config.js`:

```js
module.exports = {
  plugins: ['react-native-reanimated/plugin'],
};
```

## Consistent API

Every component shares the same ambient controls:

| Prop            | Type        | Default | Description                    |
| --------------- | ----------- | ------- | ------------------------------ |
| `intensity`     | `0–1`       | `0.7`   | Effect strength                |
| `speed`         | `number`    | `1`     | Animation speed multiplier     |
| `paused`        | `boolean`   | `false` | Pause animations               |
| `reducedMotion` | `boolean`   | system  | Override accessibility setting |
| `style`         | `ViewStyle` | —       | Container style                |

```tsx
<AuroraBackground intensity={0.5} speed={0.8} paused={false} />
```

## Global configuration

```tsx
import { configureAmbientKit, palettes } from 'ambient-kit';

configureAmbientKit({
  defaultIntensity: 0.7,
  defaultSpeed: 1,
  respectReducedMotion: true,
});

// Built-in palettes: aurora, midnight, sunset, forest, ocean, ember, cosmic, wellness
<AuroraBackground colors={palettes.cosmic} />;
```

## Live demo & playground

**[ambient-kit-demo.vercel.app](https://ambient-kit-demo.vercel.app)** — interactive web demo of every component (React Native Web + Skia via CanvasKit, deployed on Vercel).

> **Note:** The web demo uses [React Native Skia's web support](https://shopify.github.io/react-native-skia/docs/getting-started/web/) (CanvasKit WASM). Native iOS/Android remains the primary target and offers the best performance.

### Run locally

**Requirements:** Node.js 20+ · pnpm 10+

```bash
git clone https://github.com/Axdliu/AmbientKit.git
cd AmbientKit
pnpm install
pnpm playground        # Expo dev server (iOS / Android / web)
pnpm playground:ios    # iOS simulator
pnpm playground:android
```

### Development commands

| Command              | Description                        |
| -------------------- | ---------------------------------- |
| `pnpm typecheck`     | TypeScript across all packages     |
| `pnpm build`         | Build the library                  |
| `pnpm build:demo`    | Export the web demo to `dist/`     |
| `pnpm format:check`  | Verify Prettier formatting (CI)    |
| `pnpm format`        | Auto-format the codebase           |

## Project structure

```
AmbientKit/
├── packages/ambient-kit/    # Library source (published package)
├── apps/playground/         # Expo gallery + web demo
├── docs/assets/             # README preview GIFs
├── .github/                 # CI, issue templates, release workflow
└── README.md
```

## Roadmap

- [x] Open-source release on GitHub
- [x] Interactive playground + Vercel web demo
- [x] Branch protection & CI on `main`
- [ ] npm publish (`ambient-kit@0.1.0`)
- [ ] Skia shader-based aurora for GPU performance
- [ ] Documentation site with live previews
- [ ] Component composition recipes (e.g. "Meditation Screen", "AI Chat")
- [ ] Accessibility audit & screen reader labels

## Contributing

Contributions are welcome via **pull request** to `main`. The branch is protected — PRs must pass CI (`Typecheck & Build`, `Format Check`) before merging.

- [CONTRIBUTING.md](./CONTRIBUTING.md) — development setup and PR guidelines
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — community standards
- [SECURITY.md](./SECURITY.md) — reporting vulnerabilities
- [SUPPORT.md](./SUPPORT.md) — getting help
- [CHANGELOG.md](./CHANGELOG.md) — release history

## Community

| Resource         | Link                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| Repository       | [github.com/Axdliu/AmbientKit](https://github.com/Axdliu/AmbientKit)                            |
| Bug reports      | [Open an issue](https://github.com/Axdliu/AmbientKit/issues/new?template=bug_report.yml)          |
| Feature requests | [Request a feature](https://github.com/Axdliu/AmbientKit/issues/new?template=feature_request.yml) |
| Questions        | [GitHub Discussions](https://github.com/Axdliu/AmbientKit/discussions)                            |
| Security         | [Private advisory](https://github.com/Axdliu/AmbientKit/security/advisories/new)                  |

## License

MIT © [AmbientKit Contributors](./LICENSE)
