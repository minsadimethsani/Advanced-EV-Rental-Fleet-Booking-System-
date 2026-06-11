import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Leaf, ShieldCheck, Zap } from "lucide-react";
import ReserveButton from "@/components/ReserveButton";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ev-hero.png"
            alt="Sleek electric vehicle driving on a scenic road"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-md">
              <Leaf className="w-4 h-4" />
              <span>100% Zero Emission Fleet</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
              Drive the <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Future</span> Today
            </h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl">
              Experience the thrill of next-generation electric vehicles. Premium comfort, extended battery ranges, and a commitment to our planet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <ReserveButton />
              <Link
                href="/fleet"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-md transition-all active:scale-95"
              >
                Browse Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white tracking-tight">
              Why Choose Our Green Fleet?
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We are redefining mobility by combining luxury, performance, and environmental responsibility into one seamless rental experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 transition-all hover:shadow-2xl hover:shadow-emerald-500/5 hover:-translate-y-2 group">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Leaf className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Zero Emissions</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                Every mile you drive leaves a zero carbon footprint. Help us build a sustainable future while enjoying a premium driving experience.
              </p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 transition-all hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-2 group">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <BatteryCharging className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Extended Range</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                Range anxiety is a thing of the past. Our latest models offer up to 400 miles on a single charge with fast-charging capabilities.
              </p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 rounded-3xl border border-slate-100 dark:border-slate-800 transition-all hover:shadow-2xl hover:shadow-purple-500/5 hover:-translate-y-2 group">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Premium Safety</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                Equipped with cutting-edge autonomous features and 5-star safety ratings to ensure peace of mind for you and your family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/green-energy.png"
            alt="Abstract green energy"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto bg-white/10 border border-white/20 p-10 md:p-20 rounded-[3rem] backdrop-blur-md shadow-2xl">
            <div className="bg-yellow-400/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Zap className="w-10 h-10 text-yellow-400" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Weekend Getaway Deal
            </h2>
            <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
              Book any premium EV for the weekend and get a complimentary 
              fast-charging pass. Valid at over 5,000 stations nationwide.
            </p>
            <Link
              href="/deals"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-emerald-50 px-10 py-5 rounded-full text-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
            >
              Claim Offer Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
