import React, { useState } from 'react'
import { Star, Shield, Clock, MapPin, Award, Filter } from 'lucide-react'

export default function BuyerMarketplace() {
  const [filters, setFilters] = useState({
    rating: 'all',
    payoutSpeed: 'all',
    location: 'all',
    fees: 'all'
  })

  const buyers = [
    {
      id: 1,
      name: "GoldMax Pro",
      logo: "🏆",
      rating: 4.9,
      reviews: 1240,
      established: 2015,
      payoutSpeed: "Same day",
      avgPercentage: 92,
      location: "New York, NY",
      specialties: ["Jewelry", "Coins", "Bars"],
      features: ["Free shipping", "24hr payout", "Premium buyer", "A+ BBB Rating"],
      fees: "No fees",
      minOrder: "$50",
      maxCoverage: "$50,000",
      verified: true,
      topRated: true,
      description: "Leading gold buyer with over 8 years of experience. Specializes in premium service for high-value items."
    },
    {
      id: 2,
      name: "Precious Metals Co",
      logo: "💎",
      rating: 4.8,
      reviews: 890,
      established: 2012,
      payoutSpeed: "2-3 days",
      avgPercentage: 89,
      location: "Los Angeles, CA",
      specialties: ["Jewelry", "Dental Gold", "Scrap"],
      features: ["Free shipping", "Insured up to $10k", "Family owned"],
      fees: "$5 processing",
      minOrder: "$25",
      maxCoverage: "$25,000",
      verified: true,
      topRated: false
    },
    {
      id: 3,
      name: "Liberty Gold Exchange",
      logo: "🦅",
      rating: 4.7,
      reviews: 650,
      established: 2018,
      payoutSpeed: "1-2 days",
      avgPercentage: 87,
      location: "Chicago, IL",
      specialties: ["Coins", "Bullion", "Jewelry"],
      features: ["Free shipping", "A+ BBB rating", "Military discount"],
      fees: "$3 processing",
      minOrder: "$100",
      maxCoverage: "$15,000",
      verified: true,
      topRated: false
    },
    {
      id: 4,
      name: "Nationwide Gold",
      logo: "🇺🇸",
      rating: 4.6,
      reviews: 420,
      established: 2010,
      payoutSpeed: "3-5 days",
      avgPercentage: 85,
      location: "Dallas, TX",
      specialties: ["Jewelry", "Watches", "Silver"],
      features: ["Free shipping", "Family owned", "20+ years experience"],
      fees: "No fees",
      minOrder: "$20",
      maxCoverage: "$20,000",
      verified: true,
      topRated: false
    },
    {
      id: 5,
      name: "QuickGold Buyers",
      logo: "⚡",
      rating: 4.5,
      reviews: 310,
      established: 2020,
      payoutSpeed: "1-3 days",
      avgPercentage: 83,
      location: "Miami, FL",
      specialties: ["Jewelry", "Coins"],
      features: ["Fast processing", "Online tracking", "Mobile app"],
      fees: "$2 processing",
      minOrder: "$30",
      maxCoverage: "$10,000",
      verified: true,
      topRated: false
    },
    {
      id: 6,
      name: "Heritage Gold Co",
      logo: "🏛️",
      rating: 4.4,
      reviews: 280,
      established: 2008,
      payoutSpeed: "2-4 days",
      avgPercentage: 81,
      location: "Denver, CO",
      specialties: ["Antique Jewelry", "Coins", "Collectibles"],
      features: ["Antique specialist", "Free appraisal", "Estate buyers"],
      fees: "3% of value",
      minOrder: "$75",
      maxCoverage: "$30,000",
      verified: true,
      topRated: false
    }
  ]

  const filteredBuyers = buyers.filter(buyer => {
    if (filters.rating !== 'all') {
      const minRating = parseFloat(filters.rating)
      if (buyer.rating < minRating) return false
    }
    
    if (filters.payoutSpeed !== 'all') {
      if (filters.payoutSpeed === 'same-day' && !buyer.payoutSpeed.includes('Same day')) return false
      if (filters.payoutSpeed === '1-2-days' && !buyer.payoutSpeed.includes('1-2 days')) return false
    }
    
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Verified Gold Buyer Marketplace</h1>
        <p className="text-lg text-text-muted">
          Compare trusted buyers, read reviews, and choose the best offer for your gold
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filter Buyers
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Minimum Rating</label>
                <select
                  value={filters.rating}
                  onChange={(e) => setFilters({...filters, rating: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Ratings</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.7">4.7+ Stars</option>
                  <option value="4.8">4.8+ Stars</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Payout Speed</label>
                <select
                  value={filters.payoutSpeed}
                  onChange={(e) => setFilters({...filters, payoutSpeed: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">Any Speed</option>
                  <option value="same-day">Same Day</option>
                  <option value="1-2-days">1-2 Days</option>
                  <option value="3-5-days">3-5 Days</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Fees</label>
                <select
                  value={filters.fees}
                  onChange={(e) => setFilters({...filters, fees: e.target.value})}
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">Any Fees</option>
                  <option value="no-fees">No Fees</option>
                  <option value="low-fees">Under $5</option>
                </select>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-blue-800">
                Higher-rated buyers often offer better prices and faster service, 
                even if they charge small processing fees.
              </p>
            </div>
          </div>
        </div>

        {/* Buyers Grid */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">
              {filteredBuyers.length} Verified Buyers
            </h2>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Shield className="w-4 h-4 text-success-500" />
              <span>All buyers verified & insured</span>
            </div>
          </div>

          <div className="space-y-6">
            {filteredBuyers.map((buyer) => (
              <BuyerCard key={buyer.id} buyer={buyer} />
            ))}
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg text-center">
            <h3 className="font-semibold mb-2">Don't see what you're looking for?</h3>
            <p className="text-text-muted mb-4">
              We're constantly adding new verified buyers to our marketplace.
            </p>
            <button className="btn-secondary">
              Request New Buyer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function BuyerCard({ buyer }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`card p-6 ${buyer.topRated ? 'ring-2 ring-primary-500' : ''}`}>
      {buyer.topRated && (
        <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium inline-flex items-center space-x-1 mb-4">
          <Award className="w-4 h-4" />
          <span>Top Rated Buyer</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="text-3xl">{buyer.logo}</div>
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-xl font-bold">{buyer.name}</h3>
              {buyer.verified && (
                <div className="trust-badge text-xs">
                  <Shield className="w-3 h-3" />
                  Verified
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-text-muted">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-primary-500 fill-current" />
                <span className="font-medium">{buyer.rating}</span>
                <span>({buyer.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{buyer.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{buyer.payoutSpeed}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">
            {buyer.avgPercentage}%
          </div>
          <div className="text-sm text-text-muted">avg. of melt value</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-sm text-text-muted mb-1">Specialties</div>
          <div className="flex flex-wrap gap-1">
            {buyer.specialties.map((specialty, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                {specialty}
              </span>
            ))}
          </div>
        </div>
        
        <div>
          <div className="text-sm text-text-muted mb-1">Key Features</div>
          <div className="text-sm">
            {buyer.features.slice(0, 2).join(', ')}
            {buyer.features.length > 2 && (
              <button 
                onClick={() => setExpanded(!expanded)}
                className="text-primary-600 ml-1"
              >
                {expanded ? 'less' : `+${buyer.features.length - 2} more`}
              </button>
            )}
          </div>
        </div>
      </div>

      {expanded && (
        <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <div className="text-sm text-text-muted">Processing Fees</div>
            <div className="font-medium">{buyer.fees}</div>
          </div>
          <div>
            <div className="text-sm text-text-muted">Minimum Order</div>
            <div className="font-medium">{buyer.minOrder}</div>
          </div>
          <div>
            <div className="text-sm text-text-muted">Max Coverage</div>
            <div className="font-medium">{buyer.maxCoverage}</div>
          </div>
          <div className="md:col-span-3">
            <div className="text-sm text-text-muted">About</div>
            <div className="text-sm">{buyer.description}</div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button className="flex-1 btn-primary">
          Get Quote from {buyer.name}
        </button>
        <button className="btn-secondary">
          View Reviews
        </button>
        <button 
          onClick={() => setExpanded(!expanded)}
          className="btn-secondary"
        >
          {expanded ? 'Less Info' : 'More Info'}
        </button>
      </div>
    </div>
  )
}