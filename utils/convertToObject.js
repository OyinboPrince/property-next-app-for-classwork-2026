export function convertToSerilizableObject(document) {
  if (document == null) return document;

  if (Array.isArray(document)) {
    return document.map(convertToSerilizableObject);
  }

  if (typeof document !== "object") {
    return document;
  }

  const result = {};

  for (const key of Object.keys(document)) {
    const value = document[key];

    if (value == null) {
      result[key] = value;
    } else if (typeof value === "object" && value._bsontype === "ObjectId") {
      result[key] = value.toString();
    } else if (value instanceof Date) {
      result[key] = value.toISOString();
    } else {
      result[key] = convertToSerilizableObject(value);
    }
  }

  return result;
}
