import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, MapPin, Package, ShoppingBag, DollarSign, Clock, Loader2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import "./orders.css";

// --- Interfaces (Should match orders.json structure) ---
interface OrderAddress {
    line1: string;
    city: string;
    state: string;
    zip: string;
}

interface OrderItem {
    id: number;
    title: string;
    quantity: number;
    price: number;
}

interface Order {
    orderId: string;
    username: string;
    deliveryAddress: OrderAddress;
    orderItems: OrderItem[];
    total: number;
    recipientName: string;
}

const Orders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        document.title = "BookNet - Your Orders";
        
        const fetchOrders = async () => {
            try {
                const response = await fetch("http://localhost:4000/api/orders", {
                    method: "GET",
                    credentials: "include",
                });

                if (response.status === 401) {
                    navigate("/login", { state: { from: "/orders" } });
                    return;
                }

                if (!response.ok) {
                    throw new Error("Failed to fetch orders.");
                }

                const data = await response.json();
                setOrders(data.orders || []);

            } catch (err) {
                console.error(err);
                setError("Could not load your order history. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, [navigate]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background ">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <div className="errorContainer">
                    <h1 className="text-3xl text-center font-bold text-destructive mt-8">Error</h1>
                    <p className="text-center text-muted-foreground ">{error}</p>
                </div>
            </div>
        );
    }
    
    if (orders.length === 0) {
        return (
            <div className="min-h-screen bg-background noOrdersDiv">
                <Header />
                <div className="mainDiv noOrdersDiv">
                    <Package className="h-20 w-20 mx-auto text-muted-foreground mb-6 mt-16" />
                    <h1 className="text-3xl text-center font-bold text-foreground mb-4">No Orders Found</h1>
                    <p className="text-muted-foreground text-center mb-8">It looks like you haven't placed any orders yet.</p>
                    <Button className="startshopping" onClick={() => navigate("/")}>Start Shopping</Button>
                </div>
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
                        onClick={() => navigate("/")}
                        className="text-lg font-semibold text-primary hover:text-primary/80 p-0 h-auto"
                    >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Back to Home
                    </Button>
                </div>
                <h1 className="text-4xl font-extrabold text-foreground mb-10">Your Orders ({orders.length})</h1>

                <div className="space-y-6 max-w-4xl mx-auto">
                    {orders.map((order, index) => (
                        <Card key={order.orderId} className="shadow-lg">
                            <CardHeader className="bg-muted/30 p-4 border-b">
                                <div className="flex justify-between items-center">
                                    <div className="flex flex-col">
                                        <p className="text-xs text-muted-foreground">ORDER ID</p>
                                        <p className="font-semibold text-lg">{order.orderId}</p>
                                    </div>
                                    <div className="flex flex-col text-right">
                                        <p className="text-xs text-muted-foreground">ORDER TOTAL</p>
                                        <p className="font-bold text-xl text-primary">₹{order.total.toFixed(2)}</p>
                                    </div>
                                </div>
                            </CardHeader>

                            <Collapsible>
                                <CardContent className="p-4">
                               
                                    <div className="flex justify-between items-center mb-3">
                                        <p className="text-sm font-medium flex items-center gap-1">
                                            <ShoppingBag className="h-4 w-4 text-primary" />
                                            {order.orderItems.length} {order.orderItems.length === 1 ? 'Item' : 'Items'}
                                        </p>
                                        <CollapsibleTrigger asChild>
                                            <Button variant="link" size="sm" className="space-x-1 p-0 h-auto">
                                                <span>View Details</span>
                                                <ArrowDown className="h-4 w-4 collapsible-icon" />
                                            </Button>
                                        </CollapsibleTrigger>
                                    </div>
                                    
                               
                                    <div className="text-sm text-muted-foreground mb-4">
                                        <p className="font-semibold text-foreground">Delivered to: {order.recipientName}</p>
                                        <p className="add">{order.deliveryAddress.line1}, <br />
                                            {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.zip}</p>
                                    </div>
                                </CardContent>

                               
                                <CollapsibleContent>
                                    <Separator className="mb-4" />
                                    <div className="p-4 pt-0 space-y-4">
                                        <h3 className="text-lg font-semibold border-b pb-2">Items Ordered</h3>
                                        {order.orderItems.map(item => (
                                            <div key={item.id} className="flex justify-between text-sm">
                                                <span className="font-medium">{item.title}</span>
                                                <span className="text-muted-foreground">Qty: {item.quantity}</span>
                                                <span className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}

                                        <h3 className="text-lg font-semibold border-b pb-2 pt-4">Final Summary</h3>
                                        <div className="space-y-1 text-sm">
                                            <div className="flex justify-between"><span>Subtotal:</span><span>₹{(order.total - 50).toFixed(2)}</span></div>
                                            <div className="flex justify-between"><span>Shipping:</span><span>₹50.00</span></div>
                                            <div className="flex justify-between font-bold text-base border-t pt-2"><span>Total Paid:</span><span>₹{order.total.toFixed(2)}</span></div>
                                        </div>
                                    </div>
                                </CollapsibleContent>
                            </Collapsible>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Orders;