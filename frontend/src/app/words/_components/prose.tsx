import Image from 'next/image'
import type { ReactNode } from 'react'
import { commitUrl } from '../_lib/repo'

/* -------------------------------------------------------------------------
   Figure
   An image (or anything else) with a caption. With no `src` and no children
   it draws a labelled placeholder, so an entry can be laid out before its
   screenshots exist.

     <Figure src="/git.png" width={2680} height={1844} alt="…" caption="…" />
     <Figure alt="the sketch artboard for the new homepage" ratio="16 / 10" />
     <Figure size="wide" caption="…"><SomethingLive /></Figure>
   ------------------------------------------------------------------------- */
// How wide a full-width figure is drawn, for picking which size of an image
// to download: the window minus the rail and the margins (394px with the wide
// rail, 338px with the narrow one), up to the column's 1024px.
const WIDE_SIZES =
  '(min-width: 1418px) 1024px, (min-width: 1024px) calc(100vw - 394px), (min-width: 768px) calc(100vw - 338px), 100vw'

const FIGURE_WIDTH = {
  // phone screenshots, icons
  small: 'max-w-sm',
  // the same measure as the paragraphs around it
  text: 'max-w-2xl',
  // the full width of the column
  wide: 'max-w-5xl',
}

export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  size = 'text',
  ratio = '3 / 2',
  border = true,
  priority = false,
  children,
}: {
  src?: string
  // Describes the image. For a placeholder, it's the note on what goes there.
  alt?: string
  caption?: ReactNode
  // The file's real pixel size. Needed for images that live in /public.
  width?: number
  height?: number
  size?: keyof typeof FIGURE_WIDTH
  // Shape of the placeholder box.
  ratio?: string
  border?: boolean
  // For the first picture on a page: load it straight away instead of
  // waiting until it is about to scroll into view.
  priority?: boolean
  children?: ReactNode
}) {
  const wide = size === 'wide'
  const frame = border ? 'border border-w-line' : ''
  const isLocal = !!src && src.startsWith('/')

  let media: ReactNode
  if (children) {
    media = children
  } else if (src && isLocal && width && height) {
    media = (
      <Image
        src={src}
        alt={alt ?? ''}
        width={width}
        height={height}
        priority={priority}
        sizes={wide ? WIDE_SIZES : '(min-width: 768px) 672px, 100vw'}
        className={`block h-auto w-full ${frame}`}
      />
    )
  } else if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    media = <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" className={`block h-auto w-full ${frame}`} />
  } else {
    media = (
      <div
        className="flex w-full flex-col items-center justify-center gap-2 border border-dashed border-w-line px-6 text-center"
        style={{ aspectRatio: ratio }}
      >
        <span className="text-xs tracking-tight text-w-line">screenshot soon</span>
        {alt && <span className="max-w-sm text-xs leading-5 text-w-muted">{alt}</span>}
      </div>
    )
  }

  return (
    <figure className={`w-full ${FIGURE_WIDTH[size]}`}>
      {media}
      {caption && <figcaption className="mt-2 text-xs leading-5">{caption}</figcaption>}
    </figure>
  )
}

/* -------------------------------------------------------------------------
   Draft
   A note-to-self that renders on the page while an entry is still being
   written. Delete them as the real paragraphs arrive.
   ------------------------------------------------------------------------- */
export function Draft({ title = 'to write', children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="w-measure border border-dashed border-w-line px-4 py-3 text-xs leading-6">
      <p className="font-semibold tracking-tight text-w-accent">draft note · {title}</p>
      <div className="w-flow mt-1 !text-xs !leading-6 [&>*+*]:!mt-2">{children}</div>
    </aside>
  )
}

/* -------------------------------------------------------------------------
   Essay
   A long quotation (more than a line or two) with where it came from.
   ------------------------------------------------------------------------- */
export function Essay({ source, children }: { source: ReactNode; children: ReactNode }) {
  return (
    <figure className="w-measure">
      <blockquote className="w-flow">{children}</blockquote>
      <figcaption className="mt-3 pl-[calc(1.25rem+2px)] text-xs">{source}</figcaption>
    </figure>
  )
}

/* -------------------------------------------------------------------------
   Out
   A link that leaves the site, so it opens in a new tab. (Links to other
   pages here are next/link's <Link>.)

     <Out href="https://usgraphics.com/">U.S. Graphics Company</Out>
   ------------------------------------------------------------------------- */
export function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

/* -------------------------------------------------------------------------
   Commit
   Cites a commit inline and links to it on GitHub.

     <Commit sha="4d32466" />                       → 4d32466
     <Commit sha="4d32466">added aws bucket</Commit> → 4d32466 added aws bucket
   ------------------------------------------------------------------------- */
export function Commit({ sha, children }: { sha: string; children?: ReactNode }) {
  return (
    <a
      href={commitUrl(sha)}
      target="_blank"
      rel="noopener noreferrer"
      className="w-plain whitespace-nowrap bg-w-faint px-[0.35em] py-[0.05em] text-[0.8125rem] transition-colors duration-150 hover:text-w-accent"
    >
      <span className="text-w-accent">{sha.slice(0, 7)}</span>
      {children && <span className="whitespace-normal"> {children}</span>}
    </a>
  )
}
