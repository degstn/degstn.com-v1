import type { EntryMeta } from '../_lib/types'
import { PHOTO_DARK } from '../_lib/theme'
import Section from '../_components/Section'
import Swatch from '../_components/Swatch'
import ThemeZone from '../_components/ThemeZone'
import { Figure } from '../_components/prose'

export const meta: EntryMeta = {
  slug: 'new-website',
  title: 'new website',
  date: '2024-12-27',
  summary:
    'the second minor version of my portfolio: berkeley mono, a git page, a cv, and a globe.',
}

// Written in december 2024, all in lowercase. In december 2026 it was
// copyedited: capitals, punctuation, spelling (cite, dorment, formally, ulta),
// and a full stop where a sentence ran on. Nothing was added or cut, and the
// voice is the same. The text as first published is in git:
// frontend/src/app/words/page.tsx at 7f215d0.
//
// The frame around the words is newer too: sections that can be linked to,
// figures, swatches next to the colors they talk about, and the page going
// dark for the globe.
export default function NewWebsite() {
  return (
    <>
      <p>
        I’ve just finished starting the next version of my portfolio. Since I started working on this portfolio,
        I’ve been tinkering with everything from the background colors to the font I’ve recently adorned the site
        with, which is Berkeley Mono, and I’ll get to this later.
      </p>

      <Figure
        src="/site v1.2.0.png"
        width={2680}
        height={1844}
        alt="site v1.2.0 screenshot on safari"
        border={false}
        priority
      />

      <p>
        Above is a screenshot of what the website looks like at this point. As I know, the site has already
        dramatically changed from its humble beginning using Apple Garamond with jumbo text so your grandmother
        could read it, so I’m sure I’ll write back on this design, scolding myself as I grow as a developer and as
        my taste advances beyond this ultra-mono theme I have going on right now. You know, I really can’t even
        think about a time where I don’t love this.
      </p>

      <Section id="inspiration" title="inspiration">
        <p>
          Going into my inspiration from when I created v1 of this website now: I had the idea that I wanted a
          portfolio to showcase my work, but never knew how to go about it. I had a few ideas, but nothing that
          really stuck. I initially took inspiration from a designer at Apple, Chan Karunamuni. His website, in many
          ways, is fundamentally the backbone of how I’ve laid out my website. It was a stepping stone into my own
          creative process, as I wanted to evolve the idea further than just having the overall year + 1 singular
          project, since I was an evolving person and so were, and still are, my projects. That leads me to the
          Pantone Color of the Year. Quite a shift, but I promise it’ll make sense at some point (to me it does, so
          I hope it does to you too). So Pantone puts out a color of the year every year, and in 2024 it was this
          cool peach-ish color <Swatch color="#FFBE98" label="peach fuzz" />. Don’t know what gave me the idea, but
          from then on I was like: how about the current year has the Pantone color of the year! This was a great
          idea until this year’s color, <Swatch color="#A47864" label="mocha mousse" />, was the same color as the
          stuff that comes out between your intergluteal cleft. That’s when I had to get innovative, but that’s also
          for later. OK, back on track, let’s not derail ourselves; that was the first deviation from Chan’s
          boilerplate for design, as now I had a pop of color! Wow, it’s already more colorful than my room and my
          VS Code theme. That was a proud moment for myself, as anyone who would view my portfolio immediately
          looked at me and said, “Why are you sad?” So now we have innovation with this inspired design.
        </p>
      </Section>

      <Section id="type-and-color" title="type + color">
        <p>
          I’ve been following U.S. Graphics, formerly Berkeley Graphics, for a while, but never had the use case for
          its beloved TX-02 Berkeley Mono font that made me smile every time I saw it. That’s when, one morning, I
          was on the computer and I just impulsively bought it, alongside 4 other packages that somehow made a font
          look like I was buying a new piece of hardware on the bill (no regrets though, since I bought more like
          yesterday afternoon, so lol). So since then, I’ve been rebuilding the look and feel of the site revolving
          around this retro-industrial font. It started with the background color, which I kinda already had the
          idea for, or inspiration for: old Mac/industrial machines had this off-white tint to them, and I NEEDED to
          replicate it. So I did some digging and some slider moving until I got a color I liked. It started off
          using Tailwind’s yellow-50 <Swatch color="#fefce8" />, since it was like riiiiiiiight there and I really
          didn’t feel like choosing it myself. As with my photography too, my color theory skills can be
          questionable at times. That’s when I pushed it to the repo and called it a day. That day couldn’t have
          ended sooner, though, as just 24 hours later I changed it again. This time, it was the startup
          mainfra.me’s initial background color, as it was also replicating the color of the plastic material old
          Macs used. So I thought for 5 seconds, did Inspect Element, copied the hex <Swatch color="#e2deda" />, and
          pasted it into my bg color in the Tailwind config file, as now I had negated the regular Tailwind color
          scheme and started my own color set, which I’ll get to right after this. My color theory discontinuity is
          in some ways the fault of Night Shift. I lowk thought it was more yellow, and I think my eyes aged 54
          years the moment 10 PM hit, as I thought of it as normal. So in the morning, when I looked again, I saw
          that it was more white and I just forced myself to like it, and I can’t say the yellow was better now
          that I tried replicating the off-white off-white that Night Shift did, so win-win.
        </p>
      </Section>

      <Section id="git" title="git">
        <Figure src="/git.png" width={2680} height={1844} alt="git page screenshot" border={false} />

        <p>
          Enough yapping, now into da juicy stuff. So I’m a developer too, not just a designer who gets to decide
          what specific hex will make me happy when I visit this thing, so I felt like I needed a dedicated version
          history page. When I get to photography and such later on, it’ll become more apparent why I felt this. So
          using GitHub’s free API, all I have to do to retrieve the commit messages, and all such info about
          commits, is make a request, and boom, I got da goods. So all I had to do now was design a cool-ass page to
          show this progression of anger and emotion through this page (do NOT click load more on that page; I get
          heated when vercelbot doesn’t build my page and returns a platter of errors that feeds that anger and
          passion into building the page specifically so it shows not that).
        </p>
        <p>
          So, as you can see above, the page is pretty simple, but I put a lot of effort into filling it out and
          making sure it wasn’t lacking. Like, it started off with a page that said “git” at the top and just showed
          the commit messages and the localized time when I committed them, and that is just lame. And I am not
          lame. I am just a man who uses VS Code as a document-writing software, without spell correction or a
          single thought of using one that does. What I love the most about this page is the fact that I (I also go
          by ChatGPT o1 pro) figured out that I could pull certain dynamic elements of my repo to fill in the data
          here, as I wanted to have a comprehensive graph of what languages the website uses to look this
          beautiful, as well as the last time prod was updated. What I plan to add is the GitHub signature
          commit-history graph squares, but for this portfolio’s repo, so you can see how much time I put into this
          portfolio. (I know the average person will probably never even look at the site for more than 5 minutes,
          as the home page is redirect central and the cv is just a 4 min read, the other minute being spent trying
          to find which site they’re looking for. But I care, and this is a great place to test my knowledge of
          TypeScript and design, as it is supposed to show who I am as a person through my eye for design and my
          execution of code.)
        </p>
      </Section>

      <Section id="cv" title="cv">
        <Figure src="/cv.png" width={1972} height={1282} alt="cv page screenshot" border={false} />

        <p>
          Moving on to the inspiration for the layout of the git page, but more of a keystone of the site, as it
          starts up top: the curriculum vitae, better known as cv on my page, below my name. It’s practically my
          resume up to this point, which I plan to update, but I needed to get that working as soon as possible, as
          I can’t just have “cv” at the top of the page if it doesn’t lead anywhere. Since it’s not a traditional
          resume, it also has some more creative freedom when it comes to how I want to structure it. I chose to
          keep it minimal and make a cool template that I could reuse for the rest of the cv sections with pure
          TypeScript/Tailwind, which sped up the process to a point where I didn’t really need to focus on making
          sure it worked, just on the content and the ease of readability for the end reader.
        </p>
      </Section>

      {/* The page fades to the photography page's black for this part. */}
      <ThemeZone to={PHOTO_DARK}>
        <Section id="globe" title="the globe">
          <Figure src="/globe.png" width={2680} height={1844} alt="cool sick ass globe screenshot" border={false} />

          <p>
            Now finally, I had to save the best for last on my journey into the second minor version of my website:
            my photography globe! This past week, I had one strange idea after seeing the website of Max Hodak, the
            CEO of Science and previous founder of Neuralink, and seeing, hey, he has a photography page. Then I
            looked at it and it was boring. And it really somehow sparked some neuron that was dormant in my keppie
            to make a globe. Since I was like 9, my grandpa would ask me, “If you were to be able to travel anywhere
            in the world, where would you go?” And every year since then, we’ve traveled somewhere new in the world,
            and this globe idea that came from the schmutzed-up brain of mine perfectly encapsulated this feeling of
            global domination my grandpa and I set out to accomplish those many years ago. I’ve just realized that
            the header of the page is the wrong color. Fixing that... OK, back. So this globe, what’s so cool about
            it? So I found a cool-ass website last year made by some cool fellow over at Sora @ OpenAI, Will DePue,
            which used this globe generated by three.js and globe.gl. I bookmarked it, and as soon as the keppila
            decided to nebula, I brought it out for one last hurrah! And here I had the time of my life reading
            through the documentation of globe.gl and completely ignoring it, as I wanted to take the globe, get rid
            of it and make it myself. Sounds like me =&gt; overcomplicate everything. So I used a GeoJSON file to
            get the world’s shorelines as individual points, unpacked them, and then added another layer of detail
            with Turf. This lets me splice all those points together into a consistent dotted path along the globe.
            And finally, to top it off: a cool dot-matrix globe is cool, but it’s literally just a replication of
            the more basic Cobe WebGL globe that is actually interactive and customizable. So now that I had a
            template, I had to add the points, which started off quite rocky, as I was investigating everything
            from labels to 3D objects, such as in the screenshot below of the very first version of the globe,
            before I coolified it into the majestic state it will always remain in now.
          </p>

          <Figure
            src="/globev0.png"
            width={1395}
            height={1366}
            size="small"
            alt="cool sick ass globe before it was cool screenshot"
          />

          <p>
            So once I had learned that every single way I tested wouldn’t work, and found out that since this thing
            lives in a canvas in HTML, you can’t Inspect Element it to reverse-engineer it, I found that all I had
            to do was use the HTML objects globe.gl provides for me, and boom, it worked within 2 hours of figuring
            out normal CSS, since Tailwind couldn’t do something this complex and dynamic.
          </p>
          <p>
            So happy with how this turned out, and I can’t wait to continue improving and iterating upon this
            portfolio!
          </p>
        </Section>
      </ThemeZone>
    </>
  )
}
