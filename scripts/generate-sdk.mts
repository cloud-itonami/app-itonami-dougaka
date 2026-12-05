import { execFile } from "node:child_process";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { generateClientSdkVersionTwoPointZero } from "@osdk/generator";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";

type OntologyIr = Parameters<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>[0];

const output = resolve(process.argv[2] ?? ".agent-output/generated");
const ontologyPath = resolve(output, "ontology.json");
const sdkPath = resolve(output, "sdk");
await mkdir(output, { recursive: true });
const input = fileURLToPath(new URL("../ontology/dougaka.mts", import.meta.url));
try {
  await promisify(execFile)("maker", [
    "-i", input, "-o", ontologyPath,
    "--lockfile", resolve(output, "ontology-schema.lock.json"), "--writeLocks",
  ], { cwd: output });
} catch (error) {
  if (error && typeof error === "object" && "stderr" in error) console.error(error.stderr);
  throw error;
}

const { ontology } = JSON.parse(await readFile(ontologyPath, "utf8")) as { ontology: OntologyIr };
const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(ontology);
await generateClientSdkVersionTwoPointZero(metadata, "itonami-dougaka/1", {
  async mkdir(path, options) { await mkdir(path, options); },
  readdir,
  writeFile,
}, sdkPath, "module");

const actions = Object.fromEntries(Object.values(ontology.actionTypes).map(({ actionType }) => {
  const { metadata, actionTypeLogic } = actionType;
  const rule = actionTypeLogic.logic.rules[0];
  const target = rule?.type === "addObjectRule" ? rule.addObjectRule.objectTypeId :
    rule?.type === "modifyObjectRule" ? metadata.parameters[rule.modifyObjectRule.objectToModify]?.type : undefined;
  const targetObjectApiName = typeof target === "string" ? target :
    target?.type === "objectReference" ? target.objectReference.objectTypeId : undefined;
  if (!targetObjectApiName) throw new Error(`Missing target for ${metadata.apiName}`);

  const parameters = metadata.parameterOrdering.map((name) => {
    const parameter = metadata.parameters[name];
    const validation = actionTypeLogic.validation.parameterValidations[name].defaultValidation.validation;
    const allowed = validation.allowedValues;
    if (parameter.type.type !== "string" && parameter.type.type !== "objectReference") {
      throw new Error(`Unsupported Studio parameter ${name}`);
    }
    const options = allowed?.type === "oneOf" && allowed.oneOf.type === "oneOf"
      ? allowed.oneOf.oneOf.labelledValues.map(({ label, value }) => {
        if (value.type !== "string") throw new Error(`Expected a string option for ${name}`);
        return { label, value: value.string };
      })
      : [];
    return {
      name: name === "objectToModifyParameter" ? "projectId" : name,
      sdkName: name,
      label: parameter.displayMetadata.displayName,
      required: validation.required.type === "required",
      maxLength: allowed?.type === "text" && allowed.text.type === "text"
        ? allowed.text.text.maxLength ?? null : null,
      options,
    };
  });
  return [metadata.apiName, { targetObjectApiName, label: metadata.displayMetadata.displayName, parameters }];
}));
await writeFile(resolve(sdkPath, "studio-actions.ts"),
  `// Generated from Maker action metadata by scripts/generate-sdk.mts.\nexport const studioActions = ${JSON.stringify(actions, null, 2)} as const;\n`);
