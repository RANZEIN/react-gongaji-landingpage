import type { CSSProperties, ReactNode } from "react"

export type WordPart = string | [string, string]

/** Words that blur in sequentially when an ancestor gains `.gj-in`; `"\n"` inserts a line break. */
export function RevealWords({ parts, at = 0 }: { parts: WordPart[]; at?: number }) {
  let i = at
  const out: ReactNode[] = []

  parts.forEach((p, pi) => {
    const txt = typeof p === "string" ? p : p[0]
    const cls = typeof p === "string" ? "" : p[1]
    if (txt === "\n") {
      out.push(<br key={"br" + pi} />)
      return
    }
    txt
      .split(" ")
      .filter(Boolean)
      .forEach((w, wi) => {
        out.push(
          <span
            key={`${pi}-${wi}`}
            className={"gj-w" + (cls ? " " + cls : "")}
            style={{ ["--i" as string]: i++ } as CSSProperties}
          >
            {w}
          </span>,
          " ",
        )
      })
  })

  return <>{out}</>
}

