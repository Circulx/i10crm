'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Share2, Send, MessageCircle, Heart, Link as LinkIcon, ArrowUpRight } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Case Management', href: '#' },
    { name: 'Client Portal', href: '#' },
    { name: 'Time Billing', href: '#' },
    { name: 'Document Management', href: '#' },
    { name: 'Task Automation', href: '#' },
  ]

  const company = [
    { name: 'About Us', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#' },
    { name: 'Blog', href: '#' },
  ]

  const legal = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Refund and Cancellation Policy', href: '#' },
  ]

  const socialLinks = [
    { name: 'LinkedIn', Icon: LinkIcon, href: 'https://linkedin.com' },
    { name: 'Facebook', Icon: ArrowUpRight, href: 'https://facebook.com' },
    { name: 'Share', Icon: Share2, href: '#' },
    { name: 'Email', Icon: Send, href: 'mailto:hello@i10crm.com' },
    { name: 'WhatsApp', Icon: MessageCircle, href: 'https://whatsapp.com' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-10 md:py-12">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">I</span>
              </div>
              <span className="font-bold text-xl">I10CRM</span>
            </Link>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Enterprise-grade CRM solution designed specifically for modern law firms.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-base md:text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-base md:text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-base md:text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              {legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-base md:text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 flex-shrink-0 text-accent" />
                <a
                  href="mailto:hello@i10crm.com"
                  className="text-primary-foreground/80 hover:text-accent transition-colors duration-200 break-all"
                >
                  hello@i10crm.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 flex-shrink-0 text-accent" />
                <a
                  href="tel:+18001234567"
                  className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                >
                  +1 (800) 123-4567
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-sm text-primary-foreground/80 text-center md:text-left">
            &copy; {currentYear} I10CRM. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 md:gap-6">
            <span className="text-sm text-primary-foreground/80">Connect with us on:</span>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.Icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-foreground/80 hover:text-accent transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
