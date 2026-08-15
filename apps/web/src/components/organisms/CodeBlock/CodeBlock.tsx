interface CodeBlockProps {
  code: string | null
}

export function CodeBlock({ code }: CodeBlockProps) {
  if (!code) {
    return null
  }

  return (
    <div className="flex flex-col gap-2 items-start w-full">
      <p className="m-0 text-[22px] font-semibold text-cc-gray">Código:</p>
      <pre className="w-full overflow-x-auto rounded-lg bg-cc-panel p-4 font-mono text-sm text-cc-chip whitespace-pre-wrap shadow-[0px_8px_12px_0px_rgba(0,0,0,0.24)] m-0">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default CodeBlock
