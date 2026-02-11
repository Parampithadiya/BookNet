import { Header } from "@/components/Header";
import { booksOnSale, newArrivals, bestsellers, combos } from "@/data/books";
import { BookCard } from "@/components/BookCard";
import { useEffect } from "react";


const Romance = () => {
  const allBooks = [...booksOnSale, ...newArrivals, ...bestsellers];
  const romanceBooks = allBooks.filter((b) => b.category === "Romance");

  const pageTitle = "BookNet - Romance Books"
  
  useEffect(() => {
    document.title = pageTitle;
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-foreground mb-6">Romance</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {romanceBooks.map((book) => (
            <BookCard key={book.id} book={book} onSale={!!book.salePrice} />
          ))}
        </div>
      </main>
    </div>
  )
};
export default Romance