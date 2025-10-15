import React from 'react'
import { Star, Shield, Clock, DollarSign } from 'lucide-react'

export default function Hero({ onGetStarted }) {
  return (
    <section className="relative bg-gradient-to-b from-primary-50 to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 mb-6">
              <div className="trust-badge">
                <Shield className="w-4 h-4" />
                <span>Fully Insured & Verified</span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Sell your gold with 
              <span className="text-primary-600"> confidence</span>
            </h1>

            <p className="text-xl text-text-muted mb-8 leading-relaxed">
              Transparent prices, instant offers, guaranteed trust. 
              Get the best value for your gold jewelry and coins—all from your phone.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={onGetStarted}
                className="btn-primary text-lg px-8 py-4 rounded-xl"
              >
                Get Instant Quote
              </button>
              <button className="btn-secondary text-lg px-8 py-4 rounded-xl">
                Learn How It Works
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 text-sm text-text-muted">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-primary-500 fill-current" />
                <span className="font-medium">4.9/5</span>
                <span>from 2,400+ reviews</span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign className="w-5 h-5 text-success-500" />
                <span>$2.4M+ paid out</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-card p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">💍</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Your Gold Ring</h3>
                <p className="text-text-muted">14K • 3.2g estimated</p>
              </div>

              <div className="space-y-3 mb-6">
                <OfferCard 
                  buyer="GoldMax Pro"
                  amount="$187"
                  rating="4.9"
                  timeline="Same day"
                  isFeatured
                />
                <OfferCard 
                  buyer="Precious Metals Co"
                  amount="$182"
                  rating="4.8"
                  timeline="2-3 days"
                />
                <OfferCard 
                  buyer="Liberty Gold"
                  amount="$179"
                  rating="4.7"
                  timeline="1-2 days"
                />
              </div>

              <button className="w-full btn-primary">
                Accept Best Offer
              </button>

              <p className="text-xs text-text-muted text-center mt-3">
                Based on current spot price: $1,952/oz
              </p>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-success-500 text-white px-3 py-1 rounded-full text-sm font-medium animate-pulse">
              Live Pricing
            </div>
            <div className="absolute -bottom-4 -right-4 bg-trust-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              <Shield className="w-4 h-4 inline mr-1" />
              Insured
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function OfferCard({ buyer, amount, rating, timeline, isFeatured = false }) {
  return (
    <div className={`p-3 rounded-lg border ${
      isFeatured 
        ? 'border-primary-500 bg-primary-50' 
        : 'border-gray-200 bg-white'
    }`}>
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-medium text-sm">{buyer}</span>
            {isFeatured && (
              <span className="bg-primary-500 text-white text-xs px-2 py-0.5 rounded-full">
                Best
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1 text-xs text-text-muted">
            <Star className="w-3 h-3 text-primary-500 fill-current" />
            <span>{rating}</span>
            <span>•</span>
            <Clock className="w-3 h-3" />
            <span>{timeline}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg">{amount}</div>
          <div className="text-xs text-text-muted">+ insurance</div>
        </div>
      </div>
    </div>
  )
}