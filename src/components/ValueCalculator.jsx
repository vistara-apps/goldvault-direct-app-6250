import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Info, Calculator } from 'lucide-react'

export default function ValueCalculator() {
  const [calculator, setCalculator] = useState({
    weight: 5.0,
    karat: 14,
    itemType: 'jewelry',
    condition: 'good'
  })
  
  const [spotPrice, setSpotPrice] = useState(1952.40)
  const [priceHistory, setPriceHistory] = useState([])

  // Mock price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotPrice(prev => {
        const change = (Math.random() - 0.5) * 5
        return Math.max(1800, Math.min(2100, prev + change))
      })
    }, 3000)

    // Generate mock price history
    const history = []
    for (let i = 30; i >= 0; i--) {
      history.push({
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000),
        price: 1952 + Math.sin(i / 5) * 50 + (Math.random() - 0.5) * 20
      })
    }
    setPriceHistory(history)

    return () => clearInterval(interval)
  }, [])

  const calculateValues = () => {
    const purity = calculator.karat / 24
    const gramsToOz = calculator.weight / 31.1035
    const meltValue = gramsToOz * spotPrice * purity
    
    // Different percentages based on item type and condition
    const percentages = {
      jewelry: { excellent: 0.85, good: 0.80, fair: 0.75 },
      coins: { excellent: 0.95, good: 0.92, fair: 0.88 },
      bars: { excellent: 0.98, good: 0.95, fair: 0.92 }
    }
    
    const percentage = percentages[calculator.itemType][calculator.condition]
    const expectedOffer = meltValue * percentage
    
    return {
      meltValue,
      expectedOffer,
      percentage: percentage * 100,
      buyerMargin: (1 - percentage) * 100,
      refiningCost: 2, // Fixed $2 cost
      dailyChange: (Math.random() - 0.5) * 20
    }
  }

  const values = calculateValues()

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Gold Value Calculator</h1>
        <p className="text-lg text-text-muted">
          Learn how gold pricing works and estimate your item's value
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calculator Inputs */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Calculator className="w-5 h-5 mr-2" />
              Item Details
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Item Type</label>
                <select
                  value={calculator.itemType}
                  onChange={(e) => setCalculator({...calculator, itemType: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="jewelry">Jewelry (rings, necklaces, etc.)</option>
                  <option value="coins">Gold Coins</option>
                  <option value="bars">Gold Bars</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Weight: {calculator.weight}g
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="100"
                  step="0.1"
                  value={calculator.weight}
                  onChange={(e) => setCalculator({...calculator, weight: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>0.5g</span>
                  <span>100g</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Karat Purity</label>
                <div className="grid grid-cols-2 gap-2">
                  {[10, 14, 18, 22].map(karat => (
                    <button
                      key={karat}
                      onClick={() => setCalculator({...calculator, karat})}
                      className={`p-3 rounded-lg border text-sm font-medium transition-colors duration-200 ${
                        calculator.karat === karat
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {karat}K ({(karat/24*100).toFixed(1)}%)
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Condition</label>
                <select
                  value={calculator.condition}
                  onChange={(e) => setCalculator({...calculator, condition: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="excellent">Excellent (like new)</option>
                  <option value="good">Good (minor wear)</option>
                  <option value="fair">Fair (significant wear)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Current Market Data */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">Current Market Data</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
                <div>
                  <div className="text-sm text-text-muted">Gold Spot Price</div>
                  <div className="text-2xl font-bold">${spotPrice.toFixed(2)}/oz</div>
                </div>
                <div className={`flex items-center space-x-1 ${
                  values.dailyChange > 0 ? 'text-success-600' : 'text-red-600'
                }`}>
                  {values.dailyChange > 0 ? (
                    <TrendingUp className="w-5 h-5" />
                  ) : (
                    <TrendingDown className="w-5 h-5" />
                  )}
                  <span className="font-medium">
                    ${Math.abs(values.dailyChange).toFixed(2)} (24h)
                  </span>
                </div>
              </div>

              <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-text-muted">Price Chart (Last 30 Days)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Value Breakdown */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">Value Breakdown</h2>
            
            <div className="space-y-6">
              <CalculationStep
                title="Melt Value"
                description="Pure gold content × spot price"
                value={values.meltValue}
                formula={`${calculator.weight}g × ${(calculator.karat/24*100).toFixed(1)}% × $${spotPrice.toFixed(0)}/oz`}
              />

              <CalculationStep
                title="Expected Offer Range"
                description="What buyers typically pay"
                value={values.expectedOffer}
                percentage={values.percentage}
                isResult
              />
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Why not 100% of melt value?</h3>
              <div className="space-y-2 text-sm text-blue-800">
                <div className="flex justify-between">
                  <span>Refining costs:</span>
                  <span>2-5%</span>
                </div>
                <div className="flex justify-between">
                  <span>Buyer profit margin:</span>
                  <span>5-15%</span>
                </div>
                <div className="flex justify-between">
                  <span>Processing & overhead:</span>
                  <span>3-8%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scenario Analysis */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">What If Scenarios</h2>
            
            <div className="space-y-4">
              <ScenarioCard
                title="If gold price increases 5%"
                change="+5%"
                newValue={values.expectedOffer * 1.05}
                difference={values.expectedOffer * 0.05}
                positive
              />
              
              <ScenarioCard
                title="If gold price decreases 5%"
                change="-5%"
                newValue={values.expectedOffer * 0.95}
                difference={values.expectedOffer * 0.05}
                positive={false}
              />
              
              <ScenarioCard
                title="If selling to premium buyer"
                change="+3%"
                newValue={values.expectedOffer * 1.03}
                difference={values.expectedOffer * 0.03}
                positive
                description="Some buyers pay above market rates"
              />
            </div>

            <div className="mt-6">
              <button className="w-full btn-primary">
                Get Real Offers for Your Gold
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Content */}
      <div className="mt-12 grid md:grid-cols-3 gap-6">
        <EducationCard
          icon="📊"
          title="Understanding Spot Price"
          description="The spot price is the current market price for immediate delivery of gold. It changes constantly during trading hours."
        />
        <EducationCard
          icon="🔍"
          title="Karat vs Purity"
          description="24K is pure gold (99.9%), 18K is 75% gold, 14K is 58.3% gold. Higher karat = higher value per gram."
        />
        <EducationCard
          icon="⚖️"
          title="Weight Matters"
          description="Gold is priced by weight, typically in troy ounces (31.1g). Accurate weight is crucial for fair pricing."
        />
      </div>
    </div>
  )
}

function CalculationStep({ title, description, value, formula, percentage, isResult = false }) {
  return (
    <div className={`p-4 rounded-lg ${isResult ? 'bg-primary-50 ring-2 ring-primary-200' : 'bg-gray-50'}`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className={`font-semibold ${isResult ? 'text-primary-900' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className="text-sm text-text-muted">{description}</p>
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold ${isResult ? 'text-primary-600' : 'text-gray-900'}`}>
            ${value.toFixed(0)}
          </div>
          {percentage && (
            <div className="text-sm text-text-muted">{percentage.toFixed(0)}% of melt</div>
          )}
        </div>
      </div>
      {formula && (
        <div className="text-xs text-text-muted font-mono bg-white px-2 py-1 rounded">
          {formula}
        </div>
      )}
    </div>
  )
}

function ScenarioCard({ title, change, newValue, difference, positive, description }) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-medium">{title}</h4>
          {description && <p className="text-xs text-text-muted">{description}</p>}
        </div>
        <div className="text-right">
          <div className="font-bold">${newValue.toFixed(0)}</div>
          <div className={`text-sm ${positive ? 'text-success-600' : 'text-red-600'}`}>
            {positive ? '+' : '-'}${difference.toFixed(0)}
          </div>
        </div>
      </div>
    </div>
  )
}

function EducationCard({ icon, title, description }) {
  return (
    <div className="card p-6 text-center">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-text-muted">{description}</p>
    </div>
  )
}