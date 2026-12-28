'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Linkedin, Facebook, Instagram } from 'lucide-react';
import { useConsultationModal } from '@/context/ConsultationContext';

export default function Footer() {
  const { openModal } = useConsultationModal();
  return (
    <footer className="bg-[#081423] text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Col 1: Logo & Socials */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#b85432]/70 shrink-0 bg-white">
                <Image
                  src="/images/mc-logo.png"
                  alt="MC Transactions"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-extrabold tracking-wide text-white">
                  MC TRANSACTIONS
                </span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                  CAA - IRS Certified Agent
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-2.5">
              <a
                href="https://tr.ee/I0PUf2vcjP"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-[#b85432] transition-colors"
                aria-label="Website / Links"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/search/top?q=MC%20Transactions"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-[#b85432] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/mctransactionss/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#1c2b3d] text-white flex items-center justify-center hover:bg-[#b85432] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/year-end-accounts" className="hover:text-white transition-colors">
                  Year End Accounts
                </Link>
              </li>
              <li>
                <Link href="/taxation-services" className="hover:text-white transition-colors">
                  Taxation Services
                </Link>
              </li>
              <li>
                <Link href="/bookkeeping" className="hover:text-white transition-colors">
                  Bookkeeping
                </Link>
              </li>
              <li>
                <Link href="/vat-returns" className="hover:text-white transition-colors">
                  VAT Returns
                </Link>
              </li>
              <li>
                <Link href="/payroll" className="hover:text-white transition-colors">
                  Payroll
                </Link>
              </li>
              <li>
                <Link href="/tax-planning" className="hover:text-white transition-colors">
                  Tax Planning
                </Link>
              </li>
              <li>
                <Link href="/business-advisory" className="hover:text-white transition-colors">
                  Business Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About US
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openModal('General Consultation')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Reach Us */}
          <div>
            <h4 className="text-white text-sm font-bold mb-4">
              Reach Us
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p>MC Transactions</p>
              <p>Calhoun, Georgia</p>
              <p>United States</p>
              <p className="pt-2">
                <a
                  href="https://www.instagram.com/mctransactionss/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @mctransactionss
                </a>
              </p>
              <p>
                <a
                  href="https://tr.ee/I0PUf2vcjP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  tr.ee/I0PUf2vcjP
                </a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
