/**
 * JSON Formatter
 * Format and beautify JSON with syntax validation
 *
 * Online tool: https://devtools.at/tools/json-formatter
 *
 * @packageDocumentation
 */

function sortObjectKeys(obj: unknown): unknown {
  if (Array.isArray(obj)) {
    return obj.map(sortObjectKeys);
  }
  if (obj !== null && typeof obj === "object") {
    return Object.keys(obj as Record<string, unknown>)
      .sort()
      .reduce((result: Record<string, unknown>, key) => {
        result[key] = sortObjectKeys((obj as Record<string, unknown>)[key]);
        return result;
      }, {});
  }
  return obj;
}

// Export for convenience
export default { encode, decode };
