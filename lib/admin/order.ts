/**
 * MySQL's JSON column sorts object keys, so content comes back from the API in a
 * different order than it appears on the site. Re-order keys to match a template
 * (the seed file) so the editor shows fields in reading order. Unknown keys keep
 * their place at the end; array items each follow the template's first item.
 */
export function orderLike(value: unknown, template: unknown): unknown {
  if (Array.isArray(value)) {
    const t = Array.isArray(template) ? template[0] : undefined;
    return value.map((v) => orderLike(v, t));
  }
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const tpl = template && typeof template === "object" && !Array.isArray(template) ? (template as Record<string, unknown>) : {};
    const keys = [...Object.keys(tpl).filter((k) => k in obj), ...Object.keys(obj).filter((k) => !(k in tpl))];
    return Object.fromEntries(keys.map((k) => [k, orderLike(obj[k], tpl[k])]));
  }
  return value;
}
