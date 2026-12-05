#!/usr/bin/env node
import fs from 'node:fs/promises'
import { stdin, stdout } from 'node:process'
import { createInterface } from 'node:readline/promises'
import { CLIError, detectPackageManager, parseArgs } from '../lib/args.js'
import { DEFAULT_REPO, FRAMEWORKS, resolveFramework } from '../lib/frameworks.js'
import { scaffoldProject } from '../lib/scaffold.js'

// Env override exists so forks can point the CLI at their own repo.
const REPO = process.env.CREATE_SIDEPANEL_EXTENSION_REPO || DEFAULT_REPO

async function readCliVersion() {
  const pkgUrl = new URL('../package.json', import.meta.url)
  const pkg = JSON.parse(await fs.readFile(pkgUrl, 'utf8'))
  return pkg.version
}

function printHelp() {
  console.log(`Usage: create-sidepanel-extension [name] [options]

Scaffold a browser sidepanel extension with WXT + Tailwind CSS 4 + shadcn/ui.

Arguments:
  name              Project directory name (use "." for current directory)

Options:
  -f, --framework   Extension framework: ${FRAMEWORKS.map((f) => f.id).join(', ')}
  -t, --template    Alias for --framework
      --ref         Git ref (branch, tag, or commit) to download from
      --force       Overwrite files if target directory is not empty
  -v, --version     Show CLI version
  -h, --help        Show this help`)
}

async function promptMissing({ name, framework }) {
  if (!framework && FRAMEWORKS.length === 1) {
    framework = FRAMEWORKS[0].id
  }

  if (name && framework) {
    return { name, framework }
  }

  const rl = createInterface({ input: stdin, output: stdout })
  const controller = new AbortController()
  const onSigint = () => {
    controller.abort()
    rl.close()
  }
  rl.on('SIGINT', onSigint)

  try {
    if (!name) {
      name = (await rl.question('Project name: ', { signal: controller.signal })).trim()
    }

    if (!framework) {
      console.log('Framework:')
      FRAMEWORKS.forEach((f, i) => console.log(`  ${i + 1}) ${f.label} — ${f.hint}`))
      const answer = await rl.question(`Choose [1-${FRAMEWORKS.length}] (default 1): `, {
        signal: controller.signal
      })
      const resolved = resolveFramework(answer, { fallbackToDefault: true })
      framework = resolved ? resolved.id : answer.trim()
    }

    return { name, framework }
  } finally {
    rl.off('SIGINT', onSigint)
    rl.close()
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))

  if (args.help) {
    printHelp()
    return
  }

  if (args.version) {
    console.log(await readCliVersion())
    return
  }

  const { name, framework } = await promptMissing({
    name: args.name,
    framework: args.framework
  })

  const tpl = resolveFramework(framework)
  if (!tpl) {
    throw new CLIError(
      `Unknown framework "${framework}". Available: ${FRAMEWORKS.map((f) => f.id).join(', ')}`
    )
  }

  console.log(`▸ Downloading ${tpl.label} template...`)
  const result = await scaffoldProject({
    target: name,
    framework: tpl.id,
    ref: args.ref,
    force: args.force,
    repo: REPO
  })

  const pm = detectPackageManager()
  const nextSteps = result.inPlace
    ? `  ${pm.install}\n  ${pm.dev}`
    : `  cd ${result.pkgName}\n  ${pm.install}\n  ${pm.dev}`

  console.log(`✔ Created ${result.pkgName} (${tpl.label} + Tailwind CSS 4 + shadcn/ui) at ${result.dir}

Next steps:
${nextSteps}

Then load ${tpl.outputDir} in chrome://extensions (Developer mode → Load unpacked).`)
}

main().catch((err) => {
  if (err?.name === 'AbortError') {
    console.error('\n✖ Cancelled.')
    process.exit(130)
  }
  console.error(`✖ ${err.message}`)
  process.exit(1)
})
