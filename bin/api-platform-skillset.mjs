#!/usr/bin/env node

import { cp, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const skillNames = [
  'api-docs',
  'api-filter',
  'api-platform-mcp',
  'api-resource',
  'api-test',
  'custom-validator',
  'errors',
  'graphql',
  'mercure',
  'operations',
  'pagination',
  'securing-collections',
  'serialization-groups',
  'state-processor',
  'state-provider'
];

function fail(message) {
  console.error(`api-platform-skillset: ${message}`);
  process.exitCode = 1;
}

function parseTarget(args) {
  if (args.length === 0) {
    return resolve(process.cwd(), '.opencode/skills');
  }

  if (args[0] !== '--target') {
    throw new Error(`unknown argument: ${args[0]}`);
  }
  if (args.length === 1) {
    throw new Error('--target requires a destination');
  }
  if (args[1].startsWith('-')) {
    throw new Error(`unknown argument: ${args[1]}`);
  }
  if (args.length > 2) {
    throw new Error(`unexpected argument: ${args[2]}`);
  }
  return resolve(process.cwd(), args[1]);
}

try {
  const target = parseTarget(process.argv.slice(2));
  const source = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'skills');

  await mkdir(target, { recursive: true });
  await Promise.all(skillNames.map((name) => cp(resolve(source, name), resolve(target, name), {
    recursive: true,
    force: true
  })));
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}
