export type SupabaseResult = {
  data?: any;
  error?: any;
};

export type MockQueryBuilder = {
  [method: string]: jest.Mock;
} & {
  then: (
    onFulfilled?: (value: SupabaseResult) => any,
    onRejected?: (reason: any) => any
  ) => Promise<any>;
};

const CHAINABLE_METHODS = [
  "select",
  "insert",
  "update",
  "upsert",
  "delete",
  "eq",
  "neq",
  "gt",
  "gte",
  "lt",
  "lte",
  "is",
  "in",
  "not",
  "or",
  "ilike",
  "like",
  "order",
  "limit",
  "range",
];

/**
 * Builds a thenable stand-in for a Supabase query builder. Every chainable
 * method is a jest mock returning the same builder, so assertions can inspect
 * the query that was built, while awaiting the builder (or calling `single()`)
 * resolves to `result`.
 */
export function createQueryBuilder(
  result: SupabaseResult = { data: null, error: null }
): MockQueryBuilder {
  const builder: any = {};

  for (const method of CHAINABLE_METHODS) {
    builder[method] = jest.fn(() => builder);
  }

  builder.single = jest.fn(() => Promise.resolve(result));
  builder.maybeSingle = jest.fn(() => Promise.resolve(result));

  builder.then = (onFulfilled?: any, onRejected?: any) =>
    Promise.resolve(result).then(onFulfilled, onRejected);

  return builder as MockQueryBuilder;
}

/**
 * Builds a Supabase client stand-in. `results` maps a table name to either a
 * single result (reused for every call) or a list of results consumed in call
 * order, which is what multi-step services such as `receivePayment` need.
 */
export function createSupabaseMock(
  results: Record<string, SupabaseResult | SupabaseResult[]> = {}
) {
  const builders: Record<string, MockQueryBuilder[]> = {};

  const from = jest.fn((table: string) => {
    const configured = results[table] ?? { data: null, error: null };

    const queued = Array.isArray(configured) ? configured : [configured];

    const callIndex = (builders[table] ?? []).length;

    const result =
      queued[Math.min(callIndex, queued.length - 1)] ?? {
        data: null,
        error: null,
      };

    const builder = createQueryBuilder(result);

    builders[table] = [...(builders[table] ?? []), builder];

    return builder;
  });

  return {
    from,
    /** Builders handed out for a table, in call order. */
    buildersFor: (table: string) => builders[table] ?? [],
    /** The most recent builder handed out for a table. */
    lastBuilderFor: (table: string) => {
      const list = builders[table] ?? [];

      return list[list.length - 1];
    },
  };
}
