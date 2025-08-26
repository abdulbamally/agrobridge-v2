import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { SignupForm } from "./components/signup/SignupForm";
import { SigninForm } from "./components/auth/SigninForm";
import { UserDashboard } from "./components/dashboard/UserDashboard";

// Simple router state management
type Route = "landing" | "signup" | "signin" | "dashboard";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<Route>("landing");
  const [user, setUser] = useState<User | null>(null);

  // Check for existing user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("agrobridge_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentRoute("dashboard");
    }
  }, []);

  // Handle route changes
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === "/signup") setCurrentRoute("signup");
      else if (path === "/signin") setCurrentRoute("signin");
      else if (path === "/dashboard") setCurrentRoute("dashboard");
      else setCurrentRoute("landing");
    };

    window.addEventListener("popstate", handlePopState);
    handlePopState(); // Check initial route

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (route: Route) => {
    setCurrentRoute(route);
    window.history.pushState({}, "", `/${route === "landing" ? "" : route}`);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem("agrobridge_user", JSON.stringify(userData));
    navigate("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("agrobridge_user");
    navigate("landing");
  };

  if (currentRoute === "signup") {
    return (
      <div className="min-h-screen bg-background">
        <SignupForm onSuccess={handleLogin} />
      </div>
    );
  }

  if (currentRoute === "signin") {
    return (
      <div className="min-h-screen bg-background">
        <SigninForm onSuccess={handleLogin} />
      </div>
    );
  }

  if (currentRoute === "dashboard" && user) {
    return (
      <div className="min-h-screen bg-background">
        <UserDashboard user={user} onLogout={handleLogout} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={navigate} />
      <Dashboard onNavigate={navigate} />
    </div>
  );
}