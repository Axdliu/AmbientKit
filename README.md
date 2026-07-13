# AmbientKit

[![CI](https://github.com/Axdliu/AmbientKit/actions/workflows/ci.yml/badge.svg)](https://github.com/Axdliu/AmbientKit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Live Demo](https://img.shields.io/badge/demo-live-7b2ff7)](https://ambient-kit-demo.vercel.app)

**Immersive React Native experiences — not just widgets.**

[GitHub](https://github.com/Axdliu/AmbientKit) · [Live Demo](https://ambient-kit-demo.vercel.app) · [Contributing](./CONTRIBUTING.md) · [Changelog](./CHANGELOG.md)

> **[Try the live demo](https://ambient-kit-demo.vercel.app)** — browse and interact with all 22 components in your browser (React Native Web + Skia).

AmbientKit is an open-source library built on React Native Skia, Reanimated, and Gesture Handler. It gives developers polished, atmospheric UI for meditation apps, AI companions, games, finance dashboards, weather experiences, astronomy tools, wellness flows, and storytelling — without hand-rolling complex animations.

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

## Quick start

```tsx
import { AuroraBackground, Fireflies, GlowButton, configureAmbientKit } from 'ambient-kit';

configureAmbientKit({ defaultIntensity: 0.8 });

export function MeditationScreen() {
  return (
    <AuroraBackground>
      <Fireflies count={20} />
      <GlowButton label="Begin" onPress={() => {}} />
    </AuroraBackground>
  );
}
```

## Components (22)

### Backgrounds

- `AuroraBackground` — flowing aurora borealis gradients
- `MagicBackground` — layered mystical atmosphere with stars
- `WeatherTransition` — smooth weather mood transitions

### Particles

- `ParticleField` — drifting atmospheric particles
- `Fireflies` — gentle glowing fireflies
- `FloatingDust` — subtle dust motes in light

### Effects

- `WaterRipple` — interactive touch ripples
- `Confetti` — celebratory burst animation
- `SparkleTrail` — orbiting sparkle trail

### UI

- `GlowButton` — pressable with animated glow
- `GlassCard` — frosted glass surface
- `AnimatedBorder` — gradient border shimmer

### Decorative

- `FloatingOrb` — luminous drifting orb
- `MagicCircle` — mystical rotating circle
- `BreathingOrb` — pulsing focus cue for breathing flows

### Data

- `EnergyProgress` — glowing progress bar
- `ConstellationView` — connected star constellation

### Ambient

- `LightRay` — volumetric god rays
- `Meteor` — shooting stars
- `RainField` — layered falling rain with configurable wind

### Loaders

- `PremiumLoader` — elegant orbiting loader
- `OrbitLoader` — configurable multi-dot orbital loader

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

## Tech stack

- React Native
- [@shopify/react-native-skia](https://shopify.github.io/react-native-skia/)
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [react-native-gesture-handler](https://docs.swmansion.com/react-native-gesture-handler/)
- Expo compatible
- TypeScript first

## Project structure

```
AmbientKit/
├── packages/ambient-kit/    # Library source (published package)
├── apps/playground/         # Expo gallery + web demo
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
