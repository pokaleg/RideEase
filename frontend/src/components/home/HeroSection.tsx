"use client";

import { Button, Link } from "@nextui-org/react";

/**
 * HeroSection Component
 * Main landing section of the homepage
 * Contains main heading, subtitle, and call-to-action buttons
 *
 * @component
 * @param {Function} onLearnMoreClick - Callback function for Learn More button
 */
export function HeroSection({
  onLearnMoreClick,
}: {
  onLearnMoreClick: () => void;
}) {
  return (
    <section className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-3xl text-center mx-auto">
        {/* Main Heading with highlighted text */}
        <h1 className="block text-4xl font-bold text-gray-200 sm:text-5xl lg:text-6xl lg:leading-tight">
          The better way to move
          <br />
          your <span className="text-primary">stuff</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-lg text-gray-400">
          Rent vehicles easily for all your moving needs
        </p>

        {/* Call-to-action buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <Button
            as={Link}
            href="/signup"
            size="lg"
            color="primary"
            variant="solid"
            radius="full">
            Get Started
          </Button>
          <Button
            size="lg"
            variant="bordered"
            radius="full"
            className="text-gray-200 border-gray-200"
            onPress={onLearnMoreClick}>
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
