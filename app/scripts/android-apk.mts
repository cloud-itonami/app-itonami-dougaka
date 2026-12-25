// Build an Android APK for dougaka Studio.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  accessSync,
  constants as fsConstants,
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export type AndroidAbi = "arm64-v8a" | "x86_64";
/** Command-line target -> the Rust targets it builds and the ABI folder each one must fill. */
const TARGETS = {
  aarch64: { aarch64: "arm64-v8a" },
  x86_64: { x86_64: "x86_64" },
  universal: { aarch64: "arm64-v8a", x86_64: "x86_64" },
} as const satisfies Record<string, Readonly<Record<string, AndroidAbi>>>;
export type AndroidTarget = keyof typeof TARGETS;
export type BuildVariant = "debug" | "release";

export interface BuildOptions {
  target: AndroidTarget;
  rustTargets: readonly string[];
  abis: readonly AndroidAbi[];
  variant: BuildVariant;
  tauriVariantArgs: readonly string[];
}

export interface AndroidEnv {
  androidHome: string;
  ndkHome: string;
  path: string;
}

export class CliError extends Error {
  readonly exitCode: number;

  constructor(message: string, exitCode = 1) {
    super(message);
    this.name = "CliError";
    this.exitCode = exitCode;
  }
}

export const JAVA_PACKAGE_RE = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/;
export const ANDROID_THEME_NAME_RE = /^[A-Za-z0-9_.]+$/;
const APP_TAG_RE = /<application\b[^>]*>/;

export function parseArgs(
  argv: readonly string[],
  programName = "scripts/android-apk.mts",
): BuildOptions {
  if (argv.length > 2) {
    throw new CliError(`Usage: ${programName} [aarch64|x86_64|universal] [debug|release]`, 2);
  }

  const rawTarget = argv[0] || "aarch64";
  const rawVariant = argv[1] || "debug";

  if (!Object.hasOwn(TARGETS, rawTarget)) {
    throw new CliError(`Unsupported Android target: ${rawTarget}`, 2);
  }
  const target = rawTarget as AndroidTarget;
  const rustTargets = Object.keys(TARGETS[target]);
  const abis = Object.values(TARGETS[target]);

  let variant: BuildVariant;
  let tauriVariantArgs: readonly string[];
  switch (rawVariant) {
    case "debug":
      variant = "debug";
      tauriVariantArgs = ["--debug"];
      break;
    case "release":
      variant = "release";
      tauriVariantArgs = [];
      break;
    default:
      throw new CliError(`Unsupported Android build variant: ${rawVariant}`, 2);
  }

  return { target, rustTargets, abis, variant, tauriVariantArgs };
}

export function validatePackageIdentifier(identifier: unknown): string {
  if (typeof identifier !== "string" || !JAVA_PACKAGE_RE.test(identifier)) {
    throw new CliError(
      `tauri.conf.json identifier '${typeof identifier === "string" ? identifier : String(identifier ?? "")}' is not a Java package name`,
      1,
    );
  }
  return identifier;
}

function escapeAttrName(name: string): string {
  return name.replace(/[.*+?^${}()|[\]\\:]/g, "\\$&");
}

function setXmlAttr(tag: string, name: string, value: string): string {
  const attrRe = new RegExp(`\\b${escapeAttrName(name)}="[^"]*"`);
  if (attrRe.test(tag)) {
    return tag.replace(attrRe, () => `${name}="${value}"`);
  }
  const close = tag.endsWith("/>") ? "/>" : ">";
  const prefix = tag.slice(0, -close.length).replace(/\s+$/, "");
  return `${prefix}\n        ${name}="${value}"${close}`;
}

function removeXmlAttr(tag: string, name: string): string {
  const attrRe = new RegExp(`\\s*\\b${escapeAttrName(name)}="[^"]*"`, "g");
  return tag.replace(attrRe, "");
}

