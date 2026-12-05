import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { promisify } from 'node:util'
import {
  CLIError,
  detectPackageManager,
  parseArgs,
  toDisplayName,
  toPackageName
} from '../lib/args.js'
import { FRAMEWORKS, resolveFramework } from '../lib/frameworks.js'
import { resolveTarget, scaffoldProject } from '../lib/scaffold.js'

const execFileAsync = promisify(execFile)
const ROOT_DIR = path.resolve(import.meta.dirname, '..')

test('toPackageName normalizes arbitrary strings into valid npm names', () => {
  assert.equal(toPackageName('  My Sidepanel App! '), 'my-sidepanel-app')
  assert.equal(toPackageName('._my--ext---'), 'my-ext')
  assert.equal(toPackageName('___'), '')
  assert.equal(toPackageName(''), '')
})

test('toDisplayName converts package names to Title Case', () => {
  assert.equal(toDisplayName('my-sidepanel_ext.v2'), 'My Sidepanel Ext V2')
  assert.equal(toDisplayName('extension'), 'Extension')
})

test('parseArgs parses positional name and flags', () => {
  assert.deepEqual(parseArgs(['my-app']), {
    name: 'my-app',
    framework: undefined,
    ref: undefined,
    force: false,
    help: false,
    version: false
  })

  assert.deepEqual(
    parseArgs(['.', '-f', 'wxt', '--ref', 'main', '--force']),
    {
      name: '.',
      framework: 'wxt',
      ref: 'main',
      force: true,
      help: false,
      version: false
    }
  )

  assert.deepEqual(
    parseArgs(['demo', '--framework=wxt', '--ref=v0.4.0', '-h', '-v']),
    {
      name: 'demo',
      framework: 'wxt',
      ref: 'v0.4.0',
      force: false,
      help: true,
      version: true
    }
  )

  assert.deepEqual(parseArgs(['demo', '-t', 'wxt']), {
    name: 'demo',
    framework: 'wxt',
    ref: undefined,
    force: false,
    help: false,
    version: false
  })

  assert.deepEqual(parseArgs(['demo', '--template=wxt']), {
    name: 'demo',
    framework: 'wxt',
    ref: undefined,
    force: false,
    help: false,
    version: false
  })
})

test('parseArgs rejects unknown flags and missing flag values', () => {
  assert.throws(() => parseArgs(['--unknown']), CLIError)
  assert.throws(() => parseArgs(['--framework']), CLIError)
  assert.throws(() => parseArgs(['-f', '--force']), CLIError)
  assert.throws(() => parseArgs(['--framework=']), CLIError)
  assert.throws(() => parseArgs(['--ref']), CLIError)
})

test('resolveFramework resolves indices, names, and empty default fallback', () => {
  assert.equal(resolveFramework('', { fallbackToDefault: true })?.id, 'wxt')
  assert.equal(resolveFramework('   ', { fallbackToDefault: true })?.id, 'wxt')
  assert.equal(resolveFramework('', { fallbackToDefault: false }), undefined)
  assert.equal(resolveFramework('1')?.id, FRAMEWORKS[0].id)
  assert.equal(resolveFramework('WXT')?.id, 'wxt')
  assert.equal(resolveFramework('wxt')?.id, 'wxt')
  assert.equal(resolveFramework('2'), undefined)
  assert.equal(resolveFramework('0'), undefined)
  assert.equal(resolveFramework('svelte'), undefined)
})

test('detectPackageManager parses npm_config_user_agent accurately', () => {
  assert.deepEqual(detectPackageManager('pnpm/11.20.0 npm/? node/v22.23.5 linux x64'), {
    name: 'pnpm',
    install: 'pnpm install',
    dev: 'pnpm dev'
  })
  assert.deepEqual(detectPackageManager('npm/11.0.0 node/v22.23.5 linux x64'), {
    name: 'npm',
    install: 'npm install',
    dev: 'npm run dev'
  })
  assert.deepEqual(detectPackageManager('yarn/4.5.0 npm/? node/v22.23.5'), {
    name: 'yarn',
    install: 'yarn',
    dev: 'yarn dev'
  })
  assert.deepEqual(detectPackageManager('bun/1.2.0 node/v22.0.0'), {
    name: 'bun',
    install: 'bun install',
    dev: 'bun run dev'
  })
  assert.equal(detectPackageManager('').name, 'pnpm')
  assert.equal(detectPackageManager(null).name, 'pnpm')
  assert.equal(detectPackageManager('unknown/1.0').name, 'pnpm')
})

