"use client";

import { useEffect, useRef, useState } from 'react'

// [copy link] → [copied]. Copies this entry's own address, whatever domain
// the reader is on.
export default function CopyLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const url = `${window.location.origin}${path}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Clipboard access can be refused (insecure origin, permissions).
      // Putting the address in the bar still lets the reader copy it.
      window.history.replaceState(null, '', path)
      return
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    // Fixed width so the label swap never nudges anything beside it.
    <button type="button" onClick={copy} className="w-btn min-w-[11ch] text-left text-xs tracking-tight">
      <span aria-live="polite">{copied ? '[copied]' : '[copy link]'}</span>
    </button>
  )
}
