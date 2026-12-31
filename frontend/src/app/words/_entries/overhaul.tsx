import Link from 'next/link'
import type { EntryMeta } from '../_lib/types'
import CodeBlock from '../_components/CodeBlock'
import Compare from '../_components/Compare'
import Section from '../_components/Section'
import Swatch from '../_components/Swatch'
import { IconSheet, MatrixRain, PhotographyChapter, PixelSquare, SiteHistory } from '../_components/lazy'
import PinSelector from '../_components/photography/PinSelector'
import { Commit, Figure, FigurePair, Out, Redacted } from '../_components/prose'
import { fileUrl } from '../_lib/repo'
import { shot, shotAt } from '../_lib/shots'

// Written out from the december 2026 draft. Its pictures:
//   - /public/sketch.png and /public/sketchartboards.png are exported from
//     Sketch by hand (shotAt below). Export over them and the page follows.
//   - the rest are in /public/words/overhaul/ (pic() below):
//       timemachine, timemachine1: two more Sketch artboards. Exported at 6x
//       and saved here at a third of that (2582 x 1566), which is plenty for
//       half a column.
//       everything else was photographed from the site itself: the shipped
//       homepage, the two phone shots, and the photography page and its
//       gallery before and after the redesign. homepage-shipped is the same
//       window size as the sketch's artboard (1291 x 783) with the same thing
//       open, so the slider lines up.
//
// `draft: false` means it is published: the next push to main puts it on the
// live site. (`true` hides it there and marks it as a draft everywhere else.)
// The slug is the url: once it's shared, changing it breaks the link.
export const meta: EntryMeta = {
  slug: 'overhaul',
  title: 'the overhaul',
  date: '2026-12-28',
  summary: 'a new homepage, a rebuilt photography page, and every version of this site on the way here.',
  draft: false,
}

// A picture from public/words/overhaul/, by name. Nothing (and so a
// "screenshot soon" placeholder) until the file exists.
const pic = (name: string) => shot('overhaul', name)

