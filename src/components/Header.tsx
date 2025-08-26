import { Bell, LogIn, LogOut, Wallet } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface HeaderProps {
  onNavigate: (route: "landing" | "signup" | "signin" | "dashboard") => void;
}

export function Header({ onNavigate }: HeaderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [walletBalance] = useState(2450.75);

  const toggleLogin = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      // Handle logout
    } else {
      onNavigate("signin");
    }
  };

  return (
    <header className="bg-background border-b border-border px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* App Name */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate("landing")}>
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">AB</span>
          </div>
          <h1 className="text-xl font-bold text-foreground">Agro-Bridge</h1>
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center space-x-4">
          {/* Wallet Balance */}
          <div className="flex items-center space-x-2 bg-muted px-3 py-2 rounded-lg">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium">₦{walletBalance.toFixed(2)}</span>
          </div>

          {/* Notification Icon */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs"
            >
              3
            </Badge>
          </Button>

          {/* Login/Logout Button */}
          <Button 
            onClick={toggleLogin}
            variant={isLoggedIn ? "outline" : "default"}
            className="flex items-center space-x-2"
          >
            {isLoggedIn ? (
              <>
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}