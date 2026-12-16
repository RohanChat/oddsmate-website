import { existsSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = new URL("../", import.meta.url)

function isMissing(error) {
  return error && error.code === "ERR_MODULE_NOT_FOUND"
}

async function resolveExisting(url, context, nextResolve) {
  const path = fileURLToPath(url)
  const candidates = existsSync(path) ? [url.href] : []
  if (!path.endsWith(".ts") && !path.endsWith(".tsx")) {
    for (const extension of [".ts", ".tsx"]) {
      if (existsSync(path + extension)) candidates.push(url.href + extension)
    }
  }
  let lastError
  for (const candidate of candidates) {
    try {
      return await nextResolve(candidate, context)
    } catch (error) {
      if (!isMissing(error)) throw error
      lastError = error
    }
  }
  if (lastError) throw lastError
  return nextResolve(url.href, context)
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    return resolveExisting(new URL(specifier.slice(2), root), context, nextResolve)
  }

  if (
    (specifier.startsWith("./") || specifier.startsWith("../")) &&
    !/\.(?:[cm]?js|json|ts|tsx|node)$/.test(specifier)
  ) {
    try {
      return await nextResolve(specifier, context)
    } catch (error) {
      if (!isMissing(error) || !context.parentURL) throw error
      return resolveExisting(new URL(specifier, context.parentURL), context, nextResolve)
    }
  }

  return nextResolve(specifier, context)
}
