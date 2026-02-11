import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/context/CartContext";

interface ComboCardProps {
  combo: {
    id: number;
    title: string;
    description: string;
    image: string;
    price: number;
  };
}

export function ComboCard({ combo }: ComboCardProps) {
  const { toast } = useToast();
  const {addToCart} = useCart();

  const handleAddToCart = () => {
    addToCart(combo);
    toast({
      title: "Added to cart!",
      description: `${combo.title} has been added to your cart.`,
    });
  };
  

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary/10 to-secondary/10">
      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className="relative overflow-hidden rounded-lg">
          <img 
            src={combo.image} 
            alt={combo.title}
            className="w-full h-full object-cover min-h-[200px]"
          />
        </div>
        <CardContent className="p-0 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-3">
            <Tag className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase">Special Offer</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-3">{combo.title}</h2>
          <p className="text-muted-foreground mb-4">{combo.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-primary">₹{combo.price}</span>
            <Button size="lg" onClick={handleAddToCart}>
              Add Bundle to Cart
            </Button>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
