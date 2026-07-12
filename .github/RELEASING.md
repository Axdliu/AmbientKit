# Releasing AmbientKit

This guide is for maintainers publishing new versions to npm.

## Prerequisites

- npm account with publish access to the `ambient-kit` package
- `NPM_TOKEN` secret configured in GitHub repository settings
- All changes documented in [CHANGELOG.md](../CHANGELOG.md)

## Release process

### 1. Prepare the release

1. Update version in `packages/ambient-kit/package.json` (semver)
2. Move `[Unreleased]` changelog entries to a new version section with date
3. Open a PR with these changes
4. Ensure CI passes (`typecheck`, `build`, `format:check`)

### 2. Create a GitHub Release

1. Merge the release PR to `main`
2. Create a [new GitHub Release](https://github.com/acornus2022/AmbientKit/releases/new)
3. Tag format: `v0.1.0` (must match package version with `v` prefix)
4. Title: `v0.1.0` or a descriptive release name
5. Paste the changelog section for this version in the release notes
6. Publish the release

The **Release** GitHub Action will automatically build and publish to npm.

### 3. Manual publish (fallback)

If CI publish fails:

```bash
pnpm install
pnpm build
cd packages/ambient-kit
npm login
pnpm publish --access public
```

## Versioning

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR**: breaking API changes
- **MINOR**: new components or backward-compatible features
- **PATCH**: bug fixes, performance improvements

## Post-release

- [ ] Verify package on [npm](https://www.npmjs.com/package/ambient-kit)
- [ ] Update playground if needed
- [ ] Announce in GitHub Discussions / social channels
