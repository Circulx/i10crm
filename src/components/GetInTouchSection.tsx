'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Send } from 'lucide-react'

const offices = [
  {
    name: 'New Delhi Office',
    address: '123 Rajendra Place, New Delhi - 110001',
    phone: '+91-11-1234-5678',
    email: 'delhi@i10crm.com',
  },
  {
    name: 'Mumbai Office',
    address: 'Bandra Kurla Complex, Mumbai - 400051',
    phone: '+91-22-9876-5432',
    email: 'mumbai@i10crm.com',
  },
  {
    name: 'Bangalore Office',
    address: 'Koramangala, Bangalore - 560034',
    phone: '+91-80-5555-5555',
    email: 'bangalore@i10crm.com',
  },
  {
    name: 'Pune Office',
    address: 'Hinjewadi, Pune - 411057',
    phone: '+91-20-6666-6666',
    email: 'pune@i10crm.com',
  },
  {
    name: 'USA Office',
    address: '123 Legal Avenue, New York, NY 10001',
    phone: '+1-212-555-0123',
    email: 'usa@i10crm.com',
  },
  {
    name: 'UAE Office',
    address: 'Downtown Dubai, Dubai - 000000',
    phone: '+971-4-XXX-XXXX',
    email: 'uae@i10crm.com',
  },
]

export function GetInTouchSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    query: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ name: '', phone: '', email: '', query: '' })
      alert('Thank you for your message. We will get back to you soon!')
    }, 1500)
  }

  return (
    <section className="relative bg-gradient-to-b from-muted via-muted-dark to-muted-light py-12 md:py-20 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Get in <span className="text-accent">Touch</span> with Us!
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Let our experience pave the path to your success.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left Side - Office Locations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {offices.map((office, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-lg md:text-xl font-bold text-accent">{office.name}</h3>
                
                {/* Address */}
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-sm md:text-base text-muted-foreground">{office.address}</p>
                </div>

                {/* Phone */}
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <a href={`tel:${office.phone}`} className="text-sm md:text-base text-muted-foreground hover:text-accent transition-colors">
                    {office.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="flex gap-3">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <a href={`mailto:${office.email}`} className="text-sm md:text-base text-muted-foreground hover:text-accent transition-colors">
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side - Contact Form */}
          <div className="flex items-center justify-center">
            <form onSubmit={handleSubmit} className="w-full bg-white rounded-xl p-6 md:p-8 shadow-2xl space-y-5">
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">Contact Form</h3>

              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-foreground placeholder-muted-foreground text-sm md:text-base"
                />
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-foreground placeholder-muted-foreground text-sm md:text-base"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-foreground placeholder-muted-foreground text-sm md:text-base"
                />
              </div>

              {/* Query */}
              <div>
                <textarea
                  name="query"
                  placeholder="Query"
                  value={formData.query}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-foreground placeholder-muted-foreground text-sm md:text-base resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent hover:bg-accent-dark disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
