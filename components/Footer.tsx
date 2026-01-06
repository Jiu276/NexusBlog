'use client'

import Link from 'next/link'
import { FaFacebook, FaTwitter, FaLinkedin, FaPinterest, FaInstagram } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaFacebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaPinterest, href: 'https://pinterest.com', label: 'Pinterest' },
    { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  ]

  return (
    <footer className="bg-gray-800 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About NexusBlog */}
          <div>
            <h3 className="text-xl font-bold mb-4">About NexusBlog</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your ultimate destination for technology insights, product reviews, 
              platform recommendations, and lifestyle content. We bring you the 
              latest trends and expert opinions to help you make informed decisions.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>
            <div className="text-gray-300 text-sm space-y-2">
              <p>1234 Tech Street, Suite 100</p>
              <p>San Francisco, CA 94102</p>
              <p className="mt-4">Phone: +1 (555) 123-4567</p>
              <p>Email: info@nexusblog.com</p>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-300 hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>Copyright © {currentYear} NexusBlog. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}

