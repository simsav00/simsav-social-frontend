import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import fs from "node:fs"
import path from "path"

const VIRTUAL_MODULE_ID = "virtual:boxicons-registry"
const RESOLVED_VIRTUAL_MODULE_ID = "\0" + VIRTUAL_MODULE_ID
const SOURCE_EXTENSIONS = /\.(jsx?|tsx?)$/

function collectSourceFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue

    const fullPath = path.join(dir, entry.name)

    if (entry.isDirectory()) {
      collectSourceFiles(fullPath, files)
    } else if (SOURCE_EXTENSIONS.test(entry.name)) {
      files.push(fullPath)
    }
  }

  return files
}

function getAvailableIcons(root) {
  const iconsIndex = path.resolve(
    root,
    "node_modules/@boxicons/react/dist/esm/icons/index.js",
  )

  if (!fs.existsSync(iconsIndex)) return new Set()

  const source = fs.readFileSync(iconsIndex, "utf8")
  const names = new Set()

  for (const match of source.matchAll(/export\s*\{\s*([A-Za-z0-9_$]+)\s*\}/g)) {
    names.add(match[1])
  }

  return names
}

function collectUsedIcons(root, srcDir) {
  const available = getAvailableIcons(root)
  const used = new Set()

  for (const file of collectSourceFiles(srcDir)) {
    const code = fs.readFileSync(file, "utf8")

    // Named imports from the package (e.g. `import { XCircle } from "@boxicons/react"`).
    for (const match of code.matchAll(
      /import\s*\{([^}]*)\}\s*from\s*["']@boxicons\/react(?:\/[^"']*)?["']/g,
    )) {
      for (const specifier of match[1].split(",")) {
        const name = specifier.trim().split(/\s+as\s+/)[0].trim()
        if (available.has(name)) used.add(name)
      }
    }

    // Any string literal that is a real icon name. This covers the string
    // `icon="Name"` prop, `icon: "Name"` entries in icon arrays/objects,
    // and dynamic ternaries such as `icon: cond ? "Like" : "Message"`.
    for (const match of code.matchAll(/["'`]([A-Za-z0-9_$]+)["'`]/g)) {
      if (available.has(match[1])) used.add(match[1])
    }
  }

  return [...used].sort()
}

function generateRegistryModule(icons) {
  if (icons.length === 0) {
    return `export const icons = {};\nexport default icons;\n`
  }

  const imports = icons
    .map((name) => `import { ${name} } from "@boxicons/react/${name}";`)
    .join("\n")
  const names = icons.join(", ")

  return [
    imports,
    "",
    `export { ${names} };`,
    `export const icons = { ${names} };`,
    "export default icons;",
    "",
  ].join("\n")
}

function boxiconsRegistry() {
  let root = process.cwd()
  let srcDir = path.resolve(root, "src")

  return {
    name: "boxicons-registry",

    configResolved(config) {
      root = config.root
      srcDir = path.resolve(root, "src")
    },

    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) return RESOLVED_VIRTUAL_MODULE_ID
    },

    load(id) {
      if (id !== RESOLVED_VIRTUAL_MODULE_ID) return

      return generateRegistryModule(collectUsedIcons(root, srcDir))
    },

    handleHotUpdate({ file, server }) {
      if (!file.startsWith(srcDir) || !SOURCE_EXTENSIONS.test(file)) return

      const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID)
      if (mod) server.moduleGraph.invalidateModule(mod)
    },
  }
}

export default defineConfig({
  plugins: [
    boxiconsRegistry(),
    react(),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),

      "@src": path.resolve(__dirname, "./src"),
      "@app": path.resolve(__dirname, "./src/app"),
      "@assets": path.resolve(__dirname, "./src/app/assets"),
      "@features": path.resolve(__dirname, "./src/app/features"),
      "@pages": path.resolve(__dirname, "./src/app/pages"),
      "@context": path.resolve(__dirname, "./src/app/context"),
      "@api": path.resolve(__dirname, "./src/backend/api"),
      "@services": path.resolve(__dirname, "./src/backend/services"),
      "@hooks": path.resolve(__dirname, "./src/app/hooks"),
      "@utils": path.resolve(__dirname, "./src/app/utils"),
    },
  },

  server: {
    port: 5173,
  },

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](?:react|react-dom|react-router|react-router-dom)(?:[\\/]|$)/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
