export interface MetadataStore {
  findOneById(id: string): Promise<Record<string, unknown> | null>;
  findManyByIds(ids: string[]): Promise<Record<string, Record<string, unknown>>>;
}

class InMemoryMetadataStore implements MetadataStore {
  private readonly rows: Map<string, Record<string, unknown>> = new Map();

  async findOneById(id: string): Promise<Record<string, unknown> | null> {
    return this.rows.get(id) ?? null;
  }

  async findManyByIds(ids: string[]): Promise<Record<string, Record<string, unknown>>> {
    const out: Record<string, Record<string, unknown>> = {};
    for (const id of ids) {
      const row = this.rows.get(id);
      if (row) out[id] = row;
    }
    return out;
  }
}

export const db = {
  metadata: new InMemoryMetadataStore(),
};
