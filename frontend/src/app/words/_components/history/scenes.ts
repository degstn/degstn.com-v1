// GENERATED: measured, not hand-written. Edit by re-measuring, not by typing.
//
// Each scene is one homepage, as it actually rendered, reduced to the things
// you could see: every line of text, box, icon and image with its position,
// size and color. They were captured by checking out the homepage's markup at
// the commit for each era, compiling it with that commit's own Tailwind config
// and CSS, rendering it at 1280x800 (".d") and 390x720 (".m") in light and dark,
// and reading the geometry back out of the browser. "today" was read off the
// live page. Anything below the first screenful is cut, like a screenshot.
//
// Scene keys: "{era}.{d|m}" and, where an era could open a project,
// "{era}.{d|m}.open". Units are CSS pixels of the original page.

export type SceneItem = {
  // Shared between scenes so an element can travel from one to the next.
  id: string
  // t = text, b = box, i = icon, m = image
  k: 't' | 'b' | 'i' | 'm'
  x: number
  y: number
  w?: number
  h?: number
  // text
  t?: string
  // font size
  s?: number
  // font weight (400 when absent)
  wt?: number
  // typeface: 0 inter, 1 system serif, 2 tx-02
  f?: 0 | 1 | 2
  // letter spacing
  ls?: number
  // italic
  it?: 1
  // color; cd = its dark-mode counterpart
  c?: string | null
  cd?: string | null
  // gradient text: [from, to]
  g?: string[]
  // wrapped text: line height, and "c" when the lines are centered
  lh?: number
  al?: 'c'
  // opacity
  o?: number
  // box fill, its alpha, and their dark-mode counterparts
  bg?: string
  ba?: number
  bgd?: string | null
  bad?: number
  // border [width, color]; bdd = dark-mode color
  bd?: (number | string)[]
  bdd?: string
  // corner radius
  r?: number
  // pixel-chamfered corners
  ch?: 1
  // icon name
  n?: string
  // image url
  src?: string
  // what clicking it does in the recreation
  a?: 'open' | 'close'
}

export type Scene = {
  // viewport the page was rendered at
  w: number
  h: number
  // full height of the page (taller than h means it scrolled)
  ph: number
  // page background; bgd = in dark mode, when the era had one
  bg: string
  bgd?: string
  items: SceneItem[]
}

