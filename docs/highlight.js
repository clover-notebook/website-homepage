// Colors C and C++ while the website is built, with the classes of the examples
// on the home page.
const words = new Set(
  `alignas alignof auto bool break case char class const constexpr continue default delete do double
  else enum extern false float for goto if inline int long namespace new NULL nullptr operator private
  public register restrict return short signed sizeof static struct switch template this true typedef
  typename union unsigned using void volatile while`.split(/\s+/),
);
const token =
  /(?<c>\/\/[^\n]*|\/\*[^]*?\*\/)|(?<p>^[ \t]*#[ \t]*\w+)|(?<s>"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(?<n>\b(?:0x[\da-f]+|\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)[ulf]*\b)|(?<w>[a-z_]\w*)/gim;

export const escape = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function highlight(code) {
  let html = "";
  let end = 0;
  const add = (kind, text) =>
    (html += kind ? `<i class="${kind}">${escape(text)}</i>` : escape(text));
  for (const match of code.matchAll(token)) {
    const { c, p, s, n, w } = match.groups;
    if (match.index < end) continue;
    add("", code.slice(end, match.index));
    end = match.index + match[0].length;
    if (w) add(words.has(w) ? "k" : "", w);
    else add(c ? "c" : p ? "p" : s ? "s" : "n", c ?? p ?? s ?? n);
    // The name in <angle brackets> is not a comparison.
    const header = p && /^\s*<[^>\n]+>/.exec(code.slice(end));
    if (header) {
      add("s", header[0]);
      end += header[0].length;
    }
  }
  return html + escape(code.slice(end));
}
