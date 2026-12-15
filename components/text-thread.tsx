export function TextThread({
  lines,
}: {
  lines: readonly { from: "you" | "agent"; text: string }[]
}) {
  return (
    <div
      className="my-4 max-w-[440px] rounded-2xl p-4"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-primary">
        iMessage
      </div>
      <div className="flex flex-col gap-2.5">
        {lines.map((line) => (
          <div
            key={`${line.from}-${line.text}`}
            className={
              line.from === "you"
                ? "max-w-[92%] self-end rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[0.92rem] leading-relaxed text-[#eee]"
                : "max-w-[92%] self-start rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[0.92rem] leading-relaxed text-foreground"
            }
            style={
              line.from === "you"
                ? { background: "rgba(255,255,255,0.1)" }
                : { background: "hsl(var(--accent))" }
            }
          >
            <div className="mb-1 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-primary">
              {line.from === "you" ? "You" : "ODDS/MATE"}
            </div>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  )
}
