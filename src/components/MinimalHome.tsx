import Image from "next/image";
import { SITES } from "@/types/site";

const email = "hello@rarestar.studio";

export default function MinimalHome() {
  return (
    <main className="landing studio">
      <section className="landing-sheet" aria-labelledby="intro-title">
        <header className="masthead">
          <a href="/" aria-label="Rarestar Studio home">
            <Image
              className="wordmark"
              src="/brand/rarestar-header.png"
              alt="Rarestar Studio"
              width={640}
              height={134}
              sizes="156px"
            />
          </a>
          <a className="email" href={`mailto:${email}`}>{email}</a>
        </header>

        <div className="introduction">
          <div className="intro-copy">
            <h1 id="intro-title">
              We’re building <span>String Theory Ads.</span>
            </h1>
            <p>
              Rarestar Studio is an independent venture in Bengaluru. Our product, String
              Theory Ads, is being developed for businesses that want to advertise on screens
              in neighbourhood venues.
            </p>
            <a className="primary-action" href={SITES.stringtheoryads.baseUrl}>
              Explore String Theory Ads
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure className="placement">
            <Image
              src="/brand/cafe-placement.webp"
              alt="A café counter with a blue screen advertising a nearby bookshop. The ad reads “Books, two doors down.”"
              width={1448}
              height={1086}
              sizes="(max-width: 800px) 100vw, (max-width: 1550px) 38vw, 550px"
              priority
            />
            <figcaption>Café placement concept <span aria-hidden="true">·</span> Sample bookshop ad</figcaption>
          </figure>
        </div>

        <footer className="colophon">
          <span>© {new Date().getFullYear()} Rarestar Studio</span>
          <a href={`${SITES.studio.baseUrl}/privacy`}>Privacy</a>
        </footer>
      </section>
    </main>
  );
}
