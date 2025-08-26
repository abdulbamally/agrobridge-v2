import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { ArrowLeft, ArrowRight, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface SignupFormProps {
  onSuccess: (user: {
    id: string;
    accountType: string;
    firstName: string;
    surname: string;
    email: string;
  }) => void;
}

interface FormData {
  accountType: string;
  // Personal Information
  firstName: string;
  middleName: string;
  surname: string;
  dateOfBirth: string;
  email: string;
  mobileNumber: string;
  gender: string;
  address: string;
  state: string;
  lga: string;
  nin: string;
  
  // Business Information
  businessName: string;
  website: string;
  businessEmail: string;
  businessPhone: string;
  yearsOfOperation: string;
  businessState: string;
  businessLga: string;
  
  // Farming Information
  farmingType: string;
  cropTypes: string[];
  livestockTypes: string[];
  farmSize: string;
  farmLocation: string;
  farmState: string;
  farmLga: string;
  farmVillage: string;
  
  // Supplier Information
  supplierType: string; // individual or business
  
  // Labour Services
  labourServices: string[];
  
  // Delivery Information
  deliveryType: string; // individual or business
}

const initialFormData: FormData = {
  accountType: "",
  firstName: "",
  middleName: "",
  surname: "",
  dateOfBirth: "",
  email: "",
  mobileNumber: "+234",
  gender: "",
  address: "",
  state: "",
  lga: "",
  nin: "",
  businessName: "",
  website: "",
  businessEmail: "",
  businessPhone: "+234",
  yearsOfOperation: "",
  businessState: "",
  businessLga: "",
  farmingType: "",
  cropTypes: [],
  livestockTypes: [],
  farmSize: "",
  farmLocation: "",
  farmState: "",
  farmLga: "",
  farmVillage: "",
  supplierType: "",
  labourServices: [],
  deliveryType: ""
};

const carouselImages = [
  {
    url: "https://images.unsplash.com/photo-1734261780213-765e29537e1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjBjb21tdW5pdHklMjB3b3JraW5nJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzU2MDkwNDA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Connecting Agricultural Communities",
    subtitle: "Join thousands of farmers, suppliers, and buyers in one platform"
  },
  {
    url: "https://images.unsplash.com/photo-1549248581-cf105cd081f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0JTIwZnJlc2glMjB2ZWdldGFibGVzJTIwcHJvZHVjZXxlbnwxfHx8fDE3NTYwOTA0MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Fresh Market Access",
    subtitle: "Connect directly with buyers and get fair prices for your produce"
  },
  {
    url: "https://images.unsplash.com/photo-1708794666324-85ad91989d20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjB0ZWNobm9sb2d5JTIwbW9kZXJuJTIwZmFybWluZyUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NTYwOTA0MTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Modern Agricultural Solutions",
    subtitle: "Access to modern farming equipment and financial support"
  }
];

const accountTypes = [
  { value: "farmer", label: "Farmer", icon: "🌾" },
  { value: "customer", label: "Customer", icon: "🛒" },
  { value: "business_entity", label: "Business Entity", icon: "🏢" },
  { value: "supplier", label: "Supplier", icon: "📦" },
  { value: "labor_worker", label: "Labor Worker", icon: "👷" },
  { value: "delivery_person", label: "Delivery Person", icon: "🚚" }
];

const cropTypes = [
  "Cassava", "Yam", "Maize", "Rice", "Sorghum", "Millet", "Cowpea", "Plantain",
  "Cocoa", "Oil Palm", "Groundnut", "Sesame Seeds", "Cashew Nuts", "Ginger",
  "Cotton", "Rubber", "Tomato", "Pepper", "Fluted Pumpkin", "Okra",
  "Pineapple", "Onion", "Watermelon"
];

const livestockTypes = [
  "Chickens", "Turkeys", "Ducks", "Guinea Fowl", "Goats", "Cattle", "Sheep", "Pigs", "Fish"
];

const labourServicesList = [
  "Plowing", "Planting", "Weeding", "Fertilising", "Irrigating", "Harvesting",
  "Tilling", "Pruning", "Fencing", "Mucking", "Feeding Livestock", "Milking",
  "Shearing", "Herding", "Repairing Farm Equipment", "Packing Produce",
  "Tending to Crops", "Pest Control", "Sorting Crops", "Transporting Goods"
];

const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara",
  "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"
];

