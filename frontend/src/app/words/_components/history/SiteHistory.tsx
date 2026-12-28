"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from 'react'
import { mixColor } from '../../_lib/color'
import { formatDay } from '../../_lib/format'
import { fileUrl } from '../../_lib/repo'
import { clamp01, easeInOut, lerp, prefersReducedMotion } from '../../_lib/scroll'
import { Highlighted, dedent } from '../CodeBlock'
import Swatch from '../Swatch'
import { ERAS } from './eras'
import { SCENES, type Scene } from './scenes'
import Stage, { sceneBackground } from './Stage'

// The homepage, from its first commit to now, in one frame. It plays through
// the versions on a loop. Drag the scrubber and the page reshapes itself from
// one version into the next; </> swaps the picture for the code that drew it.

type Device = 'd' | 'm'
type View = 'page' | 'code' | 'shot'
type Frame = { t: number; open: number; moving: boolean }

const LAST = ERAS.length - 1
const pad = (n: number) => String(n).padStart(2, '0')
const clampIndex = (i: number) => Math.min(LAST, Math.max(0, i))

// The time-lapse, in milliseconds: how long it rests on each version, how
// long on today's before it goes back to the start, how long that trip back
// takes, and how long it waits after the reader does something by hand
// (longer when what they did was open a project).
const REST = 850
const REST_ON_LAST = 2600
const REWIND = 1100
const GRACE = 4000
const GRACE_OPEN = 8000

// Bracket hints the current homepage shows beside a link on hover, by the
// element ids used in scenes.ts.
const OPENS_A_PANEL = ['cv', 'locale', 'photography', 'dgphotos', 'cad', 'polyline', 's7em', 'words', 'aremac', 'limen', 'stelio', 'seeker', 'archive']
const TODAY_HINTS: Record<string, string> = {
  name: '[email]',
  github: '[↗]',
  linkedin: '[↗]',
  x: '[↗]',
  instagram: '[↗]',
  ...Object.fromEntries(OPENS_A_PANEL.map((id) => [id, '[+]'])),
}
const TODAY_HINTS_OPEN: Record<string, string> = { ...TODAY_HINTS, stelio: '[-]' }

