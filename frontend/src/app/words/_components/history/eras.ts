// The major versions of the homepage, oldest first. Each one points at the
// commit it was measured from (see scenes.ts) and carries a shortened excerpt
// of the code that drew it.
//
// To add a future version without re-measuring: give it a `shot` (a
// screenshot in /public) and a `code` excerpt, and leave its scenes out.

export type Era = {
  // Matches the scene keys in scenes.ts: "{key}.d", "{key}.m", "{key}.d.open"
  key: string
  // What the scrubber calls it.
  name: string
  // ISO day of the commit.
  date: string
  // Shown instead of the formatted date, when a single day undersells it.
  dateLabel?: string
  // The commit the recreation was measured from, and the file shown in </>.
  sha: string
  file: string
  // Lines in that file at that commit.
  lines: number
  // Lines of markup it took to list one project.
  perProject?: number
  // One factual line about what changed. Rewrite freely.
  note: string
  typeface: string
  // [light, dark?] for each. `accent` may be a gradient's two stops.
  colors: { bg: string[]; text: string[]; accent?: string[][] }
  // Address bar of the recreation; `open` when a project is showing.
  url: { base: string; open?: string }
  // Optional real screenshots, shown under a [screenshot] toggle.
  shot?: { d?: string; m?: string }
  code: string
}

const PAGE = 'frontend/src/app/page.tsx'

