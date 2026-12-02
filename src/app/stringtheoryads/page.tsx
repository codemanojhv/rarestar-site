import Image from "next/image";
import { SITES } from "@/types/site";
import styles from "./landing.module.css";

const email = "hello@rarestar.studio";
const campaignSubject = "String Theory Ads pilot enquiry";
const campaignBody = [
  "Hi String Theory Ads,",
  "",
  "I'd like to discuss a campaign for your Bengaluru pilot.",
  "",
  "What we’re promoting:",
  "Who we’d like to reach:",
  "Neighbourhood and timing:",
  "What we’d like people to do:",
].join("\n");
const campaignEmail = `mailto:${email}?subject=${encodeURIComponent(campaignSubject)}&body=${encodeURIComponent(campaignBody)}`;
const venueEmail = `mailto:${email}?subject=String%20Theory%20Ads%20venue%20enquiry`;

function CampaignPreview() {
  return (
    <fieldset className={styles.preview} id="campaign-preview">
      <legend className={styles.srOnly}>Compare two versions of a fictional bakery ad</legend>
      <div className={styles.previewHeader}>
        <p>Try the campaign</p>
        <div className={styles.choiceGroup}>
          <label>
            <input className={styles.standardChoice} type="radio" name="campaign-copy" value="standard" />
            <span>Standard ad</span>
          </label>
          <label>
            <input type="radio" name="campaign-copy" value="moment" defaultChecked />
            <span>In the moment</span>
          </label>
        </div>
      </div>

      <div className={styles.scene}>
        <Image
          src="/brand/rainy-evening.webp"
          alt="A wall-mounted screen beside a rain-streaked café window at dusk."
          width={1440}
          height={1080}
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1500px) 53vw, 760px"
          preload
        />
        <div className={styles.screen} aria-hidden="true">
          <span className={styles.screenBrand}>The Corner Bakery</span>
          <span className={styles.standardCopy}>Fresh bread<br />baked daily.</span>
          <span className={styles.momentCopy}>Bring something<br />warm home.</span>
        </div>
      </div>

      <div className={styles.previewCaption}>
        <p className={styles.placement}>A rainy evening in Bengaluru · Fictional bakery campaign</p>
        <p className={styles.standardCopy}>
          <strong>“Fresh bread baked daily.”</strong> It tells you what the bakery sells.
        </p>
        <p className={styles.momentCopy}>
          <strong>“Bring something warm home.”</strong> On a wet walk home, you can almost feel the bag in your hands.
        </p>
      </div>
    </fieldset>
  );
}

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
          <a href="#ambient-media">The idea</a>
          <a href="#advertisers">For marketers</a>
        </nav>
        <a className={styles.mastheadAction} href="#coming-soon">
          Bengaluru pilot <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className={`${styles.container} ${styles.hero}`} aria-labelledby="intro-title">
          <div className={styles.heroCopy}>
            <p className={styles.status}>Ambient media for marketers</p>
            <h1 id="intro-title">Make the moment part of your ad.</h1>
            <p className={styles.heroDescription}>
              You’ve found the line. Now give it somewhere to land. String Theory Ads is
              building an indoor screen network for campaigns in Bengaluru’s neighbourhood
              cafés, shops and shared spaces.
            </p>
            <a className={styles.button} href="#coming-soon">
              Bring a campaign <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.heroPilot}>First Bengaluru pilot coming soon</p>
          </div>
          <CampaignPreview />
        </section>

        <section id="ambient-media" className={styles.story} aria-labelledby="story-title">
          <div className={`${styles.container} ${styles.storyInner}`}>
            <div className={styles.storyCopy}>
              <p className={styles.label}>The idea behind ambient media</p>
              <h2 id="story-title">A small detour on the way home.</h2>
              <p>
                Imagine ducking into a café while the rain passes. A line on the screen makes
                you think of warm bread and the people waiting at home. The bakery is
                around the corner, so you take the long way back.
              </p>
              <p>
                That’s what ambient media can do. It gives the setting a role in the ad.
                For a marketer, the venue and the time of day become part of the brief.
              </p>
            </div>
            <figure className={styles.storyFigure}>
              <Image
                src="/brand/warm-bread.webp"
                alt="A baker hands a loaf wrapped in brown paper to a customer in a rain-damp jacket."
                width={1100}
                height={825}
                sizes="(max-width: 760px) calc(100vw - 40px), 42vw"
              />
            </figure>
          </div>
        </section>

        <section id="advertisers" className={styles.planning} aria-labelledby="planning-title">
          <div className={styles.container}>
            <div className={styles.planningIntro}>
              <div>
                <p className={styles.label}>For brand teams and media planners</p>
                <h2 id="planning-title">Start with the moment you want to reach.</h2>
              </div>
              <p>
                Bring a launch, event or reason to visit. We’ll talk through where it
                could show up, when it would make sense, and what someone can do next.
              </p>
            </div>
            <dl className={styles.planningPrompts}>
              <div><dt>Where are they?</dt><dd>Choose a neighbourhood and the kinds of venues your audience already visits.</dd></div>
              <div><dt>What are they doing?</dt><dd>Think about the pause before coffee or the last stop on the way home.</dd></div>
              <div><dt>What happens next?</dt><dd>Give them a nearby place to go, something to try or a reason to come back.</dd></div>
            </dl>
          </div>
        </section>

        <section id="coming-soon" className={styles.launch} aria-labelledby="launch-title">
          <div className={`${styles.container} ${styles.launchInner}`}>
            <div>
              <p className={styles.label}>Coming soon · Bengaluru</p>
              <h2 id="launch-title">Bring one campaign.</h2>
              <p>We’re preparing our first pilot. Tell us who you want to reach and where it matters. We’ll discuss what could fit.</p>
            </div>
            <div className={styles.launchActions}>
              <a className={styles.button} href={campaignEmail}>
                Share your brief <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.email} href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${styles.container} ${styles.footer}`}>
        <p>String Theory Ads is a product of <a href={SITES.studio.baseUrl}>Rarestar Studio</a>.</p>
        <div>
          <a id="venues" href={venueEmail}>Talk about hosting a screen</a>
          <a href={`${SITES.studio.baseUrl}/privacy`}>Privacy</a>
        </div>
      </footer>
    </div>
  );
}
