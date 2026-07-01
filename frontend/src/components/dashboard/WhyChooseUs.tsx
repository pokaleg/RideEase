"use client";

import { Card } from "@nextui-org/react";
import { Clock, Shield, Users, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "1000+ Moves",
    description: "Successfully completed moves across the city",
    iconColor: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Book your vehicle any time, any day",
    iconColor: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Safe and secure transaction process",
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: HeadphonesIcon,
    title: "Customer Support",
    description: "Always here to help you",
    iconColor: "text-violet-400",
    bgColor: "bg-violet-500/10",
  },
];

export function WhyChooseUs() {
  return (
    <div className="py-16">
      <div className="text-center mb-10">
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">Our Advantage</p>
        <h2 className="text-3xl font-bold text-white mb-2">
          Why Choose RideEase
        </h2>
        <p className="text-slate-400">
          Your trusted partner for all moving needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card
              key={index}
              className="glass border border-white/5 hover:border-primary/20 transition-all duration-300">
              <div className="p-6 flex flex-col items-center text-center">
                <div className={`p-3 rounded-xl ${feature.bgColor} mb-4`}>
                  <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-white text-xl font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