export const ERAS: Era[] = [
  {
    key: 'placeholder',
    name: 'placeholder',
    date: '2024-01-08',
    sha: '7966787',
    file: PAGE,
    lines: 15,
    note: 'one gray link in the middle of a white page. the href has no https://, so it never actually reached github.',
    typeface: 'inter 600, 24px',
    colors: { bg: ['#ffffff'], text: ['#9ca3af'] },
    url: { base: 'degstn.com' },
    code: `
import Link from 'next/link'
import './page.css'

export default function Home() {
  return (
    <main className="bg-white flex min-h-screen flex-col items-center justify-center">
      <div className="relative flex place-items-center before:absolute ">
        <h1 className="text-2xl text-gray-400 tracking-tight font-semibold ">
        <Link href="github.com/degstn">
          <p className="hover:text-gray-500">Drew Goldstein (Github)</p>
        </Link>
        </h1>
      </div>
    </main>
  )
}
`,
  },
  {
    key: 'list',
    name: 'the list',
    date: '2024-01-21',
    sha: 'fb43c15',
    file: PAGE,
    lines: 75,
    perProject: 7,
    note: 'years down the left, projects down the right. 36px type, tailwind gray-400, and the current year in a rose-to-orange gradient.',
    typeface: 'inter 400, 36px',
    colors: { bg: ['#ffffff'], text: ['#9ca3af'], accent: [['#fb7185', '#fdba74']] },
    url: { base: 'degstn.com' },
    code: `
export default function Home() {
  return (
    <main className="bg-white flex min-h-screen flex-col items-start justify-center">
      <div className='lg:pt-64 pt-96'>
        <div className="grid grid-cols-10 lg:ml-10 lg:px-32 sm:px-0 gap-5 sm:mt-20 mb-32 ">
          <div className="col-start-1 col-end-3 lg:px-20 pl-10 ">
            <span className="text-4xl bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-orange-300 tracking-tight font-normal">2024</span>
          </div>
          <div className="col-end-7 col-span-2 lg:px-20 ">
            <span className="text-4xl text-gray-400 tracking-tight font-normal">
              <Link href="https://github.com/degstn/">
                <p className="hover:underline underline-offset-4">Interia</p>
              </Link>
            </span>
          </div>
          <div className="col-end-7 col-span-2 lg:px-20 pb-10 ">
            <span className="text-4xl text-gray-400 tracking-tight font-normal">
              <Link href="https://www.stelio.ai/">
                <p className="hover:underline underline-offset-4">Stelio</p>
              </Link>
            </span>
          </div>
          {/* … the same seven lines again, pasted once per project */}
        </div>
      </div>
    </main>
  )
}
`,
  },
  {
    key: 'serif',
    name: 'serif',
    date: '2024-05-28',
    sha: '97db82a',
    file: PAGE,
    lines: 96,
    perProject: 7,
    note: 'one class, font-serif, changes the whole voice. everything goes lowercase, the gray gets darker, and linkedin joins github at the bottom.',
    typeface: 'system serif 400, 30px',
    colors: { bg: ['#ffffff'], text: ['#4b5563'], accent: [['#e11d48', '#fdba74']] },
    url: { base: 'degstn.com' },
    code: `
<main className="bg-white flex min-h-screen flex-col items-start justify-center">
  <div className='lg:pt-64 pt-96 font-serif'>
    <div className="grid grid-cols-10 lg:ml-10 md:pl-40 lg:px-32 sm:px-0 gap-5 sm:mt-20 mb-32 ">
      <div className=" col-end-3 lg:px-20  ">
        <span className="text-3xl bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-orange-300 tracking-tight font-light">2024</span>
      </div>
      <div className="col-end-7 col-span-2 lg:px-20 ">
        <span className="text-3xl text-gray-600 tracking-tight font-normal">
          <Link href="https://aremac.tech/">
            <p className="hover:underline underline-offset-4">aremac</p>
          </Link>
        </span>
      </div>
      {/* … limen, stelio, service seeker, aimazing, portfolio archive */}
    </div>

    <Link href="https://github.com/degstn/">
      <picture>
        <Image src="/github600.svg" alt="GitHub" width={30} height={30} />
      </picture>
    </Link>
    <Link href="https://linkedin.com/in/degstn/">
      <picture>
        <Image src="/in600.svg" alt="LinkedIn" width={30} height={30} />
      </picture>
    </Link>
  </div>
</main>
`,
  },
  {
    key: 'scheme',
    name: 'light + dark',
    date: '2024-12-12',
    sha: 'afc2a18',
    file: PAGE,
    lines: 112,
    perProject: 7,
    note: 'the first dark mode, and the first background that is not white. the column moves to the center and the icons become inline svgs that follow the text color.',
    typeface: 'system serif 400, 30px',
    colors: { bg: ['#fefdf0', '#1a1a1a'], text: ['#4b5563', '#f9fafb'], accent: [['#e11d48', '#fdba74']] },
    url: { base: 'degstn.com' },
    code: `
/* globals.css */
:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 254, 253, 240;
  --background-end-rgb: 254, 253, 240;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground-rgb: 255, 255, 255;
    --background-start-rgb: 26, 26, 26;
    --background-end-rgb: 26, 26, 26;
  }
}

body {
  color: rgb(var(--foreground-rgb));
  background:  rgb(var(--background-start-rgb));
}

// page.tsx
<main className=" flex min-h-screen flex-col items-center justify-center">
  <meta name="theme-color" content="#fefdf0 dark:##1a1a1a"></meta>

  <span className="text-3xl text-gray-600 tracking-tight font-normal dark:text-gray-50">
    <Link href="https://aremac.tech/">
      <p className="hover:underline underline-offset-4">aremac</p>
    </Link>
  </span>
  {/* … every project gets the same dark: variant, by hand */}

  <svg width={30} height={30} viewBox="0 0 45.8 44.67" fill="currentColor">
    <path fill="currentColor" fillRule="evenodd" d="M22.9,0C10.25,0,0,10.25,0,22.9c0,10.13 …" />
  </svg>
</main>
`,
  },
  {
    key: 'mono',
    name: 'mono',
    date: '2024-12-27',
    sha: 'ad1ff34',
    file: PAGE,
    lines: 177,
    perProject: 7,
    note: 'berkeley mono, then tx-02. tailwind’s palette is replaced with ten colors of my own, international orange takes over from the gradient, and the page gets a name, a cv and a version number.',
    typeface: 'tx-02 400, 20px',
    colors: { bg: ['#e2deda', '#1a1a1a'], text: ['#4b5563', '#f9fafb'], accent: [['#ba160c'], ['#ff4f00']] },
    url: { base: 'degstn.com' },
    shot: { d: '/site v1.2.0.png' },
    code: `
// tailwind.config.ts: the default palette is gone. these are all the colors there are.
theme: {
  colors: {
    'international-orange': '#FF4F00',
    'international-orange-engineering': '#BA160C',
    'disabled': '#9ca3af',
    'disabled-dark': '#4b5563',
    'gray-600': '#4b5563',
    'gray-50': '#f9fafb',
    'bgLight': '#e2deda',
    'bgDark': '#1a1a1a',
    'green-500': '#4e9a06',
    'red-500': '#ef4444',
  },
},

// fonts.ts
export const tx02 = localFont({
  src: './TX-02-Variable.otf',
  variable: '--berkeley-mono',
  weight: '100 900',
})

// page.tsx
<main className=" flex min-h-screen bg-bgLight dark:bg-bgDark flex-col items-center justify-center">
  <span className="text-xl bg-clip-text text-transparent text-international-orange-engineering dark:text-international-orange tracking-tight font-[400px]">2025</span>

  <div className="col-end-7 col-span-2 lg:px-20 ">
    <span className="text-xl text-gray-600 tracking-tight font-normal dark:text-gray-50">
      <Link href="https://s7em.com/">
        <p className="hover:underline underline-offset-4">s7em</p>
      </Link>
    </span>
  </div>
  {/* … still seven lines per project */}

  <Link href="/git" aria-label="Changelog" className="inline-flex items-center space-x-1 whitespace-nowrap text-international-orange-engineering dark:text-international-orange">
    <span className="text-xs text-international-orange-engineering tracking-tight font-medium dark:text-international-orange">prod</span>
    <span className="text-xs text-gray-600 tracking-tight font-medium dark:text-gray-50 pl-1">v1.1.2</span>
  </Link>
</main>
`,
  },
  {
    key: 'modal',
    name: 'the modal',
    date: '2025-05-27',
    sha: 'bf3e3fe',
    file: PAGE,
    lines: 309,
    perProject: 10,
    note: 'projects stop being links. each name opens a full-screen modal with a screenshot and a description, fed by a new projects.ts.',
    typeface: 'tx-02 400, 20px',
    colors: { bg: ['#e2deda', '#1a1a1a'], text: ['#4b5563', '#f9fafb'], accent: [['#ba160c'], ['#ff4f00']] },
    url: { base: 'degstn.com', open: 'degstn.com' },
    code: `
// data/projects.ts: new. every project becomes an object.
export const projects = [
  {
    slug: "stelio",
    name: "Stelio",
    url: "https://stelio.ai/",
    image: "/screenshots/stelio.png",
    description: "For the 2024 TSA State and National Conferences, I coded our Webmaster project …",
    tags: ["Web", "Team", "2023"],
  },
  // …
]

// page.tsx
export default function Home() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <>
      {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
      <main className=" flex min-h-screen bg-bgLight dark:bg-bgDark flex-col items-center justify-center">
        <div className="col-end-7 col-span-2 lg:px-20 pb-7 ">
          <span className="text-xl text-gray-600 tracking-tight font-normal dark:text-gray-50">
            <button onClick={() => {
              const stelioProject = projects.find(p => p.slug === 'stelio');
              stelioProject && setOpenProject(stelioProject);
            }}>
              <p className="hover:underline underline-offset-4">stelio</p>
            </button>
          </span>
        </div>
        {/* … ten lines like these per project, each with its own variable name */}
      </main>
    </>
  );
}
`,
  },
  {
    key: 'flush',
    name: 'flush left',
    date: '2026-04-15',
    sha: 'ae78092',
    file: PAGE,
    lines: 296,
    perProject: 6,
    note: 'the centered column moves into the top-left corner and tightens up. the icons become words, dark mode takes the photography page’s black, and the whole list fits on one screen for the first time.',
    typeface: 'tx-02 400, 18px',
    colors: { bg: ['#e2deda', '#111111'], text: ['#4b5563', '#f9fafb'], accent: [['#ba160c'], ['#ff4f00']] },
    url: { base: 'degstn.com', open: 'degstn.com' },
    code: `
<main className="flex min-h-screen flex-col bg-bgLight dark:bg-[#111111]">
  <div className="flex w-full flex-col items-start px-4 pt-10 pb-8 sm:px-5 md:max-w-lg md:px-6 md:pt-12 md:pb-3 lg:pl-8 lg:pr-6 xl:pl-10 text-gray-600 dark:text-gray-50">
    <div className="flex w-full flex-col gap-6 md:gap-7">
      <section className="flex gap-6 md:gap-8">
        <span className="inline-block w-[5ch] shrink-0 text-right tabular-nums text-lg tracking-tight font-normal text-gray-600 dark:text-gray-50">2024</span>
        <div className="flex min-w-0 flex-col gap-1">
          <button type="button" onClick={() => {
            const stelioProject = projects.find(p => p.slug === 'stelio');
            stelioProject && setOpenProject(stelioProject);
          }} className="text-left text-lg text-gray-600 tracking-tight font-normal dark:text-gray-50 hover:underline underline-offset-4">
            stelio
          </button>
          {/* … the grid is gone, but it is still six lines per project */}
        </div>
      </section>
    </div>
  </div>

  <footer className="mt-auto flex w-full flex-col gap-4 px-4 pb-12 pt-4 sm:px-5 md:max-w-lg md:flex-row md:items-center md:gap-8 …">
    <Link href="https://github.com/degstn/" className="hover:underline underline-offset-4">
      github
    </Link>
    <Link href="https://linkedin.com/in/degstn/" className="hover:underline underline-offset-4">
      linkedin
    </Link>
  </footer>
</main>
`,
  },
  {
    key: 'today',
    name: 'rail + panel',
    date: '2026-06-11',
    dateLabel: 'june 2026 to now',
    sha: '7f215d0',
    file: 'frontend/src/app/HomeClient.tsx',
    lines: 537,
    perProject: 1,
    note: 'the modal becomes a panel that opens beside the list and writes itself into the url, so a project can be linked to. on a phone it takes the whole screen. adding a project is now one line.',
    typeface: 'tx-02 400, 18px',
    colors: { bg: ['#e2deda', '#111111'], text: ['#4b5563', '#f9fafb'], accent: [['#ba160c'], ['#ff4f00']] },
    url: { base: 'degstn.com', open: 'degstn.com/#stelio' },
    code: `
// Open/close the panel and mirror it into the URL hash so panels are
// deep-linkable (degstn.com/#limen) and the back button closes them.
const openPanel = (project: Project | null) => {
  setOpenProject(project);
  window.history.pushState(null, '', project ? \`#\${project.slug}\` : window.location.pathname);
};

const projectItem = (slug: string, label: string, extraClass = '') => {
  const isOpen = openProject?.slug === slug;
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={() => {
        if (isOpen) {
          openPanel(null);
          return;
        }
        const project = projects.find((p) => p.slug === slug);
        if (project) openPanel(project);
      }}
      className={\`\${navItemClass} text-left\${extraClass ? \` \${extraClass}\` : ''}\`}
    >
      <NavLabel className={isOpen ? 'font-bold' : ''}>{label}</NavLabel>
      <HoverHint>{isOpen ? '[-]' : '[+]'}</HoverHint>
    </button>
  );
};

// … which makes a project one line:
<section className="flex gap-6 md:gap-8">
  <span className="inline-block w-[5ch] shrink-0 text-right tabular-nums text-lg …">2024</span>
  <div className="flex min-w-0 flex-1 flex-col gap-1">
    {projectItem('aremac', 'aremac')}
    {projectItem('limen', 'limen')}
    {projectItem('stelio', 'stelio')}
  </div>
</section>

{openProject && <ProjectPanel project={openProject} />}
`,
  },
]
