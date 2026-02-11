// OrderPlaced.tsx (Complete File Update)

import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { CheckCircle, MapPin, ShoppingBag, Loader2, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { Header } from "@/components/Header"; // Ensure Header is imported
import { set } from "date-fns";
import { getRandomValues } from "crypto";
import { clear } from "console";

// Define the interfaces for clarity
interface Address {
    line1: string;
    city: string;
    state: string;
    zip: string;
    id: string; 
}

interface CartItem {
    id: number;
    title: string;
    image: string;
    price?: number;
    salePrice?: number;
    quantity: number;
}

interface OrderState {
    deliveryAddress: Address;
    orderItems: CartItem[];
    total: number;
    recipientName: string;
    orderId: string; 
    username: string;
}

interface LoggedInUser {
    username: string;
    firstname: string;
    lastname: string;
    email: string;
}

const OrderPlaced = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState<LoggedInUser | null>(null);
    const [orderSaved, setOrderSaved] = useState(false); 
    
    const { state } = location as { state: OrderState }; 
    const { clearCart } = useCart();
    
   
    const deliveryAddress = state?.deliveryAddress;
    const orderItems = state?.orderItems || [];
    const grandTotal = state?.total || 0;
    const orderId = state?.orderId;
    const username = state?.username;
    let recipientName = state?.recipientName;

    const shippingCost = 50.00;
    const subtotal = grandTotal - shippingCost;

    
    useEffect(() => {
        
        document.title = "BookNet - Order Placed";
        
       if (deliveryAddress && orderId && username && !orderSaved) {
            
            // Define the order saving logic inside the effect to capture current state
            const saveOrderAndClearCart = async () => {

                let currentUser: LoggedInUser | null = null;

                try{
                    const sessionResponse = await fetch("http://localhost:4000/api/session", {
                        method: "GET",
                        credentials: "include"
                    })
                    if(sessionResponse.ok){
                        const data =  await sessionResponse.json();
                        currentUser = data.user;
                        setUser(currentUser);
                    }
                    
                    }catch(error){
                        console.error("Error fetching user session:", error);
                    }

                const effectiveRecipientName = state?.recipientName || (currentUser ? `${currentUser.firstname} ${currentUser.lastname}` : "Valued Customer");
                recipientName = effectiveRecipientName;

                const orderData = {
                    orderId,
                    username,
                    // Only store the required address fields
                    deliveryAddress: {
                        line1: deliveryAddress.line1,
                        city: deliveryAddress.city,
                        state: deliveryAddress.state,
                        zip: deliveryAddress.zip
                    },
                    orderItems: orderItems.map(item => ({
                        id: item.id,
                        title: item.title,
                        quantity: item.quantity,
                        price: item.salePrice || item.price || 0,
                    })),
                    total: grandTotal,
                    recipientName : effectiveRecipientName,
                };
        
                try {
                    await fetch("http://localhost:4000/api/orders", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify(orderData),
                    });
                    
                    
                    setOrderSaved(true); 
                    // 2. Clear the cart only after saving
                    clearCart(); 

                } catch (error) {
                    console.error("Error saving order record:", error);
                    // You might want to handle rollback or error state here
                }
            };

            saveOrderAndClearCart();

        } else if (!deliveryAddress || !orderId || !username) {
           
            navigate("/", { replace: true });
        }
        
    }, [deliveryAddress, orderId, username, clearCart, navigate, orderSaved]);

    // Determine the effective recipient nam
    const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toDateString();


    if (!deliveryAddress) {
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
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <CheckCircle className="h-20 w-20 mx-auto text-green-500 mb-4" />
                    <h1 className="text-4xl font-extrabold text-foreground mb-3">Your Order Placed Successfully!</h1>
                    <p className="text-lg text-muted-foreground">  Your order #{orderId} has been confirmed and will be shipped soon. <br />Thank you for your purchase. Your order details are below.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    
                    
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-primary"/>
                                Delivery Address
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {/* MODIFIED: Displays user's First Name and Last Name */}
                            <p className="font-semibold text-lg">{recipientName}</p>
                            <p className="text-muted-foreground mt-1">
                                {deliveryAddress.line1}, {deliveryAddress.city}, {deliveryAddress.state} - {deliveryAddress.zip}
                            </p>
                            <div className="mt-4 pt-4 border-t">
                                <p className="text-sm font-medium">Estimated Delivery:</p>
                                <p className="text-primary font-bold">{estimatedDelivery}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* --- Order Receipt/Summary Card (Cart Details) --- */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl flex items-center gap-2">
                                <ShoppingBag className="h-5 w-5 text-primary"/>
                                Order Summary ({orderItems.length} {orderItems.length === 1 ? 'Item' : 'Items'})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                             {/* ADDED: Detailed Item List, matching checkout.tsx */}
                             <div className="space-y-4 border-b pb-4 mb-4 max-h-60 overflow-y-auto">
                                {orderItems.map((item) => (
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
                            
                            {/* Financial Totals */}
                            <div className="space-y-3">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Shipping</span>
                                    <span>₹{shippingCost.toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between text-foreground font-bold text-lg">
                                    <span>Grand Total</span>
                                    <span>₹{grandTotal.toFixed(2)}</span>
                                </div>
                            </div>
                            <Button className="w-full mt-4" onClick={() => navigate("/")}>
                                <Home className="mr-2 h-4 w-4" /> Go to Home
                            </Button>
                        </CardContent>
                    </Card>

                </div>
                
                
            </main>
        </div>
    );
};

export default OrderPlaced;