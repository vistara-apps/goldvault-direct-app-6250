import React, { useState, useEffect } from 'react'
import { TrendingUp, Star, Clock, Shield, Calculator } from 'lucide-react'

export default function PriceComparison({ onStartAppraisal }) {
  const [goldData, setGoldData] = useState({
    weight: 3.2,
    karat: 14,
    itemType: 'ring'
  })
  const [spotPrice, setSpotPrice] = useState(1952.40)
  const [offers, setOffers] = useState([])

  // Mock spot price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSpotPrice(prev => prev + (Math.random() - 0.5) * 2)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Generate offers based on gold data
  useEffect(() => {
    const meltValue = calculateMeltValue(goldData.weight, goldData.karat, spotPrice)
    const mockOffers = [
      {
        id: 1,
        buyer: "GoldMax Pro",
        logo: "🏆",
        offer: Math.round(meltValue * 0.92),
        percentage: 92,
        rating: 4.9,
        reviews: 1240,
        payoutTime: "Same day",
        fees: "$0",
        features: ["Free shipping", "24hr payout", "Premium buyer"],
        isFeatured: true
      },
      {
        id: 2,
        buyer: "Precious Metals Co",
        logo: "💎",
        offer: Math.round(meltValue * 0.89),
        percentage: 89,
        rating: 4.8,
        reviews: 890,
        payoutTime: "2-3 days",
        fees: "$5",
        features: ["Free shipping", "Insured up to $10k"]
      },
      {
        id: 3,
        buyer: "Liberty Gold Exchange",
        logo: "🦅",
        offer: Math.round(meltValue * 0.87),
        percentage: 87,
        rating: 4.7,
        reviews: 650,
        payoutTime: "1-2 days",
        fees: "$3",
        features: ["Free shipping", "A+ BBB rating"]
      },
      {
        id: 4,
        buyer: "Nationwide Gold",
        logo: "🇺🇸",
        offer: Math.round(meltValue * 0.85),
        percentage: 85,
        rating: 4.6,
        reviews: 420,
        payoutTime: "3-5 days",
        fees: "$0",
        features: ["Free shipping", "Family owned"]
      },
      {
        id: 5,
        buyer: "QuickGold Buyers",
        logo: "⚡",
        offer: Math.round(meltValue * 0.83),
        percentage: 83,
        rating: 4.5,
        reviews: 310,
        payoutTime: "1-3 days",
        fees: "$2",
        features: ["Fast processing", "Online tracking"]
      }
    ]
    setOffers(mockOffers)
  }, [goldData, spotPrice])

  const calculateMeltValue = (weight, karat, spotPrice) => {
    const purity = karat / 24
    const gramsToOz = weight / 31.1035
    return gramsToOz * spotPrice * purity
  }

  const meltValue = calculateMeltValue(goldData.weight, goldData.karat, spotPrice)

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Quick Price Check</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Item Type</label>
                <select 
                  value={goldData.itemType}
                  onChange={(e) => setGoldData({...goldData, itemType: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="ring">Ring</option>
                  <option value="necklace">Necklace</option>
                  <option value="bracelet">Bracelet</option>
                  <option value="earrings">Earrings</option>
                  <option value="coin">Gold Coin</option>
                  <option value="bar">Gold Bar</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Weight (grams) 
                  <span className="text-text-muted text-xs ml-1">estimated</span>
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={goldData.weight}
                  onChange={(e) => setGoldData({...goldData, weight: parseFloat(e.target.value) || 0})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="3.2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Karat Purity</label>
                <select 
                  value={goldData.karat}
                  onChange={(e) => setGoldData({...goldData, karat: parseInt(e.target.value)})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="10">10K (41.7% gold)</option>
                  <option value="14">14K (58.3% gold)</option>
                  <option value="18">18K (75% gold)</option>
                  <option value="22">22K (91.7% gold)</option>
                  <option value="24">24K (99.9% gold)</option>
                </select>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-text-muted">Current spot price:</span>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-success-500" />
                  <span className="font-medium">${spotPrice.toFixed(2)}/oz</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Estimated melt value:</span>
                <span className="font-bold text-primary-600">${meltValue.toFixed(0)}</span>
              </div>
            </div>

            <button 
              onClick={onStartAppraisal}
              className="w-full mt-6 bg-primary-500 hover:bg-primary-600 text-white font-medium py-3 rounded-lg transition-colors duration-200"
            >
              Get Exact Appraisal with Photos
            </button>
          </div>
        </div>

        {/* Offers List */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Live Offers from Verified Buyers</h2>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <span>Updated in real-time</span>
            </div>
          </div>

          <div className="space-y-4">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-2">💡 Want a more accurate quote?</h3>
            <p className="text-sm text-text-muted mb-4">
              Upload photos of your gold for AI-powered appraisal and get exact offers within 2 minutes.
            </p>
            <button 
              onClick={onStartAppraisal}
              className="btn-primary"
            >
              Start AI Appraisal
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function OfferCard({ offer }) {
  return (
    <div className={`card p-6 ${offer.isFeatured ? 'ring-2 ring-primary-500' : ''}`}>
      {offer.isFeatured && (
        <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium inline-block mb-4">
          🏆 Best Offer
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{offer.logo}</div>
          <div>
            <h3 className="font-semibold text-lg">{offer.buyer}</h3>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-primary-500 fill-current" />
                <span>{offer.rating}</span>
                <span>({offer.reviews} reviews)</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{offer.payoutTime}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-3xl font-bold text-gray-900">${offer.offer}</div>
          <div className="text-sm text-text-muted">
            {offer.percentage}% of melt value
          </div>
          <div className="text-sm text-text-muted">Fees: {offer.fees}</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {offer.features.map((feature, index) => (
          <span key={index} className="trust-badge text-xs">
            <Shield className="w-3 h-3" />
            {feature}
          </span>
        ))}
      </div>

      <button className={`w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
        offer.isFeatured 
          ? 'bg-primary-500 hover:bg-primary-600 text-white' 
          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
      }`}>
        Select This Offer
      </button>
    </div>
  )
}