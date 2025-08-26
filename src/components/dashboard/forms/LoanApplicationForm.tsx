import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Progress } from "../../ui/progress";
import { ArrowLeft, ArrowRight, X, Calculator } from "lucide-react";

interface User {
  id: string;
  accountType: string;
  firstName: string;
  surname: string;
  email: string;
}

interface LoanApplicationFormProps {
  user: User;
  onClose: () => void;
}

interface LoanFormData {
  // Step 1: Basic Info
  farmingType: string;
  loanPurpose: string;
  cropType?: string;
  livestockType?: string;
  amount: string;
  duration: string;
  
  // Step 2: Farm Details
  farmSize?: string;
  farmLocation: string;
  expectedYield?: string;
  livestockQuantity?: string;
  
  // Step 3: Guarantor
  guarantorName: string;
  guarantorPhone: string;
  guarantorAddress: string;
  guarantorRelationship: string;
  
  // Step 4: Review
  agreeToTerms: boolean;
}

const initialFormData: LoanFormData = {
  farmingType: "",
  loanPurpose: "",
  amount: "",
  duration: "",
  farmLocation: "",
  guarantorName: "",
  guarantorPhone: "+234",
  guarantorAddress: "",
  guarantorRelationship: "",
  agreeToTerms: false
};

const cropPurposes = ["Seeds", "Fertiliser", "Tractor Hire", "Farm Expenses", "Irrigation"];
const livestockTypes = ["Chickens", "Turkeys", "Ducks", "Guinea Fowl", "Goats", "Cattle", "Sheep", "Pigs", "Fish"];
const durations = ["6 months", "12 months", "18 months", "24 months"];

