import { createClient, type Client } from "@osdk/client";
import { LocalFoundryV2Engine } from "./local-foundry-v2";

export const DOUGAKA_ONTOLOGY_RID = "ri.00000";

export interface DougakaOsdkBundle {
  client: Client;
  engine: LocalFoundryV2Engine;
  ontologyRid: string;
}

export function createDougakaOsdkBundle(): DougakaOsdkBundle {
  const engine = new LocalFoundryV2Engine();
  const client = createClient(
    "http://127.0.0.1:8788",
    DOUGAKA_ONTOLOGY_RID,
    async () => "awai-dougaka-local-token",
    undefined,
    engine.createFetch(),
  );
  return { client, engine, ontologyRid: DOUGAKA_ONTOLOGY_RID };
}