export function verifyHardenedApplicationTag(xml: string): void {
  const verifyTag = xml.match(APP_TAG_RE)?.[0] ?? "";
  if (!/\bandroid:icon="@mipmap\/ic_launcher"/.test(verifyTag)) {
    throw new CliError(
      'AndroidManifest.xml failed verification: missing android:icon="@mipmap/ic_launcher" on <application>',
      1,
    );
  }
  if (!/\bandroid:roundIcon="@mipmap\/ic_launcher_round"/.test(verifyTag)) {
    throw new CliError(
      'AndroidManifest.xml failed verification: missing android:roundIcon="@mipmap/ic_launcher_round" on <application>',
      1,
    );
  }
  if (!/\bandroid:allowBackup="false"/.test(verifyTag)) {
    throw new CliError(
      'AndroidManifest.xml failed verification: missing android:allowBackup="false" on <application>',
      1,
    );
  }
  if (!/\bandroid:usesCleartextTraffic="false"/.test(verifyTag)) {
    throw new CliError(
      'AndroidManifest.xml failed verification: missing android:usesCleartextTraffic="false" on <application>',
      1,
    );
  }
  if (/\bandroid:debuggable=/.test(verifyTag)) {
    throw new CliError(
      "AndroidManifest.xml failed verification: android:debuggable must not be hardcoded on <application>",
      1,
    );
  }
}

export function hardenAndroidManifest(xml: string): string {
  if (!/android:configChanges="[^"]*uiMode/.test(xml)) {
    throw new CliError(
      "AndroidManifest.xml must declare uiMode in android:configChanges",
      1,
    );
  }

  const match = xml.match(APP_TAG_RE);
  if (!match) {
    throw new CliError(
      "AndroidManifest.xml must contain an <application> element",
      1,
    );
  }

  let appTag = match[0];
  appTag = setXmlAttr(appTag, "android:icon", "@mipmap/ic_launcher");
  appTag = setXmlAttr(appTag, "android:roundIcon", "@mipmap/ic_launcher_round");
  appTag = setXmlAttr(appTag, "android:allowBackup", "false");
  appTag = setXmlAttr(appTag, "android:usesCleartextTraffic", "false");
  appTag = removeXmlAttr(appTag, "android:debuggable");

  const updated = xml.replace(APP_TAG_RE, () => appTag);
  verifyHardenedApplicationTag(updated);
  return updated;
}

export function renderMainActivity(template: string, pkg: string): string {
  const validPkg = validatePackageIdentifier(pkg);
  const matches = template.match(/^package __PACKAGE__$/gm) ?? [];
  if (matches.length !== 1) {
    throw new CliError(
      "android/MainActivity.kt must contain a single 'package __PACKAGE__' line",
      1,
    );
  }
  return template.replace(/^package __PACKAGE__$/m, () => `package ${validPkg}`);
}

/**
 * Copies the pinned FormServiceOff source into the generated Android project. MainActivity calls it so that WebView
 * does not ask content-autofill.googleapis.com about the page.
 */
export function installWebviewPrivacy(vendorDir: string, androidApp: string): void {
  const { sourceFiles } = JSON.parse(
    readFileSync(join(vendorDir, "provenance.json"), "utf8"),
  ) as { sourceFiles: Record<string, string> };
  for (const [file, expected] of Object.entries(sourceFiles)) {
    const bytes = readFileSync(join(vendorDir, "android", file));
    if (createHash("sha256").update(bytes).digest("hex") !== expected) {
      throw new CliError(`vendor pin drift: awai-webview-privacy ${file}`, 1);
    }
    const target = join(androidApp, "src", "main", "java", file);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, bytes);
  }
  if (!/^\s*implementation\("androidx\.webkit:webkit:/m.test(readFileSync(join(androidApp, "build.gradle.kts"), "utf8"))) {
    throw new CliError("the generated Android project does not depend on androidx.webkit", 1);
  }
}

export function extractThemeName(existingThemesXml: string | undefined): string {
  const matched = existingThemesXml?.match(/<style name="([^"]*)"/)?.[1];
  const themeName = matched && matched.length > 0 ? matched : "Theme.dougaka_app";
  if (!ANDROID_THEME_NAME_RE.test(themeName)) {
    throw new CliError(`Unexpected Android theme name: ${themeName}`, 1);
  }
  return themeName;
}

export function renderThemesXml(template: string, themeName: string): string {
  if (!ANDROID_THEME_NAME_RE.test(themeName)) {
    throw new CliError(`Unexpected Android theme name: ${themeName}`, 1);
  }
  const placeholderLines = template
    .split(/\r?\n/)
    .filter((line) => line.includes('name="__THEME__"'));
  if (placeholderLines.length !== 1) {
    throw new CliError(
      "android/themes.xml must contain a single '__THEME__' placeholder",
      1,
    );
  }
  return template.replaceAll("__THEME__", themeName);
}

