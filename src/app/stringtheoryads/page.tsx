import Image from "next/image";
import { SITES } from "@/types/site";
import styles from "./landing.module.css";

const email = "hello@rarestar.studio";
const campaignEmail = `mailto:${email}?subject=String%20Theory%20Ads%20campaign%20enquiry`;
const venueEmail = `mailto:${email}?subject=String%20Theory%20Ads%20venue%20enquiry`;

export default function StringTheoryAdsHome() {
  return (
    <div className={styles.site}>
      <header className={`${styles.container} ${styles.masthead}`}>
        <a href="/" aria-label="String Theory Ads home">
          <Image
            src="/brand/string-theory-header.png"
            alt="String Theory Ads"
            width={640}
            height={175}
            sizes="132px"
            className={styles.logo}
            loading="eager"
          />
        </a>
        <nav aria-label="On this page" className={styles.navigation}>
          <a href="#ambient-media">Ambient media</a>
          <a href="#advertisers">Advertisers</a>
          <a href="#venues">Venues</a>
        </nav>
        <a className={styles.mastheadAction} href="#coming-soon">
          Pilot enquiries <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className={`${styles.container} ${styles.hero}`} aria-labelledby="intro-title">
          <div className={styles.heroCopy}>
            <p className={styles.status}>Coming soon to Bengaluru</p>
            <h1 id="intro-title">Good ads belong somewhere.</h1>
            <p className={styles.heroDescription}>
              String Theory Ads is building an indoor screen network so local businesses can
              advertise in the cafés, shops and neighbourhood venues people already visit.
            </p>
            <a className={styles.button} href="#coming-soon">
              Discuss the pilot <span aria-hidden="true">↗</span>
            </a>
          </div>
          <figure className={styles.heroFigure}>
            <Image
              src="/brand/cafe-placement.webp"
              alt="A café counter with a blue screen advertising a nearby bookshop. The ad reads “Books, two doors down.”"
              width={1448}
              height={1086}
              sizes="(max-width: 760px) 100vw, (max-width: 1480px) 50vw, 730px"
              preload
            />
            <figcaption>Café placement concept <span aria-hidden="true">·</span> Sample bookshop ad</figcaption>
          </figure>
        </section>

        <section id="ambient-media" className={styles.idea} aria-labelledby="ambient-title">
          <div className={styles.container}>
            <div className={styles.ideaIntro}>
              <div>
                <p className={styles.label}>What is ambient media?</p>
                <h2 id="ambient-title">The place is part of the message.</h2>
              </div>
              <div className={styles.ideaCopy}>
                <p>
                  You’re waiting for coffee. A screen by the counter says, “Books, two doors
                  down.” The directions make sense because of where you’re standing.
                </p>
                <p>
                  Ambient media uses the surroundings to make a message more relevant. For
                  String Theory Ads, that means planning indoor screen ads around the
                  neighbourhood, the venue and the time of day.
                </p>
              </div>
            </div>
            <dl className={styles.context}>
              <div><dt>Place</dt><dd>A café near the bookshop</dd></div>
              <div><dt>Moment</dt><dd>While someone waits for coffee</dd></div>
              <div><dt>Message</dt><dd>A reason to walk two doors down</dd></div>
            </dl>
          </div>
        </section>

        <div className={styles.opportunities}>
          <section id="advertisers" className={`${styles.container} ${styles.advertisers}`} aria-labelledby="advertisers-title">
            <div>
              <p className={styles.label}>For advertisers</p>
              <h2 id="advertisers-title">Start with one neighbourhood.</h2>
              <p className={styles.sectionDescription}>
                Opening a store, promoting an event or giving people a reason to visit?
                Tell us what you’re promoting and where. We’ll discuss which venues, times
                and screen creative could make sense for the pilot.
              </p>
              <a className={styles.textLink} href={campaignEmail}>
                Discuss a campaign <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className={styles.brief}>
              <h3>What to tell us</h3>
              <ul>
                <li>What you’d like to promote</li>
                <li>The area you want to reach</li>
                <li>When you want it to run</li>
              </ul>
            </div>
          </section>

          <section id="venues" className={`${styles.container} ${styles.venues}`} aria-labelledby="venues-title">
            <div className={styles.venueCopy}>
              <p className={styles.label}>For venues</p>
              <h2 id="venues-title">A screen that fits your space.</h2>
              <p className={styles.sectionDescription}>
                A screen could show your menu, events or welcome messages alongside
                relevant local ads. If you run a café, shop or shared workspace, tell
                us where guests spend time and whether you already have a screen.
              </p>
              <a className={styles.textLink} href={venueEmail}>
                Talk about hosting <span aria-hidden="true">↗</span>
              </a>
            </div>
            <figure className={styles.venueFigure}>
              <Image
                src="/brand/venue-screen-concept.webp"
                alt="A blue screen reading “Good morning.” in a shared workspace reception."
                width={1440}
                height={1080}
                sizes="(max-width: 760px) 100vw, (max-width: 1480px) 47vw, 685px"
              />
              <figcaption>Venue screen concept</figcaption>
            </figure>
          </section>
        </div>

        <section id="coming-soon" className={styles.launch} aria-labelledby="launch-title">
          <div className={`${styles.container} ${styles.launchInner}`}>
            <div>
              <h2 id="launch-title">Coming soon to Bengaluru.</h2>
              <p>
                We’re preparing our first pilot. If you have a campaign in mind or a venue
                that might be a fit, tell us what you’d like to try.
              </p>
            </div>
            <div className={styles.launchActions}>
              <a className={styles.button} href={campaignEmail}>
                I want to advertise <span aria-hidden="true">↗</span>
              </a>
              <a className={`${styles.button} ${styles.outlineButton}`} href={venueEmail}>
                I run a venue <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.email} href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${styles.container} ${styles.footer}`}>
        <p>String Theory Ads is a product of <a href={SITES.studio.baseUrl}>Rarestar Studio</a>.</p>
        <a href={`${SITES.studio.baseUrl}/privacy`}>Privacy</a>
      </footer>
    </div>
  );
}
