import Link from "next/link";
import SocialIcons from "./SocialIcons";
import { defaultOgImage } from "@/data/site";

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <p>
        <img src={defaultOgImage.url} width="32" height="32" alt="Matthew Osborn" loading="lazy" />
        <span>
          Made with <span className="heart">❤️</span> by <Link href="/about">Matthew Osborn</Link>{" "}
          &copy; {new Date().getFullYear()}
        </span>
      </p>
      <div className="social-links">
        <SocialIcons />
      </div>
    </footer>
  );
}
