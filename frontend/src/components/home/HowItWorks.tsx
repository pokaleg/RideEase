"use client";

import { Truck, Clock, CheckCircle } from "lucide-react";
import landingData from "@/data/landing-page.json";

/**
 * Maps string icon names to their corresponding components
 * @param {string} iconName - Name of the icon to render
 * @returns {JSX.Element} The corresponding icon component
 */
const getIcon = (iconName: string) => {
  const icons = {
    Truck: <Truck className="w-8 h-8 text-primary" />,
    Clock: <Clock className="w-8 h-8 text-primary" />,
    CheckCircle: <CheckCircle className="w-8 h-8 text-primary" />,
  };
  return icons[iconName as keyof typeof icons];
};

/**
 * HowItWorks Component
 * Displays the process steps for using the service
 * Shows three main steps with icons and descriptions
 *
 * @component
 */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-200">How It Works</h2>
          <p className="text-gray-400 mt-2">Three simple steps to get moving</p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {landingData.howItWorks.map((item, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-white">
              <div className="flex justify-center mb-4">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
