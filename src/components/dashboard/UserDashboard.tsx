import { useState } from "react";
import { 
  BarChart3, 
  ShoppingCart, 
  Package, 
  Wallet, 
  CreditCard, 
  Settings, 
  Menu, 
  X,
  Bell,
  User,
  LogOut,
  Truck,
  Users
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { cn } from "../ui/utils";

// Import dashboard pages
import { Overview } from "./pages/Overview";
import { Market } from "./pages/Market";
import { Orders } from "./pages/Orders";
import { MyProducts } from "./pages/MyProducts";
import { WalletPage } from "./pages/WalletPage";
import { Loans } from "./pages/Loans";
import { ProfilePage } from "./pages/ProfilePage";
import { DeliveryRequests } from "./pages/DeliveryRequests";
import { LabourRequests } from "./pages/LabourRequests";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface UserDashboardProps {
  user: User;
  onLogout: () => void;
}

type Page = "overview" | "market" | "orders" | "my-products" | "wallet" | "loans" | "profile" | "delivery-requests" | "labour-requests";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  accountTypes: string[];
}

const navigationItems: NavItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: BarChart3,
    accountTypes: ["farmer", "customer", "business_entity", "supplier", "labor_worker", "delivery_person"]
  },
  {
    id: "market",
    label: "Market",
    icon: ShoppingCart,
    accountTypes: ["farmer", "customer", "business_entity", "supplier", "labor_worker", "delivery_person"]
  },
  {
    id: "my-products",
    label: "My Products",
    icon: Package,
    accountTypes: ["farmer"]
  },
  {
    id: "orders",
    label: "Orders",
    icon: Package,
    accountTypes: ["farmer", "customer", "business_entity", "supplier", "labor_worker", "delivery_person"]
  },
  {
    id: "wallet",
    label: "Wallet",
    icon: Wallet,
    accountTypes: ["farmer", "customer", "business_entity", "supplier", "labor_worker", "delivery_person"]
  },
  {
    id: "loans",
    label: "Loans",
    icon: CreditCard,
    accountTypes: ["farmer"]
  },
  {
    id: "delivery-requests",
    label: "Delivery Requests",
    icon: Truck,
    accountTypes: ["delivery_person"]
  },
  {
    id: "labour-requests",
    label: "Labour Requests",
    icon: Users,
    accountTypes: ["labor_worker"]
  },
  {
    id: "profile",
    label: "Settings",
    icon: Settings,
    accountTypes: ["farmer", "customer", "business_entity", "supplier", "labor_worker", "delivery_person"]
  }
];

export function UserDashboard({ user, onLogout }: UserDashboardProps) {
  const [currentPage, setCurrentPage] = useState<Page>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filter navigation items based on user account type
  const availableNavItems = navigationItems.filter(item => 
    item.accountTypes.includes(user.accountType)
  );

  const renderPage = () => {
    switch (currentPage) {
      case "overview":
        return <Overview user={user} />;
      case "market":
        return <Market user={user} />;
      case "orders":
        return <Orders user={user} />;
      case "my-products":
        return <MyProducts user={user} />;
      case "wallet":
        return <WalletPage user={user} />;
      case "loans":
        return <Loans user={user} />;
      case "profile":
        return <ProfilePage user={user} />;
      case "delivery-requests":
        return <DeliveryRequests user={user} />;
      case "labour-requests":
        return <LabourRequests user={user} />;
      default:
        return <Overview user={user} />;
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">AB</span>
          </div>
          <div>
            <h2 className="font-bold">Agro-Bridge</h2>
            <p className="text-xs text-muted-foreground capitalize">{user.accountType.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {availableNavItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Button
                key={item.id}
                variant={currentPage === item.id ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  currentPage === item.id && "bg-secondary text-secondary-foreground"
                )}
                onClick={() => {
                  setCurrentPage(item.id);
                  setSidebarOpen(false);
                }}
              >
                <IconComponent className="w-4 h-4 mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {user.firstName} {user.surname}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user.email}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={onLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col bg-card border-r border-border">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-semibold">Menu</span>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-background border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-semibold capitalize">
                {currentPage.replace('-', ' ')}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Wallet Balance */}
              <div className="flex items-center space-x-2 bg-muted px-3 py-2 rounded-lg">
                <Wallet className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">₦2,450.75</span>
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs"
                >
                  3
                </Badge>
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}