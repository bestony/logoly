# Contribute to This Project

## Feature Request

If you want to request for a new feature, you may open an issue and tell me what you want.

If possible, attach a screenshot or an image to help me understand.

[**Open an Issue**](https://github.com/bestony/logoly/issues/new?assignees=&labels=&template=feature_request.md&title=)

## Bug Report

If you want to report a bug, you may open an issue.

If possible, please include steps to reproduce the bug.

[**Open an Issue**](https://github.com/bestony/logoly/issues/new?assignees=&labels=&template=bug_report.md&title=)

## Make Contribution

If you want to contribute to this project, fork the project first, and then clone the project and make changes on your own repository,

Once you pushed into your own repository, you may open a pull request.

## Local Development Setup

1. Install Node.js 22.12 or newer.
2. Install dependencies with `npm install` (or `npm ci`).
3. Start the site with `npm run dev`.
4. See the [Development Guide](docs/development.md) for how the code is organized.
5. Before you open a pull request, run `npm run check:fix`, `npm run typecheck`, `npm test` and `npm run build`.

> The project uses npm. Please don't use Bun, pnpm or yarn, so that `package-lock.json` stays the only lockfile.
