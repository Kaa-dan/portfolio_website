// Renders text where **double asterisks** mark highlighter-swiped words.
export function RichText({ text, plain }: { text: string; plain?: boolean }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className={plain ? "font-semibold text-foreground" : "hl"}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
