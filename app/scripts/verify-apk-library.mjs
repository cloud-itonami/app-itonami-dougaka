import { spawn } from "node:child_process";
import { once } from "node:events";

const [apk, library, abi] = process.argv.slice(2);
const machines = { "arm64-v8a": 183, x86_64: 62 }; // EM_AARCH64, EM_X86_64
const header = Buffer.alloc(64); // ELF64 file header size
let headerLength = 0;

const unzip = spawn("unzip", ["-p", apk, library], {
  stdio: ["ignore", "pipe", "inherit"],
});
// Drain the whole entry so unzip can report extraction and CRC errors.
unzip.stdout.on("data", (chunk) => {
  headerLength += chunk.copy(header, headerLength);
});
const [status] = await once(unzip, "close");

if (status !== 0) {
  console.error(`Unable to extract APK library ${library}`);
  process.exitCode = 1;
} else if (
  headerLength !== header.length ||
  header.readUInt32BE(0) !== 0x7f454c46 || // ELF magic
  header[4] !== 2 || // ELFCLASS64
  header[5] !== 1 || // ELFDATA2LSB (both Android ABIs are little-endian)
  header[6] !== 1 || // EI_VERSION
  header.readUInt16LE(16) !== 3 || // e_type: ET_DYN
  header.readUInt16LE(18) !== machines[abi] || // e_machine
  header.readUInt32LE(20) !== 1 || // e_version
  header.readUInt16LE(52) !== header.length // e_ehsize
) {
  console.error(`APK library ${library} must be a little-endian ELF64 ET_DYN for ${abi}`);
  process.exitCode = 1;
}
