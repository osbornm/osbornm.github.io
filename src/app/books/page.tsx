import Bookshelf from "@/data/bookService";
import BooksShell from "@/components/books/BooksShell";
import { pageMetadata } from "@/data/seo";

const year = new Date().getFullYear();
export const metadata = pageMetadata({
  path: "/books",
  title: `Books I'm reading in ${year}`,
  description: `Matthew Osborn’s ${year} reading list with fiction, nonfiction, audiobook covers, and synopses.`,
});

export default async function CurrentBooksPage() {
  const books = await Bookshelf.getCurrentYearWithOpenLibrary();
  const years = Bookshelf.getYearList();

  return <BooksShell books={books} year={year} years={years} />;
}
