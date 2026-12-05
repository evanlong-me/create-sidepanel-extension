import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { downloadTemplate } from 'giget'
import { CLIError, toDisplayName, toPackageName } from './args.js'
import { DEFAULT_REPO, FRAMEWORKS, resolveFramework } from './frameworks.js'

export function resolveTarget(rawTarget, cwd = process.cwd()) {
  const trimmed = String(rawTarget ?? '').trim()
  if (trimmed === '.') {
    const dir = path.resolve(cwd)
    const pkgName = toPackageName(path.basename(dir))
    if (!pkgName) {
      throw new CLIError('Project name is required (letters, numbers, "-", "_", ".").')
    }
    return {
      inPlace: true,
      dir,
      pkgName,
      displayName: toDisplayName(pkgName),
      targetLabel: '.'
    }
  }

  const pkgName = toPackageName(trimmed)
  if (!pkgName) {
    throw new CLIError('Project name is required (letters, numbers, "-", "_", ".").')
  }

  return {
    inPlace: false,
    dir: path.resolve(cwd, pkgName),
    pkgName,
    displayName: toDisplayName(pkgName),
    targetLabel: pkgName
  }
}

export async function ensureTargetDir(dir, { force = false, label = dir } = {}) {
  if (!existsSync(dir)) return
  const entries = await fs.readdir(dir)
  if (entries.length > 0 && !force) {
    throw new CLIError(
      `Directory "${label}" already exists and is not empty. Pass --force to overwrite.`
    )
  }
}

export async function customizeTemplate(dir, { pkgName, displayName }) {
  const pkgPath = path.join(dir, 'package.json')
  const pkg = JSON.parse(await fs.readFile(pkgPath, 'utf8'))
  pkg.name = pkgName
  if ('displayName' in pkg) {
    pkg.displayName = displayName
  }
  await fs.writeFile(pkgPath, JSON.stringify(pkg, null, 2) + '\n')

  const indexHtmlPath = path.join(dir, 'entrypoints/sidepanel/index.html')
  if (existsSync(indexHtmlPath)) {
    const html = await fs.readFile(indexHtmlPath, 'utf8')
    const updatedHtml = html.replace(/<title>.*?<\/title>/s, `<title>${displayName}</title>`)
    if (updatedHtml !== html) {
      await fs.writeFile(indexHtmlPath, updatedHtml)
    }
  }
}

export async function scaffoldProject({
  target,
  framework = FRAMEWORKS[0].id,
  ref,
  force = false,
  repo = DEFAULT_REPO,
  cwd = process.cwd(),
  downloader = downloadTemplate
}) {
  const resolvedTarget = resolveTarget(target, cwd)
  const tpl = resolveFramework(framework)
  if (!tpl) {
    throw new CLIError(
      `Unknown framework "${framework}". Available: ${FRAMEWORKS.map((f) => f.id).join(', ')}`
    )
  }

  await ensureTargetDir(resolvedTarget.dir, {
    force,
    label: resolvedTarget.targetLabel
  })

  const refSuffix = ref && !repo.includes('#') ? `#${ref}` : ''
  const source = `${repo}/templates/${tpl.id}${refSuffix}`

  await downloader(source, { dir: resolvedTarget.dir, force })
  await customizeTemplate(resolvedTarget.dir, {
    pkgName: resolvedTarget.pkgName,
    displayName: resolvedTarget.displayName
  })

  return {
    ...resolvedTarget,
    framework: tpl
  }
}