export const SCENES: Record<string, Scene> = {
  "placeholder.d": { w: 1280, h: 800, ph: 800, bg: "#ffffff", items: [
      {"id": "name", "k": "t", "t": "Drew Goldstein (Github)", "x": 508.1, "y": 385, "s": 24, "wt": 600, "f": 0, "ls": -0.6, "c": "#9ca3af"},
    ] },
  "list.d": { w: 1280, h: 800, ph: 1064, bg: "#ffffff", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 248, "y": 334, "s": 36, "f": 0, "ls": -0.9, "g": ["#fb7185", "#fdba74"]},
      {"id": "interia", "k": "t", "t": "Interia", "x": 649.6, "y": 334, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "stelio", "k": "t", "t": "Stelio", "x": 649.6, "y": 394, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 248, "y": 494, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "seeker", "k": "t", "t": "Service\nSeeker", "x": 649.6, "y": 494, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af", "lh": 40.0, "w": 122.4, "h": 43.5},
      {"id": "aimazing", "k": "t", "t": "AImazing", "x": 649.6, "y": 594, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "y2022", "k": "t", "t": "2022", "x": 248, "y": 694, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "archive", "k": "t", "t": "redacted", "x": 649.6, "y": 694, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
    ] },
  "serif.d": { w: 1280, h: 800, ph: 1104, bg: "#ffffff", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 348.4, "y": 337, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "g": ["#e11d48", "#fdba74"]},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 649.6, "y": 337, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "limen", "k": "t", "t": "limen", "x": 649.6, "y": 393, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 649.6, "y": 449, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 348.4, "y": 545, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 649.6, "y": 545, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "lh": 36.0, "w": 86.3, "h": 34},
      {"id": "aimazing", "k": "t", "t": "aimazing", "x": 649.6, "y": 641, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "y2022", "k": "t", "t": "2022", "x": 348.4, "y": 737, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "archive", "k": "t", "t": "portfolio\narchive", "x": 649.6, "y": 737, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "lh": 36.0, "w": 108.7, "h": 34},
    ] },
  "scheme.d": { w: 1280, h: 800, ph: 1094, bg: "#fefdf0", bgd: "#1a1a1a", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 348.4, "y": 337, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "g": ["#e11d48", "#fdba74"]},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 649.6, "y": 337, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 649.6, "y": 393, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 649.6, "y": 449, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 348.4, "y": 545, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 649.6, "y": 545, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb", "lh": 36.0, "w": 86.3, "h": 34},
      {"id": "aimazing", "k": "t", "t": "aimazing", "x": 649.6, "y": 641, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2022", "k": "t", "t": "2022", "x": 348.4, "y": 737, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "archive", "k": "t", "t": "portfolio\narchive", "x": 649.6, "y": 737, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb", "lh": 36.0, "w": 108.7, "h": 34},
    ] },
  "mono.d": { w: 1280, h: 800, ph: 1034, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "name", "k": "t", "t": "drew", "x": 347.2, "y": 178, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 347.2, "y": 214, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 347.2, "y": 394, "s": 20, "f": 2, "ls": -0.5, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 644.8, "y": 394, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 644.8, "y": 430, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 347.2, "y": 494, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 644.8, "y": 494, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 644.8, "y": 530, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 644.8, "y": 566, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 644.8, "y": 602, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 347.2, "y": 666, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 644.8, "y": 666, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb", "lh": 28.0, "w": 80.5, "h": 24},
      {"id": "aimazing", "k": "t", "t": "aimazing", "x": 644.8, "y": 742, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "modal.d": { w: 1280, h: 800, ph: 1106, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "name", "k": "t", "t": "drew", "x": 347.2, "y": 178, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 347.2, "y": 214, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 347.2, "y": 394, "s": 20, "f": 2, "ls": -0.5, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "cad", "k": "t", "t": "CAD", "x": 644.8, "y": 394, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 644.8, "y": 430, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 644.8, "y": 466, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 644.8, "y": 502, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 347.2, "y": 566, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 644.8, "y": 566, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 644.8, "y": 602, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 644.8, "y": 638, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 644.8, "y": 674, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "a": "open"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 347.2, "y": 738, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 644.8, "y": 738, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 28.0, "w": 84.0, "h": 24, "al": "c"},
    ] },
  "modal.d.open": { w: 1280, h: 800, ph: 1106, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "m-box", "k": "b", "x": 64, "y": 98.7, "w": 1152, "h": 642.7, "bg": "#e2deda", "bgd": "#1a1a1a", "bd": [2, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "m-img", "k": "m", "x": 66, "y": 228.7, "w": 574, "h": 382.7, "src": "https://cdn.degstn.com/steliov2.png"},
      {"id": "m-box~1", "k": "b", "x": 792, "y": 295, "w": 106.4, "h": 22, "bd": [1, "#9ca3af"], "bdd": "#4b5563", "r": 999},
      {"id": "m-arrow", "k": "i", "n": "arrow", "x": 879.4, "y": 301, "w": 10, "h": 10, "c": "#9ca3af", "cd": "#4b5563"},
      {"id": "m-close", "k": "t", "t": "Close", "x": 1126, "y": 134.7, "s": 16, "wt": 600, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "a": "close"},
      {"id": "m-stelio", "k": "t", "t": "Stelio", "x": 704, "y": 294, "s": 20, "wt": 700, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-visitsite", "k": "t", "t": "Visit Site", "x": 801, "y": 298.5, "s": 12, "wt": 500, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and National Conferences, I coded\nour Webmaster project entirely myself in Next.js,\nTypeScript, and JavaScript, and deployed it on Vercel.\nThe team helped with design and ideas, and we made all\ngraphics and content under Creative Commons. Fully\nresponsive, minimal, and original. Judges said it was\nthe most diverse and inclusive presentation they've\nseen. The project was one of the first websites I built\nand led me to build many others.", "x": 704, "y": 329.5, "s": 14, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 20.0, "w": 470.4, "h": 17},
      {"id": "m-web", "k": "t", "t": "Web", "x": 704, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot", "k": "t", "t": "•", "x": 729.6, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-team", "k": "t", "t": "Team", "x": 748.8, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot~1", "k": "t", "t": "•", "x": 781.6, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-y2023", "k": "t", "t": "2023", "x": 800.8, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
    ] },
  "flush.d": { w: 1280, h: 800, ph: 800, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "branchicon", "k": "i", "n": "branch", "x": 40, "y": 722, "w": 12, "h": 12, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "name", "k": "t", "t": "drew", "x": 50.8, "y": 51, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 50.8, "y": 83, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2026", "k": "t", "t": "2026", "x": 52.6, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "locale", "k": "t", "t": "locale.center", "x": 126, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 126, "y": 191, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "ghorman", "k": "t", "t": "ghorman", "x": 126, "y": 223, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "dgphotos", "k": "t", "t": "dg.photos", "x": 126, "y": 255, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 52.6, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cad", "k": "t", "t": "CAD", "x": 126, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 126, "y": 343, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 126, "y": 375, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 126, "y": 407, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 52.6, "y": 463, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 126, "y": 463, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 126, "y": 495, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 126, "y": 527, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "a": "open"},
      {"id": "lt", "k": "t", "t": "<", "x": 40.4, "y": 583, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 52.6, "y": 583, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service seeker", "x": 126, "y": 583, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "archive", "k": "t", "t": "archive", "x": 126, "y": 615, "s": 18, "f": 2, "ls": -0.45, "it": 1, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "branch", "k": "t", "t": "prod", "x": 56, "y": 720.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "version", "k": "t", "t": "v2026.04.15-1", "x": 90.5, "y": 720.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "github", "k": "t", "t": "github", "x": 212.2, "y": 720.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "linkedin", "k": "t", "t": "linkedin", "x": 273.6, "y": 720.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "flush.d.open": { w: 1280, h: 800, ph: 800, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "m-box", "k": "b", "x": 64, "y": 98.7, "w": 1152, "h": 642.7, "bg": "#e2deda", "bgd": "#111111", "bd": [2, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "m-box~1", "k": "b", "x": 66, "y": 228.7, "w": 574, "h": 382.7, "bg": "#e2deda", "bgd": "#111111", "r": 24},
      {"id": "m-img", "k": "m", "x": 66, "y": 228.7, "w": 574, "h": 382.7, "src": "https://cdn.degstn.com/steliov2.png"},
      {"id": "m-box~2", "k": "b", "x": 792, "y": 295, "w": 106.4, "h": 22, "bd": [1, "#9ca3af"], "bdd": "#4b5563", "r": 999},
      {"id": "m-arrow", "k": "i", "n": "arrow", "x": 879.4, "y": 301, "w": 10, "h": 10, "c": "#9ca3af", "cd": "#4b5563"},
      {"id": "m-close", "k": "t", "t": "Close", "x": 1126, "y": 134.7, "s": 16, "wt": 600, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "a": "close"},
      {"id": "m-stelio", "k": "t", "t": "Stelio", "x": 704, "y": 294, "s": 20, "wt": 700, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-visitsite", "k": "t", "t": "Visit Site", "x": 801, "y": 298.5, "s": 12, "wt": 500, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and National Conferences, I coded\nour Webmaster project entirely myself in Next.js,\nTypeScript, and JavaScript, and deployed it on Vercel.\nThe team helped with design and ideas, and we made all\ngraphics and content under Creative Commons. Fully\nresponsive, minimal, and original. Judges said it was\nthe most diverse and inclusive presentation they've\nseen. The project was one of the first websites I built\nand led me to build many others.", "x": 704, "y": 329.5, "s": 14, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 20.0, "w": 470.4, "h": 17},
      {"id": "m-web", "k": "t", "t": "Web", "x": 704, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot", "k": "t", "t": "•", "x": 729.6, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-team", "k": "t", "t": "Team", "x": 748.8, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot~1", "k": "t", "t": "•", "x": 781.6, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-y2023", "k": "t", "t": "2023", "x": 800.8, "y": 532.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
    ] },
  "today.d": { w: 1280, h: 800, ph: 800, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "branchicon", "k": "i", "n": "branch", "x": 40, "y": 718, "w": 12, "h": 12, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "name", "k": "t", "t": "drew goldstein", "x": 50.8, "y": 51, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 50.8, "y": 83, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2026", "k": "t", "t": "2026", "x": 52.6, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "locale", "k": "t", "t": "locale.center", "x": 126, "y": 191, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 126, "y": 223, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "dgphotos", "k": "t", "t": "dg.photos", "x": 126, "y": 255, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 52.6, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cad", "k": "t", "t": "cad", "x": 126, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 126, "y": 343, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 126, "y": 375, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 126, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 52.6, "y": 431, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 126, "y": 431, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 126, "y": 463, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 126, "y": 495, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "a": "open"},
      {"id": "lt", "k": "t", "t": "<", "x": 40.4, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 52.6, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service seeker", "x": 126, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "archive", "k": "t", "t": "archive", "x": 126, "y": 583, "s": 18, "f": 2, "ls": -0.45, "it": 1, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "github", "k": "t", "t": "github", "x": 40, "y": 628.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "linkedin", "k": "t", "t": "linkedin", "x": 40, "y": 648.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "x", "k": "t", "t": "x", "x": 40, "y": 668.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "instagram", "k": "t", "t": "instagram", "x": 40, "y": 688.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "branch", "k": "t", "t": "main", "x": 56, "y": 716.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "version", "k": "t", "t": "v2026.04.16-3", "x": 90.5, "y": 716.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "today.d.open": { w: 1280, h: 800, ph: 800, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "p-box", "k": "b", "x": 352, "y": 232, "w": 84.2, "h": 32, "bg": "#ba160c", "bgd": "#ff4f00", "ch": 1},
      {"id": "p-img", "k": "m", "x": 648, "y": 168, "w": 592, "h": 370.8, "src": "https://cdn.degstn.com/steliov2.png", "bd": [1, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "branchicon", "k": "i", "n": "branch", "x": 40, "y": 718, "w": 12, "h": 12, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-arrow", "k": "i", "n": "arrow", "x": 408.2, "y": 242, "w": 12, "h": 12, "c": "#f9fafb", "cd": "#111111"},
      {"id": "name", "k": "t", "t": "drew goldstein", "x": 50.8, "y": 51, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 50.8, "y": 83, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2026", "k": "t", "t": "2026", "x": 52.6, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "locale", "k": "t", "t": "locale.center", "x": 126, "y": 191, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 126, "y": 223, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "dgphotos", "k": "t", "t": "dg.photos", "x": 126, "y": 255, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 52.6, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cad", "k": "t", "t": "cad", "x": 126, "y": 311, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 126, "y": 343, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 126, "y": 375, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 126, "y": 159, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 52.6, "y": 431, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 126, "y": 431, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 126, "y": 463, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 126, "y": 495, "s": 18, "wt": 700, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "a": "close"},
      {"id": "lt", "k": "t", "t": "<", "x": 40.4, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 52.6, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service seeker", "x": 126, "y": 551, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "archive", "k": "t", "t": "archive", "x": 126, "y": 583, "s": 18, "f": 2, "ls": -0.45, "it": 1, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "github", "k": "t", "t": "github", "x": 40, "y": 628.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "linkedin", "k": "t", "t": "linkedin", "x": 40, "y": 648.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "x", "k": "t", "t": "x", "x": 40, "y": 668.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "instagram", "k": "t", "t": "instagram", "x": 40, "y": 688.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "branch", "k": "t", "t": "main", "x": 56, "y": 716.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "version", "k": "t", "t": "v2026.04.16-3", "x": 90.5, "y": 716.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "p-stelio", "k": "t", "t": "Stelio", "x": 352, "y": 158, "s": 20, "wt": 700, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "p-web", "k": "t", "t": "web", "x": 352, "y": 196.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-dot", "k": "t", "t": "•", "x": 377.6, "y": 196.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-team", "k": "t", "t": "team", "x": 396.8, "y": 196.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-dot~1", "k": "t", "t": "•", "x": 429.6, "y": 196.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-energyefficiency", "k": "t", "t": "energy efficiency", "x": 448.8, "y": 196.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "p-open", "k": "t", "t": "open", "x": 368, "y": 239.5, "s": 14, "wt": 600, "f": 2, "ls": -0.35, "c": "#f9fafb", "cd": "#111111"},
      {"id": "p-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and\nNational Conferences, I coded\nour Webmaster project entirely\nmyself in Next.js, TypeScript,\nand JavaScript, and deployed\nit on Vercel. The team helped\nwith design and ideas, and we\nmade all graphics and content\nunder Creative Commons. Fully\nresponsive, minimal, and\noriginal. Judges said it was\nthe most diverse and inclusive\npresentation they've seen. The\nproject was one of the first\nwebsites I built and led me to\nbuild many others.", "x": 352, "y": 285.5, "s": 14, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 20.0, "w": 252, "h": 17},
    ] },
  "placeholder.m": { w: 390, h: 720, ph: 720, bg: "#ffffff", items: [
      {"id": "name", "k": "t", "t": "Drew Goldstein (Github)", "x": 63.1, "y": 345, "s": 24, "wt": 600, "f": 0, "ls": -0.6, "c": "#9ca3af"},
    ] },
  "list.m": { w: 390, h: 720, ph: 1112, bg: "#ffffff", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 40, "y": 382, "s": 36, "f": 0, "ls": -0.9, "g": ["#fb7185", "#fdba74"]},
      {"id": "interia", "k": "t", "t": "Interia", "x": 164, "y": 382, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "stelio", "k": "t", "t": "Stelio", "x": 164, "y": 442, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 40, "y": 542, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
      {"id": "seeker", "k": "t", "t": "Service\nSeeker", "x": 164, "y": 542, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af", "lh": 40.0, "w": 122.4, "h": 43.5},
      {"id": "aimazing", "k": "t", "t": "AImazing", "x": 164, "y": 642, "s": 36, "f": 0, "ls": -0.9, "c": "#9ca3af"},
    ] },
  "serif.m": { w: 390, h: 720, ph: 1152, bg: "#ffffff", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 41, "y": 385, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "g": ["#e11d48", "#fdba74"]},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 164, "y": 385, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "limen", "k": "t", "t": "limen", "x": 164, "y": 441, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 164, "y": 497, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 41, "y": 593, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 164, "y": 593, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "lh": 36.0, "w": 86.3, "h": 34},
      {"id": "aimazing", "k": "t", "t": "aimazing", "x": 164, "y": 689, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563"},
    ] },
  "scheme.m": { w: 390, h: 720, ph: 1142, bg: "#fefdf0", bgd: "#1a1a1a", items: [
      {"id": "y2024", "k": "t", "t": "2024", "x": 41, "y": 385, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "g": ["#e11d48", "#fdba74"]},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 164, "y": 385, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 164, "y": 441, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 164, "y": 497, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 41, "y": 593, "s": 30, "wt": 300, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 164, "y": 593, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb", "lh": 36.0, "w": 86.3, "h": 34},
      {"id": "aimazing", "k": "t", "t": "aimazing", "x": 164, "y": 689, "s": 30, "f": 1, "ls": -0.75, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "mono.m": { w: 390, h: 720, ph: 1066, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "name", "k": "t", "t": "drew", "x": 39.8, "y": 226, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 39.8, "y": 262, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 39.8, "y": 442, "s": 20, "f": 2, "ls": -0.5, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 159.2, "y": 442, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 159.2, "y": 478, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 39.8, "y": 542, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 159.2, "y": 542, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 159.2, "y": 578, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 159.2, "y": 614, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 159.2, "y": 650, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 39.8, "y": 714, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service\nseeker", "x": 159.2, "y": 714, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb", "lh": 28.0, "w": 80.5, "h": 24},
    ] },
  "modal.m": { w: 390, h: 720, ph: 1167, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "name", "k": "t", "t": "drew", "x": 39.8, "y": 226, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 39.8, "y": 262, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 39.8, "y": 442, "s": 20, "f": 2, "ls": -0.5, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "cad", "k": "t", "t": "CAD", "x": 159.2, "y": 442, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 159.2, "y": 478, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 159.2, "y": 514, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 159.2, "y": 550, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 39.8, "y": 614, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 159.2, "y": 614, "s": 20, "f": 2, "ls": -0.5, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 159.2, "y": 650, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 159.2, "y": 686, "s": 20, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "modal.m.open": { w: 390, h: 720, ph: 1167, bg: "#e2deda", bgd: "#1a1a1a", items: [
      {"id": "m-box", "k": "b", "x": 16, "y": -42, "w": 358, "h": 844, "bg": "#e2deda", "bgd": "#1a1a1a", "bd": [2, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "m-img", "k": "m", "x": 18, "y": 88, "w": 354, "h": 236, "src": "https://cdn.degstn.com/steliov2.png"},
      {"id": "m-box~1", "k": "b", "x": 122.8, "y": 383, "w": 106.4, "h": 22, "bd": [1, "#9ca3af"], "bdd": "#4b5563", "r": 999},
      {"id": "m-arrow", "k": "i", "n": "arrow", "x": 210.2, "y": 389, "w": 10, "h": 10, "c": "#9ca3af", "cd": "#4b5563"},
      {"id": "m-close", "k": "t", "t": "Close", "x": 302, "y": 34, "s": 16, "wt": 600, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "a": "close"},
      {"id": "m-stelio", "k": "t", "t": "Stelio", "x": 42, "y": 383, "s": 18, "wt": 700, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-visitsite", "k": "t", "t": "Visit Site", "x": 131.8, "y": 386.5, "s": 12, "wt": 500, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and National\nConferences, I coded our Webmaster project\nentirely myself in Next.js, TypeScript,\nand JavaScript, and deployed it on Vercel.\nThe team helped with design and ideas, and\nwe made all graphics and content under\nCreative Commons. Fully responsive,\nminimal, and original. Judges said it was\nthe most diverse and inclusive\npresentation they've seen. The project was\none of the first websites I built and led\nme to build many others.", "x": 42, "y": 416.5, "s": 12, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 16.0, "w": 302.4, "h": 14.5},
      {"id": "m-web", "k": "t", "t": "Web", "x": 42, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot", "k": "t", "t": "•", "x": 67.6, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-team", "k": "t", "t": "Team", "x": 86.8, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot~1", "k": "t", "t": "•", "x": 119.6, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-y2023", "k": "t", "t": "2023", "x": 138.8, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
    ] },
  "flush.m": { w: 390, h: 720, ph: 768, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "branchicon", "k": "i", "n": "branch", "x": 16, "y": 662, "w": 12, "h": 12, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "name", "k": "t", "t": "drew", "x": 26.8, "y": 43, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cv", "k": "t", "t": "cv", "x": 26.8, "y": 75, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2026", "k": "t", "t": "2026", "x": 28.6, "y": 143, "s": 18, "f": 2, "ls": -0.45, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "locale", "k": "t", "t": "locale.center", "x": 94, "y": 143, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "photography", "k": "t", "t": "photography", "x": 94, "y": 175, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "ghorman", "k": "t", "t": "ghorman", "x": 94, "y": 207, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "dgphotos", "k": "t", "t": "dg.photos", "x": 94, "y": 239, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2025", "k": "t", "t": "2025", "x": 28.6, "y": 291, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cad", "k": "t", "t": "CAD", "x": 94, "y": 291, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 94, "y": 323, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 94, "y": 355, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "words", "k": "t", "t": "words", "x": 94, "y": 387, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2024", "k": "t", "t": "2024", "x": 28.6, "y": 439, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 94, "y": 439, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "limen", "k": "t", "t": "limen", "x": 94, "y": 471, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 94, "y": 503, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "a": "open"},
      {"id": "lt", "k": "t", "t": "<", "x": 16.4, "y": 555, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 28.6, "y": 555, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service seeker", "x": 94, "y": 555, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "archive", "k": "t", "t": "archive", "x": 94, "y": 587, "s": 18, "f": 2, "ls": -0.45, "it": 1, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "branch", "k": "t", "t": "prod", "x": 32, "y": 660.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "version", "k": "t", "t": "v2026.04.15-1", "x": 66.5, "y": 660.5, "s": 12, "wt": 500, "f": 2, "ls": -0.3, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "github", "k": "t", "t": "github", "x": 16, "y": 695, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "linkedin", "k": "t", "t": "linkedin", "x": 98.1, "y": 695, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
    ] },
  "flush.m.open": { w: 390, h: 720, ph: 768, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "m-box", "k": "b", "x": 16, "y": -42, "w": 358, "h": 844, "bg": "#e2deda", "bgd": "#111111", "bd": [2, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "m-box~1", "k": "b", "x": 18, "y": 88, "w": 354, "h": 236, "bg": "#e2deda", "bgd": "#111111", "r": 16},
      {"id": "m-img", "k": "m", "x": 18, "y": 88, "w": 354, "h": 236, "src": "https://cdn.degstn.com/steliov2.png"},
      {"id": "m-box~2", "k": "b", "x": 122.8, "y": 383, "w": 106.4, "h": 22, "bd": [1, "#9ca3af"], "bdd": "#4b5563", "r": 999},
      {"id": "m-arrow", "k": "i", "n": "arrow", "x": 210.2, "y": 389, "w": 10, "h": 10, "c": "#9ca3af", "cd": "#4b5563"},
      {"id": "m-close", "k": "t", "t": "Close", "x": 302, "y": 34, "s": 16, "wt": 600, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "a": "close"},
      {"id": "m-stelio", "k": "t", "t": "Stelio", "x": 42, "y": 383, "s": 18, "wt": 700, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-visitsite", "k": "t", "t": "Visit Site", "x": 131.8, "y": 386.5, "s": 12, "wt": 500, "f": 2, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and National\nConferences, I coded our Webmaster project\nentirely myself in Next.js, TypeScript,\nand JavaScript, and deployed it on Vercel.\nThe team helped with design and ideas, and\nwe made all graphics and content under\nCreative Commons. Fully responsive,\nminimal, and original. Judges said it was\nthe most diverse and inclusive\npresentation they've seen. The project was\none of the first websites I built and led\nme to build many others.", "x": 42, "y": 416.5, "s": 12, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 16.0, "w": 302.4, "h": 14.5},
      {"id": "m-web", "k": "t", "t": "Web", "x": 42, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot", "k": "t", "t": "•", "x": 67.6, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-team", "k": "t", "t": "Team", "x": 86.8, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot~1", "k": "t", "t": "•", "x": 119.6, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-y2023", "k": "t", "t": "2023", "x": 138.8, "y": 632.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
    ] },
  "today.m": { w: 390, h: 720, ph: 804, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "name", "k": "t", "t": "drew goldstein", "x": 26.8, "y": 43, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-name", "k": "t", "t": "[email]", "x": 301.5, "y": 43, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "cv", "k": "t", "t": "cv", "x": 26.8, "y": 75, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-cv", "k": "t", "t": "[+]", "x": 342.9, "y": 75, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "y2026", "k": "t", "t": "2026", "x": 28.6, "y": 143, "s": 18, "f": 2, "ls": -0.45, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "locale", "k": "t", "t": "locale.center", "x": 94, "y": 175, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-locale", "k": "t", "t": "[+]", "x": 342.9, "y": 175, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "photography", "k": "t", "t": "photography", "x": 94, "y": 207, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-photography", "k": "t", "t": "[+]", "x": 342.9, "y": 207, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "dgphotos", "k": "t", "t": "dg.photos", "x": 94, "y": 239, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-dgphotos", "k": "t", "t": "[+]", "x": 342.9, "y": 239, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "y2025", "k": "t", "t": "2025", "x": 28.6, "y": 291, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "cad", "k": "t", "t": "cad", "x": 94, "y": 291, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-cad", "k": "t", "t": "[+]", "x": 342.9, "y": 291, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "polyline", "k": "t", "t": "polyline", "x": 94, "y": 323, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-polyline", "k": "t", "t": "[+]", "x": 342.9, "y": 323, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "s7em", "k": "t", "t": "s7em", "x": 94, "y": 355, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-s7em", "k": "t", "t": "[+]", "x": 342.9, "y": 355, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "words", "k": "t", "t": "words", "x": 94, "y": 143, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-words", "k": "t", "t": "[+]", "x": 342.9, "y": 143, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "y2024", "k": "t", "t": "2024", "x": 28.6, "y": 407, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "aremac", "k": "t", "t": "aremac", "x": 94, "y": 407, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-aremac", "k": "t", "t": "[+]", "x": 342.9, "y": 407, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "limen", "k": "t", "t": "limen", "x": 94, "y": 439, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-limen", "k": "t", "t": "[+]", "x": 342.9, "y": 439, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "stelio", "k": "t", "t": "stelio", "x": 94, "y": 471, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "a": "open"},
      {"id": "h-stelio", "k": "t", "t": "[+]", "x": 342.9, "y": 471, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "lt", "k": "t", "t": "<", "x": 16.4, "y": 523, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "y2023", "k": "t", "t": "2023", "x": 28.6, "y": 523, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "seeker", "k": "t", "t": "service seeker", "x": 94, "y": 523, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-seeker", "k": "t", "t": "[+]", "x": 342.9, "y": 523, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "archive", "k": "t", "t": "archive", "x": 94, "y": 555, "s": 18, "f": 2, "ls": -0.45, "it": 1, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-archive", "k": "t", "t": "[+]", "x": 342.9, "y": 555, "s": 18, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "github", "k": "t", "t": "github", "x": 16, "y": 629.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-github", "k": "t", "t": "[↗]", "x": 349.8, "y": 629.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "linkedin", "k": "t", "t": "linkedin", "x": 16, "y": 653.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-linkedin", "k": "t", "t": "[↗]", "x": 349.8, "y": 653.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "x", "k": "t", "t": "x", "x": 16, "y": 677.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-x", "k": "t", "t": "[↗]", "x": 349.8, "y": 677.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
      {"id": "instagram", "k": "t", "t": "instagram", "x": 16, "y": 701.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "h-instagram", "k": "t", "t": "[↗]", "x": 349.8, "y": 701.5, "s": 14, "f": 2, "ls": -0.35, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5},
    ] },
  "today.m.open": { w: 390, h: 720, ph: 804, bg: "#e2deda", bgd: "#111111", items: [
      {"id": "m-box", "k": "b", "x": 16, "y": 176, "w": 84.2, "h": 32, "bg": "#ba160c", "bgd": "#ff4f00", "ch": 1},
      {"id": "m-img", "k": "m", "x": 16, "y": 427.1, "w": 358, "h": 224.5, "src": "https://cdn.degstn.com/steliov2.png", "bd": [1, "#9ca3af"], "bdd": "#4b5563"},
      {"id": "m-arrow", "k": "i", "n": "arrow", "x": 72.2, "y": 186, "w": 12, "h": 12, "c": "#f9fafb", "cd": "#111111"},
      {"id": "m-back", "k": "t", "t": "back", "x": 16, "y": 41.5, "s": 14, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "o": 0.5, "a": "close"},
      {"id": "m-stelio", "k": "t", "t": "Stelio", "x": 16, "y": 103, "s": 18, "wt": 700, "f": 2, "ls": -0.45, "c": "#4b5563", "cd": "#f9fafb"},
      {"id": "m-web", "k": "t", "t": "web", "x": 16, "y": 140.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot", "k": "t", "t": "•", "x": 41.6, "y": 140.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-team", "k": "t", "t": "team", "x": 60.8, "y": 140.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-dot~1", "k": "t", "t": "•", "x": 93.6, "y": 140.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-energyefficiency", "k": "t", "t": "energy efficiency", "x": 112.8, "y": 140.5, "s": 12, "wt": 600, "f": 2, "c": "#ba160c", "cd": "#ff4f00"},
      {"id": "m-open", "k": "t", "t": "open", "x": 32, "y": 183.5, "s": 14, "wt": 600, "f": 2, "ls": -0.35, "c": "#f9fafb", "cd": "#111111"},
      {"id": "m-forthe2024tsastateandnat", "k": "t", "t": "For the 2024 TSA State and National Conferences,\nI coded our Webmaster project entirely myself in\nNext.js, TypeScript, and JavaScript, and deployed\nit on Vercel. The team helped with design and\nideas, and we made all graphics and content under\nCreative Commons. Fully responsive, minimal, and\noriginal. Judges said it was the most diverse and\ninclusive presentation they've seen. The project\nwas one of the first websites I built and led me\nto build many others.", "x": 16, "y": 228.5, "s": 12, "f": 2, "c": "#4b5563", "cd": "#f9fafb", "lh": 16.0, "w": 352.8, "h": 14.5},
    ] },
}
