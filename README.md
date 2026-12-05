# create-sidepanel-extension

Scaffold a browser sidepanel extension with Tailwind CSS 4 + shadcn/ui — pick the framework you like.

## Usage

```bash
npm create sidepanel-extension@latest my-extension
# or
npx create-sidepanel-extension@latest my-extension
# or
pnpm create sidepanel-extension my-extension
```

The CLI asks which framework to use, or you can pass options directly:

```bash
pnpm create sidepanel-extension my-extension --framework plasmo
```

### CLI Options

| Option | Description |
| --- | --- |
| `[name]` | Target directory name (use `.` for the current directory) |
| `-f, --framework <id>` | Extension framework: `wxt` or `plasmo` |
| `-t, --template <id>` | Alias for `--framework` |
| `--ref <ref>` | Git ref (branch, tag, or commit) to download from |
| `--force` | Overwrite files if the target directory is not empty |
| `-v, --version` | Show CLI version |
| `-h, --help` | Show help |

Then:

```bash
cd my-extension
pnpm install
pnpm dev
```

Load the generated extension in `chrome://extensions` (Developer mode → Load unpacked).

## Frameworks

| Framework | Template | Notes |
| --- | --- | --- |
| [WXT](https://wxt.dev) | [`templates/wxt`](templates/wxt) | Vite-based, multi-browser (Chrome/Firefox/Edge/Safari) |
| [Plasmo](https://www.plasmo.com) | [`templates/plasmo`](templates/plasmo) | React-first, batteries included |

Every template ships the same product: a sidepanel that opens when you click the toolbar icon, shadcn/ui components (`base-nova` on `@base-ui/react` + Tailwind CSS 4), system/light/dark theme support, persisted settings, and full TypeScript.

## Demo

![Extension Demo](docs/demo.gif)

## Repository layout

```
├── bin/
│   └── cli.js        # CLI entrypoint (published to npm as create-sidepanel-extension)
├── lib/              # Modular CLI helpers (args, frameworks, scaffold)
├── test/             # Node test suite (node --test)
├── docs/             # Documentation assets (demo.gif)
└── templates/
    ├── wxt/          # WXT + shadcn/ui template
    └── plasmo/       # Plasmo + shadcn/ui template
```

Templates are downloaded from GitHub at scaffold time (via [giget](https://github.com/unjs/giget)), so the npm package stays tiny and freshly scaffolded projects always match `main`.

## Developing this repo

```bash
pnpm install                  # installs the CLI and the WXT template (pnpm workspace)
pnpm test                     # runs CLI unit & integration tests
pnpm compile:wxt              # type-checks the WXT template
pnpm build:wxt                # builds the WXT template (Chrome)
pnpm build:wxt:firefox        # builds the WXT template (Firefox)

cd templates/plasmo
pnpm install && pnpm compile && pnpm build   # the Plasmo template is standalone
```

Dependency updates (including the whole UI stack and GitHub Actions) are handled by Dependabot — see `.github/dependabot.yml`.

## Releasing

Releases are tag-triggered (see `.github/workflows/publish.yml`): bump the version, push the tag, and CI runs tests, publishes to npm (OIDC trusted publishing) + GitHub Packages, and creates the GitHub Release.

```bash
npm version <major|minor|patch>
git push --follow-tags
```

## License

MIT — see [LICENSE](LICENSE).