export function verifyCompiledManifestXmlTree(
  xmltree: string,
  variant: BuildVariant,
): void {
  const lines = xmltree.split(/\r?\n/);
  const appIdx = lines.findIndex((line) => /^\s*E:\s+application\b/.test(line));
  if (appIdx === -1) {
    throw new CliError("APK AndroidManifest.xml missing <application> element", 1);
  }

  const attrs = new Map<string, string>();
  for (let i = appIdx + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*E:\s+/.test(line)) break;
    const m = line.match(
      /^\s*A:\s+(?:http:\/\/schemas\.android\.com\/apk\/res\/android:|android:)([A-Za-z0-9_]+)(?:\([^)]*\))?=(.+)$/,
    );
    if (m) attrs.set(m[1], m[2].trim());
  }

  const isBoolFalse = (v: string | undefined): boolean =>
    v === "false" || v === "(type 0x12)0x0";

  if (!isBoolFalse(attrs.get("allowBackup"))) {
    throw new CliError(
      `APK AndroidManifest.xml must set android:allowBackup="false" on <application> (got ${attrs.get("allowBackup") ?? "absent"})`,
      1,
    );
  }
  if (!isBoolFalse(attrs.get("usesCleartextTraffic"))) {
    throw new CliError(
      `APK AndroidManifest.xml must set android:usesCleartextTraffic="false" on <application> (got ${attrs.get("usesCleartextTraffic") ?? "absent"})`,
      1,
    );
  }
  if (
    variant === "release" &&
    attrs.has("debuggable") &&
    !isBoolFalse(attrs.get("debuggable"))
  ) {
    throw new CliError(
      `Release APK AndroidManifest.xml must not enable android:debuggable on <application> (got ${attrs.get("debuggable")})`,
      1,
    );
  }
}

export function resolveAndroidEnv(env: NodeJS.ProcessEnv = process.env): AndroidEnv {
  const home = env.HOME || homedir();
  const androidHome = env.ANDROID_HOME || join(home, "Library", "Android", "sdk");

  let ndkHome = env.NDK_HOME || "";
  if (!ndkHome) {
    const ndkDir = join(androidHome, "ndk");
    if (!existsSync(ndkDir)) {
      throw new CliError(`NDK_HOME is unset and ${ndkDir} does not exist`, 1);
    }
    const candidates = readdirSync(ndkDir)
      .filter((entry) => !entry.startsWith("."))
      .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const latest = candidates[candidates.length - 1];
    if (!latest) {
      throw new CliError(`No Android NDK found under ${ndkDir}`, 1);
    }
    ndkHome = join(ndkDir, latest);
  }

  const cargoBin = join(home, ".cargo", "bin");
  const path = env.PATH ? `${cargoBin}${delimiter}${env.PATH}` : cargoBin;

  return { androidHome, ndkHome, path };
}