export function LoanApplicationForm({ user, onClose }: LoanApplicationFormProps) {
  const [formData, setFormData] = useState<LoanFormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 4;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Mock submission
    setTimeout(() => {
      alert("Loan application submitted successfully! You will receive a response within 3-5 business days.");
      setIsSubmitting(false);
      onClose();
    }, 2000);
  };

  const calculateTotalRepayment = () => {
    const principal = parseInt(formData.amount) || 0;
    const commission = principal * 0.05; // 5% commission
    return principal + commission;
  };

  const calculateMonthlyPayment = () => {
    const total = calculateTotalRepayment();
    const months = parseInt(formData.duration) || 12;
    return total / months;
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div>
        <h3>Loan Information</h3>
        <p className="text-muted-foreground">Tell us about your loan requirements</p>
      </div>
      
      <div>
        <Label>Farming Type</Label>
        <RadioGroup
          value={formData.farmingType}
          onValueChange={(value) => handleInputChange("farmingType", value)}
          className="mt-2"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="crops" id="crops" />
            <Label htmlFor="crops">🌾 Crops</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="livestock" id="livestock" />
            <Label htmlFor="livestock">🐄 Livestock</Label>
          </div>
        </RadioGroup>
      </div>

      {formData.farmingType === "crops" && (
        <div>
          <Label htmlFor="loanPurpose">Loan Purpose</Label>
          <Select value={formData.loanPurpose} onValueChange={(value) => handleInputChange("loanPurpose", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select purpose" />
            </SelectTrigger>
            <SelectContent>
              {cropPurposes.map((purpose) => (
                <SelectItem key={purpose} value={purpose.toLowerCase()}>{purpose}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {formData.farmingType === "livestock" && (
        <div>
          <Label htmlFor="livestockType">Livestock Type</Label>
          <Select value={formData.livestockType} onValueChange={(value) => handleInputChange("livestockType", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select livestock type" />
            </SelectTrigger>
            <SelectContent>
              {livestockTypes.map((type) => (
                <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div>
        <Label htmlFor="amount">Loan Amount (₦)</Label>
        <Input
          id="amount"
          type="number"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={(e) => handleInputChange("amount", e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="duration">Repayment Duration</Label>
        <Select value={formData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select duration" />
          </SelectTrigger>
          <SelectContent>
            {durations.map((duration) => (
              <SelectItem key={duration} value={duration.split(" ")[0]}>{duration}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div>
        <h3>Farm Details</h3>
        <p className="text-muted-foreground">Provide details about your farming operation</p>
      </div>

      {formData.farmingType === "crops" && (
        <>
          <div>
            <Label htmlFor="farmSize">Farm Size (hectares)</Label>
            <Input
              id="farmSize"
              type="number"
              placeholder="Enter farm size"
              value={formData.farmSize}
              onChange={(e) => handleInputChange("farmSize", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="expectedYield">Expected Yield (tons)</Label>
            <Input
              id="expectedYield"
              type="number"
              placeholder="Enter expected yield"
              value={formData.expectedYield}
              onChange={(e) => handleInputChange("expectedYield", e.target.value)}
              required
            />
          </div>
        </>
      )}

      {formData.farmingType === "livestock" && (
        <div>
          <Label htmlFor="livestockQuantity">Number of Animals</Label>
          <Input
            id="livestockQuantity"
            type="number"
            placeholder="Enter quantity"
            value={formData.livestockQuantity}
            onChange={(e) => handleInputChange("livestockQuantity", e.target.value)}
            required
          />
        </div>
      )}

      <div>
        <Label htmlFor="farmLocation">Farm Location</Label>
        <Input
          id="farmLocation"
          placeholder="Enter farm location (State, LGA, Village)"
          value={formData.farmLocation}
          onChange={(e) => handleInputChange("farmLocation", e.target.value)}
          required
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div>
        <h3>Guarantor Details</h3>
        <p className="text-muted-foreground">Provide information about your guarantor</p>
      </div>

      <div>
        <Label htmlFor="guarantorName">Guarantor Full Name</Label>
        <Input
          id="guarantorName"
          placeholder="Enter guarantor's full name"
          value={formData.guarantorName}
          onChange={(e) => handleInputChange("guarantorName", e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="guarantorPhone">Guarantor Phone Number</Label>
        <Input
          id="guarantorPhone"
          placeholder="Enter phone number"
          value={formData.guarantorPhone}
          onChange={(e) => handleInputChange("guarantorPhone", e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="guarantorAddress">Guarantor Address</Label>
        <Input
          id="guarantorAddress"
          placeholder="Enter guarantor's address"
          value={formData.guarantorAddress}
          onChange={(e) => handleInputChange("guarantorAddress", e.target.value)}
          required
        />
      </div>

      <div>
        <Label htmlFor="guarantorRelationship">Relationship to Guarantor</Label>
        <Select value={formData.guarantorRelationship} onValueChange={(value) => handleInputChange("guarantorRelationship", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select relationship" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="family">Family Member</SelectItem>
            <SelectItem value="friend">Friend</SelectItem>
            <SelectItem value="business">Business Partner</SelectItem>
            <SelectItem value="colleague">Colleague</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-4">
      <div>
        <h3>Loan Summary</h3>
        <p className="text-muted-foreground">Review your loan application details</p>
      </div>

      <div className="bg-muted p-4 rounded-lg space-y-3">
        <div className="flex justify-between">
          <span>Loan Amount:</span>
          <span className="font-medium">₦{parseInt(formData.amount || "0").toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>Commission (5%):</span>
          <span className="font-medium">₦{(parseInt(formData.amount || "0") * 0.05).toLocaleString()}</span>
        </div>
        <div className="flex justify-between border-t pt-2">
          <span className="font-medium">Total Repayment:</span>
          <span className="font-bold text-primary">₦{calculateTotalRepayment().toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>Duration:</span>
          <span className="font-medium">{formData.duration} months</span>
        </div>
        <div className="flex justify-between">
          <span>Monthly Payment:</span>
          <span className="font-bold text-primary">₦{calculateMonthlyPayment().toLocaleString()}</span>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        <p><strong>Farming Type:</strong> {formData.farmingType}</p>
        <p><strong>Purpose:</strong> {formData.loanPurpose || formData.livestockType}</p>
        <p><strong>Farm Location:</strong> {formData.farmLocation}</p>
        <p><strong>Guarantor:</strong> {formData.guarantorName}</p>
      </div>

      <div className="border-t pt-4">
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={(e) => handleInputChange("agreeToTerms", e.target.checked)}
            className="mt-1"
          />
          <label htmlFor="agreeToTerms" className="text-sm">
            I agree to the terms and conditions of this loan. I understand that this is an interest-free loan with a 5% processing fee that will be deducted from the disbursed amount.
          </label>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      default:
        return renderStep1();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.farmingType && formData.amount && formData.duration &&
               (formData.farmingType === "crops" ? formData.loanPurpose : formData.livestockType);
      case 2:
        return formData.farmLocation &&
               (formData.farmingType === "crops" ? formData.farmSize && formData.expectedYield : formData.livestockQuantity);
      case 3:
        return formData.guarantorName && formData.guarantorPhone && formData.guarantorAddress && formData.guarantorRelationship;
      case 4:
        return formData.agreeToTerms;
      default:
        return false;
    }
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Loan Application</CardTitle>
              <CardDescription>
                Apply for agricultural financing - Step {currentStep} of {totalSteps}
              </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="mt-2" />
        </CardHeader>
        
        <CardContent className="space-y-6">
          {renderCurrentStep()}
          
          <div className="flex justify-between space-x-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>
            
            {currentStep === totalSteps ? (
              <Button
                onClick={handleSubmit}
                disabled={!canProceed() || isSubmitting}
                className="flex items-center space-x-2"
              >
                <Calculator className="w-4 h-4" />
                <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center space-x-2"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}