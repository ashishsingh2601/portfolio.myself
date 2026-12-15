// Splits "**bold**" spans out of a string for rendering, e.g. metrics in
// experience bullets. An unmatched "**" is left as plain text.
export const splitEmphasis = (text) =>
  text
    .split(/\*\*([^*]+)\*\*/)
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((seg) => seg.text !== "");
