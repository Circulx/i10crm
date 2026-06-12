'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export function DisclaimerBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border shadow-2xl">
      <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-4 md:py-6">
        {/* Close button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 md:top-4 md:right-4 p-1 hover:bg-muted rounded-lg transition-colors"
          aria-label="Close disclaimer"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="max-w-4xl">
          <h3 className="text-lg md:text-xl font-bold text-primary mb-3">Disclaimer</h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 pr-8">
            In accordance with the regulations set by the Bar Council of India, lawyers and law firms are prohibited from actively seeking work or engaging in advertising practices. By selecting &apos;I Agree&apos;, you affirm that you are voluntarily seeking information about I10CRM and that there has been no form of advertising, direct communication, solicitation, invitation, or any other attempt from I10CRM or any of its members to encourage work engagement through this website.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={() => setIsVisible(false)}
              className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white font-semibold rounded-lg transition-colors text-sm md:text-base"
            >
              I Agree
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="px-6 py-2.5 bg-white border-2 border-border text-primary hover:bg-muted font-semibold rounded-lg transition-colors text-sm md:text-base"
            >
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
