import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./components/login";
import Signup from "./components/signup";
import Cart from "./pages/Cart";
import { CartProvider } from "@/context/CartContext";
import Fiction from "./components/fiction";
import NonFiction from "./components/non-fic";
import Mystery from "./components/mystery";
import Romance from "./components/romance"
import SciFi from "./components/sci-fi";
import Biography from "./components/biography";
import Book from "./pages/book"
import Checkout from "./pages/checkout";
import OrderPlaced from "./pages/OrderPlaced";
import Orders from "./pages/orders";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <CartProvider>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/Fiction" element={<Fiction />}/>
          <Route path="/Non-Fiction" element={<NonFiction />}/>
          <Route path="/mystery" element={<Mystery />}/>
          <Route path="/romance" element={<Romance/>}/>
          <Route path="/sci-fi" element={<SciFi/>}/>
          <Route path="/biography" element={<Biography/>}/>
          <Route path="/book/:id" element={<Book />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-placed" element={<OrderPlaced />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
