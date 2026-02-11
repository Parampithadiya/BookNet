import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, ShoppingBag , User, Menu, X, LogOut} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { categories } from "@/data/books";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast"; 


interface LoggedInUser {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
}


export function Header() {
  const { toast }= useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<LoggedInUser | null>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false); 
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const handleLogout = async () => {
    try {
        const response = await fetch("http://localhost:4000/api/logout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include" 
        });

        if (response.ok) {
            console.log("Logout successful");
            setIsLoggedIn(false);
            toast({
                title: `${user.username} Logged Out`,
                description: "You have been logged out successfully.",
                duration: 1500,
              });
            setUser(null);
            navigate("/");
        } else {
            console.error("Logout failed on server.");
        }
    } catch (error) {
        console.error("Error during logout:", error);
    }
  };

   const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents full form submission
    if (searchQuery.trim()) {
      // Navigate to the home page with the search query as a URL parameter
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      // If query is cleared, navigate back to the base path
      navigate(`/`);
    }
  };



  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  useEffect(() => {
    // Check login status on component mount
    fetch("http://localhost:4000/api/session", {
    method: "GET",
    headers: {
      'Access-Control-Allow-Origin': 'http://localhost:8080/',
      'Access-Control-Allow-Credentials' : 'true',
      'Content-Type': 'application/json'
    },
    credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        setIsLoggedIn(data.loggedIn);
         if (data.loggedIn) {
            setUser(data.user);
        } else {
            setUser(null);
        }
      })
      .catch(() => setIsLoggedIn(false));
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 w-full" >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link to="/">
              <h1 className="text-2xl font-bold text-primary cursor-pointer hover:opacity-80 transition-opacity">
                BookNet
              </h1>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              {categories.map((cat) => {
                const slug = cat.toLowerCase().replace(/\s+/g, "-");
                const to = `/${slug}`;
                const isActive = location.pathname === to || location.pathname.startsWith(to + "/");
                return (
                  <Link
                    key={cat}
                    to={to}
                    className={`text-sm font-medium transition-colors ${isActive ? "text-foreground font-bold underline" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
           <form onSubmit={handleSearch} className="hidden sm:flex items-center relative w-64">
              <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full"
              /> 
            </form>

            {!mobileSearchOpen && ( 
              <Button 
                  variant="ghost" 
                  size="icon" 
                  className="sm:hidden" 
                  onClick={() => setMobileSearchOpen(true)} // Set to true to open the bar
              >
                  <Search className="h-5 w-5" />
              </Button>
            )}
            
            {mobileSearchOpen && (
                <div className="sm:hidden py-3 border-t">
                    <form onSubmit={handleSearch} className="flex items-center relative w-full">
                        <Search className="absolute left-3 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search books..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 w-full"
                            autoFocus
                        /> 
                        <Button type="button" className="sm:hidden" variant="ghost" onClick={() => { setMobileSearchOpen(false); setSearchQuery(''); }} size="icon">
                          <X className="h-5 w-5" />
                        </Button>
                    </form>
                </div>
            )}

            <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
             {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
            </Button>
            </Link>
            {isLoggedIn && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="font-semibold rounded-full">
                    {getInitials(user.firstname, user.lastname)}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80 bg-background border shadow-lg z-50" align="end">
                  <div className="flex items-start justify-between p-4">
                    <div className="flex items-start gap-4">
                      <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-2xl font-semibold">
                        {getInitials(user.firstname, user.lastname)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-lg">
                          {user.firstname} {user.lastname}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {user.email}
                        </span>
                        <span className="text-sm text-muted-foreground mt-1">
                          {user.username}
                        </span>
                      </div>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem onClick={() => navigate('/orders')} className="cursor-pointer">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    <span>My Orders</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ):(
              <Button size="lg" onClick={() => navigate(`/login`)}>
                Log In
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden font-semibold"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-primary cursor-pointer hover:opacity-80 transition-opacity">
                Categories
              </h2>
              {categories.map((cat) => {
                const slug = cat.toLowerCase().replace(/\s+/g, "-");
                const to = `/${slug}`;
                const isActive = location.pathname === to || location.pathname.startsWith(to + "/");
                return (
                  <Link
                    key={cat}
                    to={to}
                    className={`text-sm font-medium transition-colors ${isActive ? "text-foreground font-bold underline" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
