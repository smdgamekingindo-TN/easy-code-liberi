# Release checklist (maintainers)

Version **0.1.0 is published** to npm as `easy-code-liberi` and GitHub Packages as `@smdgamekingindo-tn/easy-code-liberi`. Future releases require explicit maintainer approval, a new version, and authenticated publishing.

## Before publishing

1. Confirm the intended package names, publishing accounts, and that the next version is not already published. The unscoped npm name `easy-code-liberi` is already in use by this project.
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

## GitHub Packages (manual publishing)

GitHub Packages uses a scoped name. Authenticate with a classic PAT with `write:packages` and run the following only after release approval and successful checks. Start with a clean working tree:

```bash
npm login --scope=@smdgamekingindo-tn --auth-type=legacy --registry=https://npm.pkg.github.com
npm pkg set name='@smdgamekingindo-tn/easy-code-liberi'
npm pkg set publishConfig.registry='https://npm.pkg.github.com'
npm publish --registry=https://npm.pkg.github.com
# Restore the unscoped npm package manifest even if publishing failed:
git restore package.json
```

Never commit the temporary scoped manifest or tokens. Check the GitHub package visibility separately. To avoid changing the working tree, future releases should use a dedicated staging directory or release script. A GitHub tag alone does not publish a GitHub Release.