test('resolveTarget supports named directories and "." in-place targets', () => {
  const named = resolveTarget('My Extension', '/tmp/work')
  assert.equal(named.inPlace, false)
  assert.equal(named.pkgName, 'my-extension')
  assert.equal(named.displayName, 'My Extension')
  assert.equal(named.dir, path.resolve('/tmp/work', 'my-extension'))

  const inPlace = resolveTarget('.', '/tmp/work/cool-panel')
  assert.equal(inPlace.inPlace, true)
  assert.equal(inPlace.pkgName, 'cool-panel')
  assert.equal(inPlace.displayName, 'Cool Panel')
  assert.equal(inPlace.dir, path.resolve('/tmp/work/cool-panel'))
})

test('scaffoldProject defaults to WXT, rewrites package.json and index.html title, and supports ref', async (t) => {
  const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'cse-test-wxt-'))
  t.after(() => fs.rm(tmpRoot, { recursive: true, force: true }))

  let receivedSource
  const mockDownloader = async (source, { dir }) => {
    receivedSource = source
    await fs.mkdir(path.join(dir, 'entrypoints/sidepanel'), { recursive: true })
    await fs.writeFile(
      path.join(dir, 'package.json'),
      JSON.stringify({ name: 'sidepanel-extension-wxt-template', version: '1.0.0' }, null, 2)
    )
    await fs.writeFile(
      path.join(dir, 'entrypoints/sidepanel/index.html'),
      '<!DOCTYPE html><html lang="en"><head><title>Sidepanel Template</title></head></html>'
    )
  }

  const result = await scaffoldProject({
    target: 'my-cool-panel',
    ref: 'v0.4.0',
    cwd: tmpRoot,
    downloader: mockDownloader
  })

  assert.equal(receivedSource, 'gh:evanlong-me/create-sidepanel-extension/templates/wxt#v0.4.0')
  assert.equal(result.framework.id, 'wxt')
  assert.equal(result.pkgName, 'my-cool-panel')

  const pkg = JSON.parse(await fs.readFile(path.join(result.dir, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'my-cool-panel')

  const html = await fs.readFile(path.join(result.dir, 'entrypoints/sidepanel/index.html'), 'utf8')
  assert.match(html, /<title>My Cool Panel<\/title>/)
})

test('scaffoldProject enforces --force on non-empty dirs, updates displayName if present, and rejects unsupported frameworks', async (t) => {
  const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'cse-test-force-'))
  t.after(() => fs.rm(tmpRoot, { recursive: true, force: true }))

  const targetDir = path.join(tmpRoot, 'alpha-panel')
  await fs.mkdir(targetDir, { recursive: true })
  await fs.writeFile(path.join(targetDir, 'existing.txt'), 'keep')

  const mockDownloader = async (_source, { dir }) => {
    await fs.mkdir(dir, { recursive: true })
    await fs.writeFile(
      path.join(dir, 'package.json'),
      JSON.stringify(
        {
          name: 'sidepanel-extension-wxt-template',
          displayName: 'Sidepanel Template',
          version: '1.0.0'
        },
        null,
        2
      )
    )
  }

  await assert.rejects(
    () =>
      scaffoldProject({
        target: 'alpha-panel',
        framework: 'unknown-fw',
        cwd: tmpRoot,
        downloader: mockDownloader
      }),
    CLIError
  )

  await assert.rejects(
    () =>
      scaffoldProject({
        target: 'alpha-panel',
        framework: 'wxt',
        cwd: tmpRoot,
        downloader: mockDownloader
      }),
    CLIError
  )

  const result = await scaffoldProject({
    target: 'alpha-panel',
    framework: 'wxt',
    force: true,
    cwd: tmpRoot,
    downloader: mockDownloader
  })

  const pkg = JSON.parse(await fs.readFile(path.join(result.dir, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'alpha-panel')
  assert.equal(pkg.displayName, 'Alpha Panel')
})

test('CLI subprocess handles --help and --version', async () => {
  const cliPath = path.join(ROOT_DIR, 'bin/cli.js')
  const pkg = JSON.parse(await fs.readFile(path.join(ROOT_DIR, 'package.json'), 'utf8'))

  const { stdout: helpOut } = await execFileAsync(process.execPath, [cliPath, '--help'])
  assert.match(helpOut, /Usage: create-sidepanel-extension/)
  assert.match(helpOut, /--framework/)
  assert.match(helpOut, /--ref/)
  assert.match(helpOut, /--force/)

  const { stdout: verOut } = await execFileAsync(process.execPath, [cliPath, '--version'])
  assert.equal(verOut.trim(), pkg.version)
})
