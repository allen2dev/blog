import fs from 'node:fs'
import { build as viteSsgBuild } from 'vite-ssg/node'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { getStaticRoutePaths } from '../vite/plugins/posts-data.ts'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')

await viteSsgBuild(
  {
    dirStyle: 'nested',
    includedRoutes() {
      return getStaticRoutePaths(projectRoot)
    },
  },
  {
    configFile: resolve(projectRoot, 'vite.config.ts'),
  },
)

// GitHub Pages serves 404.html for missing paths; reuse the app shell so
// client routing can show in-app "not found" (e.g. invalid post slug).
const distDir = resolve(projectRoot, 'dist')
fs.copyFileSync(resolve(distDir, 'index.html'), resolve(distDir, '404.html'))
