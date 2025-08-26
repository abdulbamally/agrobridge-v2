import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { 
  Wallet, 
  Plus, 
  Minus, 
  ArrowUpRight, 
  ArrowDownLeft,
  CreditCard,
  Eye,
  EyeOff
} from "lucide-react";
import { useState } from "react";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface WalletPageProps {
  user: User;
}

interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: string;
  description: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

const mockTransactions: Transaction[] = [
  {
    id: "TXN-001",
    type: "credit",
    amount: "₦15,000",
    description: "Payment from Lagos Market Store",
    date: "2024-01-23",
    status: "completed"
  },
  {
    id: "TXN-002",
    type: "debit",
    amount: "₦2,500",
    description: "Transfer to Savings Account",
    date: "2024-01-22",
    status: "completed"
  },
  {
    id: "TXN-003",
    type: "credit",
    amount: "₦8,000",
    description: "Order payment received",
    date: "2024-01-21",
    status: "pending"
  }
];

export function WalletPage({ user }: WalletPageProps) {
  const [showBalance, setShowBalance] = useState(true);
  const [transactions] = useState<Transaction[]>(mockTransactions);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Wallet</h2>
        <p className="text-muted-foreground">Manage your funds and transactions</p>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Main Wallet */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <Wallet className="w-5 h-5 mr-2" />
                Main Wallet
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBalance(!showBalance)}
              >
                {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
            <CardDescription>Available balance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold mb-4">
              {showBalance ? "₦2,450.75" : "₦****.**"}
            </div>
            <div className="flex gap-2">
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Funds
              </Button>
              <Button variant="outline" size="sm">
                <Minus className="w-4 h-4 mr-2" />
                Withdraw
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Farmer specific - Non-withdrawable wallet */}
        {user.accountType === "farmer" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Loan Wallet
              </CardTitle>
              <CardDescription>Non-withdrawable funds</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-4">
                {showBalance ? "₦125,000.00" : "₦****.**"}
              </div>
              <Badge variant="secondary">Loan funds only</Badge>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button variant="outline" className="h-20 flex-col">
          <Plus className="w-6 h-6 mb-2" />
          Add Money
        </Button>
        <Button variant="outline" className="h-20 flex-col">
          <ArrowUpRight className="w-6 h-6 mb-2" />
          Send Money
        </Button>
        <Button variant="outline" className="h-20 flex-col">
          <ArrowDownLeft className="w-6 h-6 mb-2" />
          Request Money
        </Button>
        <Button variant="outline" className="h-20 flex-col">
          <CreditCard className="w-6 h-6 mb-2" />
          Pay Bills
        </Button>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest wallet activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    transaction.type === "credit" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  }`}>
                    {transaction.type === "credit" ? 
                      <ArrowDownLeft className="w-4 h-4" /> : 
                      <ArrowUpRight className="w-4 h-4" />
                    }
                  </div>
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(transaction.date).toLocaleDateString()} • {transaction.id}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${
                    transaction.type === "credit" ? "text-green-600" : "text-red-600"
                  }`}>
                    {transaction.type === "credit" ? "+" : "-"}{transaction.amount}
                  </p>
                  <Badge 
                    variant={
                      transaction.status === "completed" ? "default" :
                      transaction.status === "pending" ? "secondary" : "destructive"
                    }
                    className="text-xs"
                  >
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <Button variant="outline">View All Transactions</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}