interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language, title }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden my-3">
      {(title || language) && (
        <div className="bg-[#2D2D30] px-4 py-2 flex items-center justify-between">
          <span className="text-meta text-white/60">{title || language}</span>
          <button
            className="text-meta text-white/40 hover:text-white/80 transition-default"
            onClick={() => navigator.clipboard.writeText(code)}
            title="Copy"
          >
            📋 Copy
          </button>
        </div>
      )}
      <pre className="bg-[#1E1E1E] text-[#D4D4D4] px-4 py-4 overflow-x-auto text-[12px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
