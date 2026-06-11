import Link from "next/link";
import { Leaf, MapPin, Clock, Phone, Mail } from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 pt-16 pb-8 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-emerald-500 p-1.5 rounded-lg shadow-sm shadow-emerald-500/20">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">EV Rental</span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Drive into the future with our premium eco-friendly electric vehicle fleet. Zero emissions, zero compromises, maximum performance.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-emerald-500 hover:text-white transition-all">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-emerald-500 hover:text-white transition-all">
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-emerald-500 hover:text-white transition-all">
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-emerald-500 hover:text-white transition-all">
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Browse Fleet', 'Promotional Deals', 'How It Works', 'Sustainability', 'FAQ'].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-slate-600 dark:text-slate-400 hover:text-emerald-500 transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-emerald-500 transition-colors"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pickup Hubs */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Pickup Hubs</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors shrink-0">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span className="leading-snug pt-1">Downtown Charging Hub, 123 Eco Way, Metro City</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors shrink-0">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span className="leading-snug pt-1">Airport Express Hub, Terminal 2, Metro City</span>
              </li>
              <li className="flex gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors shrink-0">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span className="leading-snug pt-1">Westside Green Station, 456 Solar Blvd, Metro City</span>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-6">Contact & Hours</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors">
                  <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span>Mon - Sun: 24/7 Operations</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors">
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span>1-800-ECO-FLEET</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 group">
                <div className="bg-emerald-100 dark:bg-emerald-950 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors" />
                </div>
                <span>support@evrental.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} EV Rental & Fleet Booking. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
            <Link href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
