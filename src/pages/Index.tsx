import { Header } from "@/components/Header";
import { BookCard } from "@/components/BookCard";
import { ComboCard } from "@/components/ComboCard";
import { booksOnSale, newArrivals, bestsellers, combos } from "@/data/books";
import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";

interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  price?: number;
  salePrice?: number;
  originalPrice?: number;
  category: string;
}

const allBooks = [
  ...booksOnSale.map(book => ({...book, onSale: true})),
  ...newArrivals.map(book => ({...book, onSale: false})),
  ...bestsellers.map(book => ({...book, onSale: false}))
];

const Index = () => {
  const pageTitle = "BookNet - Your Online Bookstore in India"
  const location = useLocation();
  
   const searchQuery = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('search') || '';
  }, [location.search]);

  const filteredBooks = useMemo(() => {
    if (!searchQuery) return [];

    const query = searchQuery.toLowerCase();
    
    return allBooks.filter(book => 
      book.title.toLowerCase().includes(query) || 
      book.author.toLowerCase().includes(query)
    );
  }, [searchQuery]);


  useEffect(() => {
    document.title = pageTitle;
  })

  const isSearching = searchQuery.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {isSearching ? (
          // RENDER SEARCH RESULTS
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Search Results for "{searchQuery}" ({filteredBooks.length} found)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredBooks.length > 0 ? (
                filteredBooks.map((book) => (
                  // The book data already has the onSale flag from the combined array
                  <BookCard key={book.id} book={book} onSale={book.onSale} /> 
                ))
              ) : (
                <p className="text-lg text-muted-foreground">No books found matching your query. Please try different keywords.</p>
              )}
            </div>
          </section>
        ) : (
          // RENDER DEFAULT SECTIONS
          <>
            <section className="mb-12">
              <ComboCard combo={combos[0]} />
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">On Sale</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {booksOnSale.map((book) => (
                  <BookCard key={book.id} book={book} onSale />
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">New Arrivals</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {newArrivals.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">Bestsellers</h2>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {bestsellers.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t bg-muted/30 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">© 2025 BookNet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
