import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Search, 
  Filter, 
  Plus, 
  MapPin, 
  Clock, 
  User,
  Star
} from "lucide-react";
import { ImageWithFallback } from "../../figma/ImageWithFallback";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface MarketProps {
  user: User;
}

interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  location: string;
  seller: string;
  sellerRating: number;
  category: string;
  subcategory: string;
  image: string;
  availability: "available" | "limited" | "sold-out";
  timePosted: string;
  expiresIn: string;
}

// Mock products data
const mockProducts: Product[] = [
  {
    id: "PRD-001",
    title: "Fresh Organic Tomatoes",
    description: "Premium quality Roma tomatoes, freshly harvested. Perfect for cooking and salads.",
    price: "₦800/kg",
    location: "Lagos, Nigeria",
    seller: "Green Valley Farms",
    sellerRating: 4.8,
    category: "crops",
    subcategory: "tomato",
    image: "https://images.unsplash.com/photo-1696219364443-0a34143c7cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXQlMjBwcm9kdWNlfGVufDF8fHx8MTc1NjA5MDk0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availability: "available",
    timePosted: "2 hours ago",
    expiresIn: "5 days"
  },
  {
    id: "PRD-002",
    title: "Premium White Rice",
    description: "High-quality long-grain white rice. Locally grown and processed.",
    price: "₦1,200/bag",
    location: "Kebbi, Nigeria",
    seller: "Harvest Gold Co.",
    sellerRating: 4.6,
    category: "crops",
    subcategory: "rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwZ3JhaW5zfGVufDF8fHx8MTc1NjA5MDk1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availability: "available",
    timePosted: "1 day ago",
    expiresIn: "10 days"
  },
  {
    id: "PRD-003",
    title: "Farm Equipment Rental",
    description: "Tractor rental service for land preparation and farming activities.",
    price: "₦15,000/day",
    location: "Kaduna, Nigeria",
    seller: "AgriMech Services",
    sellerRating: 4.9,
    category: "services",
    subcategory: "equipment",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFjdG9yJTIwZmFybSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NTYwOTA5NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availability: "available",
    timePosted: "3 hours ago",
    expiresIn: "30 days"
  },
  {
    id: "PRD-004",
    title: "Organic Fertilizer",
    description: "Natural organic fertilizer made from composted materials. Boosts crop yield.",
    price: "₦5,500/bag",
    location: "Ogun, Nigeria",
    seller: "EcoFarm Solutions",
    sellerRating: 4.4,
    category: "supplies",
    subcategory: "fertilizer",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXJ0aWxpemVyJTIwc29pbCUyMGZhcm18ZW58MXx8fHwxNzU2MDkwOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    availability: "limited",
    timePosted: "5 hours ago",
    expiresIn: "7 days"
  }
];

export function Market({ user }: MarketProps) {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [showAddProduct, setShowAddProduct] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.seller.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    
    const matchesLocation = locationFilter === "all" || 
                           product.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handlePlaceOrder = (productId: string) => {
    // Mock order placement
    alert(`Order placed for product ${productId}. You will be redirected to payment.`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Agricultural Market</h2>
          <p className="text-muted-foreground">
            Discover and trade agricultural products and services
          </p>
        </div>
        
        {(user.accountType === "farmer" || user.accountType === "supplier") && (
          <Button onClick={() => setShowAddProduct(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Product/Service
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products, services, or sellers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="crops">Crops</SelectItem>
            <SelectItem value="livestock">Livestock</SelectItem>
            <SelectItem value="supplies">Supplies</SelectItem>
            <SelectItem value="services">Services</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="lagos">Lagos</SelectItem>
            <SelectItem value="abuja">Abuja</SelectItem>
            <SelectItem value="kano">Kano</SelectItem>
            <SelectItem value="kaduna">Kaduna</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <Badge 
                className={`absolute top-2 right-2 ${
                  product.availability === "available" ? "bg-green-600" :
                  product.availability === "limited" ? "bg-yellow-600" :
                  "bg-red-600"
                }`}
              >
                {product.availability}
              </Badge>
            </div>
            
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{product.title}</CardTitle>
                <div className="text-right">
                  <p className="font-bold text-primary">{product.price}</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0 space-y-3">
              <CardDescription className="line-clamp-2">
                {product.description}
              </CardDescription>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-2" />
                  <span>{product.seller}</span>
                  <div className="flex items-center ml-2">
                    <Star className="w-3 h-3 fill-current text-yellow-500" />
                    <span className="ml-1">{product.sellerRating}</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{product.location}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{product.timePosted}</span>
                  </div>
                  <span className="text-xs">Expires in {product.expiresIn}</span>
                </div>
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button 
                  className="flex-1"
                  onClick={() => handlePlaceOrder(product.id)}
                  disabled={product.availability === "sold-out"}
                >
                  {product.availability === "sold-out" ? "Sold Out" : "Place Order"}
                </Button>
                <Button variant="outline" size="icon">
                  <Star className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found matching your criteria.</p>
          <Button variant="outline" className="mt-4" onClick={() => {
            setSearchTerm("");
            setCategoryFilter("all");
            setLocationFilter("all");
          }}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* Add Product Modal Placeholder */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add New Product/Service</CardTitle>
              <CardDescription>
                Create a new listing for the market
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                This feature will open a detailed form to add your product or service to the market.
              </p>
              <div className="flex gap-2">
                <Button onClick={() => setShowAddProduct(false)}>
                  Close
                </Button>
                <Button variant="outline" onClick={() => setShowAddProduct(false)}>
                  Open Form
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}