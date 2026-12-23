import fs from "node:fs"
import path from "node:path"
import type { NextConfig } from "next"

const repoRoot = path.join(__dirname, "../..")
const inDesignSystemWorkspace = fs.existsSync(
  path.join(repoRoot, "packages", "ui", "package.json"),
)

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  transpilePackages: ["brados-ui"],
  ...(inDesignSystemWorkspace
    ? {
        outputFileTracingRoot: repoRoot,
        turbopack: { root: repoRoot },
      }
    : {}),
}

export default nextConfig
