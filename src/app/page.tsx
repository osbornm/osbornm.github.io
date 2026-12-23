import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  DocumentTextIcon,
  MicrophoneIcon,
} from "@heroicons/react/24/outline";
import SocialIcons from "@/components/SocialIcons";
import Terrain from "@/components/Terrain";
import styles from "./home.module.css";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/data/site";
import { pageMetadata, person, website } from "@/data/seo";

export const metadata = pageMetadata({
  path: "/",
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  profile: true,
});

const directory = [
  { title: "Books", href: "/books", description: "What I’m reading", Icon: BookOpenIcon },
  {
    title: "Talks",
    href: "/talks",
    description: "Presentations and slide decks",
    Icon: MicrophoneIcon,
  },
  { title: "Blog", href: "/blog", description: "Writing from the archive", Icon: DocumentTextIcon },
];

export default function Home() {
  return (
    <main className={styles.home}>
      <JsonLd data={{ "@graph": [website, person] }} />
      <section className={styles.hero}>
        <div className="wrap">
          <div className={styles.profile}>
            <p className="eyebrow">
              Co-founder at <a href="https://hyphen.ai">Hyphen AI</a>
            </p>
            <h1>
              Matthew <br />
              Osborn<span>.</span>
            </h1>
            <p className={styles.bio}>
              I build products and systems at <a href="https://hyphen.ai">Hyphen AI</a>. I’ve led
              engineering and product teams at{" "}
              <a href="https://pitchbook.com/profiles/company/52215-22">iStreamPlanet</a> (live
              streaming),{" "}
              <a href="https://www.forbes.com/sites/benkepes/2013/11/19/breaking-centurylink-acquires-tier-3/">
                Tier3
              </a>{" "}
              (cloud), <a href="https://conga.com">Conga</a> (document management), and{" "}
              <a href="https://palmetto.com">Palmetto</a> (renewable energy). Before that, I worked
              on ASP.NET at <a href="https://microsoft.com">Microsoft</a>.
            </p>
            <div className="social-links">
              <SocialIcons />
            </div>
          </div>
        </div>
        <Terrain />
      </section>
      <nav className={`wrap ${styles.directory}`} aria-label="On this site">
        {directory.map(({ title, href, description, Icon }) => (
          <Link href={href} key={title}>
            <Icon />
            <strong>{title}</strong>
            <span>{description}</span>
            <ArrowRightIcon />
          </Link>
        ))}
      </nav>
    </main>
  );
}
