import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";

interface BookCardProps {
  book: {
    id: number;
    title: string;
    author: string;
    image: string;
    price?: number;
    salePrice?: number;
    originalPrice?: number;
    category: string;
  };
  onSale?: boolean;
}

export function BookCard({ book, onSale }: BookCardProps) {
  const { toast } = useToast();
  const {addToCart} = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(book);
    toast({
      title: "Added to cart!",
      description: `${book.title} has been added to your cart.`,
    });
  };
  
  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative overflow-hidden aspect-[2/3] cursor-pointer"
      onClick={() => navigate(`/book/${book.id}`)}>
        <img 
          src={book.image} 
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {onSale && (
          <div className="absolute top-2 right-2 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-semibold">
            Sale
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-foreground line-clamp-3 mb-1"  onClick={() => navigate(`/book/${book.id}`)} >
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{book.author}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {onSale ? (
              <>
                <span className="text-lg font-bold text-primary">₹{book.salePrice}</span>
                <span className="text-sm text-muted-foreground line-through">₹{book.originalPrice}</span>
              </>
            ) : (
              <span className="text-lg font-bold text-primary">₹{book.price}</span>
            )}
          </div>
          <Button 
            size="icon" 
            variant="secondary"
            onClick={handleAddToCart}
            className="hover:scale-110 transition-transform"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
