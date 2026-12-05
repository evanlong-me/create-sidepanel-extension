export class CLIError extends Error {
  constructor(message) {
    super(message)
    this.name = 'CLIError'
  }
}

export function toPackageName(name) {
  return String(name ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[._-]+/, '')
    .replace(/-+$/, '')
}

export function toDisplayName(pkgName) {
  return String(pkgName ?? '')
    .split(/[-_.]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function readOptionValue(argv, index, flag) {
  const value = argv[index + 1]
  if (value === undefined || value.startsWith('-')) {
    throw new CLIError(`Option "${flag}" requires a value.`)
  }
  return value
}

export function parseArgs(argv) {
  let name
  let framework
  let ref
  let force = false
  let help = false
  let version = false

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '-h' || arg === '--help') {
      help = true
    } else if (arg === '-v' || arg === '--version') {
      version = true
    } else if (arg === '--force') {
      force = true
    } else if (arg === '-f' || arg === '--framework' || arg === '-t' || arg === '--template') {
      framework = readOptionValue(argv, i, arg)
      i++
    } else if (arg.startsWith('--framework=')) {
      framework = arg.slice('--framework='.length)
      if (!framework) throw new CLIError('Option "--framework" requires a value.')
    } else if (arg.startsWith('--template=')) {
      framework = arg.slice('--template='.length)
      if (!framework) throw new CLIError('Option "--template" requires a value.')
    } else if (arg === '--ref') {
      ref = readOptionValue(argv, i, arg)
      i++
    } else if (arg.startsWith('--ref=')) {
      ref = arg.slice('--ref='.length)
      if (!ref) throw new CLIError('Option "--ref" requires a value.')
    } else if (arg.startsWith('-')) {
      throw new CLIError(`Unknown option "${arg}". Run with --help to see available options.`)
    } else if (!name) {
      name = arg
    }
  }

  return { name, framework, ref, force, help, version }
}

const PACKAGE_MANAGERS = {
  pnpm: { name: 'pnpm', install: 'pnpm install', dev: 'pnpm dev' },
  npm: { name: 'npm', install: 'npm install', dev: 'npm run dev' },
  yarn: { name: 'yarn', install: 'yarn', dev: 'yarn dev' },
  bun: { name: 'bun', install: 'bun install', dev: 'bun run dev' }
}

export function detectPackageManager(userAgent = process.env.npm_config_user_agent) {
  const match = String(userAgent ?? '')
    .trim()
    .match(/^(pnpm|npm|yarn|bun)(?:\/|\s|$)/i)
  const key = match ? match[1].toLowerCase() : 'pnpm'
  return PACKAGE_MANAGERS[key] ?? PACKAGE_MANAGERS.pnpm
}
