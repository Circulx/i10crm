'use client'

import { BarChart3, Clock, Shield, Users, FileText, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Client Management',
    description: 'Centralize all client information, communications, and history in one secure location.',
  },
  {
    icon: FileText,
    title: 'Case Tracking',
    description: 'Monitor case progress, deadlines, and milestones with automated workflow management.',
  },
  {
    icon: Clock,
    title: 'Time & Billing',
    description: 'Track billable hours, generate accurate invoices, and manage payments effortlessly.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Gain insights into firm performance with comprehensive dashboards and custom reports.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance with HIPAA, SOC 2, and legal data regulations.',
  },
  {
    icon: TrendingUp,
    title: 'Practice Growth',
    description: 'Identify growth opportunities and optimize operations with data-driven insights.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-12 md:py-20 bg-background">
      <div className="px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Everything You Need to Manage Your Practice
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            I10CRM provides comprehensive tools designed specifically for modern law firms to streamline operations and enhance client service.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-border p-6 md:p-8 hover:shadow-lg hover:border-accent/30 transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-7 h-7 text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* CTA at bottom */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-base md:text-lg text-muted-foreground mb-6">
            Ready to transform your legal practice?
          </p>
          <a
            href="/signup"
            className="inline-block bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Start Your Free Trial
          </a>
        </div>
      </div>
    </section>
  )
}
