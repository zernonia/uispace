# Getting started projects

The live projects on uispace.dev/getting-started/, one per framework. Each is the
template here plus `_shared/` plus the generated toggle group from `registry/generated`,
with the controller swapped for `createKeepOneOn` (step 5 of the guide).

`pnpm getting-started` writes them to `apps/site/data/getting-started.json`, which the
page hands to StackBlitz; `pnpm getting-started --test` also installs each from npm,
builds it and checks it in a browser.
