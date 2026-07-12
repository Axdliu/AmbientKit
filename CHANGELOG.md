# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Initial open-source release of AmbientKit
- 17 immersive components: backgrounds, particles, effects, UI, decorative, data, and loaders
- Shared ambient API (`intensity`, `speed`, `paused`, `reducedMotion`)
- Global configuration via `configureAmbientKit()`
- Built-in color palettes (`aurora`, `midnight`, `sunset`, `forest`, `ocean`, `ember`, `cosmic`, `wellness`)
- Expo playground app with interactive component gallery
- TypeScript support with published type definitions
- Accessibility: respects system reduced-motion preference

### Components

- **Backgrounds**: `AuroraBackground`, `MagicBackground`, `WeatherTransition`
- **Particles**: `ParticleField`, `Fireflies`, `FloatingDust`
- **Effects**: `WaterRipple`, `Confetti`, `SparkleTrail`, `LightRay`, `Meteor`
- **UI**: `GlowButton`, `GlassCard`, `AnimatedBorder`
- **Decorative**: `FloatingOrb`, `MagicCircle`
- **Data**: `EnergyProgress`, `ConstellationView`
- **Loaders**: `PremiumLoader`

## [0.1.0] - 2026-07-11

### Added

- First public version of the library

[Unreleased]: https://github.com/acornus2022/AmbientKit/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/acornus2022/AmbientKit/releases/tag/v0.1.0
