/**
 * Renders a data string where `**text**` marks an accent highlight.
 * Keeps copy in data files without embedding JSX there.
 *
 * @param {{ text: string, accentClass: string }} props
 */
export default function RichText({ text, accentClass }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <b key={i} className={accentClass}>
        {part.slice(2, -2)}
      </b>
    ) : (
      part
    )
  );
}
