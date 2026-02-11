import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; 
import { useToast } from "@/hooks/use-toast"; 
import { useState, useEffect } from "react"; 
import "./cart.css"

const Cart = () => {
   const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart, isLoading } = useCart();
  
  const navigate = useNavigate();
  const { toast } = useToast(); 

  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  const pageTitle = "BookNet - Cart"
  
 
  useEffect(() => {
    
    fetch("http://localhost:4000/api/session", {
        method: "GET",
        headers: {
            
            'Access-Control-Allow-Origin': 'http://localhost:8080', 
            'Access-Control-Allow-Credentials': 'true',
            'Content-Type': 'application/json'
        },
        credentials: "include"
    })
    .then(res => res.json())
    .then(data => {
        setIsLoggedIn(data.loggedIn);
    })
    .catch(() => setIsLoggedIn(false));
  }, []);

  useEffect(() => {
    document.title = pageTitle;
  })

  
  const handleProceedToCheckout = () => {
      if (isLoggedIn) {
         
          navigate("/checkout");
      } else {
         
          toast({
              title: "Login Required",
              description: "Please log in to proceed to checkout. Your cart items are saved!",
              variant: "destructive", 
              action: (
                  <Button 
                      onClick={() => navigate("/login")}
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                      Go to Login
                  </Button>
              ),
            
              duration: 5000 
          });
      }
  };


  if (cartItems.length === 0) {
    return (
      <main className="mainBody">
      <div className="min-h-screen bg-background  ">
        <Header />
        <main className="w-full px-6 py-16">
          <div className="text-center ">
            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">Add some books to get started!</p>
            <Link to="/">
              <Button size="lg">Continue Shopping</Button>
            </Link>
          </div>
        </main>
      </div>
      </main>
    );
  }


  const handleClearCart = () => {
    
    clearCart();
   
    toast({
        title: "Cart Cleared",
        description: "All items have been removed from your cart.",
    });
  };

  if (isLoading) {
    return (
      <main className="mainBody">
        <div className="min-h-screen bg-background">
          <Header />
          <main className="w-full px-6 py-16 text-center">
            <h1 className="text-3xl font-bold text-foreground">Loading Your Cart...</h1>
          </main>
        </div>
      </main>
    );
  };

  return (
    <main className="mainBody">
    <div className="min-h-screen bg-background  ">
      <Header />
      <main className="container mx-auto px-4 py-8">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">Shopping Cart</h1>
          <Button variant="outline" onClick={handleClearCart}>
            Clear Cart
          </Button>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="w-full">
                <CardContent className="p-4 grid grid-cols-[80px_1fr_auto] gap-4 items-center">
                  <Link to={`/book/${item.id}`} className="block">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-20 object-cover rounded-md"
                    />
                  </Link>
                  <div className="flex flex-col">
                    <Link to={`/book/${item.id}`} className="font-semibold text-lg hover:text-primary transition-colors line-clamp-1">
                      {item.title}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.author}</p>
                    <p className="text-base font-bold text-primary mt-1">
                      ₹{item.salePrice || item.price}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => removeFromCart(item.id)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-2 mt-4">
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-6 text-center font-medium">{item.quantity}</span>
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>₹50</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-foreground font-bold text-lg">
                    <span>Total</span>
                    <span>₹{cartTotal + 50}</span>
                  </div>
                </div>
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleProceedToCheckout} // 👈 Call the handler
                >
                  Proceed to Checkout
                </Button>
                <Link to="/">
                  <Button variant="ghost" className="w-full mt-2">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
    </main>
  );
};

export default Cart;