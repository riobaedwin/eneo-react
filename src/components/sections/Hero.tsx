import { motion } from "framer-motion";
import { ArrowRight, Shield, TrendingUp, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/dc3e2cbe-7d74-405e-85ec-23db603ec106/hero-property-f10c34e6-1776757506263.webp"
          alt="Modern Property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 px-4 py-1 rounded-full text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            <span>Trusted Since 2021</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Professional Property <br />
            <span className="text-emerald-500">Management</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            Empowering landlords with guaranteed rental advances, expert collection services, and emergency financial support. We manage, you earn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8">
              Explore Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Meet Our Team
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 text-white/80">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span className="text-sm">Guaranteed Advances</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Handshake className="w-5 h-5 text-emerald-500" />
              <span className="text-sm">94+ Properties Managed</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Shield className="w-5 h-5 text-emerald-500" />
              <span className="text-sm">Full Collection Service</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}