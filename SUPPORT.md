# Support

Thanks for using AmbientKit! Here's how to get help.

## Documentation

- [README](./README.md) — install, quick start, and API overview
- [CONTRIBUTING.md](./CONTRIBUTING.md) — development setup and contribution guide
- [CHANGELOG.md](./CHANGELOG.md) — release history
- [Playground](./apps/playground/) — run `pnpm playground` locally or visit the [live demo](https://ambient-kit-demo.vercel.app)

## Community

- **Bug reports**: [Open an issue](https://github.com/acornus2022/AmbientKit/issues/new?template=bug_report.yml)
- **Feature requests**: [Open an issue](https://github.com/acornus2022/AmbientKit/issues/new?template=feature_request.yml)
- **Discussions**: [GitHub Discussions](https://github.com/acornus2022/AmbientKit/discussions) (enable in repo settings)
- **Security issues**: see [SECURITY.md](./SECURITY.md) — do not file public issues

## Frequently Asked Questions

### Does AmbientKit work with Expo?

Yes. AmbientKit supports Expo managed workflow. Install peer dependencies with `npx expo install`.

### What are the peer dependencies?

- `@shopify/react-native-skia`
- `react-native-reanimated`
- `react-native-gesture-handler`
- `react` and `react-native`

### Animations are not running. What should I check?

1. Add `react-native-reanimated/plugin` as the **last** plugin in `babel.config.js`
2. Rebuild the native app after installing Skia/Reanimated
3. Check that `paused` and `reducedMotion` props are not disabling animations

### Can I use individual components without a full-screen background?

Yes. Most particle and effect components use `pointerEvents="none"` and can be layered over any screen.

### How do I reduce animation intensity for performance?

Use the `intensity` prop (0–1) and lower `count` on particle components. Set `paused={true}` to disable animations entirely.

## Commercial Support

Commercial support and consulting are not offered at this time. For enterprise needs, open a [Discussion](https://github.com/acornus2022/AmbientKit/discussions) to gauge community interest.
