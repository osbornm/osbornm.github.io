export const SITE_URL = "https://osbornm.com";
export const SITE_NAME = "Matthew Osborn";
export const SITE_TITLE = "Matthew Osborn | Co-Founder of Hyphen AI";
export const SITE_DESCRIPTION =
  "Matthew Osborn is a co-founder of Hyphen AI and an engineering leader in Fargo, North Dakota. Previously at Microsoft, Palmetto, Conga, and iStreamPlanet.";

// Each year still has a permanent URL. Prefer the current shelf until the year rolls over.
export function shelfPath(year: number | "all") {
  return year === new Date().getFullYear() ? "/books" : `/books/${year}`;
}

export const profiles = {
  github: "https://github.com/osbornm",
  linkedin: "https://www.linkedin.com/in/osbornm/",
  speakerDeck: "https://speakerdeck.com/osbornm",
  stackOverflow: "https://stackoverflow.com/users/5235/matthew-m-osborn",
  x: "https://x.com/osbornm",
};

export const defaultOgImage = {
  url: "https://gravatar.com/avatar/da981fdeee4e1170b90334eac70652d6?size=512",
  width: 512,
  height: 512,
  alt: SITE_NAME,
};