function isExecutableFile(filePath: string): boolean {
  try {
    const stat = statSync(filePath);
    if (!stat.isFile()) return false;
    accessSync(filePath, fsConstants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function isRegularFile(filePath: string): boolean {
  try {
    return statSync(filePath).isFile();
  } catch {
    return false;
  }
}

function isDirectory(dirPath: string): boolean {
  try {
    return statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

function runInherited(
  command: string,
  args: readonly string[],
  cwd: string,
  env: NodeJS.ProcessEnv,
): void {
  const result = spawnSync(command, [...args], {
    cwd,
    env,
    stdio: "inherit",
  });
  if (result.error) {
    throw new CliError(
      `Failed to execute ${command}: ${result.error.message}`,
      1,
    );
  }
  if (result.status !== 0) {
    throw new CliError(
      `${command} ${args.join(" ")} exited with status ${result.status ?? 1}`,
      result.status ?? 1,
    );
  }
}

function runCaptured(
  command: string,
  args: readonly string[],
  cwd: string,
  env: NodeJS.ProcessEnv,
  failureMessage: string,
): string {
  const result = spawnSync(command, [...args], {
    cwd,
    env,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (result.error || result.status !== 0) {
    throw new CliError(failureMessage, 1);
  }
  return result.stdout;
}

function removeMatchingFiles(dir: string, pattern: RegExp): void {
  if (!isDirectory(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (!pattern.test(entry)) continue;
    const fullPath = join(dir, entry);
    if (isRegularFile(fullPath)) {
      rmSync(fullPath, { force: true });
    }
  }
}

export function findAapt2Binary(buildToolsDir: string): string {
  const found: string[] = [];

  const direct = join(buildToolsDir, "aapt2");
  if (isRegularFile(direct)) {
    found.push(direct);
  }

  for (const entry of readdirSync(buildToolsDir)) {
    const subDir = join(buildToolsDir, entry);
    if (!isDirectory(subDir)) continue;
    const candidate = join(subDir, "aapt2");
    if (isRegularFile(candidate)) {
      found.push(candidate);
    }
  }

  found.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const selected = found[found.length - 1];
  if (!selected || !isExecutableFile(selected)) {
    throw new CliError(
      "ANDROID_HOME/build-tools is present but no executable aapt2 binary was found",
      1,
    );
  }
  return selected;
}

export function runBuild(
  argv: readonly string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env,
): void {
  const programName = process.argv[1] || "scripts/android-apk.mts";
  const { target, rustTargets, abis, variant, tauriVariantArgs } = parseArgs(argv, programName);

  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const androidEnv = resolveAndroidEnv(env);
  const childEnv: NodeJS.ProcessEnv = {
    ...env,
    ANDROID_HOME: androidEnv.androidHome,
    NDK_HOME: androidEnv.ndkHome,
    PATH: androidEnv.path,
  };

  const tauriBin = join(root, "node_modules", ".bin", "tauri");
  const usePnpm = existsSync(join(root, "pnpm-lock.yaml"));
  const pm = usePnpm ? "pnpm" : "npm";

  if (!isExecutableFile(tauriBin)) {
    runInherited(
      pm,
      usePnpm ? ["install", "--frozen-lockfile"] : ["ci"],
      root,
      childEnv,
    );
  }

  runInherited(pm, ["run", "build"], root, childEnv);

  const androidGenDir = join(root, "src-tauri", "gen", "android");
  if (!isDirectory(androidGenDir)) {
    runInherited(tauriBin, ["android", "init", "--ci"], root, childEnv);
  }

  // Apply committed Android dark-surface MainActivity and themes (AWAI-4309 / item:806 DG1)
  // so light status/navigation bar icons are enforced on both fresh and incremental builds.
  const tauriConfPath = join(root, "src-tauri", "tauri.conf.json");
  const tauriConf = JSON.parse(readFileSync(tauriConfPath, "utf8")) as {
    identifier?: unknown;
  };
  const pkg = validatePackageIdentifier(tauriConf.identifier);

  const gen = join(androidGenDir, "app", "src", "main");
  const activity = join(gen, "java", ...pkg.split("."), "MainActivity.kt");
  const manifest = join(gen, "AndroidManifest.xml");
  const themesDay = join(gen, "res", "values", "themes.xml");
  const themesNight = join(gen, "res", "values-night", "themes.xml");

  if (!isRegularFile(activity)) {
    throw new CliError(`tauri android init wrote no ${activity}`, 1);
  }
  if (!isRegularFile(manifest)) {
    throw new CliError(
      "AndroidManifest.xml must declare uiMode in android:configChanges",
      1,
    );
  }

  // Harden <application> manifest security attributes (AWAI-4309):
  // always disable Android Auto Backup and cleartext HTTP, and strip any
  // hardcoded android:debuggable so AGP lintVitalRelease passes while keeping
  // release builds non-debuggable (verified post-build via aapt2).
  const manifestXml = readFileSync(manifest, "utf8");
  const hardenedManifest = hardenAndroidManifest(manifestXml);
  writeFileSync(manifest, hardenedManifest, "utf8");
  verifyHardenedApplicationTag(readFileSync(manifest, "utf8"));

  const mainActivityTemplate = readFileSync(
    join(root, "android", "MainActivity.kt"),
    "utf8",
  );
  writeFileSync(activity, renderMainActivity(mainActivityTemplate, pkg), "utf8");

  // The generated project has no place of its own for shared sources: copy them in (AWAI-4687).
  installWebviewPrivacy(join(root, "vendor", "awai-webview-privacy"), join(androidGenDir, "app"));

  const existingThemesDay = isRegularFile(themesDay)
    ? readFileSync(themesDay, "utf8")
    : undefined;
  const themeName = extractThemeName(existingThemesDay);
  const themesTemplate = readFileSync(
    join(root, "android", "themes.xml"),
    "utf8",
  );
  const renderedThemes = renderThemesXml(themesTemplate, themeName);

  mkdirSync(dirname(themesDay), { recursive: true });
  mkdirSync(dirname(themesNight), { recursive: true });
  mkdirSync(join(gen, "res", "values-ja"), { recursive: true });
  writeFileSync(themesDay, renderedThemes, "utf8");
  writeFileSync(themesNight, renderedThemes, "utf8");

  // Apply committed localized Android string resources (en default + ja-JP overlay)
  // so en-US system locale never inherits Japanese launcher/activity labels.
  copyFileSync(
    join(root, "android", "strings.xml"),
    join(gen, "res", "values", "strings.xml"),
  );
  copyFileSync(
    join(root, "android", "strings-ja.xml"),
    join(gen, "res", "values-ja", "strings.xml"),
  );

  // Apply committed Dougaka Studio adaptive + legacy mipmap launcher icons (AWAI-4258)
  // and remove any stock Tauri/Android template icon resources from tauri android init.
  const resDir = join(gen, "res");
  rmSync(join(resDir, "mipmap-anydpi-v26"), { recursive: true, force: true });
  removeMatchingFiles(join(resDir, "drawable"), /^ic_launcher.*\.xml$/);
  removeMatchingFiles(join(resDir, "drawable-v24"), /^ic_launcher.*\.xml$/);
  rmSync(join(resDir, "values", "ic_launcher_background.xml"), { force: true });

  if (isDirectory(resDir)) {
    for (const entry of readdirSync(resDir)) {
      if (!entry.startsWith("mipmap-")) continue;
      const mipmapDir = join(resDir, entry);
      if (isDirectory(mipmapDir)) {
        removeMatchingFiles(mipmapDir, /^ic_launcher.*\.(png|webp)$/);
      }
    }
  }

  cpSync(join(root, "android", "res"), resDir, {
    recursive: true,
    force: true,
  });

  // AGP packages incrementally into the old APK and keeps the space of replaced entries; start from none.
  rmSync(join(androidGenDir, "app", "build", "outputs", "apk"), {
    recursive: true,
    force: true,
  });
  rmSync(join(androidGenDir, "app", "build", "intermediates", "apk"), {
    recursive: true,
    force: true,
  });

  runInherited(
    tauriBin,
    ["android", "build", "--apk", ...rustTargets.flatMap((name) => ["--target", name]), "--ci", ...tauriVariantArgs],
    root,
    childEnv,
  );

  const apkDir = join(
    androidGenDir,
    "app",
    "build",
    "outputs",
    "apk",
    "universal",
    variant,
  );
  const apks = isDirectory(apkDir)
    ? readdirSync(apkDir)
        .filter((name) => name.endsWith(".apk"))
        .map((name) => join(apkDir, name))
        .filter((fullPath) => isRegularFile(fullPath))
    : [];

  if (apks.length !== 1) {
    throw new CliError(
      `Expected exactly one ${variant} universal APK for ${target}`,
      1,
    );
  }
  const apk = apks[0];

  const entriesOutput = runCaptured(
    "unzip",
    ["-Z1", apk],
    root,
    childEnv,
    `Unable to read APK entries for ${target}`,
  );
  for (const abi of abis) {
    const library = `lib/${abi}/libdougaka_app_lib.so`;
    const matchingEntries = entriesOutput
      .split(/\r?\n/)
      .filter((line) => line === library);

    if (matchingEntries.length === 0) {
      throw new CliError(
        `APK missing the dougaka native library for ${abi}`,
        1,
      );
    }
    if (matchingEntries.length > 1) {
      throw new CliError(
        `APK contains duplicate dougaka native libraries for ${abi}`,
        1,
      );
    }

    runInherited(
      process.execPath,
      ["scripts/verify-apk-library.mjs", apk, library, abi],
      root,
      childEnv,
    );
  }

  const buildToolsDir = join(androidEnv.androidHome, "build-tools");
  if (isDirectory(buildToolsDir)) {
    const aapt2Bin = findAapt2Binary(buildToolsDir);
    const xmltree = runCaptured(
      aapt2Bin,
      ["dump", "xmltree", apk, "--file", "AndroidManifest.xml"],
      root,
      childEnv,
      `Failed to dump AndroidManifest.xml with ${aapt2Bin}`,
    );
    verifyCompiledManifestXmlTree(xmltree, variant);
  }

  const sha256 = createHash("sha256").update(readFileSync(apk)).digest("hex");
  process.stdout.write(`${sha256}  ${apk}\n`);
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return (
      realpathSync(resolve(entry)) ===
      realpathSync(fileURLToPath(import.meta.url))
    );
  } catch {
    return resolve(entry) === fileURLToPath(import.meta.url);
  }
}

if (isMainModule()) {
  try {
    runBuild();
  } catch (error: unknown) {
    if (error instanceof CliError) {
      if (error.message) {
        process.stderr.write(`${error.message}\n`);
      }
      process.exit(error.exitCode);
    }
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${message}\n`);
    process.exit(1);
  }
}
