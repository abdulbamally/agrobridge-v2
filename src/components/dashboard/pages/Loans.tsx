import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Progress } from "../../ui/progress";
import { 
  CreditCard, 
  Plus, 
  Calculator, 
  Clock, 
  CheckCircle,
  AlertCircle,
  DollarSign
} from "lucide-react";
import { LoanApplicationForm } from "../forms/LoanApplicationForm";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface LoansProps {
  user: User;
}

interface Loan {
  id: string;
  amount: string;
  purpose: string;
  status: "active" | "pending" | "completed" | "overdue";
  disbursedDate?: string;
  dueDate: string;
  repaidAmount: string;
  totalAmount: string;
  monthlyPayment: string;
  progressPercentage: number;
}

const mockLoans: Loan[] = [
  {
    id: "LOAN-001",
    amount: "₦100,000",
    purpose: "Seeds and Fertilizer",
    status: "active",
    disbursedDate: "2024-01-01",
    dueDate: "2024-12-31",
    repaidAmount: "₦35,000",
    totalAmount: "₦105,000",
    monthlyPayment: "₦8,750",
    progressPercentage: 33
  },
  {
    id: "LOAN-002",
    amount: "₦50,000",
    purpose: "Farm Equipment",
    status: "completed",
    disbursedDate: "2023-06-01",
    dueDate: "2023-12-31",
    repaidAmount: "₦52,500",
    totalAmount: "₦52,500",
    monthlyPayment: "₦8,750",
    progressPercentage: 100
  },
  {
    id: "LOAN-003",
    amount: "₦75,000",
    purpose: "Livestock Purchase",
    status: "pending",
    dueDate: "2024-12-31",
    repaidAmount: "₦0",
    totalAmount: "₦78,750",
    monthlyPayment: "₦6,563",
    progressPercentage: 0
  }
];

export function Loans({ user }: LoansProps) {
  const [loans] = useState<Loan[]>(mockLoans);
  const [showLoanForm, setShowLoanForm] = useState(false);

  const activeLoans = loans.filter(loan => loan.status === "active");
  const pendingLoans = loans.filter(loan => loan.status === "pending");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Clock className="w-4 h-4 text-blue-600" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "overdue":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default";
      case "pending":
        return "secondary";
      case "completed":
        return "default";
      case "overdue":
        return "destructive";
      default:
        return "outline";
    }
  };

  const totalBorrowed = loans
    .filter(loan => loan.status !== "pending")
    .reduce((sum, loan) => sum + parseInt(loan.amount.replace(/[₦,]/g, "")), 0);

  const totalOutstanding = activeLoans
    .reduce((sum, loan) => sum + (parseInt(loan.totalAmount.replace(/[₦,]/g, "")) - parseInt(loan.repaidAmount.replace(/[₦,]/g, ""))), 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Loans</h2>
          <p className="text-muted-foreground">Manage your agricultural loans and applications</p>
        </div>
        <Button onClick={() => setShowLoanForm(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Apply for Loan
        </Button>
      </div>

      {/* Loan Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Borrowed</p>
                <p className="text-lg font-bold">₦{totalBorrowed.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <p className="text-lg font-bold">₦{totalOutstanding.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active Loans</p>
                <p className="text-lg font-bold">{activeLoans.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-lg font-bold">
                  {loans.filter(loan => loan.status === "completed").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Loans */}
      {activeLoans.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Active Loans</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeLoans.map((loan) => (
              <Card key={loan.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{loan.id}</CardTitle>
                      <CardDescription>{loan.purpose}</CardDescription>
                    </div>
                    <Badge variant={getStatusColor(loan.status) as any}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(loan.status)}
                        <span className="capitalize">{loan.status}</span>
                      </div>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Loan Amount</p>
                      <p className="font-bold text-primary">{loan.amount}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total Repayment</p>
                      <p className="font-medium">{loan.totalAmount}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Monthly Payment</p>
                      <p className="font-medium">{loan.monthlyPayment}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Due Date</p>
                      <p className="font-medium">{new Date(loan.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Repayment Progress</span>
                      <span>{loan.progressPercentage}%</span>
                    </div>
                    <Progress value={loan.progressPercentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Paid: {loan.repaidAmount}</span>
                      <span>Remaining: ₦{(parseInt(loan.totalAmount.replace(/[₦,]/g, "")) - parseInt(loan.repaidAmount.replace(/[₦,]/g, ""))).toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm">Make Payment</Button>
                    <Button variant="outline" size="sm">
                      <Calculator className="w-4 h-4 mr-2" />
                      Calculator
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Pending Applications */}
      {pendingLoans.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Pending Applications</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {pendingLoans.map((loan) => (
              <Card key={loan.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{loan.id}</CardTitle>
                      <CardDescription>{loan.purpose}</CardDescription>
                    </div>
                    <Badge variant="secondary">
                      <div className="flex items-center gap-1">
                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                        <span>Pending Review</span>
                      </div>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Requested Amount</p>
                      <p className="font-bold text-primary">{loan.amount}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Processing Time</p>
                      <p className="font-medium">3-5 business days</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View Application</Button>
                    <Button variant="outline" size="sm">Edit Application</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* No loans state */}
      {loans.length === 0 && (
        <div className="text-center py-12">
          <CreditCard className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Loans Found</h3>
          <p className="text-muted-foreground mb-4">
            Apply for your first agricultural loan to grow your farming business.
          </p>
          <Button onClick={() => setShowLoanForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Apply for Loan
          </Button>
        </div>
      )}

      {/* Loan Application Form Modal */}
      {showLoanForm && (
        <LoanApplicationForm 
          user={user}
          onClose={() => setShowLoanForm(false)}
        />
      )}
    </div>
  );
}