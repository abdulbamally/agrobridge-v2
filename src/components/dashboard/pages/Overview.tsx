import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  Users,
  BarChart3,
  Activity
} from "lucide-react";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface OverviewProps {
  user: User;
}

// Mock data - replace with real API calls
const mockData = {
  farmer: {
    stats: [
      { title: "Active Products", value: "12", change: "+2", trend: "up", icon: Package },
      { title: "Orders This Month", value: "28", change: "+15%", trend: "up", icon: ShoppingCart },
      { title: "Revenue", value: "₦245,000", change: "+8.2%", trend: "up", icon: DollarSign },
      { title: "Pending Loans", value: "₦50,000", change: "-5%", trend: "down", icon: TrendingDown }
    ],
    marketTrends: [
      { crop: "Tomatoes", price: "₦800/kg", change: "+12%", trend: "up" },
      { crop: "Maize", price: "₦450/kg", change: "-3%", trend: "down" },
      { crop: "Rice", price: "₦1,200/kg", change: "+5%", trend: "up" }
    ],
    recentOrders: [
      { id: "ORD-001", customer: "Lagos Market", product: "Fresh Tomatoes", amount: "₦15,000", status: "completed" },
      { id: "ORD-002", customer: "Abuja Stores", product: "Maize", amount: "₦8,500", status: "pending" },
      { id: "ORD-003", customer: "Port Harcourt Depot", product: "Rice", amount: "₦25,000", status: "processing" }
    ]
  },
  customer: {
    stats: [
      { title: "Orders This Month", value: "8", change: "+3", trend: "up", icon: ShoppingCart },
      { title: "Total Spent", value: "₦45,000", change: "+12%", trend: "up", icon: DollarSign },
      { title: "Saved Products", value: "15", change: "+5", trend: "up", icon: Package },
      { title: "Active Suppliers", value: "6", change: "+2", trend: "up", icon: Users }
    ],
    marketTrends: [
      { crop: "Tomatoes", price: "₦800/kg", change: "+12%", trend: "up" },
      { crop: "Onions", price: "₦600/kg", change: "-5%", trend: "down" },
      { crop: "Pepper", price: "₦1,500/kg", change: "+8%", trend: "up" }
    ],
    recentOrders: [
      { id: "ORD-101", supplier: "Green Farms Ltd", product: "Fresh Vegetables", amount: "₦12,000", status: "delivered" },
      { id: "ORD-102", supplier: "Harvest Co.", product: "Rice Bundle", amount: "₦8,000", status: "in-transit" },
      { id: "ORD-103", supplier: "Farm Direct", product: "Fruits Mix", amount: "₦5,500", status: "pending" }
    ]
  },
  default: {
    stats: [
      { title: "Total Transactions", value: "45", change: "+12%", trend: "up", icon: Activity },
      { title: "Revenue", value: "₦180,000", change: "+8%", trend: "up", icon: DollarSign },
      { title: "Active Orders", value: "18", change: "+5", trend: "up", icon: ShoppingCart },
      { title: "Network Size", value: "156", change: "+23", trend: "up", icon: Users }
    ],
    marketTrends: [
      { crop: "Agricultural Index", price: "₦1,250", change: "+7%", trend: "up" },
      { crop: "Export Volume", price: "2,500 tons", change: "+15%", trend: "up" },
      { crop: "Import Volume", price: "1,800 tons", change: "-8%", trend: "down" }
    ],
    recentOrders: [
      { id: "TXN-001", party: "AgriTech Solutions", product: "Equipment Rental", amount: "₦25,000", status: "completed" },
      { id: "TXN-002", party: "FarmSupply Co.", product: "Fertilizer Bulk", amount: "₦18,000", status: "processing" },
      { id: "TXN-003", party: "Harvest Network", product: "Transport Service", amount: "₦12,500", status: "pending" }
    ]
  }
};

const forexRates = [
  { currency: "USD/NGN", rate: "₦1,485.50", change: "+0.8%", trend: "up" },
  { currency: "EUR/NGN", rate: "₦1,623.25", change: "-0.3%", trend: "down" },
  { currency: "GBP/NGN", rate: "₦1,856.75", change: "+1.2%", trend: "up" }
];

export function Overview({ user }: OverviewProps) {
  const data = mockData[user.accountType as keyof typeof mockData] || mockData.default;

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h2 className="text-2xl font-bold">
          Welcome back, {user.firstName}!
        </h2>
        <p className="text-muted-foreground">
          Here's what's happening with your {user.accountType.replace('_', ' ')} account today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <IconComponent className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 mr-1 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1 text-red-600" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-600" : "text-red-600"}>
                    {stat.change}
                  </span>
                  <span className="ml-1">from last month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Market Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Market Trends
            </CardTitle>
            <CardDescription>Current market prices and trends</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.marketTrends.map((trend, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{trend.crop}</p>
                  <p className="text-sm text-muted-foreground">{trend.price}</p>
                </div>
                <div className="flex items-center">
                  {trend.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1 text-red-600" />
                  )}
                  <span className={`text-sm ${trend.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {trend.change}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Forex Rates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="w-5 h-5 mr-2" />
              Forex Rates
            </CardTitle>
            <CardDescription>Current exchange rates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {forexRates.map((rate, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{rate.currency}</p>
                  <p className="text-sm text-muted-foreground">{rate.rate}</p>
                </div>
                <div className="flex items-center">
                  {rate.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 mr-1 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1 text-red-600" />
                  )}
                  <span className={`text-sm ${rate.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                    {rate.change}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent {user.accountType === "farmer" ? "Orders" : user.accountType === "customer" ? "Purchases" : "Transactions"}</CardTitle>
          <CardDescription>Your latest activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.recentOrders.map((order, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-medium">{order.id}</p>
                  <p className="text-sm text-muted-foreground">
                    {user.accountType === "farmer" ? order.customer : 
                     user.accountType === "customer" ? (order as any).supplier : 
                     (order as any).party} • {order.product}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{order.amount}</p>
                  <Badge 
                    variant={
                      order.status === "completed" || order.status === "delivered" ? "default" :
                      order.status === "processing" || order.status === "in-transit" ? "secondary" : 
                      "outline"
                    }
                    className="text-xs"
                  >
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}