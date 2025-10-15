import React from 'react'
import { Shield, Calculator, Users, Menu, X } from 'lucide-react'

export default function Header({ currentView, onNavigate, userSession }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Price Check', id: 'price-check' },
    { name: 'Calculator', id: 'calculator' },
    { name: 'Buyers', id: 'marketplace' },
  ]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">GoldVault Direct</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  currentView === item.id
                    ? 'text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {userSession ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-text-muted">Welcome back</span>
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-700">U</span>
                </div>
              </div>
            ) : (
              <>
                <button className="text-sm font-medium text-gray-600 hover:text-gray-900">
                  Sign In
                </button>
                <button 
                  onClick={() => onNavigate('price-check')}
                  className="btn-primary text-sm"
                >
                  Start Selling
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-3">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                    currentView === item.id
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-3 border-t border-gray-200">
                <button 
                  onClick={() => {
                    onNavigate('price-check')
                    setMobileMenuOpen(false)
                  }}
                  className="btn-primary w-full text-sm"
                >
                  Start Selling
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}