import landingData from "@/data/landing-page.json";

/**
 * Footer Component
 * Simple footer with copyright and essential links
 * Uses data from landing-page.json for dynamic link generation
 *
 * @component
 */
export function Footer() {
  return (
    <footer className="py-12 border-t border-gray-800">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Copyright Notice */}
          <div className="text-gray-400">
            © 2024 RideEase. All rights reserved.
          </div>

          {/* Essential Links */}
          <div className="flex gap-6">
            {landingData.footer.essential.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-primary transition-colors">
                {link.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
