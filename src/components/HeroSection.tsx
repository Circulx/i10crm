'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/button'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-secondary via-background to-background overflow-hidden pt-16 pb-12 md:pt-24 md:pb-20">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -ml-48 -mb-48"></div>
      </div>

      <div className="px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-accent/10 px-4 py-2 rounded-full mb-6">
              <span className="text-accent font-semibold text-sm">
                Trusted by 500+ law firms nationwide
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight text-balance">
              Modern CRM for Law Firms
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg text-balance">
              I10CRM streamlines client management, case tracking, and firm operations with an intuitive platform built specifically for legal professionals.
            </p>

            {/* Feature Points */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">Secure client data management</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">Integrated case tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-foreground font-medium">Time billing & invoicing</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-6 text-lg rounded-lg font-semibold flex items-center gap-2 justify-center sm:justify-start">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" className="w-full sm:w-auto px-8 py-6 text-lg rounded-lg font-semibold border-primary text-primary hover:bg-secondary">
                  Explore Features
                </Button>
              </Link>
            </div>

            {/* Subtext */}
            <p className="text-sm text-muted-foreground mt-6">
              No credit card required. 14-day free trial with full access.
            </p>
          </div>

          {/* Right Visual */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Main Dashboard Card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-border overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-primary-dark text-primary-foreground px-6 py-4 flex items-center justify-between">
                  <h3 className="font-bold text-lg">Dashboard</h3>
                  <div className="flex gap-3">
                    <div className="w-3 h-3 rounded-full bg-accent/80"></div>
                    <div className="w-3 h-3 rounded-full bg-accent/50"></div>
                    <div className="w-3 h-3 rounded-full bg-accent/30"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-5">
                  {/* Top Stats Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-secondary rounded-lg p-4 border border-border/50">
                      <p className="text-xs text-muted-foreground font-semibold mb-2 uppercase tracking-wide">Total Cases</p>
                      <p className="text-2xl font-bold text-primary">428</p>
                    </div>
                    <div className="bg-secondary rounded-lg p-4 border border-border/50">
                      <p className="text-xs text-muted-foreground font-semibold mb-2 uppercase tracking-wide">Billable Hours</p>
                      <p className="text-2xl font-bold text-primary">2,340</p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-border"></div>

                  {/* Recent Activity */}
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-3">Recent Activity</p>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="h-2 bg-accent/20 rounded w-1/3"></div>
                        <div className="h-2 bg-border rounded w-1/4"></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="h-2 bg-accent/20 rounded w-2/5"></div>
                        <div className="h-2 bg-border rounded w-1/4"></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="h-2 bg-accent/20 rounded w-1/3"></div>
                        <div className="h-2 bg-border rounded w-1/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Card 1 - Active Cases */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-xl shadow-xl border-l-4 border-accent p-5 w-64">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Cases</p>
                  <div className="h-2 w-2 rounded-full bg-accent"></div>
                </div>
                <p className="text-3xl md:text-4xl font-bold text-primary">1,234</p>
                <p className="text-xs text-muted-foreground mt-2">+12% from last month</p>
              </div>

              {/* Floating Stat Card 2 - Client Satisfaction */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl border-l-4 border-primary p-5 w-56">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Satisfaction Rate</p>
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                </div>
                <p className="text-3xl font-bold text-primary">98%</p>
                <p className="text-xs text-muted-foreground mt-2">Client rated</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
