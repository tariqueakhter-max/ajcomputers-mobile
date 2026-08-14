type QueryResult = {
  error: { message: string } | null;
};

/**
 * Throws the first error found in a batch of Supabase results so partial
 * failures are not reported to the UI as empty or zeroed data.
 */
export function assertNoError(
  context: string,
  results: QueryResult[]
) {
  for (const result of results) {
    if (result.error) {
      throw new Error(
        `${context}: ${result.error.message}`
      );
    }
  }
}
