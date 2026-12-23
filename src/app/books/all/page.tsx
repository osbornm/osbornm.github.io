import Bookshelf from "@/data/bookService";
import BooksShell from "@/components/books/BooksShell";
import { pageMetadata } from "@/data/seo";

export const metadata = pageMetadata({
  path: "/books/all",
  title: "All books",
  description:
    "Browse Matthew Osborn’s complete bookshelf by year and category, with cover art and synopses for each title.",
});

export default async function AllBooksPage() {
  const books = await Bookshelf.getAllWithOpenLibrary();
  const years = Bookshelf.getYearList();

  return <BooksShell books={books} years={years} />;
}
