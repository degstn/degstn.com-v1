import type { ReactNode } from 'react'
import { highlight } from '../_lib/highlight'

// Highlighted code as plain spans. Shared by <CodeBlock> and the site-history
// widget's </> view.
export function Highlighted({ code }: { code: string }) {
  return (
    <>
      {highlight(code).map((token, i) =>
        token.kind ? (
          <span key={i} className={`tok-${token.kind}`}>
            {token.text}
          </span>
        ) : (
          token.text
        ),
      )}
    </>
  )
}

/* A framed snippet.

     <CodeBlock title="globals.css" href="https://github.com/…" code={`
       .my-globe-pin::before { border: 2px solid transparent; }
     `} />

   Leading/trailing blank lines and the common indentation are trimmed, so the
   snippet can be indented along with the JSX around it. */
export default function CodeBlock({
  code,
  title,
  href,
  caption,
}: {
  code: string
  // Usually the file name.
  title?: string
  // Where the real thing lives; adds a "view ↗" link to the title bar.
  href?: string
  caption?: ReactNode
}) {
  return (
    <figure className="w-full max-w-5xl">
      <div className="border border-w-line">
        {title && (
          <div className="flex items-baseline justify-between gap-4 border-b border-w-line px-3 py-1.5 text-xs tracking-tight">
            <span>{title}</span>
            {href && (
              <a href={href} target="_blank" rel="noopener noreferrer" className="w-btn">
                view ↗
              </a>
            )}
          </div>
        )}
        <pre className="w-code p-3">
          <code>
            <Highlighted code={dedent(code)} />
          </code>
        </pre>
      </div>
      {caption && <figcaption className="mt-2 text-xs leading-5">{caption}</figcaption>}
    </figure>
  )
}

export function dedent(code: string): string {
  const lines = code.replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n')
  const indents = lines.filter((line) => line.trim()).map((line) => line.match(/^ */)![0].length)
  const cut = indents.length ? Math.min(...indents) : 0
  return lines.map((line) => line.slice(cut)).join('\n')
}
