"use client";

import landingData from "@/data/landing-page.json";

/**
 * WhyChooseUs Component
 * Displays the unique selling points and benefits of using RideEase
 * Shows features in a grid layout with descriptions
 *
 * @component
 */
export function WhyChooseUs() {
  return (
    <section className="py-24">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-200">
            Why Choose RideEase
          </h2>
          <p className="text-gray-400 mt-2">
            The trusted choice for your moving needs
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {landingData.whyChooseUs.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gray-200 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
