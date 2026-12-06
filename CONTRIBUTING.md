# Contributing to DSA Study Hub

Thank you for your interest in contributing to **DSA Study Hub**. All contributors are expected to follow our [Code of Conduct](./CODE_OF_CONDUCT.md).

## Prerequisites

- **Node.js**: `>=20.19.0 <=24.x` (see [package.json](./package.json))
- **pnpm**: `11.x` (`corepack enable` or install `pnpm`)

## Getting Started

1. Fork the repository on GitHub: <https://github.com/abhintr2006/DSA>
2. Clone your fork and create a feature or fix branch from `main`:

   ```bash
   git clone https://github.com/<your-username>/DSA.git
   cd DSA
   git checkout -b feat/your-change
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the development server:

   ```bash
   pnpm run dev
   ```

## Making Changes

- **Adding or updating DSA programs**: Register menu entries in `src/data/constants.ts` and implement step-by-step logic in `src/hooks/useProgramSimulator.ts`.
- **UI & Components**: Keep components modular under `src/components/`, follow TypeScript strict mode, and style with Tailwind CSS v4 utilities.
- **Dependencies**: Always use `pnpm` so `pnpm-lock.yaml` stays in sync.

## Checks Before Opening a Pull Request

Run typechecking, production build, and linting before submitting:

```bash
pnpm exec tsc -p tsconfig.app.json --noEmit
pnpm exec tsc -p tsconfig.node.json --noEmit
pnpm run build
pnpm run lint
```

## Pull Request Process

1. Keep pull requests focused on a single feature, fix, or documentation update.
2. Describe what changed and why in the PR description, and include screenshots for UI changes.
3. Ensure all CI checks (CodeQL, Vercel, and Netlify previews) pass.

## Reporting Bugs & Security Issues

- For bugs or feature requests, open an issue on GitHub with steps to reproduce.
- For security vulnerabilities, follow [SECURITY.md](./SECURITY.md) instead of opening a public issue with sensitive details.

## License

By contributing, you agree that your contributions will be licensed under the GNU General Public License v3.0. See [LICENSE](./LICENSE) for details.
