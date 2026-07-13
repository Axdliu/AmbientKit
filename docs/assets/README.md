# README media assets

Drop preview GIFs here for the root `README.md`. GitHub renders them inline when linked with relative paths.

## Hero previews

| File        | Size tip                  | Content                       |
| ----------- | ------------------------- | ----------------------------- |
| `demo1.gif` | 220×504 (iPhone vertical) | Backgrounds / aurora showcase |
| `demo2.gif` | 220×504 (iPhone vertical) | Particles / effects showcase  |
| `demo3.gif` | 220×504 (iPhone vertical) | UI / loaders showcase         |

Shown side-by-side at the top of the root `README.md`.

Use **Markdown** image syntax with repo-relative paths (e.g. `![](docs/assets/demo1.gif)`). GitHub renders these reliably; HTML `<img>` tags often do not show repo images in READMEs.

## Component previews

Place one GIF per component in `components/`. Filenames must match the table below (kebab-case).

| Filename              | Component           | Demo screen        |
| --------------------- | ------------------- | ------------------ |
| `aurora.gif`          | `AuroraBackground`  | Aurora Background  |
| `magic.gif`           | `MagicBackground`   | Magic Background   |
| `weather.gif`         | `WeatherTransition` | Weather Transition |
| `particles.gif`       | `ParticleField`     | Particle Field     |
| `fireflies.gif`       | `Fireflies`         | Fireflies          |
| `floating-dust.gif`   | `FloatingDust`      | Floating Dust      |
| `rain-field.gif`      | `RainField`         | Rain Field         |
| `ripple.gif`          | `WaterRipple`       | Water Ripple       |
| `confetti.gif`        | `Confetti`          | Confetti           |
| `sparkle-trail.gif`   | `SparkleTrail`      | Sparkle Trail      |
| `light-ray.gif`       | `LightRay`          | Light Ray          |
| `meteor.gif`          | `Meteor`            | Meteor             |
| `glow-button.gif`     | `GlowButton`        | Glow Button        |
| `glass-card.gif`      | `GlassCard`         | Glass Card         |
| `animated-border.gif` | `AnimatedBorder`    | Animated Border    |
| `floating-orb.gif`    | `FloatingOrb`       | Floating Orb       |
| `magic-circle.gif`    | `MagicCircle`       | Magic Circle       |
| `breathing-orb.gif`   | `BreathingOrb`      | Breathing Orb      |
| `energy-progress.gif` | `EnergyProgress`    | Energy Progress    |
| `constellation.gif`   | `ConstellationView` | Constellation View |
| `loader.gif`          | `PremiumLoader`     | Premium Loader     |
| `orbit-loader.gif`    | `OrbitLoader`       | Orbit Loader       |

## Recording tips

1. Record from the [live demo](https://ambient-kit-demo.vercel.app) or the Expo playground.
2. Crop to ~16:9, keep loops seamless (start/end on similar frames).
3. Target **320–480px wide** for component GIFs; **~900px+** for the hero.
4. Use [ScreenToGif](https://www.screentogif.com/), [Gifski](https://gif.ski/), or `ffmpeg` to keep file sizes small.

```bash
# Example: convert a screen recording to a looping GIF
ffmpeg -i recording.mp4 -vf "fps=12,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" -loop 0 components/meteor.gif
```
