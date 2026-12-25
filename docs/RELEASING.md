# Release checklist (maintainers)

This fork is **not published** by committing these files. Publishing requires explicit maintainer approval and an authenticated npm account.

## Before publishing

1. Confirm the unscoped name `easy-code-liberi` is available on npm and that you are authorized to publish it. Do not assume availability from this repository.
2. Verify upstream licensing and preserve attribution and the original AGPL-3.0 license file. The upstream repository currently contains AGPL-3.0; confirm no additional third-party notices require retention.
3. Review changes, update `CHANGELOG.md`, and set a unique semver version in `package.json`.
4. Install Node.js 20 or newer. Run `npm test`, `npm run check`, `npm run build`, and `npm pack --dry-run`.
5. Inspect the tarball file list and test actual ESM, CommonJS, TypeScript, browser, and React imports in a consuming project. The legacy script and service worker require real browser checks on localhost/HTTPS.
6. Verify the GitHub compatibility workflow passes. Check that no secrets or unrelated files are included.
7. For a first release, verify npm account email and 2FA/publishing authentication.

## Publish only after approval

```bash
npm login
npm publish --access public
```

`prepack` builds `dist/` automatically. npm publishing is irreversible for some package/version scenarios; check the exact name and version before confirming. Do not store npm tokens in the repository.

## After publication

Confirm the package page, install it in a clean project, verify imports, create a matching Git tag and GitHub release, and document upgrade instructions. To publish again, increment the version; npm will not overwrite an existing name/version.
