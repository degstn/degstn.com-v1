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
    media = <Placeholder note={alt} ratio={ratio} />
  }

  return (
    <figure className={`w-full ${FIGURE_WIDTH[size]}`}>
      {media}
      {caption && <figcaption className="mt-2 text-xs leading-5">{caption}</figcaption>}
    </figure>
  )
}

// What stands in for a picture that doesn't exist yet.
function Placeholder({ note, ratio }: { note?: string; ratio: string }) {
  return (
    <div
      className="flex w-full flex-col items-center justify-center gap-2 border border-dashed border-w-line px-6 text-center"
      style={{ aspectRatio: ratio }}
    >
      <span className="text-xs tracking-tight text-w-line">screenshot soon</span>
      {note && <span className="max-w-sm text-xs leading-5 text-w-muted">{note}</span>}
    </div>
  )
}

/* -------------------------------------------------------------------------
   FigurePair
   Two pictures side by side under one caption, across the full width of the
   column. On a phone they stack, so each stays big enough to read.

     <FigurePair
       left={{ ...pic('before'), alt: '…' }}
       right={{ ...pic('after'), alt: '…' }}
       caption="…"
     />
   ------------------------------------------------------------------------- */
// How wide each of the two is drawn: half of a full-width figure (see
// WIDE_SIZES), less half of the 16px between them.
const PAIR_SIZES =
  '(min-width: 1418px) 504px, (min-width: 1024px) calc(50vw - 205px), (min-width: 768px) calc(50vw - 177px), (min-width: 640px) 50vw, 100vw'

type Picture = {
  src?: string
  // The file's real pixel size.
  width?: number
  height?: number
  // Describes the picture. For a placeholder, it's the note on what goes there.
  alt: string
}

export function FigurePair({
  left,
  right,
  caption,
  ratio = '3 / 2',
}: {
  left: Picture
  right: Picture
  caption?: ReactNode
  // Shape of the placeholder boxes.
  ratio?: string
}) {
  return (
    <figure className="w-full max-w-5xl">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {[left, right].map((picture, i) =>
          picture.src && picture.width && picture.height ? (
            <Image
              key={i}
              src={picture.src}
              alt={picture.alt}
              width={picture.width}
              height={picture.height}
              sizes={PAIR_SIZES}
              className="block h-auto w-full border border-w-line"
            />
          ) : (
            <Placeholder key={i} note={picture.alt} ratio={ratio} />
          ),
        )}
      </div>
      {caption && <figcaption className="mt-2 text-xs leading-5">{caption}</figcaption>}
    </figure>
  )
}

/* -------------------------------------------------------------------------
   Redacted
   A paragraph blacked out, as in a classified document.

   There are no words under the bars. They are drawn from the made-up word
   lengths below, so what is being kept back can't be selected, copied, found
   in the page's source, or guessed from the shape of the bars. Don't put the
   real text anywhere in this repository until it is meant to be read: the
   repository is public. When it is, swap <Redacted /> for a <p>.

     <Redacted />
   ------------------------------------------------------------------------- */
// Sentences, as the number of letters in each word.
const REDACTED_SENTENCES = [
  [6, 2, 9, 4, 7],
  [3, 5, 11, 2, 6, 3, 8, 5, 7],
  [4, 10, 2, 5, 9],
]

export function Redacted() {
  return (
    <p className="w-redacted">
      <span className="sr-only">classified</span>
      <span aria-hidden="true">
        {REDACTED_SENTENCES.map((sentence, s) => (
          <span key={s}>
            {sentence.map((letters, w) => (
              <span key={w}>
                {/* A bar and the full stop after it stay on one line. */}
                <span className="whitespace-nowrap">
                  <span className="w-redact" style={{ width: `${letters}ch` }} />
                  {w === sentence.length - 1 && '.'}
                </span>{' '}
              </span>
            ))}
          </span>
        ))}
      </span>
    </p>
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
