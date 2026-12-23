import { pageMetadata } from "./seo";

export function archiveMetadata(page: number) {
  const suffix = page === 1 ? "" : ` · Page ${page}`;
  return pageMetadata({
    path: page === 1 ? "/blog" : `/blog/${page}`,
    title: `Blog archive${suffix}`,
    description: `Matthew Osborn’s writing on software development, design, distributed teams, and personal projects.${page === 1 ? "" : ` Page ${page} of the archive.`}`,
  });
}
