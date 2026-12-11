/** Accept only http and https. `new URL` also accepts javascript: and file:. */
export function isHttpUrl(value) {
  try {
    const url = new URL(String(value));
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** Drop a preamble and a fence so the page starts at the document. */
export function htmlDocument(raw) {
  let text = String(raw).replace(/```html\n?/gi, "").replace(/```/g, "").trim();
  const at = text.toLowerCase().indexOf("<!doctype");
  if (at >= 0) return text.slice(at);
  return `<!DOCTYPE html>\n${text}`;
}
