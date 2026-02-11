import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/context/CartContext";
import { Loader2, ArrowLeft } from "lucide-react"; 


interface Address {
    id: string;
    line1: string;
    city: string;
    state: string;
    zip: string;
}


const Checkout = () => {
    const pageTitle = "BookNet - Checkout";
    
    const [user, setUser] = useState<{ firstname: string, lastname: string, username: string } | null>(null);

    const navigate = useNavigate();

    const { cartItems, cartTotal, isLoading: isCartLoading } = useCart(); 
    const shippingCost = 50.00;
    const grandTotal = cartTotal + shippingCost;

    const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
    const [selectedAddressId, setSelectedAddressId] = useState<string>("")
    const [newAddress, setNewAddress] = useState({ line1: '', city: '', state: '', zip: '' });
    const [isAddingNew, setIsAddingNew] = useState(false);
    const [isAddressLoading, setIsAddressLoading] = useState(true);
    
    const [isSubmitting, setIsSubmitting] = useState(false); 

    useEffect(() => {
        //page title
        document.title = pageTitle;
        
        const fetchAddresses = async () => {
            try {
                const response = await fetch("http://localhost:4000/api/address", {
                    method: "GET",
                    credentials: "include",
                });
                
                if (response.status === 401) {
                    // Redirect to login if not authenticated
                    navigate("/login", { state: { from: "/checkout" } });
                    return;
                }

                const res = await fetch("http://localhost:4000/api/session", {
                    method: "GET",
                    credentials: "include"
                });

                const sessionData = await res.json();
                if (sessionData.loggedIn && sessionData.user) {
                    setUser({
                        firstname: sessionData.user.firstname,
                        lastname: sessionData.user.lastname,
                        username: sessionData.user.username
                    });
                }

                const data = await response.json();
                const fetchedAddresses: Address[] = data.addresses || [];
                setSavedAddresses(fetchedAddresses);

                // Set initial state: If no addresses, force 'Add New'
                if (fetchedAddresses.length === 0) {
                    setIsAddingNew(true);
                } else {
                    // Select the first one by default
                    setSelectedAddressId(fetchedAddresses[0].id);
                    setIsAddingNew(false);
                }

            } catch (error) {
                console.error("Error fetching addresses:", error);
            } finally {
                setIsAddressLoading(false);
            }
        };

        if (!isCartLoading && cartItems.length > 0) {
            fetchAddresses();
        } else if (!isCartLoading && cartItems.length === 0) {
            // Redirect if cart is empty after loading
             navigate("/cart", { replace: true });
        }
    }, [isCartLoading, cartItems.length, navigate]);


   
    const handleNewAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewAddress(prev => ({ ...prev, [name]: value }));
    };

    const isNewAddressValid = Object.values(newAddress).every(val => val.trim().length > 0);
    const isBuyNowEnabled = isSubmitting || (!isAddingNew && selectedAddressId) || (isAddingNew && isNewAddressValid);

    
   
    const handleBuyNow = async () => {
        let finalAddress: Address | undefined;
        let requiresAddressSave = false;

        if (isAddingNew) {
            if (!isNewAddressValid) {
                alert("Please fill out all address fields.");
                return;
            }
           
            requiresAddressSave = true;
            finalAddress = newAddress as Address; 
        } else {
            finalAddress = savedAddresses.find(a => a.id === selectedAddressId);
            if (!finalAddress) {
                alert("Please select a valid address.");
                return;
            }
        }
        
        setIsSubmitting(true);
        
        try {
          
            if (requiresAddressSave) {
                const saveResponse = await fetch("http://localhost:4000/api/address", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify(finalAddress)
                });

                const saveData = await saveResponse.json();
                if (!saveResponse.ok) {
                    alert(`Failed to save address: ${saveData.error || 'Server error'}`);
                    return;
                }
              
                finalAddress = saveData.address; 
            }

            const orderId = `OD-${Math.floor(100000 + Math.random() * 900000).toString().slice(0,6)}`;

            navigate("/order-placed", { 
                state: { 
                    deliveryAddress: finalAddress,
                    orderItems: cartItems,
                    total: grandTotal,
                    orderId: orderId,
                    username: user?.username || "Guest"
                } 
            });

        } catch (error) {
            console.error("Checkout failed:", error);
            alert("An error occurred during checkout. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isCartLoading || isAddressLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
      <div className="min-h-screen bg-background">
            <Header />
            <main className="container mx-auto px-4 py-8">
                 <div className="flex items-center justify-start mb-6">
                    <Button 
                        variant="ghost" 
                        onClick={() => navigate("/cart")}
                        className="text-lg font-semibold text-primary hover:text-primary/80 p-0 h-auto"
                    >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Back to Cart
                    </Button>
                </div>

                <h1 className="text-4xl font-extrabold text-foreground mb-8">Proceed to Checkout</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle>{isAddingNew ? "Add New Delivery Address" : "Select Delivery Address"}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {savedAddresses.length > 0 && (
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-lg font-semibold">Your Saved Addresses ({savedAddresses.length} / 3)</h3>
                                        {savedAddresses.length < 3 && (
                                            <Button variant="outline" onClick={() => {
                                                setIsAddingNew(p => !p);
                                                // When switching to 'Use Saved Address', ensure one is selected
                                                if(isAddingNew && savedAddresses.length > 0 && !selectedAddressId) {
                                                    setSelectedAddressId(savedAddresses[0].id);
                                                }
                                            }}>
                                                {isAddingNew ? "Use Saved Address" : "Add New Address"}
                                            </Button>
                                        )}
                                    </div>
                                )}
                                
                                {(!isAddingNew && savedAddresses.length > 0) ? (
                                    // --- Show Saved Addresses ---
                                    <RadioGroup
                                        value={selectedAddressId}
                                        onValueChange={setSelectedAddressId}
                                        className="space-y-4"
                                    >
                                        {savedAddresses.map((addr, index) => (
                                            <div key={addr.id} className="flex items-start space-x-3 border p-4 rounded-lg">
                                                <RadioGroupItem value={addr.id} id={`addr-${addr.id}`} className="mt-1" />
                                                <Label htmlFor={`addr-${addr.id}`} className="font-normal flex-grow cursor-pointer">
                                                    <span className="font-semibold">Address {index + 1}</span>
                                                    <p className="text-sm text-muted-foreground">{addr.line1}, {addr.city}, {addr.state} - {addr.zip}</p>
                                                </Label>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                ) : (
                                    // --- New Address Entry Form ---
                                    <div className="space-y-4">
                                        <Input
                                            name="line1"
                                            placeholder="Flat, House No., Building, Company"
                                            value={newAddress.line1}
                                            onChange={handleNewAddressChange}
                                            required
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input
                                                name="city"
                                                placeholder="City/District"
                                                value={newAddress.city}
                                                onChange={handleNewAddressChange}
                                                required
                                            />
                                            <Input
                                                name="state"
                                                placeholder="State/Province"
                                                value={newAddress.state}
                                                onChange={handleNewAddressChange}
                                                required
                                            />
                                        </div>
                                        <Input
                                            name="zip"
                                            placeholder="Pincode/Zip"
                                            value={newAddress.zip}
                                            onChange={handleNewAddressChange}
                                            required
                                        />
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* --- Payment Method (Placeholder) --- */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-muted-foreground">Cash On Delivery (COD) selected (Simulated)</div>
                            </CardContent>
                        </Card>
                    </div>
                    
                    {/* --- Order Summary and Buy Now Button --- */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <CardContent className="p-6">
                                <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
                                
                                 <div className="space-y-4 border-b pb-4 mb-4 max-h-60 overflow-y-auto">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="flex gap-3 items-start">
                                            {/* Small Book Image */}
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="w-10 h-16 object-cover rounded-sm flex-shrink-0"
                                            />
                                            
                                            {/* Title and Quantity */}
                                            <div className="flex-grow">
                                                <p className="text-sm font-medium line-clamp-2">{item.title}</p>
                                                <p className="text-xs text-muted-foreground mt-0.5">Qty: {item.quantity}</p>
                                            </div>
                                            
                                            {/* Price */}
                                            <span className="text-sm font-semibold text-right">
                                                ₹{((item.salePrice || item.price || 0) * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>


                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-muted-foreground"><span>Subtotal ({cartItems.length} items)</span><span>₹{cartTotal.toFixed(2)}</span></div>
                                    <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>₹{shippingCost.toFixed(2)}</span></div>
                                    <div className="border-t pt-3 flex justify-between text-foreground font-bold text-lg">
                                        <span>Total</span><span>₹{grandTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                                <Button
                                    className="w-full"
                                    size="lg"
                                    onClick={handleBuyNow}
                                    disabled={!isBuyNowEnabled || isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                                    ) : (
                                        "Buy Now"
                                    )}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Checkout;