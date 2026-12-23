import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  path: "/talks",
  title: "Talks",
  description:
    "Talks and slide decks by Matthew Osborn on NuGet, RequireJS, Knockout, HTML5, CSS, LESS, and 3D printing.",
});

const talks = [
  {
    href: "https://speakerdeck.com/osbornm/nuget-add-reference-awesome",
    image: "/img/talks/nuget.jpg",
    title: "NuGet, Add Reference, Awesome",
    description: "A beginners guide to the Microsoft package management system, NuGet.",
  },
  {
    href: "https://speakerdeck.com/osbornm/playr",
    image: "/img/talks/playr.jpg",
    title: "Playr",
    description: "A project overview for an open source, team room friendly, music player.",
  },
  {
    href: "https://speakerdeck.com/osbornm/amd-with-requirejs",
    image: "/img/talks/requirejs.jpg",
    title: "AMD with RequireJS",
    description: "An introduction to Asynchronous Module Definition with the RequireJS framework.",
  },
  {
    href: "https://speakerdeck.com/osbornm/practical-knockout",
    image: "/img/talks/practical-knockout.jpg",
    title: "Practical Knockout",
    description: "A guide to using KnockoutJS as your MVVM framework.",
  },
  {
    href: "https://speakerdeck.com/osbornm/practical-html-5",
    image: "/img/talks/practical-html5.jpg",
    title: "Practical HTML5",
    description: "An introduction to using HTML5 to solve practical everyday problems.",
  },
  {
    href: "https://speakerdeck.com/osbornm/css-less-and-the-new-ui",
    image: "/img/talks/css-less-new-ui.jpg",
    title: "CSS, LESS, & The New UI",
    description:
      "A course on core CSS concepts and an overview of how LESS can and should be used.",
  },
  {
    href: "https://speakerdeck.com/osbornm/3d-printing-introduction",
    image: "/img/talks/3d-printing.jpg",
    title: "3D Printing",
    description: "A beginners guide to 3D printing, given by a beginner.",
  },
];

export default function Page() {
  return (
    <main className="wrap page">
      <h1 className="page-title">
        Talks<span>.</span>
      </h1>
      <div className="divided-list">
        {talks.map(({ href, image, title, description }) => (
          <a key={href} className="list-link" href={href}>
            <img src={image} alt="" />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="sr-only">View the slides</span>
            </div>
            <ArrowUpRightIcon />
          </a>
        ))}
      </div>
    </main>
  );
}