export default function SiteHistory() {
  const [frame, setFrame] = useState<Frame>({ t: 0, open: 0, moving: false })
  // Unknown until mounted: which recreation to show depends on the screen.
  const [device, setDevice] = useState<Device | null>(null)
  const [dark, setDark] = useState(false)
  const [view, setView] = useState<View>('page')
  // The time-lapse is switched on ([play] / [pause])…
  const [playing, setPlaying] = useState(false)
  // …starts once the stage has been properly in view, so the first pass
  // isn't spent below the fold…
  const [seen, setSeen] = useState(false)
  // …and runs while any of the widget is on screen…
  const [onScreen, setOnScreen] = useState(false)
  // …but not before this moment (Date.now()), if the reader has just done
  // something by hand.
  const holdUntil = useRef(0)

  const anim = useRef({
    t: 0,
    target: 0,
    open: 0,
    openTarget: 0,
    raf: 0,
    last: 0,
    // Set while it is rewinding: where the trip started, and when.
    sweep: null as { from: number; start: number } | null,
  })
  const pressed = useRef(false)
  const schemeChosen = useRef(false)
  const root = useRef<HTMLElement>(null)
  const stageFrame = useRef<HTMLDivElement>(null)

  /* ---- motion ---------------------------------------------------------- */

  const tick = useCallback((now: number) => {
    const s = anim.current
    // A frame's timestamp can predate the click that started the loop, so the
    // first step is a nominal one and no step is ever negative. Long gaps
    // between frames are fine: the easing below can't overshoot.
    const dt = s.last ? Math.max(0, now - s.last) : 16
    s.last = now
    // Ease toward the target: fast at first, settling at the end.
    const k = 1 - Math.exp(-dt / 105)
    let moving = false
    if (s.sweep) {
      // The trip back to the first version is one timed pass through all of
      // them. (The ease would cover most of that distance in a few frames.)
      if (!s.sweep.start) s.sweep.start = now
      const p = clamp01((now - s.sweep.start) / REWIND)
      if (p < 1) {
        s.t = lerp(s.sweep.from, s.target, easeInOut(p))
        moving = true
      } else {
        s.t = s.target
        s.sweep = null
      }
    } else if (Math.abs(s.target - s.t) > 0.004) {
      s.t += (s.target - s.t) * k
      moving = true
    } else {
      s.t = s.target
    }
    // A project opens once the page has stopped on a version, not on the way.
    if (!moving) {
      if (Math.abs(s.openTarget - s.open) > 0.004) {
        s.open += (s.openTarget - s.open) * k
        moving = true
      } else {
        s.open = s.openTarget
      }
    }
    s.raf = moving ? window.requestAnimationFrame(tick) : 0
    setFrame({ t: s.t, open: s.open, moving })
  }, [])

  const run = useCallback(() => {
    const s = anim.current
    if (prefersReducedMotion()) {
      s.sweep = null
      s.t = s.target
      s.open = s.openTarget
      setFrame({ t: s.t, open: s.open, moving: false })
      return
    }
    if (!s.raf) {
      s.last = 0
      s.raf = window.requestAnimationFrame(tick)
      // Flag it now rather than on the next frame, so nothing mistakes the
      // moment before the first frame for standing still.
      setFrame((f) => (f.moving ? f : { ...f, moving: true }))
    }
  }, [tick])

  useEffect(() => () => window.cancelAnimationFrame(anim.current.raf), [])

  const goTo = useCallback(
    (index: number, rewinding = false) => {
      const s = anim.current
      s.target = clampIndex(index)
      s.open = 0
      s.openTarget = 0
      s.sweep = rewinding ? { from: s.t, start: 0 } : null
      run()
    },
    [run],
  )

  // Anything the reader does by hand makes the time-lapse wait, not stop. A
  // few seconds later it carries on from wherever they left it.
  const hold = useCallback(() => {
    holdUntil.current = Date.now() + (anim.current.openTarget ? GRACE_OPEN : GRACE)
  }, [])

  const jump = (index: number) => {
    goTo(index)
    hold()
  }

  const setOpen = (open: boolean) => {
    const s = anim.current
    // Caught between two versions, it settles on the one the caption names.
    s.target = clampIndex(Math.round(s.t))
    s.sweep = null
    s.openTarget = open ? 1 : 0
    hold()
    run()
  }

  /* ---- scrubber -------------------------------------------------------- */

  const onScrub = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    if (!pressed.current) {
      jump(Math.round(value))
      return
    }
    const s = anim.current
    s.sweep = null
    s.t = value
    s.target = value
    s.open = 0
    s.openTarget = 0
    hold()
    setFrame({ t: value, open: 0, moving: true })
  }

  // Letting go settles on the nearest real version.
  const release = () => {
    if (!pressed.current) return
    pressed.current = false
    hold()
    const s = anim.current
    s.target = Math.round(s.t)
    if (s.target === s.t) setFrame((f) => ({ ...f, moving: false }))
    else run()
  }

  const onScrubKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const here = Math.round(anim.current.target)
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowUp'
        ? here + 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowDown'
          ? here - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? LAST
              : null
    if (next === null) return
    e.preventDefault()
    jump(next)
  }

  /* ---- first paint and the reader's setup ------------------------------- */

  useEffect(() => {
    // A desktop recreation needs room to be legible; in a narrow column
    // (phones, and tablets once the rail has taken its share) start on the
    // phone one instead. words.css makes the same call before this runs.
    const room = stageFrame.current?.clientWidth ?? window.innerWidth
    setDevice(room < 600 ? 'm' : 'd')
    // The time-lapse starts switched on, unless the reader has asked their
    // device for less motion. Then it waits for [play].
    setPlaying(!prefersReducedMotion())
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    setDark(scheme.matches)
    const follow = () => {
      if (!schemeChosen.current) setDark(scheme.matches)
    }
    scheme.addEventListener('change', follow)
    return () => scheme.removeEventListener('change', follow)
  }, [])

  useEffect(() => {
    const widget = root.current
    const stage = stageFrame.current
    if (!widget || !stage) return
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.target === widget) setOnScreen(entry.isIntersecting)
          else if (entry.isIntersecting && entry.intersectionRatio >= 0.4) setSeen(true)
        }),
      { threshold: [0, 0.4] },
    )
    watcher.observe(widget)
    watcher.observe(stage)
    return () => watcher.disconnect()
  }, [])

  /* ---- what to draw ---------------------------------------------------- */

  const { t, open, moving } = frame
  const index = clampIndex(Math.round(t))
  const atRest = !moving && Number.isInteger(t)

  const era = ERAS[index]
  const dev: Device = device ?? 'd'
  const sceneOf = (i: number, suffix = ''): Scene | undefined => SCENES[`${ERAS[i].key}.${dev}${suffix}`]
  const i0 = clampIndex(Math.floor(t))
  const i1 = clampIndex(i0 + 1)
  // The version the scrubber is on (or nearest to), and, for versions that
  // could open a project, the same page with one open.
  const here = sceneOf(index)
  const openScene = sceneOf(index, '.open')
  const showingProject = open

  // Either on the way between two versions, or between a version and its
  // open project. Never both at once. A version that was never measured (it
  // only has a screenshot) can't be travelled to, so the frame just cuts.
  let from = sceneOf(i0)
  let to = sceneOf(i1)
  let f = t - i0
  if (!from || !to) {
    from = here
    to = here
    f = 0
  } else if (f === 0 && showingProject > 0 && openScene) {
    to = openScene
    f = showingProject
  }

  const isToday = index === LAST
  const hover = isToday ? (dev === 'd' ? (showingProject > 0.5 ? TODAY_HINTS_OPEN : TODAY_HINTS) : undefined) : 'underline'

  const shot = era.shot?.[dev]
  // Falls back when the chosen view doesn't exist for this version.
  let activeView: View = view === 'shot' && !shot ? 'page' : view
  if (activeView === 'page' && !(from && to)) activeView = shot ? 'shot' : 'code'
  const hasDark = !!here?.bgd
  const useDark = dark && hasDark
  const pick = (values: string[]) => (useDark && values[1] ? values[1] : values[0])
  const accent = era.colors.accent ? (useDark && era.colors.accent[1] ? era.colors.accent[1] : era.colors.accent[0]) : null
  const address = showingProject > 0.5 && era.url.open ? era.url.open : era.url.base
  const fileName = era.file.split('/').pop()

  /* ---- the time-lapse --------------------------------------------------- */

  // One version after another, forever: after today's it rewinds and starts
  // again. It waits while the reader is busy with it (see `hold`), while the
  // code or a screenshot is showing instead of the page, and while it is off
  // screen. Only [pause] stops it.
  const running = playing && seen && onScreen
  const projectOpen = open > 0
  useEffect(() => {
    if (!running || !atRest || activeView !== 'page') return
    let id = 0
    const step = () => {
      const wait = pressed.current ? 250 : holdUntil.current - Date.now()
      if (wait > 0) {
        id = window.setTimeout(step, wait)
        return
      }
      if (anim.current.openTarget) {
        // Close the project first. This effect runs again once it has.
        anim.current.openTarget = 0
        run()
        return
      }
      if (index >= LAST) goTo(0, true)
      else goTo(index + 1)
    }
    id = window.setTimeout(step, index >= LAST ? REST_ON_LAST : REST)
    return () => window.clearTimeout(id)
  }, [running, atRest, activeView, index, projectOpen, goTo, run])

  const togglePlay = () => {
    holdUntil.current = 0
    // Pressing play on the last version starts over straight away.
    if (!playing && index >= LAST) goTo(0, true)
    // Asked for by hand, it plays wherever the stage happens to be.
    if (!playing) setSeen(true)
    setPlaying(!playing)
  }

  return (
    <figure ref={root} className="w-history w-full max-w-5xl">
      <div className="border border-w-line">
        {/* the browser bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-b border-w-line px-3 py-1.5 text-xs tracking-tight">
          <span className="min-w-[18ch]">{address}</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex gap-2">
              {(['desktop', 'mobile'] as const).map((name) => {
                const value: Device = name === 'desktop' ? 'd' : 'm'
                return (
                  <button
                    key={name}
                    type="button"
                    className="w-btn"
                    aria-pressed={dev === value}
                    onClick={() => {
                      setDevice(value)
                      hold()
                    }}
                  >
                    {name}
                  </button>
                )
              })}
            </span>
            <span className="flex gap-2">
              {(['light', 'dark'] as const).map((scheme) => (
                <button
                  key={scheme}
                  type="button"
                  className="w-btn"
                  aria-pressed={dark === (scheme === 'dark')}
                  onClick={() => {
                    schemeChosen.current = true
                    setDark(scheme === 'dark')
                    hold()
                  }}
                >
                  {scheme}
                </button>
              ))}
            </span>
            <span className="flex gap-2">
              {shot && (
                <button
                  type="button"
                  className="w-btn"
                  aria-pressed={activeView === 'shot'}
                  onClick={() => {
                    setView(activeView === 'shot' ? 'page' : 'shot')
                    hold()
                  }}
                >
                  screenshot
                </button>
              )}
              <button
                type="button"
                className="w-btn"
                aria-pressed={activeView === 'code'}
                aria-label="show the code for this version"
                onClick={() => {
                  setView(activeView === 'code' ? 'page' : 'code')
                  hold()
                }}
              >
                {'</>'}
              </button>
            </span>
          </div>
        </div>

        {/* the page */}
        <div ref={stageFrame} className="w-stage-frame">
          <div
            className="w-stage"
            data-device={device ?? 'auto'}
            data-view={activeView}
            style={
              activeView === 'page' && from && to
                ? { backgroundColor: mixColor(sceneBackground(from, dark), sceneBackground(to, dark), f) }
                : undefined
            }
          >
            {activeView === 'page' && device && from && to && (
              <div
                role="img"
                aria-label={`the homepage as of ${era.dateLabel ?? formatDay(era.date)}: ${era.note}`}
                className="absolute inset-0"
              >
                <Stage
                  from={from}
                  to={to}
                  f={f}
                  dark={dark}
                  live={atRest}
                  hover={hover}
                  onAct={(action) => setOpen(action === 'open')}
                />
              </div>
            )}

            {activeView === 'code' && (
              <pre className="w-code min-h-full p-3">
                <span className="tok-c">
                  {'// shortened for the blog. the full file, as it was when it was live,\n// is on github: '}
                  <a href={fileUrl(era.sha, era.file)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-w-accent">
                    {`degstn/degstn.com-v1 @ ${era.sha} · ${fileName}`}
                  </a>
                  {'\n\n'}
                </span>
                <code>
                  <Highlighted code={dedent(era.code)} />
                </code>
              </pre>
            )}

            {activeView === 'shot' && shot && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={shot} alt={`screenshot of the homepage, ${formatDay(era.date)}`} className="h-full w-full object-contain" />
            )}
          </div>
        </div>
      </div>

      {/* the scrubber */}
      <div className="relative mt-3 pb-6">
        <input
          type="range"
          className="w-range relative z-10"
          min={0}
          max={LAST}
          step={0.001}
          value={t}
          aria-label="homepage version"
          aria-valuetext={`${index + 1} of ${ERAS.length}: ${era.name}, ${era.dateLabel ?? formatDay(era.date)}`}
          onChange={onScrub}
          onKeyDown={onScrubKey}
          onPointerDown={() => {
            pressed.current = true
            hold()
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onBlur={release}
        />
        {ERAS.map((e, i) => {
          // 7px = half the thumb, so each tick sits exactly where it stops.
          const left = `calc(7px + (100% - 14px) * ${i / LAST})`
          return (
            <span key={e.key}>
              <span aria-hidden="true" className="w-tick-mark" style={{ left }} />
              <button
                type="button"
                tabIndex={-1}
                aria-label={`${e.name}, ${e.dateLabel ?? formatDay(e.date)}`}
                onClick={() => jump(i)}
                className="w-tick"
                data-on={i === index || undefined}
                style={{ left }}
              >
                {pad(i + 1)}
              </button>
            </span>
          )
        })}
      </div>

      {/* what you're looking at */}
      <figcaption className="mt-2 text-xs leading-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="text-sm tracking-tight">
            <span className="tabular-nums text-w-accent">{pad(index + 1)}</span>
            <span className="text-w-muted"> / {pad(ERAS.length)}</span>
            <span className="ml-3 font-bold">{era.name}</span>
            <span className="ml-3">{era.dateLabel ?? formatDay(era.date)}</span>
          </p>
          <div className="flex gap-3 tracking-tight">
            <button type="button" className="w-btn" onClick={() => jump(index - 1)} disabled={index === 0}>
              [prev]
            </button>
            <button type="button" className="w-btn" onClick={() => jump(index + 1)} disabled={index === LAST}>
              [next]
            </button>
            <button type="button" className="w-btn min-w-[7ch] text-left" onClick={togglePlay} aria-pressed={playing}>
              {playing ? '[pause]' : '[play]'}
            </button>
          </div>
        </div>

        {/* Heights are held so nothing below shifts as the notes change length. */}
        <p className="mt-2 min-h-[6.25rem] max-w-2xl sm:min-h-[3.75rem]">{era.note}</p>

        <dl className="mt-3 grid grid-cols-[6ch_1fr] gap-x-4 gap-y-1">
          <dt className="text-w-muted">type</dt>
          <dd>{era.typeface}</dd>

          <dt className="text-w-muted">color</dt>
          <dd className="flex flex-wrap gap-x-2 gap-y-1">
            <Swatch color={pick(era.colors.bg)} />
            <Swatch color={pick(era.colors.text)} />
            {accent && accent.map((color) => <Swatch key={color} color={color} />)}
            {dark && !hasDark && <span className="text-w-muted">no dark mode yet</span>}
          </dd>

          <dt className="text-w-muted">code</dt>
          <dd>
            {fileName}, {era.lines} lines
            {era.perProject !== undefined && (
              <>
                {' · '}
                {era.perProject} {era.perProject === 1 ? 'line' : 'lines'} per project
              </>
            )}
            {' · '}
            <a href={fileUrl(era.sha, era.file)} target="_blank" rel="noopener noreferrer" className="w-btn">
              {era.sha} ↗
            </a>
          </dd>

          <dt className="text-w-muted">page</dt>
          <dd>
            {!here
              ? 'not measured'
              : here.ph > here.h
                ? `${here.ph}px tall, on a screen ${here.h}px tall: it scrolls`
                : 'fits on one screen'}
          </dd>

          <dt className="text-w-muted">try</dt>
          <dd>
            {openScene ? (
              <button
                type="button"
                className="w-btn"
                aria-pressed={showingProject > 0.5}
                onClick={() => setOpen(anim.current.openTarget === 0)}
              >
                {showingProject > 0.5 ? '[close stelio]' : '[open stelio]'}
              </button>
            ) : (
              <span className="text-w-muted">
                {era.perProject ? 'projects are plain links here, so there is nothing to open' : 'nothing to open'}
              </span>
            )}
          </dd>
        </dl>
      </figcaption>
    </figure>
  )
}
