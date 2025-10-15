import React, { useState, useEffect } from 'react'
import { Package, CheckCircle, Clock, DollarSign, Truck, Search } from 'lucide-react'

export default function TransactionTracker({ transaction }) {
  const [currentStep, setCurrentStep] = useState(0)

  // Simulate transaction progress
  useEffect(() => {
    if (!transaction) return

    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < transaction.milestones.length - 1) {
          return prev + 1
        }
        clearInterval(interval)
        return prev
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [transaction])

  if (!transaction) {
    return (
      <div className="max-w-2xl mx-auto px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">No Active Transaction</h2>
        <p className="text-text-muted">Start by getting a quote for your gold.</p>
      </div>
    )
  }

  const steps = [
    {
      id: 'offer_accepted',
      title: 'Offer Accepted',
      description: 'You accepted the offer from ' + transaction.buyer,
      icon: CheckCircle,
      color: 'success'
    },
    {
      id: 'shipping_label',
      title: 'Shipping Label Generated',
      description: 'Print your prepaid insured shipping label',
      icon: Package,
      color: 'primary'
    },
    {
      id: 'item_received',
      title: 'Item Received',
      description: 'Your gold has been received by the buyer',
      icon: Truck,
      color: 'primary'
    },
    {
      id: 'final_appraisal',
      title: 'Final Appraisal Complete',
      description: 'Professional appraisal confirms the value',
      icon: Search,
      color: 'primary'
    },
    {
      id: 'payment_sent',
      title: 'Payment Sent',
      description: 'Your payment has been processed',
      icon: DollarSign,
      color: 'success'
    }
  ]

  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Transaction Status</h1>
        <p className="text-lg text-text-muted">
          Track your gold sale from acceptance to payment
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Transaction Summary */}
        <div className="md:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-4">Transaction Details</h2>
            
            <div className="space-y-4">
              <div>
                <span className="text-sm text-text-muted">Transaction ID</span>
                <div className="font-mono text-sm">{transaction.id}</div>
              </div>
              
              <div>
                <span className="text-sm text-text-muted">Item</span>
                <div className="font-medium capitalize">{transaction.itemType}</div>
              </div>
              
              <div>
                <span className="text-sm text-text-muted">Buyer</span>
                <div className="font-medium">{transaction.buyer}</div>
              </div>
              
              <div>
                <span className="text-sm text-text-muted">Estimated Value</span>
                <div className="text-2xl font-bold text-primary-600">
                  ${transaction.estimatedValue}
                </div>
              </div>
              
              <div>
                <span className="text-sm text-text-muted">Started</span>
                <div className="text-sm">{transaction.createdAt.toLocaleDateString()}</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Fully Insured</span>
              </div>
              <p className="text-sm text-blue-700">
                Your item is covered by $10,000 insurance during shipping and handling.
              </p>
            </div>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold mb-6">Progress Timeline</h2>
          
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStep
              const isActive = index === currentStep
              const Icon = step.icon

              return (
                <div key={step.id} className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted 
                      ? 'bg-success-500 text-white' 
                      : isActive 
                        ? 'bg-primary-500 text-white animate-pulse' 
                        : 'bg-gray-200 text-gray-500'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className={`card p-4 ${isActive ? 'ring-2 ring-primary-500' : ''}`}>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`font-semibold ${
                          isCompleted ? 'text-success-600' : isActive ? 'text-primary-600' : 'text-gray-500'
                        }`}>
                          {step.title}
                        </h3>
                        {isCompleted && (
                          <span className="text-xs text-success-600 bg-success-100 px-2 py-1 rounded-full">
                            Completed
                          </span>
                        )}
                        {isActive && (
                          <span className="text-xs text-primary-600 bg-primary-100 px-2 py-1 rounded-full">
                            In Progress
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-text-muted">{step.description}</p>
                      
                      {step.id === 'shipping_label' && isActive && (
                        <div className="mt-4 space-y-3">
                          <button className="btn-primary w-full">
                            Download Shipping Label
                          </button>
                          <div className="text-xs text-text-muted">
                            Print this label and attach it to your package. Drop off at any USPS location.
                          </div>
                        </div>
                      )}
                      
                      {step.id === 'payment_sent' && isCompleted && (
                        <div className="mt-4 p-3 bg-success-50 rounded-lg">
                          <div className="text-sm font-medium text-success-800">
                            Payment of ${transaction.estimatedValue} sent to your account
                          </div>
                          <div className="text-xs text-success-600 mt-1">
                            Funds will arrive in 1-2 business days
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Next Steps */}
          {currentStep < steps.length - 1 && (
            <div className="mt-8 p-6 bg-yellow-50 rounded-lg">
              <h3 className="font-semibold text-yellow-900 mb-2">What's Next?</h3>
              <p className="text-sm text-yellow-800">
                {currentStep === 0 && "Print your shipping label and send your item using the prepaid label."}
                {currentStep === 1 && "Your item is on its way to the buyer. You'll receive updates when it arrives."}
                {currentStep === 2 && "The buyer is conducting a final appraisal to confirm the value."}
                {currentStep === 3 && "Payment is being processed and will be sent to your account shortly."}
              </p>
            </div>
          )}

          {/* Support */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-sm text-text-muted mb-4">
              Our support team is here to help with any questions about your transaction.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="btn-secondary">
                Live Chat Support
              </button>
              <button className="btn-secondary">
                Call (855) 123-GOLD
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}