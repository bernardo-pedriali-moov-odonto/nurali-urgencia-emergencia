import { execFileSync } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { build } from "vite";

const outputDirectory = path.resolve("dist/public");
const artifactDirectory = path.resolve("generated-artifacts");
const archivePath = path.join(
  artifactDirectory,
  "nurali-hospedagem-compartilhada.zip",
);

await build();
await mkdir(artifactDirectory, { recursive: true });
await rm(archivePath, { force: true });
execFileSync("zip", ["-qr", archivePath, "."], { cwd: outputDirectory });

console.log(`Static website package ready: ${archivePath}`);
