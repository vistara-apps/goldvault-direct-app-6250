import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import PriceComparison from './components/PriceComparison'
import AIAppraisal from './components/AIAppraisal'
import TransactionTracker from './components/TransactionTracker'
import ValueCalculator from './components/ValueCalculator'
import BuyerMarketplace from './components/BuyerMarketplace'
import Footer from './components/Footer'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [userSession, setUserSession] = useState(null)

  const handleGetStarted = () => {
    setCurrentView('price-check')
  }

  const handleStartAppraisal = () => {
    setCurrentView('ai-appraisal')
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'price-check':
        return <PriceComparison onStartAppraisal={handleStartAppraisal} />
      case 'ai-appraisal':
        return <AIAppraisal onTransactionStart={(transaction) => {
          setUserSession({ currentTransaction: transaction })
          setCurrentView('transaction-tracker')
        }} />
      case 'transaction-tracker':
        return <TransactionTracker transaction={userSession?.currentTransaction} />
      case 'calculator':
        return <ValueCalculator />
      case 'marketplace':
        return <BuyerMarketplace />
      default:
        return (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Why Choose GoldVault Direct?
                  </h2>
                  <p className="text-lg text-text-muted max-w-2xl mx-auto">
                    Experience the most transparent and secure way to sell your gold
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <FeatureCard
                    icon="🔍"
                    title="Instant Price Comparison"
                    description="Compare offers from 5+ verified buyers in real-time against current gold spot prices"
                  />
                  <FeatureCard
                    icon="📱"
                    title="AI Mobile Appraisal"
                    description="Get a preliminary quote in under 2 minutes by simply uploading photos"
                  />
                  <FeatureCard
                    icon="🛡️"
                    title="Full Transaction Insurance"
                    description="Every transaction is covered by third-party insurance for complete peace of mind"
                  />
                </div>
              </div>
            </section>
          </>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        currentView={currentView} 
        onNavigate={setCurrentView}
        userSession={userSession}
      />
      <main>
        {renderCurrentView()}
      </main>
      <Footer />
    </div>
  )
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="card p-8 text-center">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-text-muted">{description}</p>
    </div>
  )
}

export default App