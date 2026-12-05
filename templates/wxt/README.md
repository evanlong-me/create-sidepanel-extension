# Sidepanel Extension Template

A modern browser extension template with sidepanel support, built with WXT + Tailwind CSS 4 + shadcn/ui.

## Features

- 🖥️ **Sidepanel Interface** - Click extension icon to open browser sidepanel (Chrome/Edge `sidePanel` + Firefox `sidebarAction`)
- ⚡ **WXT Framework** - Next-generation Web Extension development framework
- ⚛️ **React** - Modern UI framework with TypeScript support
- 🎨 **Tailwind CSS 4** - Latest utility-first CSS framework
- 🛠️ **shadcn/ui Ready** - Pre-configured for beautiful, accessible React components (`base-nova` on `@base-ui/react`)
- 🌙 **Theme Management** - System/Light/Dark theme support
- 💾 **Local Storage** - Persistent data storage with WXT Storage API
- ⚙️ **Runtime Configuration** - Built-in runtime config system with type safety (`WXT_*` env vars)
- 🔧 **TypeScript** - Full type safety and developer experience
- 🎯 **Modern Development** - Hot reload, modern build tools
- 🔄 **Always Up-to-Date** - Dependabot keeps the UI stack on the latest versions

## Demo

![Extension Demo](https://raw.githubusercontent.com/evanlong-me/create-sidepanel-extension/main/docs/demo.gif)

*Watch how the sidepanel extension works: click the extension icon to open the sidepanel interface.*

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm (recommended) or npm

### Installation

**Option A: CLI (recommended)**

```bash
npm create sidepanel-extension@latest my-extension
# or
npx create-sidepanel-extension@latest my-extension
# or
pnpm create sidepanel-extension my-extension

cd my-extension
```

**Option B: Download directly**

Grab just this template from the
[create-sidepanel-extension](https://github.com/evanlong-me/create-sidepanel-extension)
monorepo:

```bash
pnpm dlx giget gh:evanlong-me/create-sidepanel-extension/templates/wxt my-extension
cd my-extension
```

**Then:**

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Start development**
   ```bash
   pnpm dev
   ```

3. **Load extension in browser**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked extension"
   - Select the `.output/chrome-mv3` folder

### Usage

1. Click the extension icon in the browser toolbar
2. The sidepanel will open on the right side
3. Start customizing the template for your needs

## Project Structure

```
sidepanel-extension-wxt-template/
├── entrypoints/           # Extension entry points
│   ├── background.ts      # Background script
│   ├── content.ts         # Content script (optional)
│   └── sidepanel/         # Sidepanel UI
│       ├── App.tsx        # Main React app
│       ├── index.html     # HTML template
│       └── main.tsx       # React entry point
├── components/            # React components
│   ├── sidepanel/         # Sidepanel header and tab views
│   └── ui/                # shadcn/ui components
├── lib/                   # Shared modules & utilities
│   ├── settings.ts        # Typed WXT storage items & defaults
│   ├── sidepanel.ts       # Cross-browser sidepanel initialization
│   └── utils.ts           # Common utilities (cn)
├── hooks/                 # Custom React hooks
│   ├── use-mobile.ts      # Responsive breakpoint hook
│   ├── use-settings.ts    # Settings storage hook
│   └── use-theme.ts       # Theme management hook
├── assets/                # Static assets (tailwind.css)
├── public/                # Public assets (icons)
├── .env.example           # Example WXT_* environment variables
├── app.config.ts          # Runtime configuration
├── components.json        # shadcn/ui configuration
├── wxt.config.ts          # WXT configuration
└── package.json           # Dependencies and scripts
```

## Adding shadcn/ui Components

This template is pre-configured for shadcn/ui (`base-nova` style backed by `@base-ui/react`). To add components:

```bash
# Example: Add a button component
pnpm dlx shadcn@latest add button

# Example: Add a dialog component
pnpm dlx shadcn@latest add dialog
```

The components will be automatically added to `components/ui/` with proper styling.

## Development Commands

```bash
# Development mode with hot reload (Chrome by default)
pnpm dev

# Development for specific browsers
pnpm dev:chrome
pnpm dev:firefox
pnpm dev:edge
pnpm dev:safari

# Build for production (Chrome by default)
pnpm build

# Build for specific browsers
pnpm build:chrome
pnpm build:firefox
pnpm build:edge
pnpm build:safari

# Create extension zip files
pnpm zip
pnpm zip:chrome
pnpm zip:firefox
pnpm zip:edge
pnpm zip:safari

# Type checking
pnpm compile
```

## Customization

### Styling

- Edit `assets/tailwind.css` for global styles
- Modify theme colors in `components.json`
- Tailwind CSS 4 configuration in `wxt.config.ts`

### Extension Configuration

- Update manifest permissions in `wxt.config.ts`
- Modify extension metadata in `package.json`
- Add `WXT_*` variables in `.env` (see `.env.example`) and read them in `app.config.ts`
- Change icons in `public/icon/`

### Sidepanel Content

- Edit `entrypoints/sidepanel/App.tsx` and `components/sidepanel/` for main UI
- Add new routes/pages as needed
- Extend with additional React components

## Browser Support

This extension supports all major browsers through WXT's universal browser compatibility:

- ✅ **Chrome** (Manifest V3) - `pnpm dev:chrome`, `pnpm build:chrome`
- ✅ **Firefox** (Manifest V2) - `pnpm dev:firefox`, `pnpm build:firefox`
- ✅ **Edge** (Manifest V3) - `pnpm dev:edge`, `pnpm build:edge`
- ✅ **Safari** (Manifest V2) - `pnpm dev:safari`, `pnpm build:safari`
- ✅ **Other Chromium-based browsers** (Opera, Brave, etc.)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

MIT License - feel free to use this template for your projects!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using [WXT](https://wxt.dev), [Tailwind CSS](https://tailwindcss.com), and [shadcn/ui](https://ui.shadcn.com)
