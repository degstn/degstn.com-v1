"use client";

import { useEffect, useRef, useState } from 'react'

// A color, shown inline next to the words that mention it. Click to copy.
//
//   the background <Swatch color="#e2deda" />
//   <Swatch color="#FFBE98" label="peach fuzz" />
export default function Swatch({ color, label }: { color: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const text = label ?? color.toLowerCase()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(color)
    } catch {
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={`copy ${color}`}
      className="group inline-flex items-baseline gap-[0.6ch] whitespace-nowrap bg-w-faint px-[0.4em] py-[0.05em] text-[0.8125rem]"
    >
      <span
        aria-hidden="true"
        className="inline-block h-[0.75em] w-[0.75em] translate-y-[0.05em] border border-w-line"
        style={{ background: color }}
      />
      {/* Width held at the longer of the two labels so the line never reflows. */}
      <span className="text-left group-hover:text-w-accent" style={{ minWidth: `${Math.max(text.length, 6)}ch` }}>
        {copied ? 'copied' : text}
      </span>
    </button>
  )
}
