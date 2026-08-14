interface DividerProps {
  text?: string
}

export function Divider({ text = 'ou entre com outras contas' }: DividerProps) {
  return (
    <div className="flex items-center gap-3 my-2">
      <div className="flex-1 h-px bg-cc-border" />
      <span className="text-xs text-cc-muted whitespace-nowrap">{text}</span>
      <div className="flex-1 h-px bg-cc-border" />
    </div>
  )
}

export default Divider
