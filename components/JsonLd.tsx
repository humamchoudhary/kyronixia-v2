/**
 * Renders a JSON-LD graph. Server-only, no client cost.
 *
 * The payload is built from our own verified constants and from article
 * frontmatter we control, so there is no untrusted input here; `JSON.stringify`
 * still gets its `<` escaped so a stray angle bracket in a title can never
 * close the script tag early.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
