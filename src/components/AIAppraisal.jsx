import React, { useState } from 'react'
import { Upload, Camera, CheckCircle, AlertCircle, Loader } from 'lucide-react'

export default function AIAppraisal({ onTransactionStart }) {
  const [step, setStep] = useState('upload') // upload, processing, results
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [appraisalData, setAppraisalData] = useState(null)

  const handleFileUpload = (files) => {
    const fileArray = Array.from(files).slice(0, 3)
    setUploadedFiles(fileArray)
  }

  const processAppraisal = () => {
    setStep('processing')
    
    // Simulate AI processing
    setTimeout(() => {
      const mockAppraisal = {
        confidence: 94,
        detectedKarat: 14,
        estimatedWeight: 3.4,
        itemType: 'ring',
        condition: 'Good',
        hallmarkDetected: true,
        meltValue: 198.50,
        offers: [
          {
            buyer: "GoldMax Pro",
            amount: 189,
            percentage: 95,
            timeline: "Same day"
          },
          {
            buyer: "Precious Metals Co",
            amount: 185,
            percentage: 93,
            timeline: "2-3 days"
          },
          {
            buyer: "Liberty Gold",
            amount: 182,
            percentage: 92,
            timeline: "1-2 days"
          }
        ]
      }
      setAppraisalData(mockAppraisal)
      setStep('results')
    }, 3000)
  }

  const handleAcceptOffer = (offer) => {
    const transaction = {
      id: `TX-${Date.now()}`,
      itemType: appraisalData.itemType,
      estimatedValue: offer.amount,
      buyer: offer.buyer,
      status: 'pending_shipment',
      createdAt: new Date(),
      milestones: [
        { step: 'offer_accepted', completed: true, timestamp: new Date() },
        { step: 'shipping_label', completed: false },
        { step: 'item_received', completed: false },
        { step: 'final_appraisal', completed: false },
        { step: 'payment_sent', completed: false }
      ]
    }
    onTransactionStart(transaction)
  }

  if (step === 'upload') {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">AI-Powered Gold Appraisal</h1>
          <p className="text-lg text-text-muted">
            Upload 2-3 clear photos and get a precise quote in under 2 minutes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Upload Area */}
          <div className="card p-8">
            <h2 className="text-xl font-semibold mb-4">Upload Photos</h2>
            
            <UploadZone onFileUpload={handleFileUpload} />
            
            {uploadedFiles.length > 0 && (
              <div className="mt-6">
                <h3 className="font-medium mb-3">Uploaded Photos ({uploadedFiles.length}/3)</h3>
                <div className="grid grid-cols-3 gap-3">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="relative">
                      <img 
                        src={URL.createObjectURL(file)} 
                        alt={`Upload ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <div className="absolute -top-2 -right-2 bg-success-500 rounded-full p-1">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={processAppraisal}
              disabled={uploadedFiles.length === 0}
              className="w-full mt-6 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start AI Analysis
            </button>
          </div>

          {/* Tips */}
          <div className="space-y-6">
            <PhotoTip 
              icon="📷"
              title="Take clear, well-lit photos"
              description="Natural lighting works best. Avoid shadows and blurry images."
            />
            <PhotoTip 
              icon="🔍"
              title="Include hallmarks and stamps"
              description="Close-up photos of any markings help identify karat purity."
            />
            <PhotoTip 
              icon="📐"
              title="Show size reference"
              description="Include a coin or ruler in one photo for accurate size estimation."
            />
          </div>
        </div>
      </div>
    )
  }

  if (step === 'processing') {
    return (
      <div className="max-w-2xl mx-auto px-6 lg:px-8 py-16 text-center">
        <div className="card p-12">
          <Loader className="w-16 h-16 mx-auto mb-6 text-primary-500 animate-spin" />
          <h2 className="text-2xl font-bold mb-4">Analyzing Your Gold...</h2>
          <p className="text-text-muted mb-8">
            Our AI is examining your photos to determine karat purity, weight, and condition.
          </p>
          
          <div className="space-y-3 text-left">
            <ProcessingStep completed text="Photos uploaded successfully" />
            <ProcessingStep completed text="Detecting gold type and purity" />
            <ProcessingStep active text="Analyzing hallmarks and stamps" />
            <ProcessingStep text="Calculating estimated value" />
            <ProcessingStep text="Generating buyer offers" />
          </div>
        </div>
      </div>
    )
  }

  if (step === 'results') {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-success-100 text-success-700 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Analysis Complete - {appraisalData.confidence}% Confidence</span>
          </div>
          <h1 className="text-3xl font-bold">Your Gold Appraisal Results</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Appraisal Details */}
          <div className="md:col-span-1">
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-4">Detected Properties</h2>
              
              <div className="space-y-4">
                <DetailItem 
                  label="Item Type"
                  value={appraisalData.itemType}
                  icon="💍"
                />
                <DetailItem 
                  label="Karat Purity"
                  value={`${appraisalData.detectedKarat}K`}
                  icon="✨"
                />
                <DetailItem 
                  label="Estimated Weight"
                  value={`${appraisalData.estimatedWeight}g`}
                  icon="⚖️"
                />
                <DetailItem 
                  label="Condition"
                  value={appraisalData.condition}
                  icon="🔍"
                />
                <DetailItem 
                  label="Hallmark"
                  value={appraisalData.hallmarkDetected ? "Detected" : "Not found"}
                  icon="🏷️"
                />
              </div>

              <div className="mt-6 p-4 bg-primary-50 rounded-lg">
                <div className="text-sm text-text-muted mb-1">Estimated Melt Value</div>
                <div className="text-2xl font-bold text-primary-600">
                  ${appraisalData.meltValue.toFixed(0)}
                </div>
              </div>
            </div>
          </div>

          {/* Live Offers */}
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Live Offers from Verified Buyers</h2>
            
            <div className="space-y-4">
              {appraisalData.offers.map((offer, index) => (
                <div key={index} className={`card p-6 ${index === 0 ? 'ring-2 ring-primary-500' : ''}`}>
                  {index === 0 && (
                    <div className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium inline-block mb-4">
                      🏆 Highest Offer
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{offer.buyer}</h3>
                      <p className="text-text-muted">Payment in {offer.timeline}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">${offer.amount}</div>
                      <div className="text-sm text-text-muted">{offer.percentage}% of melt value</div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleAcceptOffer(offer)}
                    className={`w-full py-3 rounded-lg font-medium transition-colors duration-200 ${
                      index === 0
                        ? 'bg-primary-500 hover:bg-primary-600 text-white'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                  >
                    Accept This Offer
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">What happens next?</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    After accepting an offer, you'll receive a prepaid shipping label. 
                    Your item will be fully insured during transit and final payment 
                    is guaranteed within 24 hours of receipt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

function UploadZone({ onFileUpload }) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files)
    }
  }

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files)
    }
  }

  return (
    <div className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 ${
      dragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
    }`}
    onDragEnter={handleDrag}
    onDragLeave={handleDrag}
    onDragOver={handleDrag}
    onDrop={handleDrop}
    >
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      
      <div className="space-y-4">
        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
          <Upload className="w-8 h-8 text-gray-600" />
        </div>
        <div>
          <p className="text-lg font-medium">Drop photos here or click to upload</p>
          <p className="text-sm text-text-muted">PNG, JPG up to 10MB each (max 3 photos)</p>
        </div>
        <button type="button" className="btn-secondary">
          <Camera className="w-4 h-4 mr-2" />
          Choose Photos
        </button>
      </div>
    </div>
  )
}

function PhotoTip({ icon, title, description }) {
  return (
    <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
      <div className="text-2xl">{icon}</div>
      <div>
        <h3 className="font-medium mb-1">{title}</h3>
        <p className="text-sm text-text-muted">{description}</p>
      </div>
    </div>
  )
}

function ProcessingStep({ completed, active, text }) {
  return (
    <div className="flex items-center space-x-3">
      <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
        completed ? 'bg-success-500' : active ? 'bg-primary-500 animate-pulse' : 'bg-gray-300'
      }`}>
        {completed && <CheckCircle className="w-3 h-3 text-white" />}
      </div>
      <span className={completed ? 'text-success-600' : active ? 'text-primary-600' : 'text-text-muted'}>
        {text}
      </span>
    </div>
  )
}

function DetailItem({ label, value, icon }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <span>{icon}</span>
        <span className="text-sm text-text-muted">{label}</span>
      </div>
      <span className="font-medium">{value}</span>
    </div>
  )
}