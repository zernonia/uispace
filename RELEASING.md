# Releasing uispace

The `@uispace/*` packages are published to npm with **trusted publishing**: GitHub Actions proves to npm which repo and workflow is publishing (OIDC), npm hands it a token that lives for one publish, and no npm token is ever created or stored. Once the repo is public, every version also gets a signed provenance statement linking it to the commit it was built from.

```mermaid
flowchart LR
  A["pnpm release 0.2.0<br/>(your machine)"] -->|"bumps 11 packages,<br/>tags v0.2.0, pushes"| B["GitHub<br/>release.yml"]
  B -->|"waits for you in the<br/>npm environment"| C["Approve<br/>(optional)"]
  C --> D["check → pack → npm publish"]
  D -->|"OIDC: repo + workflow + environment"| E["npm<br/>@uispace/*"]
```

Published, in order: `core`, `theme`, `scenes`, `maps`, `sound`, `web`, `react`, `vue`, `svelte`, `solid`, `angular` (the list is in `scripts/packages.mjs`). `@uispace/pro` is private and never published.

## One-time setup

npm can only trust a workflow for a package that already exists, so 0.1.0 goes out from your machine once.

1. **Rename the repo** to `zernonia/uispace` (every `package.json` points there, and npm checks it).
2. **Turn on 2FA** on your npm account if it isn't on, and update npm: `npm install -g npm@latest` (11.15 or later).
3. **Publish 0.1.0 locally**:
   ```sh
   git pull && pnpm install
   npm login
   pnpm publish:first          # builds, then publishes them all
   ```
4. **Trust the workflow** for every package:
   ```sh
   pnpm trust                  # approve the first prompt with 2FA, tick "skip 2FA for 5 minutes"
   ```
   This links each package to `zernonia/uispace`, `.github/workflows/release.yml` and the `npm` environment. Each link must be used for a publish within 2 days, or it expires and has to be made again (`npm trust list` / `npm trust revoke`), so do the first release below soon after.
5. **Lock it down** on npmjs.com, for each package: Settings → Publishing access → *Require two-factor authentication and disallow tokens*. Trusted publishing still works; stolen tokens no longer can. Then `npm logout` on your machine.
6. **Optional, recommended:** in GitHub → Settings → Environments → `npm`, add yourself as a required reviewer. Each release then waits for your click before it can publish.

## Every release

```sh
pnpm test                    # full suite before a release
pnpm check:picked && pnpm check:picked --set=templates,scenes           # every component, with only the CSS the theme's plugin keeps for it
pnpm sweep && pnpm sweep --set=blocks,templates --fw=react,angular,web   # a real mouse on everything
pnpm release patch           # or minor, major, or an exact version like 0.2.0
```

That bumps all 11 `package.json` files to the same version, commits `Release v0.1.1`, tags `v0.1.1` and pushes. The tag starts the **Release** workflow; follow it in the Actions tab. It checks the tag matches every package version, runs `pnpm check` (build, types, tree-shaking and the tests that need no browser), and publishes only versions that aren't on npm yet, so re-running a failed release is safe.

- **Dry run on GitHub:** Actions → Release → Run workflow (dry run is on by default).
- **Dry run locally:** `pnpm release:check` (also runs `pnpm check:shake`, which fails if a package stops tree-shaking).
- **Pre-release:** `pnpm release 0.2.0-beta.1` publishes under the `next` tag, so `npm install @uispace/core` keeps getting the stable version.
- **`--no-push`:** `pnpm release patch --no-push` commits and tags without pushing.

## If a publish fails

| Error | Usually means |
| --- | --- |
| `E404` / `ENEEDAUTH` on publish | The trusted publisher doesn't match: repo name, workflow file name (`release.yml`) or environment (`npm`) differs from what `pnpm trust` set, or the link expired after 2 days. |
| `version does not match tag` | A package wasn't bumped; use `pnpm release`, not a hand-made tag. |
| `E403 cannot publish over` | That version is already on npm; bump again. |