export function SignupForm({ onSuccess }: SignupFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const [totalSteps, setTotalSteps] = useState(2);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailExists, setEmailExists] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Calculate total steps based on account type
  useEffect(() => {
    switch (formData.accountType) {
      case "farmer":
        setTotalSteps(4); // Account type -> Farming type -> Farming details -> Personal info
        break;
      case "customer":
        setTotalSteps(2); // Account type -> Personal info
        break;
      case "business_entity":
        setTotalSteps(2); // Account type -> Business info
        break;
      case "supplier":
        setTotalSteps(3); // Account type -> Individual/Business -> Personal/Business info
        break;
      case "labor_worker":
        setTotalSteps(3); // Account type -> Personal info -> Labour services
        break;
      case "delivery_person":
        setTotalSteps(3); // Account type -> Individual/Business -> Personal/Business info
        break;
      default:
        setTotalSteps(2);
    }
  }, [formData.accountType]);

  const checkEmailExists = async (email: string) => {
    if (!email) return;
    try {
      // Mock API call - replace with actual endpoint
      const response = await fetch(`/api/check-email?email=${email}`);
      const data = await response.json();
      setEmailExists(data.exists);
      if (data.exists) {
        setError("An account with this email already exists");
      } else {
        setError("");
      }
    } catch (err) {
      console.error("Email check failed:", err);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (field === "email" || field === "businessEmail") {
      checkEmailExists(value);
    }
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
    setIsLoading(true);
    setError("");
    
    try {
      // Mock successful registration - replace with actual endpoint
      setTimeout(() => {
        const user = {
          id: Math.random().toString(36).substr(2, 9),
          accountType: formData.accountType,
          firstName: formData.firstName || formData.businessName || "User",
          surname: formData.surname || "",
          email: formData.email || formData.businessEmail || ""
        };
        
        onSuccess(user);
        setIsLoading(false);
      }, 2000);
      
    } catch (err: any) {
      setError(err.message || "Registration failed. Please try again.");
      setIsLoading(false);
    }
  };

  const renderAccountTypeStep = () => (
    <div className="space-y-6">
      <div>
        <h3>Select Your Account Type</h3>
        <p className="text-muted-foreground">Choose how you'll be using Agro-Bridge</p>
      </div>
      
      <RadioGroup
        value={formData.accountType}
        onValueChange={(value) => handleInputChange("accountType", value)}
        className="grid grid-cols-2 gap-4"
      >
        {accountTypes.map((type) => (
          <div key={type.value} className="flex items-center space-x-2">
            <RadioGroupItem value={type.value} id={type.value} />
            <Label htmlFor={type.value} className="flex items-center space-x-2 cursor-pointer">
              <span>{type.icon}</span>
              <span>{type.label}</span>
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );

  const renderPersonalInfoStep = () => (
    <div className="space-y-4">
      <div>
        <h3>Personal Information</h3>
        <p className="text-muted-foreground">Please provide your personal details</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="middleName">Middle Name</Label>
          <Input
            id="middleName"
            value={formData.middleName}
            onChange={(e) => handleInputChange("middleName", e.target.value)}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="surname">Surname</Label>
        <Input
          id="surname"
          value={formData.surname}
          onChange={(e) => handleInputChange("surname", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="dateOfBirth">Date of Birth</Label>
        <Input
          id="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="mobileNumber">Mobile Number</Label>
        <Input
          id="mobileNumber"
          value={formData.mobileNumber}
          onChange={(e) => handleInputChange("mobileNumber", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="gender">Gender</Label>
        <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="female">Female</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange("address", e.target.value)}
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="state">State</Label>
          <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              {nigerianStates.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="lga">Local Government Area</Label>
          <Input
            id="lga"
            value={formData.lga}
            onChange={(e) => handleInputChange("lga", e.target.value)}
            required
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="nin">National Identification Number (NIN)</Label>
        <Input
          id="nin"
          value={formData.nin}
          onChange={(e) => handleInputChange("nin", e.target.value)}
          required
        />
      </div>
    </div>
  );

  const renderBusinessInfoStep = () => (
    <div className="space-y-4">
      <div>
        <h3>Business Information</h3>
        <p className="text-muted-foreground">Please provide your business details</p>
      </div>
      
      <div>
        <Label htmlFor="businessName">Business Name</Label>
        <Input
          id="businessName"
          value={formData.businessName}
          onChange={(e) => handleInputChange("businessName", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          type="url"
          value={formData.website}
          onChange={(e) => handleInputChange("website", e.target.value)}
        />
      </div>
      
      <div>
        <Label htmlFor="businessEmail">Business Email</Label>
        <Input
          id="businessEmail"
          type="email"
          value={formData.businessEmail}
          onChange={(e) => handleInputChange("businessEmail", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="businessPhone">Business Phone</Label>
        <Input
          id="businessPhone"
          value={formData.businessPhone}
          onChange={(e) => handleInputChange("businessPhone", e.target.value)}
          required
        />
      </div>
      
      <div>
        <Label htmlFor="yearsOfOperation">Years of Operation</Label>
        <Input
          id="yearsOfOperation"
          type="number"
          value={formData.yearsOfOperation}
          onChange={(e) => handleInputChange("yearsOfOperation", e.target.value)}
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="businessState">State</Label>
          <Select value={formData.businessState} onValueChange={(value) => handleInputChange("businessState", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              {nigerianStates.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="businessLga">Local Government Area</Label>
          <Input
            id="businessLga"
            value={formData.businessLga}
            onChange={(e) => handleInputChange("businessLga", e.target.value)}
            required
          />
        </div>
      </div>
    </div>
  );

  const renderFarmingTypeStep = () => (
    <div className="space-y-6">
      <div>
        <h3>Farming Type</h3>
        <p className="text-muted-foreground">What type of farming do you practice?</p>
      </div>
      
      <RadioGroup
        value={formData.farmingType}
        onValueChange={(value) => handleInputChange("farmingType", value)}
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
  );

  const renderFarmingDetailsStep = () => (
    <div className="space-y-4">
      <div>
        <h3>Farming Details</h3>
        <p className="text-muted-foreground">Tell us more about your farming operation</p>
      </div>
      
      {formData.farmingType === "crops" && (
        <div>
          <Label>Crop Types</Label>
          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {cropTypes.map((crop) => (
              <div key={crop} className="flex items-center space-x-2">
                <Checkbox
                  id={crop}
                  checked={formData.cropTypes.includes(crop)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      handleInputChange("cropTypes", [...formData.cropTypes, crop]);
                    } else {
                      handleInputChange("cropTypes", formData.cropTypes.filter(c => c !== crop));
                    }
                  }}
                />
                <Label htmlFor={crop} className="text-sm">{crop}</Label>
              </div>
            ))}
          </div>
          
          <div>
            <Label htmlFor="farmSize">Farm Size (hectares)</Label>
            <Input
              id="farmSize"
              type="number"
              value={formData.farmSize}
              onChange={(e) => handleInputChange("farmSize", e.target.value)}
              required
            />
          </div>
        </div>
      )}
      
      {formData.farmingType === "livestock" && (
        <div>
          <Label>Livestock Types</Label>
          <div className="grid grid-cols-3 gap-2">
            {livestockTypes.map((livestock) => (
              <div key={livestock} className="flex items-center space-x-2">
                <Checkbox
                  id={livestock}
                  checked={formData.livestockTypes.includes(livestock)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      handleInputChange("livestockTypes", [...formData.livestockTypes, livestock]);
                    } else {
                      handleInputChange("livestockTypes", formData.livestockTypes.filter(l => l !== livestock));
                    }
                  }}
                />
                <Label htmlFor={livestock} className="text-sm">{livestock}</Label>
              </div>
            ))}
          </div>
        </div>
      )}
      
      <div>
        <Label htmlFor="farmLocation">Farm Location</Label>
        <Input
          id="farmLocation"
          value={formData.farmLocation}
          onChange={(e) => handleInputChange("farmLocation", e.target.value)}
          required
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="farmState">State</Label>
          <Select value={formData.farmState} onValueChange={(value) => handleInputChange("farmState", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select state" />
            </SelectTrigger>
            <SelectContent>
              {nigerianStates.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="farmLga">Local Government Area</Label>
          <Input
            id="farmLga"
            value={formData.farmLga}
            onChange={(e) => handleInputChange("farmLga", e.target.value)}
            required
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="farmVillage">Village Name</Label>
        <Input
          id="farmVillage"
          value={formData.farmVillage}
          onChange={(e) => handleInputChange("farmVillage", e.target.value)}
          required
        />
      </div>
    </div>
  );

  const renderSupplierTypeStep = () => (
    <div className="space-y-6">
      <div>
        <h3>Supplier Type</h3>
        <p className="text-muted-foreground">Are you registering as an individual or business entity?</p>
      </div>
      
      <RadioGroup
        value={formData.supplierType}
        onValueChange={(value) => handleInputChange("supplierType", value)}
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="individual" id="individual" />
          <Label htmlFor="individual">👤 Individual</Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="business" id="business" />
          <Label htmlFor="business">🏢 Business Entity</Label>
        </div>
      </RadioGroup>
    </div>
  );

  const renderLabourServicesStep = () => (
    <div className="space-y-4">
      <div>
        <h3>Labour Services</h3>
        <p className="text-muted-foreground">Select the services you offer</p>
      </div>
      
      <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
        {labourServicesList.map((service) => (
          <div key={service} className="flex items-center space-x-2">
            <Checkbox
              id={service}
              checked={formData.labourServices.includes(service)}
              onCheckedChange={(checked) => {
                if (checked) {
                  handleInputChange("labourServices", [...formData.labourServices, service]);
                } else {
                  handleInputChange("labourServices", formData.labourServices.filter(s => s !== service));
                }
              }}
            />
            <Label htmlFor={service} className="text-sm">{service}</Label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    if (currentStep === 1) {
      return renderAccountTypeStep();
    }

    // Determine what step 2+ should be based on account type
    switch (formData.accountType) {
      case "farmer":
        if (currentStep === 2) return renderFarmingTypeStep();
        if (currentStep === 3) return renderFarmingDetailsStep();
        if (currentStep === 4) return renderPersonalInfoStep();
        break;
      case "customer":
        if (currentStep === 2) return renderPersonalInfoStep();
        break;
      case "business_entity":
        if (currentStep === 2) return renderBusinessInfoStep();
        break;
      case "supplier":
        if (currentStep === 2) return renderSupplierTypeStep();
        if (currentStep === 3) {
          return formData.supplierType === "business" ? renderBusinessInfoStep() : renderPersonalInfoStep();
        }
        break;
      case "labor_worker":
        if (currentStep === 2) return renderPersonalInfoStep();
        if (currentStep === 3) return renderLabourServicesStep();
        break;
      case "delivery_person":
        if (currentStep === 2) return renderSupplierTypeStep();
        if (currentStep === 3) {
          return formData.deliveryType === "business" ? renderBusinessInfoStep() : renderPersonalInfoStep();
        }
        break;
    }
    
    return <div>Step not found</div>;
  };

  const canProceed = () => {
    if (currentStep === 1) return formData.accountType !== "";
    if (emailExists) return false;
    // Add more validation as needed
    return true;
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Carousel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-600 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <ImageWithFallback
          src={carouselImages[carouselIndex].url}
          alt={carouselImages[carouselIndex].title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-10 flex flex-col justify-center items-center text-white p-12">
          <div className="text-center space-y-6">
            <h2 className="text-4xl font-bold">{carouselImages[carouselIndex].title}</h2>
            <p className="text-xl opacity-90">{carouselImages[carouselIndex].subtitle}</p>
          </div>
          
          {/* Carousel indicators */}
          <div className="flex space-x-2 mt-8">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCarouselIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === carouselIndex ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
          
          {/* Manual navigation */}
          <div className="flex space-x-4 mt-4">
            <button
              onClick={() => setCarouselIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCarouselIndex((prev) => (prev + 1) % carouselImages.length)}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AB</span>
              </div>
              <CardTitle>Agro-Bridge</CardTitle>
            </div>
            <CardDescription>
              Join the agricultural community - Step {currentStep} of {totalSteps}
            </CardDescription>
            <Progress value={(currentStep / totalSteps) * 100} className="mt-2" />
          </CardHeader>
          
          <CardContent className="space-y-6">
            {renderCurrentStep()}
            
            {error && (
              <div className="text-destructive text-sm">{error}</div>
            )}
            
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
                  disabled={!canProceed() || isLoading}
                  className="flex items-center space-x-2"
                >
                  {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isLoading ? "Creating Account..." : "Create Account"}</span>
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
            
            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <a href="/signin" className="text-primary hover:underline">
                Sign in
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}