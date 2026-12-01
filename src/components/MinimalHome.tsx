import Image from "next/image";
import { SITES } from "@/types/site";

const email = "hello@rarestar.studio";
const pilotEmail = `mailto:${email}?subject=String%20Theory%20Ads%20pilot%20enquiry`;

export default function MinimalHome({ product = false }: { product?: boolean }) {
  const site = product ? SITES.stringtheoryads : SITES.studio;

  return (
    <main className={`landing ${product ? "product" : "studio"}`}>
      <section className="landing-sheet" aria-labelledby="intro-title">
        <header className="masthead">
          <a href="/" aria-label={`${site.name} home`}>
            <Image
              className="wordmark"
              src={product ? "/brand/string-theory-header.png" : "/brand/rarestar-header.png"}
              alt={site.name}
              width={640}
              height={product ? 175 : 134}
              sizes="156px"
            />
          </a>
          <a className="email" href={product ? pilotEmail : `mailto:${email}`}>{email}</a>
        </header>

        <div className="introduction">
          <div className="intro-copy">
            <h1 id="intro-title">
              {product ? "Your ad on a café screen." : <>We’re building <span>String Theory Ads.</span></>}
            </h1>
            {product ? (
              <p>
                We’re preparing a Bengaluru pilot for businesses that want to reach people in
                neighbourhood cafés and shops. String Theory Ads is a product of{" "}
                <a className="parent-venture" href={SITES.studio.baseUrl}>Rarestar Studio</a>.
              </p>
            ) : (
              <p>
                Rarestar Studio is an independent venture in Bengaluru. Our product, String
                Theory Ads, is being developed for businesses that want to advertise on screens
                in neighbourhood venues.
              </p>
            )}
            <a className="primary-action" href={product ? pilotEmail : SITES.stringtheoryads.baseUrl}>
              {product ? "Discuss a pilot" : "Explore String Theory Ads"}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure className="placement">
            <Image
              src="/brand/cafe-placement.webp"
              alt="A café counter with a blue screen advertising a nearby bookshop. The ad reads “Books, two doors down.”"
              width={1448}
              height={1086}
              sizes={product
                ? "(max-width: 800px) 100vw, (max-width: 1550px) 54vw, 810px"
                : "(max-width: 800px) 100vw, (max-width: 1550px) 38vw, 550px"}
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
