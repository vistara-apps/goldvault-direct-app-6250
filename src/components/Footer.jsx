import React from 'react'
import { Shield, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center mr-3">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">GoldVault Direct</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              The most trusted platform for selling gold with transparent pricing, 
              instant offers, and guaranteed security.
            </p>
            <div className="flex items-center space-x-4">
              <div className="trust-badge bg-gray-800 text-gray-300">
                <Shield className="w-4 h-4" />
                <span>A+ BBB Rating</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Price Comparison</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Appraisal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Value Calculator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Buyer Marketplace</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Concierge Pickup</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Insurance Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4" />
                <span>(855) 123-GOLD</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4" />
                <span>support@goldvaultdirect.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>123 Financial District<br />New York, NY 10004</span>
              </div>
            </div>
            
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Business Hours:</p>
              <p className="text-sm text-gray-400">Mon-Fri: 9AM-8PM EST<br />Sat-Sun: 10AM-6PM EST</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400">
            © 2024 GoldVault Direct. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}