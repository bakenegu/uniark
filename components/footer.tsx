import { Droplet, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-lg">Uniark</span>
            </div>
            <p className="text-white/70">Pure water from Ethiopia's natural springs, sustainably delivered.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Water Extraction
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Quality Testing
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Bottling
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Distribution
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+251 911 234 567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@uniark.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex justify-center gap-6">
            <Link href="#" className="text-white/70 hover:text-white transition-colors">
              <Facebook className="w-6 h-6" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-white transition-colors">
              <Instagram className="w-6 h-6" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" />
            </Link>
            <Link href="#" className="text-white/70 hover:text-white transition-colors">
              <Twitter className="w-6 h-6" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-white/60">
          <p>
            &copy; 2025 Uniark. All rights reserved. |{" "}
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="#" className="hover:text-white">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
