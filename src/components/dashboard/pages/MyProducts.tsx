import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Plus, Package } from "lucide-react";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface MyProductsProps {
  user: User;
}

export function MyProducts({ user }: MyProductsProps) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Products</h2>
          <p className="text-muted-foreground">Manage your listed products and services</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      <div className="text-center py-12">
        <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Products Listed</h3>
        <p className="text-muted-foreground mb-4">
          Start selling by adding your first product to the marketplace.
        </p>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Your First Product
        </Button>
      </div>
    </div>
  );
}