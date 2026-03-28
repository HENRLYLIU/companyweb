import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function SimpleMarkdown({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const lines = block.trim().split("\n");
        const isListBlock = lines.every((l) => l.trimStart().startsWith("- "));

        if (isListBlock) {
          return (
            <ul key={i} className="list-disc list-inside space-y-1 text-gray-700 leading-relaxed">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(/^-\s+/, ""))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={i} className="text-gray-700 leading-relaxed">
            {renderInline(block.trim())}
          </p>
        );
      })}
    </div>
  );
}
