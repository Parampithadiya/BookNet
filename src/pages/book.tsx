import { useParams, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/context/CartContext";
import { booksOnSale, newArrivals, bestsellers } from "@/data/books";

const allBooks = [...booksOnSale, ...newArrivals, ...bestsellers];

const Book = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { addToCart } = useCart();
  
  const book = allBooks.find(b => b.id === Number(id));

  if (!book) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Book Not Found</h1>
            <Button onClick={() => navigate("/")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book);
    toast({
      title: "Added to cart!",
      description: `${book.title} has been added to your cart.`,
    });
  };

  const displayPrice = book.salePrice || book.price;
  const hasDiscount = !!book.salePrice;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Store
        </Button>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-[2/3] rounded-lg overflow-hidden">
            <img 
              src={book.image} 
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col">
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                {book.category}
              </span>
            </div>
            
            <h1 className="text-4xl font-bold text-foreground mb-2">{book.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">by {book.author}</p>
            
            <div className="flex items-center gap-3 mb-8">
              {hasDiscount ? (
                <>
                  <span className="text-3xl font-bold text-primary">₹{displayPrice}</span>
                  <span className="text-xl text-muted-foreground line-through">₹{book.originalPrice}</span>
                  <span className="px-3 py-1 bg-destructive text-destructive-foreground rounded-full text-sm font-semibold">
                    {Math.round(((book.originalPrice! - displayPrice) / book.originalPrice!) * 100)}% OFF
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold text-primary">₹{displayPrice}</span>
              )}
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-3">About this book</h2>
              <p className="text-muted-foreground leading-relaxed">
                Discover the captivating story of "{book.title}" by {book.author}. 
                This {book.category.toLowerCase()} masterpiece has captured the hearts of readers worldwide. 
                Immerse yourself in a world of compelling narratives and unforgettable characters.
                <br />
                <br />
                {book.description}
              </p>
            </div>

            <Button 
              size="lg" 
              onClick={handleAddToCart}
              className="w-full md:w-auto"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </main>

      <footer className="border-t bg-muted/30 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">© 2025 BookNet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Book;
