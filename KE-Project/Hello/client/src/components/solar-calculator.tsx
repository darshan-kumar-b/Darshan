import { useState } from "react";
import { Calculator, Home, Zap, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CalculatorInputs {
  homeSize: string;
  monthlyBill: string;
  roofType: string;
  sunlightHours: string;
  electricityRate: string;
}

interface CalculatorResults {
  systemSize: number;
  estimatedCost: number;
  annualSavings: number;
  paybackPeriod: number;
  co2Reduction: number;
}

export default function SolarCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    homeSize: '',
    monthlyBill: '',
    roofType: '',
    sunlightHours: '',
    electricityRate: ''
  });
  
  const [results, setResults] = useState<CalculatorResults | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleInputChange = (field: keyof CalculatorInputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const calculateSolar = async () => {
    if (!inputs.homeSize || !inputs.monthlyBill || !inputs.roofType || !inputs.sunlightHours || !inputs.electricityRate) {
      return;
    }

    setIsCalculating(true);
    
    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const homeSize = parseInt(inputs.homeSize);
    const monthlyBill = parseFloat(inputs.monthlyBill);
    const sunlightHours = parseFloat(inputs.sunlightHours);
    const electricityRate = parseFloat(inputs.electricityRate);

    // Basic solar calculation logic
    const monthlyUsage = monthlyBill / electricityRate; // kWh per month
    const dailyUsage = monthlyUsage / 30; // kWh per day
    const systemSize = Math.ceil(dailyUsage / sunlightHours); // kW system size

    // Cost calculations based on typical industry rates
    const costPerWatt = inputs.roofType === 'tile' ? 3.2 : inputs.roofType === 'metal' ? 2.8 : 3.0;
    const systemCost = systemSize * 1000 * costPerWatt;
    
    // Federal tax credit (30% as of 2024)
    const taxCredit = systemCost * 0.30;
    const netCost = systemCost - taxCredit;

    // Savings calculations
    const annualProduction = systemSize * sunlightHours * 365;
    const annualSavings = Math.min(annualProduction * electricityRate, monthlyBill * 12);
    const paybackPeriod = netCost / annualSavings;
    
    // Environmental impact (average 0.92 lbs CO2 per kWh)
    const co2Reduction = annualProduction * 0.92;

    setResults({
      systemSize,
      estimatedCost: netCost,
      annualSavings,
      paybackPeriod,
      co2Reduction
    });
    
    setIsCalculating(false);
  };

  return (
    <section id="calculator" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4" data-testid="calculator-title">
            Solar Savings Calculator
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="calculator-description">
            Get an instant estimate of your solar installation cost and potential savings
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calculator Form */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <Calculator className="text-solar-green text-2xl mr-3" />
              <h3 className="text-2xl font-bold text-gray-800" data-testid="form-title">
                Calculate Your Savings
              </h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="homeSize">Home Size (sq ft)</Label>
                <Input
                  id="homeSize"
                  type="number"
                  placeholder="e.g., 2000"
                  value={inputs.homeSize}
                  onChange={(e) => handleInputChange('homeSize', e.target.value)}
                  data-testid="input-home-size"
                />
              </div>
              
              <div>
                <Label htmlFor="monthlyBill">Average Monthly Electric Bill ($)</Label>
                <Input
                  id="monthlyBill"
                  type="number"
                  placeholder="e.g., 150"
                  value={inputs.monthlyBill}
                  onChange={(e) => handleInputChange('monthlyBill', e.target.value)}
                  data-testid="input-monthly-bill"
                />
              </div>
              
              <div>
                <Label htmlFor="roofType">Roof Type</Label>
                <Select value={inputs.roofType} onValueChange={(value) => handleInputChange('roofType', value)}>
                  <SelectTrigger data-testid="select-roof-type">
                    <SelectValue placeholder="Select roof type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asphalt">Asphalt Shingles</SelectItem>
                    <SelectItem value="tile">Tile</SelectItem>
                    <SelectItem value="metal">Metal</SelectItem>
                    <SelectItem value="flat">Flat Roof</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="sunlightHours">Daily Sunlight Hours</Label>
                <Select value={inputs.sunlightHours} onValueChange={(value) => handleInputChange('sunlightHours', value)}>
                  <SelectTrigger data-testid="select-sunlight-hours">
                    <SelectValue placeholder="Select sunlight hours" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4">4 hours (Low sun)</SelectItem>
                    <SelectItem value="5">5 hours (Moderate sun)</SelectItem>
                    <SelectItem value="6">6 hours (Good sun)</SelectItem>
                    <SelectItem value="7">7 hours (Excellent sun)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="electricityRate">Electricity Rate ($/kWh)</Label>
                <Input
                  id="electricityRate"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 0.12"
                  value={inputs.electricityRate}
                  onChange={(e) => handleInputChange('electricityRate', e.target.value)}
                  data-testid="input-electricity-rate"
                />
              </div>
              
              <Button
                onClick={calculateSolar}
                className="w-full bg-solar-green hover:bg-green-600 text-white px-6 py-4 text-lg"
                disabled={isCalculating || !inputs.homeSize || !inputs.monthlyBill || !inputs.roofType || !inputs.sunlightHours || !inputs.electricityRate}
                data-testid="button-calculate"
              >
                {isCalculating ? "Calculating..." : "Calculate Solar Savings"}
              </Button>
            </div>
          </div>
          
          {/* Results */}
          <div className="space-y-6">
            {results ? (
              <>
                <Card data-testid="results-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-800">
                      <Home className="text-solar-green mr-2" />
                      System Recommendation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-solar-green mb-2" data-testid="system-size">
                        {results.systemSize} kW
                      </div>
                      <p className="text-gray-600">Recommended System Size</p>
                    </div>
                  </CardContent>
                </Card>
                
                <Card data-testid="cost-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-800">
                      <DollarSign className="text-solar-green mr-2" />
                      Investment & Savings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Estimated Cost (after tax credit):</span>
                      <span className="font-bold text-lg" data-testid="estimated-cost">
                        ${results.estimatedCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Annual Savings:</span>
                      <span className="font-bold text-lg text-solar-green" data-testid="annual-savings">
                        ${results.annualSavings.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Payback Period:</span>
                      <span className="font-bold text-lg" data-testid="payback-period">
                        {results.paybackPeriod.toFixed(1)} years
                      </span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card data-testid="environmental-card">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-800">
                      <TrendingUp className="text-solar-green mr-2" />
                      Environmental Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-solar-green mb-2" data-testid="co2-reduction">
                        {results.co2Reduction.toLocaleString()} lbs
                      </div>
                      <p className="text-gray-600">CO₂ Reduced Annually</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Equivalent to planting {Math.round(results.co2Reduction / 48)} trees
                      </p>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="bg-solar-green/10 rounded-xl p-6 text-center" data-testid="cta-section">
                  <h4 className="text-lg font-bold text-gray-800 mb-2">Ready to Go Solar?</h4>
                  <p className="text-gray-600 mb-4">Get a detailed quote from our solar experts</p>
                  <Button 
                    onClick={() => {
                      const element = document.getElementById('contact');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="bg-solar-green hover:bg-green-600 text-white"
                    data-testid="button-get-quote"
                  >
                    Get Professional Quote
                  </Button>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl p-8 shadow-lg text-center" data-testid="placeholder-results">
                <Zap className="text-solar-amber text-6xl mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-2">See Your Solar Potential</h3>
                <p className="text-gray-600">
                  Fill out the form to get an instant estimate of your solar savings, system size, and environmental impact.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-500">
                  <div>
                    <div className="font-semibold text-gray-700">✓ System Size</div>
                    <div>Recommended kW capacity</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700">✓ Cost Analysis</div>
                    <div>Installation & savings</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700">✓ Payback Time</div>
                    <div>Return on investment</div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-700">✓ CO₂ Impact</div>
                    <div>Environmental benefits</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}