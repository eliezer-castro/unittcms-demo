#!/usr/bin/env node
import { readFileSync } from 'fs';
import { basename } from 'path';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const key = argv[i].slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      args[key] = argv[i + 1] ?? true;
      i++;
    }
  }
  return args;
}

function detectCiMetadata() {
  if (process.env.GITHUB_ACTIONS === 'true') {
    const ciRunUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
      ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
      : null;
    return {
      provider: 'github-actions',
      branch: process.env.GITHUB_REF_NAME || process.env.GITHUB_REF || null,
      commitSha: process.env.GITHUB_SHA || null,
      ciRunUrl,
    };
  }

  if (process.env.GITLAB_CI === 'true') {
    return {
      provider: 'gitlab-ci',
      branch: process.env.CI_COMMIT_REF_NAME || null,
      commitSha: process.env.CI_COMMIT_SHA || null,
      ciRunUrl: process.env.CI_PIPELINE_URL || null,
    };
  }

  return { provider: 'local', branch: null, commitSha: null, ciRunUrl: null };
}

async function run() {
  const args = parseArgs(process.argv.slice(2));

  const file = args.file;
  const projectId = args.projectId;
  const backendUrl = (args.backendUrl || '').replace(/\/$/, '');
  const token = args.token;
  const folderId = args.folderId || null;

  if (!file || !projectId || !backendUrl || !token) {
    process.stderr.write('Usage: unittcms-scanner --file <path> --project-id <id> --backend-url <url> --token <api-token>\n');
    process.exit(1);
  }

  let fileBuffer;
  try {
    fileBuffer = readFileSync(file);
  } catch {
    process.stderr.write(`Error: cannot read file "${file}"\n`);
    process.exit(1);
  }

  const metadata = detectCiMetadata();
  const filename = basename(file);

  const form = new FormData();
  form.append('file', new Blob([fileBuffer], { type: 'text/xml' }), filename);
  if (folderId) form.append('folderId', String(folderId));
  if (metadata.provider) form.append('provider', metadata.provider);
  if (metadata.branch) form.append('branch', metadata.branch);
  if (metadata.commitSha) form.append('commitSha', metadata.commitSha);
  if (metadata.ciRunUrl) form.append('ciRunUrl', metadata.ciRunUrl);

  let response;
  try {
    response = await fetch(`${backendUrl}/junit-imports?projectId=${encodeURIComponent(projectId)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    });
  } catch (err) {
    process.stderr.write(`Error: could not connect to backend at "${backendUrl}": ${err.message}\n`);
    process.exit(1);
  }

  if (!response.ok) {
    const body = await response.text();
    process.stderr.write(`Error: backend returned ${response.status}: ${body}\n`);
    process.exit(1);
  }

  const result = await response.json();
  process.stdout.write(
    `Import complete: run #${result.runId} | ${result.foldersCreated} folders | ${result.casesCreated} cases | ${result.runCasesCreated} run cases\n`
  );
}

run();
