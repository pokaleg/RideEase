"use client";

import Navbar from "@/components/layout/Navbar";
import { Button, Link } from "@nextui-org/react";
import { Truck, Clock, CheckCircle, ArrowRight } from "lucide-react";
import landingData from "@/data/landing-page.json";

export default function Home() {
  const scrollToHowItWorks = () => {
    const section = document.getElementById("how-it-works");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Truck: <Truck className="w-8 h-8 text-violet-400" />,
      Clock: <Clock className="w-8 h-8 text-pink-400" />,
      CheckCircle: <CheckCircle className="w-8 h-8 text-amber-400" />,
    };
    return icons[iconName as keyof typeof icons];
  };

  return (
    <main className="min-h-screen bg-gradient-main">
      <Navbar />

      {/* Decorative background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-0 w-[500px] h-[500px] bg-violet-700/20 rounded-full blur-[120px]" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-pink-600/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[450px] h-[350px] bg-amber-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Hero Section */}
      <section className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-28">
        <div className="max-w-4xl text-center mx-auto">

          {/* Eyebrow label */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-sm font-medium text-violet-300 tracking-wide">Premium Vehicle Rentals</span>
          </div>

          <h1 className="block text-5xl font-extrabold text-white sm:text-6xl lg:text-7xl lg:leading-tight tracking-tight">
            Move smarter with
            <br />
            <span className="text-gradient">RideEase</span>
          </h1>
          <p className="mt-6 text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Book premium vehicles in seconds. Transparent pricing, instant confirmation, zero hassle.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Button
              as={Link}
              href="/signup"
              size="lg"
              className="bg-gradient-accent text-white font-bold px-8 shadow-lg shadow-violet-700/40 hover:shadow-violet-500/60 transition-all hover:scale-105"
              radius="full"
              endContent={<ArrowRight className="w-4 h-4" />}>
              Get Started Free
            </Button>
            <Button
              size="lg"
              variant="bordered"
              radius="full"
              className="text-slate-300 border-white/15 hover:border-violet-400/50 hover:bg-violet-500/10 font-medium transition-all"
              onPress={scrollToHowItWorks}>
              Learn More
            </Button>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: "500+", label: "Vehicles" },
              { value: "24/7", label: "Support" },
              { value: "99%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-28">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold tracking-widest uppercase mb-4">
              Simple Process
            </span>
            <h2 className="text-4xl font-bold text-white">How It Works</h2>
            <p className="text-slate-400 mt-3 text-lg">Three simple steps to get moving</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {landingData.howItWorks.map((item, index) => (
              <div
                key={index}
                className="card-glow relative text-center p-8 rounded-2xl glass transition-all duration-300 group border border-white/5 hover:border-violet-500/30">
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-violet-700/50">
                  {index + 1}
                </div>
                <div className="flex justify-center mb-5 mt-2">
                  <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-violet-500/10 transition-colors border border-white/5 group-hover:border-violet-500/20">
                    {getIcon(item.icon)}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative py-28">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
              Our Advantage
            </span>
            <h2 className="text-4xl font-bold text-white">Why Choose RideEase</h2>
            <p className="text-slate-400 mt-3 text-lg">The trusted choice for your moving needs</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {landingData.whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="card-glow p-6 rounded-2xl glass transition-all duration-300 border border-white/5 hover:border-pink-500/30 group">
                <div className="w-2 h-2 rounded-full bg-gradient-accent mb-4 group-hover:shadow-lg group-hover:shadow-pink-500/50 transition-all" />
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/5">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="text-slate-500 text-sm">
              © 2026 <span className="text-violet-400 font-medium">RideEase</span>. All rights reserved.
            </div>
            <div className="flex gap-6">
              {landingData.footer.essential.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-slate-500 hover:text-violet-400 transition-colors text-sm">
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
