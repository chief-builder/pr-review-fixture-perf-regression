import { db } from "./db.js";

export interface Item {
  id: string;
  name: string;
}

export interface EnrichedItem extends Item {
  metadata: Record<string, unknown>;
}

export async function enrichItems(items: Item[]): Promise<EnrichedItem[]> {
  const ids = items.map((i) => i.id);
  const metadataById = await db.metadata.findManyByIds(ids);
  return items.map((item) => ({
    ...item,
    metadata: metadataById[item.id] ?? {},
  }));
}
