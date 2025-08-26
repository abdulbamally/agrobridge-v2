import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Users, Truck, Package, Briefcase, UserCheck, Building } from "lucide-react";

interface DashboardProps {
  onNavigate: (route: "landing" | "signup" | "signin" | "dashboard") => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const userTypes = [
    {
      icon: Users,
      title: "Farmers",
      description: "Connect with agricultural producers and growers",
      color: "text-green-600"
    },
    {
      icon: Package,
      title: "Customers",
      description: "Source quality agricultural products directly",
      color: "text-blue-600"
    },
    {
      icon: Truck,
      title: "Suppliers",
      description: "Provide seeds, fertilizers, and equipment",
      color: "text-orange-600"
    },
    {
      icon: Truck,
      title: "Delivery Agents",
      description: "Handle logistics and transportation",
      color: "text-purple-600"
    },
    {
      icon: UserCheck,
      title: "Labour Workers",
      description: "Find agricultural work opportunities",
      color: "text-red-600"
    },
    {
      icon: Building,
      title: "Business Entities",
      description: "Corporate partnerships and investments",
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome to Agro-Bridge
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Connecting the entire agricultural ecosystem under one platform
          </p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              onClick={() => onNavigate("signup")}
              size="lg"
              className="px-8"
            >
              Get Started
            </Button>
            <Button 
              onClick={() => onNavigate("signin")}
              variant="outline"
              size="lg"
              className="px-8"
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* User Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userTypes.map((userType, index) => {
            const IconComponent = userType.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <IconComponent className={`w-6 h-6 ${userType.color}`} />
                    </div>
                    <CardTitle className="text-lg">{userType.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {userType.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-green-600">25,000+</CardTitle>
              <CardDescription>Active Users</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-blue-600">500+</CardTitle>
              <CardDescription>Successful Transactions</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-orange-600">50+</CardTitle>
              <CardDescription>Partner Organizations</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}