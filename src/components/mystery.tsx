import { Header } from "@/components/Header";
import { useEffect } from "react";
import { booksOnSale, newArrivals, bestsellers, combos } from "@/data/books";
import { BookCard } from "@/components/BookCard";


const Mystery = () => {
  const allBooks = [...booksOnSale, ...newArrivals, ...bestsellers];
  const mysteryBooks = allBooks.filter((b) => b.category === "Mystery");

  const pageTitle = "BookNet - Mystery Books"
  
  useEffect(() => {
    document.title = pageTitle;
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-foreground mb-6">Mystery</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mysteryBooks.map((book) => (
            <BookCard key={book.id} book={book} onSale={!!book.salePrice} />
          ))}
        </div>
      </main>
    </div>
  )
};
export default Mystery