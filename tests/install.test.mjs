import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { install } from "../install.mjs";
import { ADAPTER_PATH, STATE_PATH, MANAGED_PATHS, verifyInstallation } from "../payload/.opencode/workflow/verify-installation.mjs";

const moduleRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const version = JSON.parse(readFileSync(join(moduleRoot, "package.json"), "utf8")).version;
const nextVersion = `${version}-test`;
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "lightweight-workflow-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const project = join(root, "project");
  mkdirSync(project);
  return { root, project };
}
const read = (root, path) => readFileSync(join(root, path), "utf8");
function put(root, path, contents) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), contents);
}
function nextSource(root) {
  const source = join(root, "next-module");
  mkdirSync(source);
  for (const path of ["payload", "templates", "package.json"]) {
    cpSync(join(moduleRoot, path), join(source, path), { recursive: true });
  }
  const packageJson = JSON.parse(read(source, "package.json"));
  packageJson.version = nextVersion;
  put(source, "package.json", JSON.stringify(packageJson));
  put(source, `payload/${MANAGED_PATHS[0]}`, `${read(source, `payload/${MANAGED_PATHS[0]}`)}\nNext policy revision.\n`);
  return source;
}

test("fresh install is reproducible, preserves unrelated owners, and needs no module checkout to verify", t => {
  const { project } = fixture(t);
  put(project, "AGENTS.md", "Project constraints\n");
  put(project, ".opencode/skills/custom/SKILL.md", "Project-specific skill\n");
  const result = install(project);
  assert.equal(result.changed.length, MANAGED_PATHS.length);
  assert.equal(read(project, "AGENTS.md"), "Project constraints\n");
  assert.equal(read(project, ".opencode/skills/custom/SKILL.md"), "Project-specific skill\n");
  assert.equal(verifyInstallation(project).version, version);
  assert.match(read(project, ADAPTER_PATH), /^Tracking: off$/m);
  assert.match(read(project, ADAPTER_PATH), /^Devlog: off$/m);
  assert(!existsSync(join(project, "devlog")));
  assert.equal(install(project, { check: true }).changed.length, 0);
  const cli = spawnSync(process.execPath, [join(project, ".opencode/workflow/verify-installation.mjs")], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /managed files match/);
});

test("intent guidance ships without granting tracker writes or replacing an existing grant", t => {
  const { root, project } = fixture(t);
  install(project);
  const adapter = read(project, ADAPTER_PATH);
  assert.match(adapter, /^Tracking: off$/m);
  assert.match(adapter, /^Remote writes: require explicit permission\.$/m);
  const policy = read(project, ".opencode/workflow/policy.md");
  const explore = read(project, ".opencode/skills/explore/SKILL.md");
  const change = read(project, ".opencode/skills/lightweight-change/SKILL.md");
  for (const text of [policy, explore, change]) assert.match(text, /Discussion, Capture And Execution/);
  assert.match(explore, /`\/explore` in effect across follow-ups/);
  assert.match(explore, /capture only\.\s+Resume exploration/);
  assert.match(change.split("## Start Or Resume")[1].split("## GitHub Operations")[0], /When to track/);
  assert.match(change.split("## Finish")[1], /Recheck \*\*When to track\*\*/);
  assert.match(policy, /Reuse the issue for the outcome,\s+including an earlier Idea/);
  assert.match(policy, /lacks permission, propose the specific\s+ticket or update and ask/);

  const grant = "Tracking: GitHub\nRepository: example/team\nRemote writes: capture Ideas under #42 only.\n";
  put(project, ADAPTER_PATH, grant);
  install(project, { source: nextSource(root) });
  assert.equal(read(project, ADAPTER_PATH), grant);
  verifyInstallation(project);
});

test("devlog opt-in stays project-owned and independent of issue tracking across updates", t => {
  const { root, project } = fixture(t);
  install(project);
  const adapter = read(project, ADAPTER_PATH).replace("Devlog: off", "Devlog: automatic\nDirectory: journal/");
  put(project, ADAPTER_PATH, adapter);
  const story = "journal/2026-01-15-study/README.md";
  put(project, story, "Existing study\n");
  install(project, { source: nextSource(root) });
  assert.equal(read(project, ADAPTER_PATH), adapter);
  assert.match(adapter, /^Tracking: off$/m);
  assert.equal(read(project, story), "Existing study\n");
  assert(!existsSync(join(project, "devlog")));
  verifyInstallation(project);
});

test("installed completion instructions route non-product work through automatic devlog capture", t => {
  const { project } = fixture(t);
  install(project);
  const policy = read(project, ".opencode/workflow/policy.md").split("## Optional Devlog\n")[1].split("\n## ")[0];
  const skill = read(project, ".opencode/skills/lightweight-change/SKILL.md");
  const capture = skill.split("## Devlog Capture\n")[1].split("\n## ")[0];
  const finish = skill.split("## Finish\n")[1].split("\n## ")[0];
  assert.match(policy, /consequential maintenance, infrastructure discoveries/);
  assert.match(capture, /maintenance, infrastructure and workflow/);
  assert.match(finish, /Apply \*\*Devlog Capture\*\*.*before.*scoped diff/s);
  assert.match(finish, /qualifying\s+story is in the diff or already covered/);
});

