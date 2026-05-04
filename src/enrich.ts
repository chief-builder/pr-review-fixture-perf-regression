import { db } from "./db.js";

export interface Item {
  id: string;
  name: string;
}

export interface EnrichedItem extends Item {
  metadata: Record<string, unknown>;
}

export async function enrichItems(items: Item[]): Promise<EnrichedItem[]> {
  const enriched: EnrichedItem[] = [];
  for (const item of items) {
    const metadata = await db.metadata.findOneById(item.id);
    enriched.push({ ...item, metadata: metadata ?? {} });
  }
  return enriched;
}