export default function Overhaul() {
  return (
    <>
      <p>
        Ever since the first version of this portfolio, I have drawn inspiration from people I look up to. When I
        moved the site from GitHub Pages to Next.js on Vercel in 2024, I borrowed ideas from{' '}
        <Out href="https://www.chankarunamuni.com/">Chan Karunamuni</Out> and his effortlessly simple portfolio. (You
        can tell from the placeholder further down this post, because of how similar the font and the color are
        between the two, haha.) After that stage of trying to copy others, though, I began to feel my own sense of
        design kick in. The current year got its own fill color, and I chose a font that resonated more with me, a
        serif.
      </p>
      <p>
        Those fonts and colors kept changing until they landed on the combination the site uses today, which has
        become its brand identity:
      </p>
      <ul>
        <li>type: TX-02 Berkeley Mono, for every word on the site</li>
        <li>
          background: a putty off-white <Swatch color="#e2deda" />, or near-black <Swatch color="#111111" /> in dark
          mode
        </li>
        <li>
          text: gray <Swatch color="#4b5563" />, or off-white <Swatch color="#f9fafb" /> in dark mode
        </li>
        <li>
          accent: International Orange <Swatch color="#ff4f00" /> in dark mode, and its engineering variant{' '}
          <Swatch color="#ba160c" /> in light mode
        </li>
      </ul>

      <Section id="why" title="what was wrong">
        <p>
          Two years into this site, and eight months after adding the modal system to the homepage, I revisited how
          my portfolio worked, stepped back from something I loved, and realized it needed a major overhaul. The
          modals worked, but they took you out of the list of projects I have worked on. Some items opened a modal,
          while others sent you off the website to another tab. It just wasn’t working. (In the timeline below,
          version 06 with <code>[open stelio]</code> pressed is the modal in question.)
        </p>
        <p>
          The modal was never really the homepage’s own idea, either. I had copied it from the photography page,
          where it was already in need of a redesign. In fact, this whole overhaul started when I set out to
          redesign the photography globe and its modals, which is part two of this post. By then the photography
          page had become a fun, powerful tool of its own, and I couldn’t just keep copying its interactions and
          moving them to the homepage.
        </p>
        <p>
          That is when I started looking for more inspiration. As I had with Chan’s portfolio, I waited until I
          found a website that really resonated with me as a designer and a programmer. The old Stripe Press
          homepage was one that went into consideration, but it was{' '}
          <Out href="https://mikematas.com/">Mike Matas’s portfolio</Out> that really spoke to me. Mike designed
          interfaces for the original iPhone and iPad at Apple, and his site solved every issue I was having. It
          shows his projects instead of telling you about them. It has a more inventive way of showing the
          progression, or really the regression, of time, since it runs from now back to his first project. And it
          scrolls horizontally through what he has worked on, with a small block of details to the left of each
          image, including the title and a call to action that links to a video of the project.
        </p>
        <p>
          Another piece of inspiration was <Out href="https://p.cv">p.cv</Out>, Paul Macgregor’s site, which was
          already similar to mine. It also indirectly inspired my newest project,{' '}
          <Out href="https://casa.degstn.com">casa</Out>. His site holds little secrets, and casa takes that idea
          and builds an entire project on it, one that relies on those secrets to tell you more about me, my
          interests, my hobbies and my creativity.
        </p>
        <p>Before I get to what I did about any of it, here is every homepage this site has had.</p>
      </Section>

      <Section id="history" title="every homepage so far">
        <p>
          Every major version since the move, redrawn from the code that was live at the time. It plays on its own.
          Drag the scrubber to go through it yourself, or press <code>{'</>'}</code> to see the code behind a
          version.
        </p>

        <SiteHistory />

        <p>
          The homepage has changed quite a bit since I migrated from GitHub Pages. The type has moved from a
          sans-serif (Inter) to a serif, and finally to its current state, a monospaced font (Berkeley Mono). The
          colors have changed pretty dramatically too.
        </p>
        <p>
          The first version of the site was cold and boring: light gray Inter on a white background. The next
          version kept Inter but added the years, with a list of projects below each one, a layout I came up with
          to share my work. I also gave the current year a color of its own, which for 2024 was a gradient from
          rose <Swatch color="#fb7185" /> to a peachy orange <Swatch color="#fdba74" />, after Pantone’s color of the
          year, Peach Fuzz.
        </p>
        <p>
          Later that year, I felt a strong urge to make the site more personal, which is when I found a download for
          Apple’s famous serif, Apple Garamond, and set out to put it on my portfolio. (Going back through the code
          for this post, I found that the site never actually loaded it. The page only asked for{' '}
          <code>font-serif</code>, which leaves the choice to the device, and in Safari on a Mac or an iPhone that
          is New York, Apple’s newer serif.) I believed that, especially with the arrival of AI in programming, a
          serif would set me apart from the monotone, boring sans-serif websites that AI was generating. That
          turned out to be foreshadowing: by the end of the year serifs had taken over AI-generated websites too,
          and I made the change again.
        </p>
        <p>
          Following the switch to the old Apple/IBM aesthetic, I wanted a Macintosh off-white background too. By
          December 2024, I was experimenting with the colors that would end up as my background. The first one was
          a cream <Swatch color="#fefdf0" /> that looked like a nicely weathered version of the original Macintosh
          off-white, but only because I had Night Shift on when I picked it. That did not occur to me until a week
          later, when I finally noticed and changed it to the color I thought I had been serving all along{' '}
          <Swatch color="#e2deda" />.
        </p>
        <p>
          What also changed by the end of 2024 was the font. Companies like Anthropic had built their brand
          identities around a serif, since it reminds people of humans and of the past, something AI companies had
          historically gone against by clinging to an “Apple” aesthetic of clean sans-serif fonts and perfection
          over imperfection. Serifs were suddenly everywhere. That is when I turned to TX-02 Berkeley Mono from{' '}
          <Out href="https://usgraphics.com/">U.S. Graphics Company</Out>, a typeface I had been admiring from a
          distance. I was obsessed with it, and I knew it had to be the catalyst for the rest of my work on this
          site.
        </p>
        <p>
          The rest of the page changed with it that December. The grid got tighter as the type dropped from 30px to
          20px, my name and a link to my cv went up at the top, and the gradient gave way to what have been my main
          colors ever since: International Orange <Swatch color="#ff4f00" /> in dark mode, and its engineering
          variant <Swatch color="#ba160c" /> in light mode. (The first entry here,{' '}
          <Link href="/words/new-website">new website</Link>, was written at the end of that month and goes into all
          of it.)
        </p>
        <p>
          That remained the homepage for more than a year. Projects gained modals in May 2025, but the look of the
          page did not change again until 2026.
        </p>
        <p>
          Press <code>{'</>'}</code> and step through the versions, and you can watch the code do the opposite of the
          design. The page kept getting calmer while the file behind it grew from 15 lines to 537, and adding a
          project went from pasting seven lines to writing one. That is what I mean by simplicity through
          complexity.
        </p>
      </Section>

      <Section id="homepage" title="the new homepage">
        <p>
          In early February 2026, I decided that I needed to redesign my website. I knew the colors and fonts
          worked very well and reminded me of myself, but the way everything was displayed needed to change. The
          website worked and the modals worked, but when it came to user experience, I did not believe the site was
          serving its visitors well. Modals work, just not as the main interaction of a page.
        </p>
        <p>
          This is where Mike Matas’s portfolio came into play. His portfolio is his identity, and I could not just
          copy it, but I could take inspiration from his work and bring it into my redesign. Mike has a horizontal
          scrubber that goes through images. I wanted mine to remain vertical and to be driven by the names of the
          projects, not just by the years and by someone scrolling sideways.
        </p>
        <p>
          Stripe Press came into play when I was thinking about how these interactions would work. Their old
          homepage had a piece of UI I still don’t know what to call: something like an Apple Watch crown laid
          flat, a vertical wheel that let you go through every book they had published. It was such a fun thing to
          use that I wanted one for myself, so I copied it into my first sketches.
        </p>
        <p>
          I also wanted the modal to stop being a modal and open inline with the projects, which turned out to be a
          really interesting solution to my original problem. A project now opens in a panel beside the list, so you
          never leave the list (<Commit sha="035208c">new web homepage interface</Commit>). Its details stay put
          while its screenshots scroll past, and each project has an address of its own, so it can be linked to
          directly.
        </p>
        <p>
          Pages that used to open as dedicated pages of their own now live on the homepage too. My cv opens in the
          same panel, and so does a preview of the photography page, which got its own project details instead of a
          direct link, since it sits in the projects list like everything else.
        </p>
        <p>I worked all of this out in Sketch before writing any of the code.</p>

        <Figure
          size="wide"
          ratio="16 / 10"
          {...shotAt('/sketchartboards.png')}
          alt="the sketch file for the redesign, zoomed out so every artboard shows: the first homepage, four options for the second, and the pages that were drawn alongside them"
          caption="the sketch file, with every artboard in it. the wheel is the blue drawing near the top."
        />

        <FigurePair
          ratio="2582 / 1566"
          left={{
            ...pic('timemachine'),
            alt: 'a sketch of the homepage with a column of tick marks running down its left edge, and the years 2026 to 2023 beside it. one tick, in 2024, is longer and darker than the rest, with a project’s name next to it. the project’s details, a phone and a watch fill the rest of the page',
          }}
          right={{
            ...pic('timemachine1'),
            alt: 'the same sketch with a different tick pulled out: photography, under 2026. its details and a laptop showing the photography globe fill the rest of the page',
          }}
          caption="this is the stripe press / time machine inspired navigation i was talking about earlier."
        />

        <Compare
          before={shotAt('/sketch.png')?.src}
          after={pic('homepage-shipped')?.src}
          beforeLabel="sketch"
          afterLabel="shipped"
          ratio="5164 / 3132"
          caption="the sketch against what shipped, in a window of the same size, with photography open in both. drag the divider."
        />
      </Section>

      <Section id="mobile" title="on a phone">
        <p>
          The issue none of this solved was how the new UI would work on phones and other small screens. I pushed
          the first half of the redesign, the flush-left layout, in April (
          <Commit sha="ae78092">new homepage ui</Commit>). After that, the question of mobile held up the rest of
          the project until June, because I was really stumped on how to make an interaction for it that was as
          cool as the desktop one.
        </p>
        <p>
          That is when I realized that mobile-first design is not as important as an intuitive mobile version. A
          phone did not need the site to be hyper-interactive. It needed the site to make sense. The modal system
          still lives on in the mobile version of the site, as a full-screen view with <code>back</code> in its
          usual corner, and I had to be okay with that to move forward. So in June I finally published the current
          version of my portfolio (<Commit sha="5290e39">added new mobile modal and fixed styling on web</Commit>).
        </p>
        <p>
          To make up for the lack of interactivity on mobile, I added some small cues, taking inspiration from
          p.cv, which tells you what a button does before you press it: <code>[+]</code> expands a project,{' '}
          <code>[-]</code> closes it, and <code>[↗]</code> leaves the site. On a phone they are always visible,
          since there is nothing to hover over. On desktop they carry over as hover interactions.
        </p>

        <div className="grid max-w-xl grid-cols-2 gap-4">
          <Figure
            size="small"
            ratio="9 / 19.5"
            {...pic('phone-list')}
            alt="the homepage on a phone: the list of projects, with a bracket hint at the end of every row"
            caption="the list. the hints are always showing."
          />
          <Figure
            size="small"
            ratio="9 / 19.5"
            {...pic('phone-project')}
            alt="the homepage on a phone with the stelio project open, filling the screen"
            caption="a project open, with back in its usual corner."
          />
        </div>
      </Section>

      {/* From here the page turns into the photography page: see
          _components/photography/PhotographyChapter.tsx */}
      <PhotographyChapter>
        <p>
          The photography page has been one of my favorite projects to build. In December 2024, I had the idea to
          build a page to share my photography from around the world. I didn’t want a boring, Google Drive-like
          experience, though. This is my portfolio, and my portfolio should reflect who I am and where my
          creativity leads me.
        </p>
        <p>
          The initial inspiration for the globe came from{' '}
          <Out href="https://starlinkmap.org">starlinkmap.org</Out>, Will DePue’s live map of every Starlink
          satellite, which is built on a library called{' '}
          <Out href="https://github.com/vasturiano/globe.gl">globe.gl</Out>. For some reason, I was also obsessed at
          the time with creating a new brand identity for myself, and I was into dot matrix, so I wanted the whole
          world drawn in dots.
        </p>
        <p>
          There was no package for that part. globe.gl sits on top of three.js and will draw a point anywhere on a
          sphere, so I turned its own globe off and made the land myself. The page loads a map of every country’s
          outline, from Natural Earth. For each country, my code uses a geometry library called Turf to find the box
          that contains it, walks across that box in steps of 1.5 degrees, and keeps every point that falls inside
          the outline. Each point it keeps becomes a dot. The pins work differently: globe.gl can anchor ordinary
          HTML elements to a latitude and longitude, so every place is a small square with a label, styled with
          plain CSS.
        </p>

        <CodeBlock
          title="DotMatrixGlobe.tsx"
          href={fileUrl('7f215d0', 'frontend/src/app/photography/DotMatrixGlobe.tsx')}
          code={`
            function samplePolygonGrid(outerRing: number[][], STEP: number) {
              const turfPoly = polygon([outerRing]);
              const [minLng, minLat, maxLng, maxLat] = bbox(turfPoly);

              const dots: any[] = [];
              for (let lat = minLat; lat <= maxLat; lat += STEP) {
                for (let lng = minLng; lng <= maxLng; lng += STEP) {
                  if (booleanPointInPolygon([lng, lat], turfPoly)) {
                    dots.push({ lat, lng });
                  }
                }
              }
              return dots;
            }
          `}
          caption="the whole trick: one dot for every grid point that lands inside a country."
        />

        <p>
          That led to the initial prototype, which is what you just scrolled through at the top of this section, in
          that really cool animation that goes from the prototype to the globe that shipped three days later.
        </p>

        <Section id="gallery" title="the first gallery">
          <p>
            Clicking a pin opened a gallery, and the first version of it was rudimentary. It was not a component
            like everything else on the site. A function called <code>showRetroModal</code> wrote the entire window
            as one long string of HTML, with an <code>&lt;img&gt;</code> tag for every photo, and injected it into
            the page.
          </p>
          <p>
            The photos were just as hard-coded. They were stored inside the website’s own files, and each one was a
            line I typed by hand into a list in the same file as the globe: 159 of them by January 2025, under a
            counter that said 184 photos, because I had typed that number by hand too. Keeping the photos in the
            repository also meant keeping them small. To stay under GitHub’s 2 GB push limit, I saved nearly all of
            them at “Medium” size, which is 640 pixels on the long edge (<Commit sha="d2ae52b" />). So a page built
            to show off my photography was serving shrunken copies of it, which is crazy to look back on.
          </p>

          <CodeBlock
            title="DotMatrixGlobe.tsx, january 2025"
            href={fileUrl('bdbf266', 'frontend/src/app/photography/DotMatrixGlobe.tsx')}
            code={`
              // Hardcoded sample images
              const photos: Photo[] = [
                // ALASKA
                { area: "Alaska", region: "ketchikan", src: "/images/alaska/ket/IMG_1408.jpeg", alt: "IMG_1408" },
                { area: "Alaska", region: "ketchikan", src: "/images/alaska/ket/IMG_1409.jpeg", alt: "IMG_1409" },
                { area: "Alaska", region: "juneau", src: "/images/alaska/juneau/IMG_1328 Medium.jpeg", alt: "IMG_1328" },
                // … 156 more
              ];

              function showRetroModal(areaTitle: string) {
                const backdrop = document.createElement("div");
                const modal = document.createElement("div");
                // …
                regionPhotos.forEach((photo) => {
                  html += \`
                    <img
                      src="\${photo.src}"
                      alt="\${photo.alt}"
                      loading="lazy"
                      style="
                        height: 220px;
                        width: auto;
                      "
                    />
                  \`;
                });

                modal.innerHTML = html;
                backdrop.appendChild(modal);
                document.body.appendChild(backdrop);
              }
            `}
          />
        </Section>

        <Section id="aws" title="moving to aws">
          <p>
            It took me most of a year to get around to thinking about how I would store more photos on the site. In
            September 2025, I landed on Amazon Web Services (<Commit sha="4d32466">added aws bucket</Commit>). I
            ended up writing my college essay about it that fall, and the next two paragraphs are that essay,
            reworked to fit here.
          </p>
          <p>
            In the tech industry, AWS is the leader. Everything from Apple to Netflix uses it, for jobs that range
            from simply displaying a picture of an iPhone on a homepage to delivering the entirety of Prime Video’s
            The Summer I Turned Pretty to a worldwide teenage population, all at once. My website is nowhere near as
            large as those big fish, but it holds every pixel of every photo I took throughout high school, whether
            I was traveling with my grandfather or stepping into my backyard to snap a picture.
          </p>
          <p>
            Over about a month, I spent more than 100 hours learning how to use file storage “buckets,” writing
            Lambda functions, and creating my own application programming interfaces (APIs) from scratch to display
            image metadata. By the time I wrote the essay, I had uploaded 213 of the best images I have taken. I
            could finally share my hobby, proudly, with friends and family without overwhelming them with large
            photos. With determination, I had met my goal.
          </p>
          <p>
            What that work changed was where the photos live. They moved out of the repository and into an S3
            bucket, served through CloudFront, and with no push limit to stay under, they could finally be big. A
            photo on the site today is 3,200 pixels on its long edge instead of 640, and anyone who wants one can
            save it. A Lambda function reads each photo’s EXIF data on demand, which is how the viewer knows the
            camera, the lens and the settings behind a shot.
          </p>
          <p>
            What it did not change was everything around the photos. The list was still typed by hand, and the
            gallery was still the injected one.
          </p>
        </Section>

        <Section id="matrix" title="the effect i thought i had removed" label="matrix rain">
          <p>
            The same commit that added the bucket also added a cool “matrix rain” effect, which I later thought I
            had removed. Instead, it was still rendering, and it made the page look like it was 25 years old: just a
            grimy, broken effect lying over the whole page. It stayed there for five months (
            <Commit sha="4d32466" />, September 13, 2025, to <Commit sha="f85ea18" />, February 8, 2026).
          </p>

          <MatrixRain />

          <CodeBlock
            title="DotMatrixGlobe.tsx, as it was"
            href={fileUrl('884cc34', 'frontend/src/app/photography/DotMatrixGlobe.tsx')}
            code={`
              {/* Matrix Rain Effect */}
              {showMatrixRain && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(transparent 0%, rgba(0, 255, 0, 0.03) 50%, transparent 100%)',
                    animation: 'matrixRain 20s linear infinite'
                  }}
                />
              )}
            `}
          />
        </Section>

        <Section id="v2" title="version two">
          <p>
            By the start of 2026, I did not really like how the page looked, the matrix effect being the worst of
            it, and the modal was not working very well either. So in February I redesigned the whole page, starting
            with the UX and the UI (<Commit sha="94496e6">added photography page v2</Commit>).
          </p>

          <Compare
            before={pic('photography-before')?.src}
            after={pic('photography-after')?.src}
            beforeLabel="before"
            afterLabel="after"
            caption={
              <>
                left: the page as it was until february 8, 2026, rebuilt from the last commit before the redesign (
                <Commit sha="d138c99" />) and photographed. the green cast is the matrix rain. right: the page today.
              </>
            }
          />

          <p>
            The gallery finally became a real component. It opens with the name of the place and how many photos
            and regions it holds, lets you jump between regions or filter them, and has a toggle that either crops
            every photo to fill its tile or fits the whole photo inside it. Behind it, the hand-typed list is gone.
            The page asks an API route what is in the bucket, and the folder names become the places and the
            regions, so adding a photo no longer touches the code at all.
          </p>

          <CodeBlock
            title="api/photography/area/route.ts"
            href={fileUrl('7f215d0', 'frontend/src/app/api/photography/area/route.ts')}
            code={`
              const s3 = new S3Client({ region });
              const prefix = \`images/\${folder}/\`;

              let token: string | undefined;
              do {
                const out = await s3.send(
                  new ListObjectsV2Command({
                    Bucket: bucket,
                    Prefix: prefix,
                    ContinuationToken: token,
                  })
                );
                const contents = out.Contents || [];
                for (const obj of contents) {
                  const key = obj.Key || "";
                  if (isThumbKey(key)) {
                    thumbsByKey.set(toFullKey(key), \`https://\${cdn}/\${key}\`);
                    continue;
                  }
                  // … the region comes from the key's folders: images/<area>/<region>/<file>
                  all.push({
                    key,
                    area: areaLabel,
                    region: regionName,
                    src: \`https://\${cdn}/\${key}\`,
                    alt: filename,
                  });
                }
                token = out.IsTruncated ? out.NextContinuationToken : undefined;
              } while (token);
            `}
            caption="no list of photos anywhere in the code anymore: the bucket is the list."
          />

          <Compare
            before={pic('gallery-before')?.src}
            after={pic('gallery-after')?.src}
            beforeLabel="old gallery"
            afterLabel="new gallery"
            caption="the same place, before and after. the old gallery is rebuilt from that same commit, with its photos loaded from where they live now."
          />

          <p>
            The grid loads thumbnails, and the viewer loads the full photo. Since July, every place and every photo
            also has an address of its own, so a single shot can be shared with a link (<Commit sha="037f879" />).
            For scale: my essay counted 213 photos. Today the bucket holds 493, across 15 places.
          </p>
        </Section>

        <Section id="details" title="the small things">
          <p>
            As a designer, I focus on the small UI elements just as much as I do on building a whole new website.
            Three of them are worth showing.
          </p>
          <p>
            The first is the selector on the globe, the box that appears around a pin when you point at it. Its
            border looked too thick next to everything else on the page, so I redrew it: 14 pixels across instead
            of 18, with a 2 pixel border instead of 3.5, and centered properly instead of nudged into place by
            hand. Later, for contrast, the dots behind it got darker and the label got a slight blur (
            <Commit sha="f1d1bcc" />
            ).
          </p>

          <PinSelector />

          <CodeBlock
            title="globals.css"
            href={fileUrl('7f215d0', 'frontend/src/app/globals.css')}
            code={`
              /* december 2024 */
              .my-globe-pin::before {
                top: -7.3px;
                left: -7.4px;
                width: 18px;
                height: 18px;
                border: 3.5px solid transparent;
              }

              /* today */
              .my-globe-pin::before {
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 14px;
                height: 14px;
                border: 2px solid transparent;
              }
            `}
          />

          <p>
            The second is the icons. I went as far as dissecting Apple’s SF Symbols to design my own, so that they
            would feel intuitive and familiar. People see those kinds of symbols every day in their apps, and read
            them without thinking.
          </p>

          <IconSheet />

          <p>
            The third is the one that runs through the whole site: the pixel square. Where another site would round
            a corner off, this one takes a square bite out of it, like a rounded corner drawn with too few pixels.
          </p>
          <p>
            It started on the git page, two days after the photography redesign, as the key to the language bar (
            <Commit sha="f75eaf2" />
            ). Until that commit the bar had rounded ends. It traded them for two pixels off each corner, and each
            language in the key got a 14-pixel square cut the same way. In June, the open button on the new
            homepage took a chunkier version, four pixels instead of two, in the same commit that took every rounded
            corner off the homepage’s interface (<Commit sha="5290e39" />
            ). It has kept spreading since: to the load more button and the environment tag on the git page, and
            now to the draft label and the scrubber’s handle on this page.
          </p>

          <PixelSquare />
        </Section>
      </PhotographyChapter>

      {/* Not being shared yet, so it is blacked out. What it will say is not
          in this file, on purpose: see Redacted. */}
      <Section id="next" title="what’s next">
        <Redacted />
      </Section>
    </>
  )
}
