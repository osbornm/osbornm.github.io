import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon } from "@heroicons/react/24/outline";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, person, website } from "@/data/seo";
import { defaultOgImage, profiles, SITE_NAME } from "@/data/site";
import styles from "./about.module.css";

const title = "About Matthew Osborn | Co-Founder of Hyphen AI";
const description =
  "Matthew Osborn is a software engineer in Fargo, North Dakota, and a co-founder of Hyphen AI. At Microsoft, he worked on ASP.NET and NuGet.";
export const metadata = pageMetadata({ path: "/about", title, description, profile: true });

const work = [
  {
    company: "Hyphen AI",
    role: "Co-founder",
    detail: (
      <>
        At <a href="https://hyphen.ai">Hyphen AI</a>, I work on how developers deploy applications,
        monitor them, and decide what to do when something breaks.
      </>
    ),
  },
  {
    company: "Palmetto",
    role: "Principal Software Engineer",
    detail: (
      <>
        I designed and built software and processes for LightReach, Palmetto’s residential solar
        financing platform.
      </>
    ),
  },
  {
    company: "iStreamPlanet",
    role: "Principal Software Development Engineer",
    detail: (
      <>
        I worked on the tools teams use to manage live video streams. We built Pebble, an open
        source React design system, to bring those tools together.
      </>
    ),
  },
  {
    company: "Conga",
    role: "UI/UX Manager",
    detail: (
      <>
        My team designed a shared set of components so{" "}
        <Link href="/blog/post/2017-07-05-Joining-Conga">Conga’s products</Link> would work the same
        way in Salesforce Lightning and React.
      </>
    ),
  },
  {
    company: "Concur",
    role: "Senior Software Developer",
    detail: (
      <>
        I helped write interface guidelines and built React components so teams could put those
        guidelines to work.
      </>
    ),
  },
  {
    company: "Tier 3 & CenturyLink Cloud",
    role: "Lead Software Developer",
    detail: (
      <>
        I created Cyclops, an open source library of interface patterns for CenturyLink Cloud, and
        Atlas, its companion library for business logic.
      </>
    ),
  },
  {
    company: "Microsoft",
    role: "Software Development Engineer",
    detail: (
      <>
        I contributed to ASP.NET, MVC, and the first HTML version of the Azure portal. I also worked
        on the first release of NuGet, its package gallery, and its{" "}
        <Link href="/blog/post/2011-05-11-introducing-nuget-docs">documentation site</Link>.
      </>
    ),
  },
];

export default function About() {
  return (
    <main className="wrap page">
      <JsonLd
        data={{
          "@type": "ProfilePage",
          name: title,
          url: person.url,
          description,
          isPartOf: { "@id": website["@id"] },
          mainEntity: person,
        }}
      />
      <header className={styles.intro}>
        <div>
          <p className="eyebrow">About</p>
          <h1 className="page-title">
            {SITE_NAME}
            <span>.</span>
          </h1>
          <p className="page-lead">
            I’m a software engineer and co-founder of <a href="https://hyphen.ai">Hyphen AI</a>.
            I build tools that help developers ship software and keep it running.
          </p>
          <p className="page-lead">
            My first job at Microsoft was testing ASP.NET. I started a podcast about testing with
            the engineer across the hall, then{" "}
            <Link href="/blog/post/2011-02-23-joing-the-dark-side">switched to development</Link>. I
            still care about the little things that make software a pleasure to use.
          </p>
          <div className={styles.links}>
            <a href={profiles.github} rel="me" className="text-link">
              GitHub <ArrowUpRightIcon />
            </a>
            <a href={profiles.linkedin} rel="me" className="text-link">
              LinkedIn <ArrowUpRightIcon />
            </a>
            <a href={profiles.speakerDeck} rel="me" className="text-link">
              Speaker Deck <ArrowUpRightIcon />
            </a>
          </div>
        </div>
        <figure className={styles.portrait}>
          <img
            src={defaultOgImage.url}
            width={512}
            height={512}
            alt="Matthew Osborn speaking on stage"
          />
          <figcaption>
            <MapPinIcon /> Fargo, North Dakota
          </figcaption>
        </figure>
      </header>
      <section className={styles.section}>
        <h2 className="subheading">Selected work</h2>
        <ol className={styles.work}>
          {work.map(({ company, role, detail }) => (
            <li key={company}>
              <div>
                <h3>{company}</h3>
                <p className={styles.role}>{role}</p>
              </div>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.section}>
        <h2 className="subheading">Talks &amp; interviews</h2>
        <div className={styles.prose}>
          <p>
            I’ve spoken about{" "}
            <Link href="/blog/post/2011-09-15-asp-net-4-5-loves-html5-css3-amp-javascript">
              ASP.NET at Microsoft Build
            </Link>{" "}
            and{" "}
            <Link href="/blog/post/2013-01-31-alm-summit-3-practical-html5">
              HTML5 at the ALM Summit
            </Link>
            . Some of my favorite presentations have been over lunch with coworkers.
          </p>
          <p>
            Federico Silva Armas and I co-hosted{" "}
            <Link href="/blog/post/2010-05-17-a-year-of-coding-qa">Coding QA</Link>. In one
            interview, we talked with James Bach about{" "}
            <a href="https://developsense.com/blog/2010/03/coding-qa-podcast-on-exploratory-testing">
              exploratory testing
            </a>{" "}
            and how to describe what you learn while looking for bugs.
          </p>
          <Link href="/talks" className="text-link">
            Talks and slide decks <ArrowRightIcon />
          </Link>
        </div>
      </section>
      <section id="spelling" className={styles.section}>
        <h2 className="subheading">A note on spelling</h2>
        <p className={styles.prose}>
          If you searched for Matthew Osborne or Matt Osborne, you’re in the right place.
          I spell my last name <strong>Osborn</strong>, without the final <em>e</em>.
        </p>
      </section>
    </main>
  );
}