test("installed devlog instructions cover visual progression and announce every checkpoint outcome", t => {
  const { project } = fixture(t);
  install(project);
  const policy = read(project, ".opencode/workflow/policy.md");
  const skill = read(project, ".opencode/skills/lightweight-change/SKILL.md");
  const capture = skill.split("## Devlog Capture\n")[1].split("\n## ")[0];
  const finish = skill.split("## Finish\n")[1].split("\n## ")[0];
  assert.match(policy, /automatic capture enabled,.*report the devlog outcome at each completion checkpoint/s);
  assert.match(capture, /Embed.*starting point.*alternatives.*failures.*result.*animated preview/s);
  assert.match(capture, /automatic capture enabled.*final response.*once per checkpoint/s);
  for (const outcome of ["updated", "reviewed", "pending"]) {
    assert(capture.includes(`**Devlog ${outcome}**`), `missing devlog outcome: ${outcome}`);
  }
  assert.match(finish, /Include the \*\*Devlog announcement\*\*/);
  assert.doesNotMatch(finish, /Routine skips need no report/);
});

test("check is read-only on a missing install and on source-version drift", t => {
  const { root, project } = fixture(t);
  assert.throws(() => install(project, { check: true }), /differs/);
  assert(!existsSync(join(project, ".opencode")));
  install(project);
  const state = read(project, STATE_PATH);
  const policy = read(project, MANAGED_PATHS[0]);
  const source = nextSource(root);
  assert.throws(() => install(project, { check: true, source }),
    error => error.message.startsWith(`Installation differs from module ${nextVersion}:`));
  assert.equal(read(project, STATE_PATH), state);
  assert.equal(read(project, MANAGED_PATHS[0]), policy);
});

test("unmanaged conflicts abort the whole install; explicit initial adoption preserves adapter", t => {
  const { project } = fixture(t);
  const path = ".opencode/skills/lightweight-change/SKILL.md";
  put(project, path, "Existing workflow\n");
  put(project, ADAPTER_PATH, "Project-owned acceptance\n");
  assert.throws(() => install(project), /Unmanaged conflicting/);
  assert.equal(read(project, path), "Existing workflow\n");
  assert(!existsSync(join(project, MANAGED_PATHS[0])));
  assert(!existsSync(join(project, STATE_PATH)));
  install(project, { adopt: true });
  assert.equal(read(project, ADAPTER_PATH), "Project-owned acceptance\n");
  verifyInstallation(project);
});

test("explicit updates change only managed source and retain project adapter", t => {
  const { root, project } = fixture(t);
  install(project);
  put(project, ADAPTER_PATH, "Custom project adapter\n");
  const source = nextSource(root);
  assert.deepEqual(install(project, { source }).changed, [MANAGED_PATHS[0]]);
  assert.equal(read(project, ADAPTER_PATH), "Custom project adapter\n");
  assert.equal(verifyInstallation(project).version, nextVersion);
  assert.equal(install(project, { check: true, source }).changed.length, 0);
});

test("local edits/deletions block all writes, including with adopt, and verifier detects them", t => {
  const { root, project } = fixture(t);
  install(project);
  const state = read(project, STATE_PATH);
  const policy = read(project, MANAGED_PATHS[0]);
  const edited = ".opencode/commands/code-review.md";
  put(project, edited, "Local edit\n");
  const source = nextSource(root);
  assert.throws(() => verifyInstallation(project), /Missing or edited/);
  assert.throws(() => install(project, { source, adopt: true }), /Locally edited/);
  assert.equal(read(project, STATE_PATH), state);
  assert.equal(read(project, MANAGED_PATHS[0]), policy);
  rmSync(join(project, edited));
  assert.throws(() => install(project, { source }), /deleted/);
  assert.equal(read(project, STATE_PATH), state);
});

test("a retry accepts files already equal to new source while updating the old ledger", t => {
  const { root, project } = fixture(t);
  install(project);
  const source = nextSource(root);
  put(project, MANAGED_PATHS[0], read(source, `payload/${MANAGED_PATHS[0]}`));
  assert.throws(() => verifyInstallation(project), /edited/);
  assert.equal(install(project, { source }).changed.length, 0);
  assert.equal(verifyInstallation(project).version, nextVersion);
});

test("malformed/foreign ledger and symlinked managed parents cannot authorize writes", t => {
  const { root, project } = fixture(t);
  put(project, STATE_PATH, JSON.stringify({ module: "foreign", files: {} }));
  assert.throws(() => install(project, { adopt: true }), /Invalid/);
  assert(!existsSync(join(project, MANAGED_PATHS[0])));
  rmSync(join(project, ".opencode"), { recursive: true });
  const external = join(root, "external");
  mkdirSync(external);
  symlinkSync(external, join(project, ".opencode"));
  assert.throws(() => install(project, { adopt: true }), /Expected directory/);
  assert(!existsSync(join(external, "workflow")));
});

test("CLI drift checks fail without writing; invalid options cannot install", t => {
  const { project } = fixture(t);
  for (const args of [["--check", project], ["--check", "--adopt", project], ["--unknown", project]]) {
    const result = spawnSync(process.execPath, [join(moduleRoot, "install.mjs"), ...args], { encoding: "utf8" });
    assert.equal(result.status, 1);
    assert(!existsSync(join(project, ".opencode")));
  }
});
