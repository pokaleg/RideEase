"use client";

import { WelcomeSection } from "@/components/dashboard/Welcome";
import { VehicleTypes } from "@/components/dashboard/VehicleTypes";
import { WhyChooseUs } from "@/components/dashboard/WhyChooseUs";
import { TeamSection } from "@/components/dashboard/TeamSection";
import { ChatbotButton } from "@/components/dashboard/Chatbot";
import Footer from "@/components/layout/Footer";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";
// import { QuickBook } from "@/components/dashboard/QuickBook";
// import { Card } from "@nextui-org/react";

export default function DashboardPage() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode<any>(token);
setName(decoded.name);
      }
    } catch {
      // leave name empty
    }
  }, []);
  return (
    <div className="min-h-screen">
      <WelcomeSection userName={name} />
      {/* <QuickBook /> */}
      <VehicleTypes />
      <WhyChooseUs />
      <TeamSection />
      <ChatbotButton />
      <Footer />
    </div>
  );
}
