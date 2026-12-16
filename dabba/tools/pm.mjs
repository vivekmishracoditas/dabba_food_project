#!/usr/bin/env node
/**
 * Runs the package manager that invoked us, with the given arguments.
 *
 * Root scripts cannot simply call `pnpm`: when pnpm comes from corepack it is
 * not on PATH, and `pnpm: command not found` is a confusing way to fail. pnpm
 * sets npm_execpath to its own binary, so we use that and fall back to PATH.
 */
import { spawn } from "node:child_process";

const pm = process.env.npm_execpath ?? "pnpm";
const child = spawn(pm, process.argv.slice(2), { stdio: "inherit" });
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 1)));
child.on("error", (err) => {
  console.error(`Could not run the package manager (${pm}): ${err.message}`);
  process.exit(1);
});
