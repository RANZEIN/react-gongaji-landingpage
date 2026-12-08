import type { CSSProperties, ReactNode } from "react"

export type WordPart = string | [string, string]

/** Phrases/lines that reveal sequentially on the GPU compositor when an ancestor gains `.gj-in`; `"\n"` inserts a line break. */
export function RevealWords({ parts, at = 0 }: { parts: WordPart[]; at?: number }) {
  let i = Math.min(at, 4)
  const out: ReactNode[] = []

  parts.forEach((p, pi) => {
    const txt = typeof p === "string" ? p : p[0]
    const cls = typeof p === "string" ? "" : p[1]
    if (txt === "\n") {
      out.push(<br key={"br" + pi} />)
      return
    }
    const trimmed = txt.trim()
    if (!trimmed) return
    const nextPart = parts[pi + 1]
    const needsSpace = nextPart !== undefined && nextPart !== "\n"
    out.push(
      <span
        key={pi}
        className={"gj-w" + (cls ? " " + cls : "")}
        style={{ ["--i" as string]: i++ } as CSSProperties}
      >
        {trimmed}
      </span>,
    )
    if (needsSpace) out.push(" ")
  })

  return <>{out}</>
}
