import Link from 'next/link'
import CopyLink from './CopyLink'
import { entryPath, neighbours } from '../_lib/entries'
import { formatDay } from '../_lib/format'
import type { Entry } from '../_lib/types'

// One entry, start to finish: date, title, summary, the body, and the way to
// the entries on either side of it. Both /words and /words/{slug} render this.
export default function EntryView({ entry }: { entry: Entry }) {
  const { older, newer } = neighbours(entry.slug)
  const Body = entry.Body

  return (
    <article>
      <header className="max-w-2xl">
        <div className="flex items-baseline justify-between gap-4 text-xs tracking-tight">
          <time dateTime={entry.date}>{formatDay(entry.date)}</time>
          <CopyLink path={entryPath(entry.slug)} />
        </div>
        <h1 className="mt-3 text-lg font-bold tracking-tight md:text-xl">{entry.title}</h1>
        <p className="mt-3 text-sm leading-7">{entry.summary}</p>
        {entry.draft && (
          <p className="mt-4 text-xs leading-5 text-w-accent">
            draft: visible here and on the beta branch, hidden on the live site until <code>draft: true</code> comes
            out of the entry file.
          </p>
        )}
      </header>

      <div className="w-flow mt-12">
        <Body />
      </div>

      {(older || newer) && (
        <footer className="mt-24 flex max-w-2xl flex-col gap-2 border-t border-w-line pt-6 text-sm tracking-tight sm:flex-row sm:justify-between">
          {older ? (
            <Link href={entryPath(older.slug)} className="group">
              <span className="text-w-muted">older </span>
              <span className="group-hover:text-w-accent">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link href={entryPath(newer.slug)} className="group sm:text-right">
              <span className="text-w-muted">newer </span>
              <span className="group-hover:text-w-accent">{newer.title}</span>
            </Link>
          )}
        </footer>
      )}
    </article>
  )
}
