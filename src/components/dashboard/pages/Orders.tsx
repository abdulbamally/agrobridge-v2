import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  XCircle,
  Eye,
  MessageSquare
} from "lucide-react";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface OrdersProps {
  user: User;
}

interface Order {
  id: string;
  product: string;
  customer?: string;
  supplier?: string;
  amount: string;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
  deliveryDate?: string;
  paymentMethod: string;
  quantity: string;
  notes?: string;
}

// Mock orders based on user type
const getMockOrders = (accountType: string): Order[] => {
  if (accountType === "farmer") {
    return [
      {
        id: "ORD-F001",
        product: "Fresh Tomatoes",
        customer: "Lagos Market Store",
        amount: "₦15,000",
        status: "delivered",
        date: "2024-01-15",
        deliveryDate: "2024-01-18",
        paymentMethod: "Bank Transfer",
        quantity: "50kg",
        notes: "Customer requested early morning delivery"
      },
      {
        id: "ORD-F002",
        product: "Organic Maize",
        customer: "Abuja Food Processing",
        amount: "₦25,000",
        status: "shipped",
        date: "2024-01-20",
        deliveryDate: "2024-01-22",
        paymentMethod: "Online Payment",
        quantity: "100kg"
      },
      {
        id: "ORD-F003",
        product: "White Rice",
        customer: "Port Harcourt Distributors",
        amount: "₦30,000",
        status: "processing",
        date: "2024-01-22",
        paymentMethod: "Cash on Delivery",
        quantity: "75kg"
      }
    ];
  } else if (accountType === "customer") {
    return [
      {
        id: "ORD-C001",
        product: "Mixed Vegetables",
        supplier: "Green Valley Farms",
        amount: "₦8,500",
        status: "delivered",
        date: "2024-01-16",
        deliveryDate: "2024-01-18",
        paymentMethod: "Debit Card",
        quantity: "20kg"
      },
      {
        id: "ORD-C002",
        product: "Premium Rice",
        supplier: "Harvest Gold Co.",
        amount: "₦12,000",
        status: "shipped",
        date: "2024-01-21",
        deliveryDate: "2024-01-23",
        paymentMethod: "Bank Transfer",
        quantity: "25kg"
      },
      {
        id: "ORD-C003",
        product: "Fresh Fruits",
        supplier: "Orchard Farms Ltd",
        amount: "₦6,800",
        status: "confirmed",
        date: "2024-01-23",
        paymentMethod: "Online Payment",
        quantity: "15kg"
      }
    ];
  } else {
    return [
      {
        id: "ORD-G001",
        product: "Agricultural Equipment",
        customer: "Farm Solutions Inc",
        amount: "₦45,000",
        status: "processing",
        date: "2024-01-20",
        paymentMethod: "Invoice",
        quantity: "1 unit"
      },
      {
        id: "ORD-G002",
        product: "Fertilizer Bulk",
        customer: "AgriTech Solutions",
        amount: "₦18,000",
        status: "delivered",
        date: "2024-01-18",
        deliveryDate: "2024-01-20",
        paymentMethod: "Bank Transfer",
        quantity: "200kg"
      }
    ];
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "pending":
      return <Clock className="w-4 h-4 text-yellow-600" />;
    case "confirmed":
    case "processing":
      return <Package className="w-4 h-4 text-blue-600" />;
    case "shipped":
      return <Truck className="w-4 h-4 text-purple-600" />;
    case "delivered":
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "cancelled":
      return <XCircle className="w-4 h-4 text-red-600" />;
    default:
      return <Clock className="w-4 h-4 text-gray-600" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "secondary";
    case "confirmed":
    case "processing":
      return "default";
    case "shipped":
      return "secondary";
    case "delivered":
      return "default";
    case "cancelled":
      return "destructive";
    default:
      return "outline";
  }
};

export function Orders({ user }: OrdersProps) {
  const [orders] = useState<Order[]>(getMockOrders(user.accountType));
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const activeOrders = orders.filter(order => 
    ["pending", "confirmed", "processing", "shipped"].includes(order.status)
  );
  
  const completedOrders = orders.filter(order => 
    ["delivered", "cancelled"].includes(order.status)
  );

  const OrderCard = ({ order }: { order: Order }) => (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{order.id}</CardTitle>
            <CardDescription>{order.product}</CardDescription>
          </div>
          <Badge variant={getStatusColor(order.status) as any}>
            <div className="flex items-center gap-1">
              {getStatusIcon(order.status)}
              <span className="capitalize">{order.status}</span>
            </div>
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">
              {user.accountType === "farmer" ? "Customer" : 
               user.accountType === "customer" ? "Supplier" : "Client"}
            </p>
            <p className="font-medium">
              {order.customer || order.supplier || "N/A"}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Amount</p>
            <p className="font-bold text-primary">{order.amount}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Quantity</p>
            <p className="font-medium">{order.quantity}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Payment</p>
            <p className="font-medium">{order.paymentMethod}</p>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          <p>Order Date: {new Date(order.date).toLocaleDateString()}</p>
          {order.deliveryDate && (
            <p>Delivery Date: {new Date(order.deliveryDate).toLocaleDateString()}</p>
          )}
        </div>
        
        {order.notes && (
          <div className="text-sm">
            <p className="text-muted-foreground">Notes:</p>
            <p className="italic">{order.notes}</p>
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setSelectedOrder(order)}
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button variant="outline" size="sm">
            <MessageSquare className="w-4 h-4 mr-2" />
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">
          {user.accountType === "farmer" ? "Sales Orders" : 
           user.accountType === "customer" ? "Purchase Orders" : "Orders"}
        </h2>
        <p className="text-muted-foreground">
          Manage and track your {user.accountType === "farmer" ? "sales" : "orders"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-600" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-lg font-bold">
                  {orders.filter(o => o.status === "pending").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="text-lg font-bold">
                  {orders.filter(o => ["confirmed", "processing"].includes(o.status)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Shipped</p>
                <p className="text-lg font-bold">
                  {orders.filter(o => o.status === "shipped").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Delivered</p>
                <p className="text-lg font-bold">
                  {orders.filter(o => o.status === "delivered").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Tabs */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Orders ({activeOrders.length})</TabsTrigger>
          <TabsTrigger value="completed">Order History ({completedOrders.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          {activeOrders.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {activeOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No active orders found.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          {completedOrders.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {completedOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <CheckCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No completed orders found.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Order Details - {selectedOrder.id}</CardTitle>
                  <CardDescription>{selectedOrder.product}</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedOrder(null)}>
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant={getStatusColor(selectedOrder.status) as any}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(selectedOrder.status)}
                      <span className="capitalize">{selectedOrder.status}</span>
                    </div>
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Amount</p>
                  <p className="font-bold text-lg text-primary">{selectedOrder.amount}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Quantity</p>
                  <p className="font-medium">{selectedOrder.quantity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">{selectedOrder.paymentMethod}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">{new Date(selectedOrder.date).toLocaleDateString()}</p>
                </div>
                {selectedOrder.deliveryDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Delivery Date</p>
                    <p className="font-medium">{new Date(selectedOrder.deliveryDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>
              
              {selectedOrder.notes && (
                <div>
                  <p className="text-sm text-muted-foreground">Notes</p>
                  <p className="font-medium">{selectedOrder.notes}</p>
                </div>
              )}
              
              <div className="flex gap-2 pt-4">
                <Button>Track Order</Button>
                <Button variant="outline">Download Invoice</Button>
                <Button variant="outline">Contact {user.accountType === "farmer" ? "Customer" : "Supplier"}</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}