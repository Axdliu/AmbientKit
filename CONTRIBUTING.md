# Contributing to AmbientKit

Thank you for helping build AmbientKit! This guide covers how to get set up and contribute.

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](./CODE_OF_CONDUCT.md). By participating, you agree to uphold it. Report issues to **axdliu@gmail.com** or via GitHub.

## Development setup

**Requirements:** Node.js 20+ (see [.nvmrc](./.nvmrc)), pnpm 10+

```bash
git clone https://github.com/acornus2022/AmbientKit.git
cd ambient-kit
pnpm install
pnpm playground
```

### Useful commands

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `pnpm playground`   | Start Expo component gallery       |
| `pnpm typecheck`    | Run TypeScript across all packages |
| `pnpm build`        | Build the library for npm          |
| `pnpm format`       | Format code with Prettier          |
| `pnpm format:check` | Verify formatting (used in CI)     |

## Project layout

- `packages/ambient-kit/src/core/` — shared types, hooks, utilities, theme
- `packages/ambient-kit/src/components/` — component implementations grouped by category
- `apps/playground/` — Expo app to preview and test components
- `.github/` — CI workflows, issue templates, release process

## Adding a component

1. Create the component in the appropriate category folder under `src/components/`
2. Follow the shared API (`AmbientBaseProps`, `intensity`, `speed`, `paused`, `reducedMotion`)
3. Export from the category `index.ts` and `src/components/index.ts`
4. Add a demo entry in `apps/playground/App.tsx`
5. Document props with TSDoc comments
6. Add an entry to [CHANGELOG.md](./CHANGELOG.md) under `[Unreleased]`

### API conventions

```tsx
export interface MyComponentProps extends AmbientBaseProps {
  /** Describe custom props */
  color?: string;
}

/**
 * One-line description of the experience.
 * Mention ideal use cases.
 */
export function MyComponent({
  style,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: MyComponentProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  // ...
}
```

### Animation guidelines

- Use `useAmbientClock` for looping animations
- Respect `reducedMotion` and `paused` props
- Prefer Skia Canvas for visual effects, Reanimated for layout/press animations
- Keep particle counts configurable via `count` prop
- Avoid hooks inside loops — extract sub-components instead

## Pull requests

1. Fork the repo and create a feature branch from `main`
2. Run `pnpm typecheck`, `pnpm build`, and `pnpm format:check` before submitting
3. Add or update playground demos for visual changes
4. Fill out the [pull request template](.github/pull_request_template.md)
5. Write clear commit messages focused on _why_

### Commit message style

Use concise, imperative messages:

```
Add FloatingDust component for atmospheric overlays
Fix WaterRipple not responding on Android
Update README install instructions for Expo SDK 52
```

## Reporting issues

- **Bugs**: [Bug report template](https://github.com/acornus2022/AmbientKit/issues/new?template=bug_report.yml)
- **Features**: [Feature request template](https://github.com/acornus2022/AmbientKit/issues/new?template=feature_request.yml)
- **Security**: see [SECURITY.md](./SECURITY.md) — never file public issues for vulnerabilities
- **Questions**: [GitHub Discussions](https://github.com/acornus2022/AmbientKit/discussions) or [SUPPORT.md](./SUPPORT.md)

## Maintainer resources

- [Releasing a version](.github/RELEASING.md)
- [CHANGELOG.md](./CHANGELOG.md)

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
