import { register } from "node:module"

// Node's type stripper does not apply tsconfig paths or extensionless
// TypeScript imports. Tests import the route, which imports `@/lib/...`.
register("./resolve-ts-hook.mjs", import.meta.url)
